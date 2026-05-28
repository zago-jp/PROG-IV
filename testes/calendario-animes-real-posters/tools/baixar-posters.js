/*
  Baixa pôsteres reais via Jikan API (MyAnimeList não oficial) e gera data/animes.json.
  Requisitos: Node.js 18+.
  Como usar na raiz do projeto:
    node tools/baixar-posters.js
*/

const fs = require("fs/promises");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const BASE_FILE = path.join(ROOT, "data", "animes-base.json");
const OUT_FILE = path.join(ROOT, "data", "animes.json");
const REPORT_FILE = path.join(ROOT, "data", "relatorio-correspondencias.json");
const POSTER_DIR = path.join(ROOT, "assets", "posters");

const aliasBusca = {
  "Tongari Boushi no Atelier": "Tongari Boushi no Atelier",
  "Fang Kai Na Ge Nu Wu": "Release That Witch",
  "Jishou Akuyaku Reijou na Konyakusha no Kansatsu Kiroku.": "Jishou Akuyaku Reijou na Konyakusha no Kansatsu Kiroku",
  "Liar Game": "Liar Game manga",
  "Ponkotsu Fuuki Iin to Skirt take ga Futekisetsu na JK no Hanashi": "Ponkotsu Fuuki Iin manga",
  "Isekai Nonbiri Nouka 2": "Isekai Nonbiri Nouka 2",
  "Akuyaku Reijou Level 99: Watashi wa Ura-Boss desu ga Maou dewa Arimasen 2": "Akuyaku Reijou Level 99",
  "Marriage Toxin": "Marriage Toxin",
  "Class de 2-banme ni Kawaii Onnanoko to Tomodachi ni Natta": "Class de 2-banme ni Kawaii Onnanoko to Tomodachi ni Natta",
  "Replica Datte, Koi wo Suru.": "Replica Datte Koi wo Suru",
  "Hidarikiki no Eren": "Hidarikiki no Eren",
  "Tadaima, Ojamasaremasu!": "Tadaima Ojamasaremasu",
  "Isekai Tensei... Saretenee!": "Isekai Tensei Saretenee",
  "Aishiteru Game wo Owarasetai": "Aishiteru Game wo Owarasetai",
  "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 4th Season": "Youkoso Jitsuryoku Shijou Shugi no Kyoushitsu e 4th Season",
  "Jidou Hanbaiki ni Umarekawatta Ore wa Meikyuu wo Samayou 3": "Jidou Hanbaiki ni Umarekawatta Ore wa Meikyuu wo Samayou",
  "Always a Catch": "Always a Catch manga",
  "Daikenja no Manadeshi": "Daikenja no Manadeshi",
  "Riddle no Jikan": "Riddle no Jikan manga",
  "The Beginning After the End 2": "The Beginning After the End",
  "Kanojo, Okarishimasu 5th Season": "Kanojo Okarishimasu 5th Season",
  "Re:Zero kara Hajimeru Isekai Seikatsu 4th Season": "Re Zero kara Hajimeru Isekai Seikatsu 4th Season",
  "Otaku ni Yasashii Gal wa Inai!?": "Otaku ni Yasashii Gal wa Inai",
  "Ganbare! Nakamura-kun!!": "Ganbare Nakamura-kun",
  "Dr. Stone: Science Future Part 3": "Dr. Stone Science Future Part 3",
  "Petals of Reincarnation": "Reincarnation no Kaben",
  "Kirio Fan Club": "Kirio Fan Club",
  "Mamonogurai no Boukensha": "Mamonogurai no Boukensha",
  "Haibara-kun no Tsuyokute Seishun New Game": "Haibara-kun no Tsuyokute Seishun New Game",
  "The Warrior Princess and the Barbaric King": "The Warrior Princess and the Barbaric King",
  "Kujima Utaeba Ie Hororo": "Kujima Utaeba Ie Hororo",
  "Koori no Jouheki": "Koori no Jouheki",
  "Tantei wa Mou, Shindeiru. 2nd Season": "Tantei wa Mou Shindeiru 2nd Season",
  "Otonari no Tenshi-sama ni Itsunomanika Dame Ningen ni Sareteita Ken 2": "Otonari no Tenshi-sama 2nd Season",
  "Tensei shitara Slime Datta Ken 4th Season": "Tensei shitara Slime Datta Ken 4th Season",
  "Snowball Earth": "Snowball Earth manga",
  "Drops of God": "Kami no Shizuku",
  "Kamiina Botan, Yoeru Sugata wa Yuri no Hana": "Kamiina Botan",
  "Hokuto no Ken": "Hokuto no Ken",
  "Yomi no Tsugai": "Yomi no Tsugai",
  "Honzuki no Gekokujou 4th Season": "Honzuki no Gekokujou 4th Season",
  "Shunkashuutou Daikousha": "Shunkashuutou Daikousha",
  "Akane-banashi": "Akane-banashi",
  "Mairimashita! Iruma-kun 4th Season": "Mairimashita Iruma-kun 4th Season",
  "Mao": "MAO Takahashi Rumiko",
  "Needy Girl Overdose": "Needy Girl Overdose",
  "Kanan-sama wa Akumade Choroi": "Kanan-sama wa Akumade Choroi",
  "Kami no Niwatsuki Kusunoki-tei": "Kami no Niwatsuki Kusunoki-tei",
  "Yowayowa Sensei": "Yowayowa Sensei",
  "Kill Ao": "Kill Ao",
  "Niwatori Fighter": "Niwatori Fighter",
  "Diamond no Ace Act II: Second Season": "Diamond no Ace Act II Second Season",
  "Nippon Sangoku": "Nippon Sangoku",
  "Ingoku Danchi": "Ingoku Danchi",
  "Wistoria: Wand and Sword 2nd Season": "Wistoria Wand and Sword 2nd Season",
  "Yozakura-san Chi no Daisakusen 2nd Season": "Yozakura-san Chi no Daisakusen 2nd Season",
  "Kuroneko to Majo no Kyoushitsu": "Kuroneko to Majo no Kyoushitsu"
};

function slugify(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
}

function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

async function searchJikan(query) {
  const url = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=5`;
  const response = await fetch(url, { headers: { "User-Agent": "calendario-animes-local/1.0" } });
  if (!response.ok) throw new Error(`HTTP ${response.status} ao buscar ${query}`);
  const json = await response.json();
  return json.data || [];
}

function chooseBest(results, original) {
  if (!results.length) return null;
  const normalizedOriginal = original.toLowerCase();
  return results.find(item => (item.title || "").toLowerCase() === normalizedOriginal)
    || results.find(item => (item.title_english || "").toLowerCase() === normalizedOriginal)
    || results[0];
}

async function downloadPoster(url, filePath) {
  if (!url) return false;
  const response = await fetch(url);
  if (!response.ok) return false;
  const arrayBuffer = await response.arrayBuffer();
  await fs.writeFile(filePath, Buffer.from(arrayBuffer));
  return true;
}

async function main() {
  await fs.mkdir(POSTER_DIR, { recursive: true });
  const base = JSON.parse(await fs.readFile(BASE_FILE, "utf8"));
  const output = [];
  const report = [];

  for (const anime of base) {
    const query = aliasBusca[anime.titulo] || anime.titulo;
    console.log(`Buscando: ${anime.titulo} -> ${query}`);
    let selected = null;
    let candidates = [];

    try {
      candidates = await searchJikan(query);
      selected = chooseBest(candidates, query);
    } catch (error) {
      report.push({ titulo: anime.titulo, query, status: "erro", erro: error.message });
    }

    if (selected) {
      const title = selected.title || anime.titulo;
      const slug = slugify(title || anime.titulo);
      const posterLocal = `assets/posters/${slug}.jpg`;
      const posterPath = path.join(ROOT, posterLocal);
      const imageUrl = selected.images?.jpg?.large_image_url || selected.images?.webp?.large_image_url || selected.images?.jpg?.image_url;
      let downloaded = false;

      try { downloaded = await downloadPoster(imageUrl, posterPath); } catch {}

      output.push({
        ...anime,
        titulo: title,
        tituloOriginal: selected.title_japanese || anime.tituloOriginal || "",
        tituloIngles: selected.title_english || "",
        tipo: selected.type || anime.tipo || "",
        status: selected.status || anime.status || "",
        descricao: selected.synopsis || anime.descricao || "",
        mal: selected.url || anime.mal,
        posterLocal: downloaded ? posterLocal : anime.imagem,
        posterRemoto: imageUrl || "",
        mal_id: selected.mal_id,
        linkDiretoConfirmado: Boolean(selected.url)
      });

      report.push({
        tituloEntrada: anime.titulo,
        query,
        escolhido: title,
        mal_id: selected.mal_id,
        url: selected.url,
        posterBaixado: downloaded,
        candidatos: candidates.map(c => ({ title: c.title, mal_id: c.mal_id, url: c.url })).slice(0, 5)
      });
    } else {
      output.push(anime);
      report.push({ tituloEntrada: anime.titulo, query, status: "não encontrado" });
    }

    await sleep(900);
  }

  await fs.writeFile(OUT_FILE, JSON.stringify(output, null, 2));
  await fs.writeFile(REPORT_FILE, JSON.stringify(report, null, 2));
  console.log(`\nConcluído. Arquivos gerados:\n- ${OUT_FILE}\n- ${REPORT_FILE}`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
