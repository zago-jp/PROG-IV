const API_URL = "/jogos";
const ADMIN_PASSWORD_KEY = "adminPassword";

const state = {
  games: []
};

function getAdminPassword() {
  return sessionStorage.getItem(ADMIN_PASSWORD_KEY) || "";
}

function setAdminPassword(password) {
  sessionStorage.setItem(ADMIN_PASSWORD_KEY, password);
}

function formatScore(value) {
  return String(Number(value));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.erro || "Erro inesperado.");
  }

  return data;
}

async function fetchGames() {
  state.games = await requestJson(API_URL);
  return state.games;
}

function createGameCard(game) {
  return `
    <article class="game-card">
      <h2>${escapeHtml(game.nome)}</h2>
      <span class="genre">${escapeHtml(game.genero)}</span>
      <div class="stats">
        <div class="stat">
          <span>Qualidade</span>
          <strong>${formatScore(game.qualidade)}</strong>
        </div>
        <div class="stat">
          <span>Dificuldade</span>
          <strong>${formatScore(game.dificuldade)}</strong>
        </div>
      </div>
      <p class="comment">${escapeHtml(game.comentario || "Sem comentário.")}</p>
    </article>
  `;
}

function getGenres(games) {
  return [...new Set(games.map((game) => game.genero).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function fillGenreFilter(select, games, defaultLabel) {
  const currentValue = select.value;
  const genres = getGenres(games);

  select.innerHTML = `<option value="">${defaultLabel}</option>`;

  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    select.appendChild(option);
  });

  select.value = genres.includes(currentValue) ? currentValue : "";
}

function filterGamesByGenre(games, genre) {
  if (!genre) {
    return games;
  }

  return games.filter((game) => game.genero === genre);
}

async function initPublicPage() {
  const gamesContainer = document.querySelector("#publicGames");
  const emptyMessage = document.querySelector("#publicEmpty");
  const genreFilter = document.querySelector("#genreFilter");

  await fetchGames();

  function render() {
    const filteredGames = filterGamesByGenre(state.games, genreFilter.value);

    gamesContainer.innerHTML = filteredGames.map(createGameCard).join("");
    emptyMessage.classList.toggle("hidden", filteredGames.length > 0);
  }

  fillGenreFilter(genreFilter, state.games, "Todos");
  genreFilter.addEventListener("change", render);
  render();
}

function parseScore(value) {
  const text = String(value ?? "").trim();

  if (!/^\d+$/.test(text)) {
    return null;
  }

  return Number(text);
}

function isValidScore(value) {
  return Number.isInteger(value) && value >= 0 && value <= 11;
}

function validateGameData(game) {
  if (!game.nome || !game.genero) {
    return "Preencha nome e gênero corretamente";
  }

  if (!isValidScore(game.qualidade) || !isValidScore(game.dificuldade)) {
    return "Notas devem ser inteiras entre 0 e 11";
  }

  return null;
}

function setTableMessage(message, type = "") {
  const tableMessage = document.querySelector("#tableMessage");

  if (!tableMessage) {
    return;
  }

  tableMessage.textContent = message;
  tableMessage.className = `message ${type}`.trim();
}

function createNewGameRow() {
  return `
    <tr class="new-game-row">
      <td><input id="newNome" type="text" maxlength="120" placeholder="Novo jogo"></td>
      <td><input id="newGenero" type="text" maxlength="80" placeholder="Gênero"></td>
      <td><input id="newQualidade" type="number" min="0" max="11" step="1" placeholder="0"></td>
      <td><input id="newDificuldade" type="number" min="0" max="11" step="1" placeholder="0"></td>
      <td><input id="newComentario" type="text" maxlength="600" placeholder="Comentário"></td>
      <td><button id="addGameButton" type="button">Adicionar</button></td>
    </tr>
  `;
}

function createEditableGameRow(game) {
  return `
    <tr data-id="${game.id}">
      <td class="editable-cell" contenteditable="true" data-field="nome">${escapeHtml(game.nome)}</td>
      <td class="editable-cell" contenteditable="true" data-field="genero">${escapeHtml(game.genero)}</td>
      <td>
        <input class="table-number-input" type="number" min="0" max="11" step="1" data-field="qualidade" value="${escapeHtml(game.qualidade)}">
      </td>
      <td>
        <input class="table-number-input" type="number" min="0" max="11" step="1" data-field="dificuldade" value="${escapeHtml(game.dificuldade)}">
      </td>
      <td class="editable-cell comment-cell" contenteditable="true" data-field="comentario">${escapeHtml(game.comentario || "")}</td>
      <td>
        <button class="icon-button danger" type="button" data-action="delete" data-id="${game.id}" title="Excluir">🗑</button>
      </td>
    </tr>
  `;
}

function renderAdminGames() {
  const adminGames = document.querySelector("#adminGames");
  const emptyMessage = document.querySelector("#adminEmpty");

  adminGames.innerHTML = [
    createNewGameRow(),
    ...state.games.map(createEditableGameRow)
  ].join("");

  emptyMessage.classList.toggle("hidden", state.games.length > 0);
}

async function refreshAdminList() {
  await fetchGames();
  renderAdminGames();
}

function showAdminPanel() {
  document.querySelector("#loginPanel").classList.add("hidden");
  document.querySelector("#adminPanel").classList.remove("hidden");
}

function getEditableValue(element) {
  if (element.matches("[contenteditable='true']")) {
    return element.textContent.trim();
  }

  return element.value.trim();
}

function setEditableValue(element, value) {
  if (element.matches("[contenteditable='true']")) {
    element.textContent = value ?? "";
    return;
  }

  element.value = value ?? "";
}

function getRowData(row) {
  return {
    nome: row.querySelector('[data-field="nome"]').textContent.trim(),
    genero: row.querySelector('[data-field="genero"]').textContent.trim(),
    qualidade: parseScore(row.querySelector('[data-field="qualidade"]').value),
    dificuldade: parseScore(row.querySelector('[data-field="dificuldade"]').value),
    comentario: row.querySelector('[data-field="comentario"]').textContent.trim()
  };
}

function updateRowValues(row, game) {
  setEditableValue(row.querySelector('[data-field="nome"]'), game.nome);
  setEditableValue(row.querySelector('[data-field="genero"]'), game.genero);
  setEditableValue(row.querySelector('[data-field="qualidade"]'), game.qualidade);
  setEditableValue(row.querySelector('[data-field="dificuldade"]'), game.dificuldade);
  setEditableValue(row.querySelector('[data-field="comentario"]'), game.comentario || "");
}

function markElement(element, className) {
  element.classList.add(className);

  window.setTimeout(() => {
    element.classList.remove(className);
  }, 900);
}

function clearRowErrors(row) {
  row.querySelectorAll(".cell-error").forEach((element) => {
    element.classList.remove("cell-error");
  });
}

async function saveRow(row, editedElement) {
  const id = Number(row.dataset.id);
  const gameData = getRowData(row);
  const validationError = validateGameData(gameData);

  clearRowErrors(row);

  if (validationError) {
    editedElement.classList.add("cell-error");
    setTableMessage(validationError, "warning");
    return;
  }

  row.classList.add("is-saving");

  try {
    const savedGame = await requestJson(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "x-admin-password": getAdminPassword() },
      body: JSON.stringify(gameData)
    });

    const index = state.games.findIndex((game) => game.id === id);

    if (index >= 0) {
      state.games[index] = savedGame;
    }

    updateRowValues(row, savedGame);
    markElement(editedElement, "cell-saved");
    setTableMessage("Salvo automaticamente.", "success");
  } catch (error) {
    editedElement.classList.add("cell-error");
    setTableMessage(error.message, "warning");
  } finally {
    row.classList.remove("is-saving");
  }
}

function getNewGameData() {
  return {
    nome: document.querySelector("#newNome").value.trim(),
    genero: document.querySelector("#newGenero").value.trim(),
    qualidade: parseScore(document.querySelector("#newQualidade").value),
    dificuldade: parseScore(document.querySelector("#newDificuldade").value),
    comentario: document.querySelector("#newComentario").value.trim()
  };
}

async function addNewGame() {
  const gameData = getNewGameData();
  const validationError = validateGameData(gameData);

  if (validationError) {
    setTableMessage(validationError, "warning");
    return;
  }

  try {
    await requestJson(API_URL, {
      method: "POST",
      headers: { "x-admin-password": getAdminPassword() },
      body: JSON.stringify(gameData)
    });

    setTableMessage("Jogo adicionado.", "success");
    await refreshAdminList();
  } catch (error) {
    setTableMessage(error.message, "warning");
  }
}

async function deleteGame(id, row) {
  if (!confirm("Excluir este jogo?")) {
    return;
  }

  try {
    await requestJson(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: { "x-admin-password": getAdminPassword() }
    });

    state.games = state.games.filter((game) => game.id !== id);
    row.remove();
    document.querySelector("#adminEmpty").classList.toggle("hidden", state.games.length > 0);
    setTableMessage("Jogo excluído.", "success");
  } catch (error) {
    setTableMessage(error.message, "warning");
  }
}

async function initAdminPage() {
  const loginForm = document.querySelector("#loginForm");
  const loginMessage = document.querySelector("#loginMessage");
  const adminGames = document.querySelector("#adminGames");

  async function enterAdmin(password) {
    setAdminPassword(password);
    showAdminPanel();
    await refreshAdminList();
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = document.querySelector("#adminPassword").value.trim();

    if (!password) {
      loginMessage.textContent = "Informe a senha.";
      return;
    }

    try {
      await requestJson("/admin/login", {
        method: "POST",
        headers: { "x-admin-password": password }
      });

      await enterAdmin(password);
    } catch (error) {
      sessionStorage.removeItem(ADMIN_PASSWORD_KEY);
      loginMessage.textContent = "Senha inválida.";
    }
  });

  adminGames.addEventListener("focusin", (event) => {
    const element = event.target.closest("[data-field]");

    if (!element || element.closest(".new-game-row")) {
      return;
    }

    element.dataset.originalValue = getEditableValue(element);
  });

  adminGames.addEventListener("focusout", async (event) => {
    const element = event.target.closest("[data-field]");

    if (!element || element.closest(".new-game-row")) {
      return;
    }

    const originalValue = element.dataset.originalValue ?? "";
    const currentValue = getEditableValue(element);

    if (currentValue === originalValue) {
      return;
    }

    await saveRow(element.closest("tr"), element);
  });

  adminGames.addEventListener("click", async (event) => {
    const addButton = event.target.closest("#addGameButton");

    if (addButton) {
      await addNewGame();
      return;
    }

    const deleteButton = event.target.closest("[data-action='delete']");

    if (deleteButton) {
      await deleteGame(Number(deleteButton.dataset.id), deleteButton.closest("tr"));
    }
  });

  adminGames.addEventListener("keydown", async (event) => {
    if (event.key !== "Enter" || event.shiftKey) {
      return;
    }

    const addButton = event.target.closest("#addGameButton");
    const newRowInput = event.target.closest(".new-game-row input");

    if (addButton || newRowInput) {
      event.preventDefault();
      await addNewGame();
      return;
    }

    const editableCell = event.target.closest("[contenteditable='true']");

    if (editableCell && editableCell.dataset.field !== "comentario") {
      event.preventDefault();
      editableCell.blur();
    }
  });

  if (getAdminPassword()) {
    try {
      await requestJson("/admin/login", {
        method: "POST",
        headers: { "x-admin-password": getAdminPassword() }
      });

      showAdminPanel();
      await refreshAdminList();
    } catch (error) {
      sessionStorage.removeItem(ADMIN_PASSWORD_KEY);
      document.querySelector("#adminPanel").classList.add("hidden");
      document.querySelector("#loginPanel").classList.remove("hidden");
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "public") {
    initPublicPage().catch(() => {
      document.querySelector("#publicEmpty").textContent = "Erro ao carregar jogos.";
      document.querySelector("#publicEmpty").classList.remove("hidden");
    });
  }

  if (page === "admin") {
    initAdminPage();
  }
});
