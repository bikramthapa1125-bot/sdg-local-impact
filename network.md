# NETWORK.md: Unit 1 analysis of my live site

**Live URL:** https://bikramthapa1125-bot.github.io/sdg-local-impact/

I did this analysis on my live GitHub Pages site (not on localhost) using Chrome DevTools, in the Network tab.

## 1. The page request

- **Request URL:** `https://bikramthapa1125-bot.github.io/sdg-local-impact/`
- **Method:** GET
- **Status code:** 200 OK

GET means my browser asked the server to send me the page. A status of 200 means the request worked and the server sent the HTML back.

![Page request](images/network-page.png)

## 2. The data.json request

- **Request URL:** `https://bikramthapa1125-bot.github.io/sdg-local-impact/data.json`
- **Method:** GET
- **Status code:** 200 OK

After the page loaded, my JavaScript (`fetch("data.json")`) made a second request for the file with my 15 health places. A 200 means the file was found and sent, which is why the cards appear on the page. DevTools shows this request as type `fetch`, started from `script.js`.

![data.json request](images/network-data.png)

## 3. Response headers (three or more)

These headers are from the response to the `data.json` request.

| Header | Value I saw | What it means |
|--------|-------------|---------------|
| `Cache-Control` | `max-age=600` | Tells the browser how long it may keep a saved copy of the file without asking the server again. `max-age=600` means 600 seconds, which is 10 minutes. |
| `ETag` | `W/"6b27a466-10a1"` | An ID for the current version of the file. Next time, the browser sends this ID back and asks "has the file changed?". If not, the server replies 304 Not Modified. The `W/` means it is a "weak" ETag, which says the content is equivalent. |
| `Content-Type` | `application/json; charset=utf-8` | Tells the browser what kind of file it received, so it knows how to read it. Here it says the file is JSON text encoded in UTF-8, so `fetch()` can turn it into JavaScript objects with `response.json()`. |
| `Content-Encoding` | `gzip` | The server compressed the file before sending it. `Content-Length: 741` is the compressed size in bytes. The browser unzips it automatically, so the download is smaller and faster. |
| `Access-Control-Allow-Origin` | `*` | This is a CORS header. The `*` means any website's JavaScript is allowed to read this file. GitHub Pages sends it because the site is public. |

![Response headers of data.json](images/network-headers.png)

Also visible in the General section: **Referrer Policy: `strict-origin-when-cross-origin`**. This controls how much of my page address the browser shares when a request goes to another site.

## 4. Second load (caching)

I reloaded the page and looked at the Status and Size columns:

| File | Status | Size column | Time |
|------|--------|-------------|------|
| `sdg-local-impact/` (the page) | **304** | 0.1 kB | 51 ms |
| `style.css` | 200 | (memory cache) | 1 ms |
| `script.js` | 200 | (memory cache) | 0 ms |
| `data.json` | 200 | (disk cache) | 6 ms |

This happens because the browser keeps a saved copy of files it already downloaded.

- For the **page**, the browser asked the server whether the file had changed. The server answered **304 Not Modified**, which means "your saved copy is still good". Only the small headers were transferred (0.1 kB), not the whole page again.
- For **`style.css`** and **`script.js`**, the browser did not ask the server at all. It reused the copy kept in **memory cache**, which took about 0 to 1 ms.
- For **`data.json`**, the browser reused the copy saved on disk (**disk cache**) in 6 ms.

The result is that the page loads faster and uses much less data on the second visit.

The `data.json` headers in section 3 explain this behaviour. `Cache-Control: max-age=600` lets the browser reuse its saved copy for 10 minutes without contacting the server, which is why `data.json` came from the disk cache. The `ETag` is what the browser uses to ask the server "has this changed?", and a "no" is the 304 response.

![Second load](images/network-second-load.png)

## 5. Anatomy of my page URL

`https://bikramthapa1125-bot.github.io/sdg-local-impact/`

- **Scheme:** `https`. This is the protocol. HTTPS means the connection is encrypted, so no one can read or change the data on the way.
- **Host:** `bikramthapa1125-bot.github.io`. This is the name of the server. GitHub Pages gives every user a `github.io` address.
- **Path:** `/sdg-local-impact/`. This says which resource I want on that server. It is my repository name, and the server returns `index.html` from that folder.

## 6. DNS result

I ran this command in the terminal:

```
nslookup bikramthapa1125-bot.github.io
```

Result (screenshot of my terminal):

![nslookup result](images/dns-nslookup.png)

The command returned these IP addresses for my `github.io` host:

- `185.199.111.153`
- `185.199.110.153`
- `185.199.109.153`

DNS (Domain Name System) is like a phone book for the internet. Computers connect using IP addresses, not names, so DNS turns my `github.io` name into the IP address of the server. There are several addresses because GitHub serves the site from more than one server. In DevTools, the **Remote Address** for my page was `185.199.109.153:443`, which is one of the addresses in this list, and port 443 is the standard port for HTTPS.

## 7. Static or dynamic?

My site is **static**. The server sends the same ready-made files (`index.html`, `style.css`, `script.js`, `data.json`) to everyone. There is no server-side code and no database on the server. The page changes only in the browser: JavaScript reads `data.json` and builds the cards, and favourites and added places are saved in the browser's `localStorage`, not on the server.

## 8. From typing the URL to seeing the page

1. I type the URL and press Enter. The browser first checks whether it already has a saved copy (its cache).
2. The browser asks DNS to turn `bikramthapa1125-bot.github.io` into an IP address.
3. The browser opens a connection to that server, and because the scheme is `https`, it sets up an encrypted connection first (TLS).
4. The browser sends an HTTP GET request for `/sdg-local-impact/`.
5. GitHub's server replies with status 200 and the `index.html` file.
6. The browser reads the HTML from top to bottom. When it finds the links to `style.css` and `script.js`, it sends more requests for those files.
7. The browser applies the CSS and draws the page.
8. `script.js` runs. It uses `fetch()` to request `data.json`, and then builds a card for each place and shows them on the page.
