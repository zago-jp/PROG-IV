const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "database", "jogos.db");

const jogos = [
  { nome: "20XX", genero: "Roguelike / Plataforma de Ação", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Alan Wake", genero: "Survival Horror / Suspense Psicológico", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Altered Beast", genero: "Beat 'em up / Ação Arcade", qualidade: 3, dificuldade: 0, comentario: null },
  { nome: "Angry Birds Epic", genero: "RPG por Turnos", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Angry Birds Star Wars II", genero: "Puzzle / Física", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Aragami", genero: "Stealth / Ação", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Balatro", genero: "Roguelike / Cartas", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Battlefield 1", genero: "FPS / Guerra Histórica", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Battlefield 4", genero: "FPS / Guerra Moderna", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Battletoads [2020]", genero: "Beat 'em up / Plataforma", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Battletoads [ARCADE]", genero: "Beat 'em up / Arcade", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Battletoads [NES]", genero: "Beat 'em up / Plataforma 2D", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Battletoads And Double Dragon NES", genero: "Beat 'em up / Plataforma 2D", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Battletoads And Double Dragon SNES", genero: "Beat 'em up / Plataforma 2D", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Bayonetta", genero: "Hack and Slash", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Ben 10 Protector of Earth", genero: "Ação / Aventura 3D", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Better Epic", genero: "RPG / Aventura", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Binary Land [NES]", genero: "Puzzle / Arcade", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Bloodborne", genero: "RPG de Ação / Soulslike", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Bomberman [NES]", genero: "Puzzle / Ação", qualidade: 3, dificuldade: 0, comentario: null },
  { nome: "Bomberman Max: Blue Champion", genero: "Puzzle / Ação", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Bomberman World", genero: "Puzzle / Ação", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Broforce", genero: "Run and Gun / Plataforma 2D", qualidade: 3, dificuldade: 0, comentario: null },
  { nome: "Bonkers (Snes)", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Bubsy: The Woolies Strike Back", genero: "Plataforma 2D", qualidade: 3, dificuldade: 0, comentario: null },
  { nome: "Buckshot Roulette", genero: "Terror / Estratégia", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Cadillacs and Dinosaurs", genero: "Beat 'em up", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Captain Commando", genero: "Beat 'em up", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Castlevania [NES]", genero: "Plataforma de Ação", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Castlevania Aria of Sorrow", genero: "Metroidvania", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Castlevania Chronicles", genero: "Plataforma de Ação", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Castlevania Circle of The Moon", genero: "Metroidvania", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Castlevania Dawn of Sorrow", genero: "Metroidvania", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Castlevania Dracula X", genero: "Plataforma de Ação", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Castlevania Order of Ecclesia", genero: "Metroidvania", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Castlevania Portrait of Ruin", genero: "Metroidvania", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Castlevania Rondo of Blood", genero: "Plataforma de Ação", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Castlevania Symphony of The Night", genero: "Metroidvania", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Cat Bird", genero: "Plataforma 2D / Puzzle", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Catherine Full Body", genero: "Puzzle / Aventura Narrativa", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Celeste", genero: "Plataforma 2D / Precisão", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Chrono Trigger", genero: "JRPG", qualidade: 11, dificuldade: 0, comentario: null },
  { nome: "Clair Obscur: Expedition 33", genero: "JRPG / RPG por Turnos", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Code Vein", genero: "RPG de Ação / Soulslike", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Contra [NES]", genero: "Run and Gun", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Contra III - The Alien Wars", genero: "Run and Gun", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Cuphead", genero: "Run and Gun / Boss Rush", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Cult of The Lamb", genero: "Roguelike / Gerenciamento", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Daiku no Gen-san [SNES]", genero: "Plataforma 2D", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Dan The Man", genero: "Beat 'em up / Plataforma", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Dead or Alive 5", genero: "Luta", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Demon's Souls", genero: "RPG de Ação / Soulslike", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Devil May Cry 1", genero: "Hack and Slash", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Devil May Cry 2", genero: "Hack and Slash", qualidade: 3, dificuldade: 0, comentario: null },
  { nome: "Devil May Cry 3", genero: "Hack and Slash", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Devil May Cry 4", genero: "Hack and Slash", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Devil May Cry 5", genero: "Hack and Slash", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Devil May Cry dmc", genero: "Hack and Slash", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Donkey Kong Country", genero: "Plataforma 2D", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Doom [1993]", genero: "FPS / Arena Shooter", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Double Dragon: Gaiden", genero: "Beat 'em up / Roguelite", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Dragon Ball Fighter Z", genero: "Luta", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Dragon Ball Hyper Z", genero: "Luta / Fan Game", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Dragon Ball Sagas", genero: "Ação / Aventura 3D", qualidade: 2, dificuldade: 0, comentario: null },
  { nome: "Dragon Ball Sparking Zero", genero: "Luta 3D / Arena", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Dragon Ball Xenoverse 2", genero: "Luta 3D / RPG de Ação", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Dragon Saber", genero: "Shoot 'em up Vertical", qualidade: 2, dificuldade: 0, comentario: null },
  { nome: "Ducktales [NES]", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Ducktales Remastered", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Dusk", genero: "FPS / Retro Shooter", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Earn to Die", genero: "Corrida / Física", qualidade: 3, dificuldade: 0, comentario: null },
  { nome: "Elden Ring", genero: "RPG de Ação / Soulslike / Mundo Aberto", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Evil Dead Regeneration", genero: "Ação / Survival Horror", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Far Cry 3", genero: "FPS / Mundo Aberto", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Far Cry Primal", genero: "Ação / Mundo Aberto", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Final Fantasy XV", genero: "JRPG / RPG de Ação", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Final Fight", genero: "Beat 'em up", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Gears of War Reloaded", genero: "Tiro em Terceira Pessoa", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Ghostrunners", genero: "Ação / Plataforma em Primeira Pessoa", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Goat Simulator", genero: "Sandbox / Simulação", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "God of War 3", genero: "Hack and Slash / Ação", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Goof Troop", genero: "Puzzle / Aventura", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Gravity Rush", genero: "Ação / Aventura", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Gravity Rush 2", genero: "Ação / Aventura", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Gunstar Heroes", genero: "Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Haunted Castle [ARCADE]", genero: "Plataforma de Ação", qualidade: 1, dificuldade: 0, comentario: null },
  { nome: "Haunted Castle Revisited", genero: "Plataforma de Ação", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Hollow Knight", genero: "Metroidvania", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Hollow Knight Silksong", genero: "Metroidvania", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Hotshot Racing", genero: "Corrida Arcade", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Hotline Miami", genero: "Ação Top-Down", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "In Famous First Light", genero: "Ação / Aventura / Mundo Aberto", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "In Famous Second Son", genero: "Ação / Aventura / Mundo Aberto", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Inside", genero: "Puzzle / Plataforma", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Jackie Chan Stuntmaster", genero: "Beat 'em up / Plataforma 3D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "JoJo's Bizarre Adventure: Eyes of Heaven", genero: "Luta 3D / Arena", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Just Cause 3", genero: "Ação / Mundo Aberto", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Jumanji The Videogame", genero: "Ação / Aventura", qualidade: 1, dificuldade: 0, comentario: null },
  { nome: "Katana Zero", genero: "Ação / Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Kaze and the Wild Masks", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Killer Instinct (SNES)", genero: "Luta", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Kingdom Hearts 358/2", genero: "RPG de Ação / JRPG", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Kingdom Hearts", genero: "RPG de Ação / JRPG", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Kingdom Hearts II", genero: "RPG de Ação / JRPG", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Left 4 Dead 2", genero: "FPS / Cooperativo", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Lego Marvel Super Heroes", genero: "Ação / Aventura", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Lego Star Wars [PS2]", genero: "Ação / Aventura", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Madagascar [PS2]", genero: "Plataforma 3D / Aventura", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Mario Kart World", genero: "Corrida Kart", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Marvel Cosmic Invasions", genero: "Beat 'em up", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Marvel vs. Capcom: Infinite", genero: "Luta", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Mega Man [GAME BOY]", genero: "Plataforma de Ação / Run and Gun", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Mega Man 1", genero: "Plataforma de Ação / Run and Gun", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Mega Man 2", genero: "Plataforma de Ação / Run and Gun", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Mega Man 3", genero: "Plataforma de Ação / Run and Gun", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mega Man 4", genero: "Plataforma de Ação / Run and Gun", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Mega Man 5", genero: "Plataforma de Ação / Run and Gun", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Mega Man 6", genero: "Plataforma de Ação / Run and Gun", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Mega Man 7", genero: "Plataforma de Ação / Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Mega Man 8", genero: "Plataforma de Ação / Run and Gun", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Mega Man 9", genero: "Plataforma de Ação / Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Mega Man 10", genero: "Plataforma de Ação / Run and Gun", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mega Man 11", genero: "Plataforma de Ação / Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Mega Man Maker", genero: "Plataforma de Ação / Editor", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Mega Man Maverick Hunter X", genero: "Plataforma de Ação / Run and Gun", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mega Man The Power Battle", genero: "Luta / Boss Rush Arcade", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mega Man The Power Battle 2", genero: "Luta / Boss Rush Arcade", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mega Man X", genero: "Plataforma de Ação / Run and Gun", qualidade: 11, dificuldade: 0, comentario: null },
  { nome: "Mega Man X2", genero: "Plataforma de Ação / Run and Gun", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Mega Man X3", genero: "Plataforma de Ação / Run and Gun", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Mega Man X4", genero: "Plataforma de Ação / Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Mega Man X5", genero: "Plataforma de Ação / Run and Gun", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Mega Man X6", genero: "Plataforma de Ação / Run and Gun", qualidade: 3, dificuldade: 0, comentario: null },
  { nome: "Mega Man X7", genero: "Plataforma de Ação / Run and Gun", qualidade: 2, dificuldade: 0, comentario: null },
  { nome: "Mega Man X8", genero: "Plataforma de Ação / Run and Gun", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mega Man X8 Demake", genero: "Plataforma de Ação / Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Mega Man Zero", genero: "Plataforma de Ação / Hack and Slash", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Mega Man Zero 2", genero: "Plataforma de Ação / Hack and Slash", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mega Man Zero 3", genero: "Plataforma de Ação / Hack and Slash", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Mercs", genero: "Run and Gun / Tiro Top-Down", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Metaphor Re: Fantazio", genero: "JRPG", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Metal Slug", genero: "Run and Gun", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Metal Slug 2", genero: "Run and Gun", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Metal Slug 3", genero: "Run and Gun", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Metal Slug 4", genero: "Run and Gun", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Metal Slug 5", genero: "Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Metal Slug X", genero: "Run and Gun", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Metal Slug XX", genero: "Run and Gun", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Mickey & Minnie Circus Mystery", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Midnight Fight Express", genero: "Beat 'em up", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Mighty No. 9", genero: "Plataforma de Ação / Run and Gun", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Mike Tyson's Punch Out", genero: "Esporte / Boxe", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Minecraft", genero: "Sandbox / Sobrevivência", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Minecraft Dungeons", genero: "RPG de Ação / Dungeon Crawler", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Mortal Kombat", genero: "Luta", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mortal Kombat 1 (PS5)", genero: "Luta", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mortal Kombat 9", genero: "Luta", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Mortal Kombat 11", genero: "Luta", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Mortal Kombat Armageddon", genero: "Luta", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mortal Kombat Shaolin Monks", genero: "Beat 'em up / Ação", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Mortal Kombat XL", genero: "Luta", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Neo Bomberman", genero: "Puzzle / Ação", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Neon White", genero: "FPS / Plataforma / Cartas", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Ninja Baseball Batman", genero: "Beat 'em up", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Ninja Gaiden [NES]", genero: "Plataforma de Ação", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Ninja Gaiden II [NES]", genero: "Plataforma de Ação", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Ninja Gaiden Ragebound", genero: "Plataforma de Ação", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Nobody Saves The World", genero: "RPG de Ação", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Otherworld Legends", genero: "Roguelike / Ação", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Persona 3 FES", genero: "JRPG / Social Sim", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Persona 3 Reload", genero: "JRPG / Social Sim", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Persona 4 Golden", genero: "JRPG / Social Sim", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Persona 5", genero: "JRPG / Social Sim", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Persona 5 Royal", genero: "JRPG / Social Sim", qualidade: 11, dificuldade: 0, comentario: null },
  { nome: "Persona 5 Strikers", genero: "Musou / RPG de Ação", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Pixel Gun 3D", genero: "FPS / Multiplayer", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Plants vs Zombies", genero: "Tower Defense", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Plants vs Zombies 2", genero: "Tower Defense", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Plants vs Zombies BFN", genero: "Tiro em Terceira Pessoa / Hero Shooter", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Plants vs Zombies GW2", genero: "Tiro em Terceira Pessoa / Hero Shooter", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Plants vs Zombies Heroes", genero: "Estratégia / Cartas", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Power Rangers Super Legends", genero: "Ação / Beat 'em up", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Prince of Persia: The Lost Crown", genero: "Metroidvania / Ação", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Probotector", genero: "Run and Gun", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Raiden", genero: "Shoot 'em up Vertical", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Raiden 2", genero: "Shoot 'em up Vertical", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Raiden DX", genero: "Shoot 'em up Vertical", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Raiden Fighters 2 Operation Hell Dive", genero: "Shoot 'em up Vertical", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Rayman Legends", genero: "Plataforma 2D", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Red Dead Redemption 2", genero: "Ação / Aventura / Mundo Aberto", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Resident Evil 2 Remake", genero: "Survival Horror", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Run Saber", genero: "Plataforma de Ação", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Saturn Bomberman", genero: "Puzzle / Ação", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Sekiro", genero: "Ação / Soulslike", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Shadow Generations", genero: "Plataforma 3D", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Shadow of the Colossus", genero: "Ação / Aventura", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Sonic Colors", genero: "Plataforma 3D", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Sonic Frontiers", genero: "Plataforma 3D / Mundo Aberto", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Sonic Forces", genero: "Plataforma 3D", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Sonic Generations", genero: "Plataforma 2D / Plataforma 3D", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Sonic Mania", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Sonic Riders", genero: "Corrida Arcade", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Sonic The Hedgehog", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Sonic Unleashed", genero: "Plataforma 3D / Ação", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Soul Knight", genero: "Roguelike / Ação", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Spider-Man Friend or Foe", genero: "Ação / Aventura", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Spider-Man PS4", genero: "Ação / Aventura / Mundo Aberto", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Spider-Man Miles Morales", genero: "Ação / Aventura / Mundo Aberto", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Splatter House Wanpaku Graffiti", genero: "Beat 'em up / Plataforma", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Sunset Riders", genero: "Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Star Wars Jedi Fallen Order", genero: "Ação / Aventura / Soulslike", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Star Wars Battlefront 2", genero: "FPS / Tiro em Terceira Pessoa", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Stray", genero: "Aventura / Puzzle", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Streets of Rage 4", genero: "Beat 'em up", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Super Bomberman 1", genero: "Puzzle / Ação", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Super Bomberman 2", genero: "Puzzle / Ação", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Super Bomberman 3", genero: "Puzzle / Ação", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "Super Bomberman 4", genero: "Puzzle / Ação", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Super Bomberman 5", genero: "Puzzle / Ação", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Super Bomberman R", genero: "Puzzle / Ação", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Super C", genero: "Run and Gun", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Super Castlevania IV", genero: "Plataforma de Ação", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Super Mario Bros", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Super Mario Bros 2 [USA]", genero: "Plataforma 2D", qualidade: 2, dificuldade: 0, comentario: null },
  { nome: "Super Mario Bros The Lost Levels", genero: "Plataforma 2D", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "Super Mario Land", genero: "Plataforma 2D", qualidade: 5, dificuldade: 0, comentario: null },
  { nome: "Super Mario Odyssey", genero: "Plataforma 3D", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Super Mario World", genero: "Plataforma 2D", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Super Mario World 2 Yoshi's Island", genero: "Plataforma 2D", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "Super Smash Bros Ultimate", genero: "Luta / Plataforma", qualidade: 10, dificuldade: 0, comentario: null },
  { nome: "Super Smash Flash 2", genero: "Luta / Plataforma", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Super Punch Out", genero: "Esporte / Boxe", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Teeny Titans", genero: "RPG / Estratégia", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Teeny Titans 2", genero: "RPG / Estratégia", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "The King of Dragons [ARCADE]", genero: "Beat 'em up / Fantasia", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "The Messenger", genero: "Plataforma de Ação / Metroidvania", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Titan Souls", genero: "Boss Rush / Ação", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "TMNT Shredder Revenge", genero: "Beat 'em up", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "TMNT Splintered Fate", genero: "Roguelike / Ação", qualidade: 6, dificuldade: 0, comentario: null },
  { nome: "TMNT Turtles in Time [ARCADE]", genero: "Beat 'em up", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Turbo Force", genero: "Shoot 'em up", qualidade: 4, dificuldade: 0, comentario: null },
  { nome: "ULTRAKILL", genero: "FPS / Arena Shooter", qualidade: 11, dificuldade: 0, comentario: null },
  { nome: "Uncharted", genero: "Ação / Aventura", qualidade: 7, dificuldade: 0, comentario: null },
  { nome: "Uncharted 2", genero: "Ação / Aventura", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Undertale", genero: "RPG / Bullet Hell", qualidade: 9, dificuldade: 0, comentario: null },
  { nome: "Vice: Project Doom", genero: "Plataforma de Ação", qualidade: 8, dificuldade: 0, comentario: null },
  { nome: "X-Men [Arcade]", genero: "Beat 'em up", qualidade: 5, dificuldade: 0, comentario: null }
];

const db = new sqlite3.Database(dbPath, (error) => {
  if (error) {
    console.error("Erro ao conectar no banco:", error.message);
    process.exit(1);
  }
});

for (const jogo of jogos) {
  const nomeValido = typeof jogo.nome === "string" && jogo.nome.trim() !== "";
  const generoValido = typeof jogo.genero === "string" && jogo.genero.trim() !== "";
  const notaValida = Number.isInteger(jogo.qualidade) && jogo.qualidade >= 0 && jogo.qualidade <= 11;

  if (!nomeValido || !generoValido || !notaValida || jogo.dificuldade !== 0 || jogo.comentario !== null) {
    console.error("Registro inválido:", jogo);
    db.close();
    process.exit(1);
  }
}

db.serialize(() => {
  db.run("BEGIN TRANSACTION");

  const stmt = db.prepare(`
    INSERT INTO jogos (nome, genero, qualidade, dificuldade, comentario)
    VALUES (?, ?, ?, ?, ?)
  `);

  let hasError = false;

  for (const jogo of jogos) {
    stmt.run(
      jogo.nome,
      jogo.genero,
      jogo.qualidade,
      jogo.dificuldade,
      jogo.comentario,
      (error) => {
        if (error) {
          hasError = true;
          console.error(`Erro ao inserir "${jogo.nome}":`, error.message);
        }
      }
    );
  }

  stmt.finalize((error) => {
    if (error) {
      hasError = true;
      console.error("Erro ao finalizar inserções:", error.message);
    }

    if (hasError) {
      db.run("ROLLBACK", () => {
        db.close(() => process.exit(1));
      });
      return;
    }

    db.run("COMMIT", (commitError) => {
      if (commitError) {
        console.error("Erro ao confirmar transação:", commitError.message);
        db.close(() => process.exit(1));
        return;
      }

      console.log(`${jogos.length} jogos inseridos com sucesso.`);
      db.close();
    });
  });
});
