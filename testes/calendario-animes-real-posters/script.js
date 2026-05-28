const diasSemana = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const calendar = document.getElementById("calendar");
const searchInput = document.getElementById("searchInput");
const dayFilter = document.getElementById("dayFilter");
const clearBtn = document.getElementById("clearBtn");
const statusBox = document.getElementById("status");
const modal = document.getElementById("animeModal");
const closeModal = document.getElementById("closeModal");
let animes = [];

async function loadData() {
  try {
    const response = await fetch("data/animes.json", { cache: "no-store" });
    if (!response.ok) throw new Error("data/animes.json não existe");
    animes = await response.json();
    statusBox.textContent = "Dados carregados com pôsteres reais locais quando disponíveis.";
  } catch {
    const response = await fetch("data/animes-base.json", { cache: "no-store" });
    animes = await response.json();
    statusBox.textContent = "Usando base inicial. Execute node tools/baixar-posters.js para gerar data/animes.json com pôsteres reais.";
  }

  buildDayOptions();
  render();
}

function buildDayOptions() {
  diasSemana.forEach(dia => {
    const option = document.createElement("option");
    option.value = dia;
    option.textContent = dia;
    dayFilter.appendChild(option);
  });
}

function getPoster(anime) {
  return anime.posterLocal || anime.imagem || "assets/posters/placeholder.png";
}

function filteredAnimes() {
  const term = searchInput.value.trim().toLowerCase();
  const selectedDay = dayFilter.value;
  return animes.filter(anime => {
    const byDay = selectedDay === "todos" || anime.dia === selectedDay;
    const bySearch = !term || [anime.titulo, anime.tituloOriginal, anime.tituloIngles, anime.descricao].filter(Boolean).join(" ").toLowerCase().includes(term);
    return byDay && bySearch;
  });
}

function render() {
  const list = filteredAnimes();
  calendar.innerHTML = "";
  diasSemana.forEach(dia => {
    const items = list.filter(a => a.dia === dia);
    if (!items.length) return;
    const block = document.createElement("article");
    block.className = "day-block";
    block.innerHTML = `
      <div class="day-header">
        <div><p class="eyebrow">${dia}</p><h2>${dia}</h2></div>
        <span class="count">${items.length} título(s)</span>
      </div>
      <div class="grid"></div>
    `;
    const grid = block.querySelector(".grid");
    items.forEach(anime => grid.appendChild(createCard(anime)));
    calendar.appendChild(block);
  });
  if (!calendar.children.length) calendar.innerHTML = `<p class="status">Nenhum título encontrado.</p>`;
}

function createCard(anime) {
  const card = document.createElement("button");
  card.className = "card";
  card.type = "button";
  card.innerHTML = `
    <div class="poster-wrap"><img src="${getPoster(anime)}" alt="Pôster de ${anime.titulo}" loading="lazy"></div>
    <div class="card-body">
      <h3>${anime.titulo}</h3>
      <p class="small">${anime.tipo || "Anime/Mangá/Novel"}${anime.linkDiretoConfirmado ? " · MAL direto" : " · verificar MAL"}</p>
    </div>
  `;
  card.addEventListener("click", () => openAnime(anime));
  return card;
}

function openAnime(anime) {
  document.getElementById("modalPoster").src = getPoster(anime);
  document.getElementById("modalDay").textContent = anime.dia;
  document.getElementById("modalTitle").textContent = anime.titulo;
  document.getElementById("modalMeta").textContent = [anime.tituloOriginal, anime.tipo, anime.status].filter(Boolean).join(" • ");
  document.getElementById("modalDescription").textContent = anime.descricao || anime.synopsis || "Descrição ainda não preenchida.";
  document.getElementById("modalMal").href = anime.mal || anime.url || `https://myanimelist.net/search/all?q=${encodeURIComponent(anime.titulo)}`;
  modal.showModal();
}

searchInput.addEventListener("input", render);
dayFilter.addEventListener("change", render);
clearBtn.addEventListener("click", () => { searchInput.value = ""; dayFilter.value = "todos"; render(); });
closeModal.addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });
loadData();
