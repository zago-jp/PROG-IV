# Calendário Semanal de Animes

Site em HTML, CSS e JavaScript para calendário semanal com pôster, descrição e link para o MyAnimeList.

## Como abrir
Abra `index.html` no navegador.

## Como baixar pôsteres reais do MyAnimeList/Jikan
Na raiz do projeto, execute:

```bash
node tools/baixar-posters.js
```

O script gera:

- `data/animes.json`: dados enriquecidos com nome oficial, sinopse, link direto e caminho do pôster local.
- `data/relatorio-correspondencias.json`: relatório com a correspondência usada para cada título.
- `assets/posters/*.jpg`: pôsteres reais baixados.

## Observação importante
Alguns nomes da lista original são apelidos, traduções, continuações ainda não cadastradas ou títulos de mangá/novel sem página de anime específica. O relatório mostra quando a correspondência foi incerta.
