# Health Places Near Gatthaghar (SDG 3 Local Impact Site)

Assignment 1, Web Technology (BIT60124), Phoenix College of Management.

**Live site:** https://bikramthapa1125-bot.github.io/sdg-local-impact/
**Repository:** https://github.com/bikramthapa1125-bot/sdg-local-impact

## The SDG

**SDG 3: Good Health and Well-being.** Ensure healthy lives and promote well-being for all at all ages.

## The local problems

Around Gatthaghar in Madhyapur Thimi, Bhaktapur, there are many hospitals, pharmacies and clinics, but the information about them is scattered. Opening hours are spread across map listings and directories, and it is hard to tell quickly which place is open late, which is open on a Saturday, and which is closest. This matters most when someone is ill in the evening or at the weekend and needs to decide where to go.

## Who it helps

- Students and staff at the college and neighbours in Gatthaghar who need a nearby pharmacy or clinic.
- People who need a place that is open on Saturday or late in the evening.
- Anyone new to the area who does not know which health places are close.

## What the page shows

The site lists **15 health places** around Gatthaghar and nearby Kaushaltar, Lokanthali and Shankhadhar Chowk:

| Type | Count |
|------|-------|
| Hospital | 4 |
| Pharmacy | 5 |
| Clinic | 5 |
| Health post | 1 |

Each record has a name, area, type, opening hours, whether it is open on Saturday, distance from Gatthaghar centre in km, the date it was last checked, and its source.

## Features

- Loads all records from `data.json` with `fetch()` and builds the cards with JavaScript
- Live search (case insensitive) by name, type, area or hours
- Filter by type of place, working together with the search
- Sort by distance, nearest or farthest first
- Summary panel built with `reduce` (places shown, open on Saturday, average distance, favourites). It updates whenever the search or filter changes
- Favourites saved in `localStorage`, so they stay after a refresh, with their own "Favourites" section (linked in the header) that lists all saved places
- "Report a place" form with JavaScript validation and error messages next to each field. New places are saved in `localStorage`
- Friendly messages when nothing matches and when `data.json` cannot load
- Responsive layout (checked for 360 px phone and 1280 px laptop widths) using Flexbox and Grid, with CSS variables for colours
- Semantic HTML, labels on all form fields, skip link, keyboard-friendly focus styles

## About the data

The data is real, but it was **compiled from public online listings** (Google Maps listings and the bhaktapur.com directory) on 20 December 2026. It was not collected by visiting every place. Opening hours may change, so please check with a place before you go. `sources.md` explains where each record came from and how distances were calculated (straight-line distance from an approximate centre of Gatthaghar, not road distance).

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure |
| `style.css` | Styles (Flexbox, Grid, CSS variables, media queries) |
| `script.js` | All behaviour |
| `data.json` | The 15 records |
| `sources.md` | Where each record came from |
| `NETWORK.md` | Unit 1 analysis of the live site (with screenshots) |
| `AI_LOG.md` | How I used AI |
| `lighthouse.png` | Lighthouse report of the live site |

## Run it locally

`fetch()` does not work when you double-click `index.html`. Open the folder in VS Code and use the **Live Server** extension, or open the live link above.

## Built with

Plain HTML5, CSS3 and JavaScript (ES6+). No frameworks or libraries. Published with GitHub Pages.