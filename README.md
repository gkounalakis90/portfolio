# Portfolio

A modern, minimal portfolio website for showcasing photography and videography.

## Structure

- `index.html` — Single-page layout (hero, photo grid, motion reels, about, contact)
- `styles.css` — Minimal design system, smooth transitions, responsive grid
- `script.js` — Scroll reveals, filters, lightbox, custom cursor

## Sections

- **Hero** — Animated line-reveal title and CTAs
- **Work** — Filterable masonry-style photo grid with click-to-open lightbox
- **Motion** — Video thumbnails that open external links (Vimeo/YouTube) in a new tab
- **About** — Bio, stats
- **Contact** — Email and social links

## Customizing

### Photos
Replace the `<img src="...">` URLs inside `.card` elements with your own images
(local paths like `assets/photo-01.jpg` also work). Set `data-cat` to one of:
`portrait`, `landscape`, `street`, `studio` — or add your own filter button.

### Videos
Each `.reel` is a link. Edit the `href` on each `<a class="reel">` to point at
the hosted video (Vimeo, YouTube, etc.) and swap the `<img>` thumbnail.

### Colors
Edit the CSS variables at the top of `styles.css` (`--bg`, `--ink`, `--accent`).

## Local preview

Any static server works, e.g.:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
