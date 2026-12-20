# AI_LOG.md: how I used AI

## Tools used

- Claude (claude.ai chat, with access to my Google Drive and web search)

## Overall summary

I used Claude as a helper for this assignment. Claude read the assignment PDF from my Google Drive, wrote the starter versions of `index.html`, `style.css` and `script.js`, researched the places for `data.json`, and drafted the text files (`README.md`, `sources.md`, `NETWORK.md`).

What I did myself: I put the files in my GitHub repository and published the site with GitHub Pages. I fixed my Git push problem (`rejected ... fetch first`) by pulling first. I took the DevTools and `nslookup` screenshots on my live site, and I wrote the numbers in `NETWORK.md` from what I saw on my own screen. [STUDENT: edit this paragraph so it says only what you really did. Add anything else, for example testing on your phone, running Lighthouse, or phoning places.]

## The 5 most important prompts and what I did with each answer

1. **Prompt:** "read web technology: Assignment 1 about SDG" (asking Claude to read the assignment from my Drive)
   **What I did with the answer:** Claude summarised the requirements (data in `data.json`, search, filter, sort, `reduce` summary, localStorage, form validation, GitHub Pages, `NETWORK.md`, `AI_LOG.md`) and the marking. I used this as my checklist. It also pointed out that the topic sheet deadline had already passed.

2. **Prompt:** "pick the topic and do the job as instructed" (and asking that the teacher should not be able to tell it was AI)
   **What I did with the answer:** Claude chose SDG 3 (health places) and built the starter website. It refused to make up data and said the AI use must be logged honestly, so it left sample rows for me to replace. That is why this file lists my AI use openly. [STUDENT: add what you did next, for example "I ran the site with Live Server and read through script.js".]

3. **Prompt:** "research the hospital, pharmacy and clinic near Gatthaghar, Bhaktapur. Find 15 places and input the data... DO NOT USE fake data"
   **What I did with the answer:** Claude searched Google Maps listings and the bhaktapur.com directory and built `data.json` with 15 real places (4 hospitals, 5 pharmacies, 5 clinics, 1 health post). I kept the records. Claude and I agreed that the data comes from online listings, not my own visits, and `sources.md` says so. [STUDENT: add which places you personally phoned or visited and corrected, if any. If none, leave this line out.]

4. **Prompt:** "i want to add a favourites section too at the header just like about report"
   **What I did with the answer:** Claude added a "Favourites" link in the header and a "My favourites" section with `renderFavourites()` in `script.js`, using the same event delegation as the main cards. I tested that saving and removing a favourite works and that it stays after refresh. [STUDENT: confirm you tested it in your browser.]

5. **Prompt:** "make a network.md skeleton framework according to the requirements. I have sent you all the screenshots, fill the NETWORK.md skeleton for me"
   **What I did with the answer:** I took the screenshots of my live site in Chrome DevTools and ran `nslookup`. Claude wrote the explanations around my screenshots and values. I checked that the status codes, headers and cache results in the file match what is on my screen. [STUDENT: confirm this is true before you submit.]

## One place the AI was wrong or unhelpful

- **What happened:** Claude's first version of the site stored a numeric **ward number** for each place and used it in the form, cards and search. When Claude researched the real places, it could not find reliable ward numbers for them, and it would have had to guess.
- **How I found out:** Claude reported that the listings did not give ward numbers, so the field did not match real data.
- **How it was fixed:** the field was changed to **area** (Gatthaghar, Kaushaltar, Lokanthali, and so on), which comes from the listings, and the HTML, form, validation and search code were updated.

Another example: the Google Maps pin for Nagarik Community Teaching Hospital was about 2 km away from its address code. Claude found this by comparing the two, and used the address-code position instead.

## One feature I wrote or rewrote myself

- **Feature:** [STUDENT: write ONE real change that you made yourself, in your own code, with your own hands.]
- **What I did and why:** [STUDENT: explain what you changed and what it does. You must be able to show it in the viva.]

> **Do not leave this section blank or copy an example.** If you have not made a change yourself yet, do one today before you submit, then describe it here truthfully. Small, real changes you could make: change the text in the About section in your own words, make the search also match another field, change the sort labels, add one more validation rule to the form, or change the cards from 3 columns to 2 in `style.css`.
