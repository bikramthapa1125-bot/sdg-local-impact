# Health Places Near Me (SDG 3 Local Impact Site)

Assignment 1, Web Technology (BIT60124), Phoenix College of Management.

**Live site:** https://bikramthapa1125-bot.github.io/sdg-local-impact/
**Repository:** https://github.com/bikramthapa1125-bot/sdg-local-impact.git
## The SDG

SDG 3: Good Health and Well-being.

## The local problem

[2 to 4 sentences in your own words: what problem did you notice in your area?]

## Who it helps

[Who will use this page? For example: new students at the college, elderly neighbours, people who need a pharmacy on a Saturday.]

## Features

- Loads [N] real records from `data.json` with `fetch()`
- Live search (case insensitive) by name, type, area or hours
- Filter by type of place, working together with the search
- Sort by distance, nearest or farthest first
- Summary panel (built with `reduce`) that updates with the search and filter
- Favourites saved in `localStorage`
- "Report a place" form with JavaScript validation; new places are saved in `localStorage`
- Friendly messages when nothing matches and when `data.json` cannot load
- Responsive (360 px phone and 1280 px laptop), keyboard friendly, Lighthouse Accessibility [SCORE]

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `style.css` | Styles (Flexbox, Grid, CSS variables, media queries) |
| `script.js` | All behaviour |
| `data.json` | My collected data |
| `sources.md` | Where each record came from |
| `NETWORK.md` | Unit 1 analysis of the live site |
| `AI_LOG.md` | How I used AI |
| `lighthouse.png` | Lighthouse report of the live site |

## Run it locally

`fetch()` does not work when you double click `index.html`. Open the folder in VS Code and use the **Live Server** extension, or just open the live link above.
