# jorshuare.github.io

Personal research portfolio of Joshua Ogunlade. Plain HTML, CSS and JavaScript: no build step, no framework.
GitHub Pages serves it at **https://jorshuare.github.io/** once this folder is pushed to a repo named exactly `jorshuare.github.io`.

## Files

```
index.html               all page content (Home, Recent news, Projects, Competitions, Journey, Gallery, Contact)
assets/css/style.css     look and layout
assets/js/main.js        menu, section highlighting, theme switch, gallery and lightbox
assets/js/gallery.js     list of gallery photos  <-- edit this to add photos
assets/img/              profile photo and project/publication figures
assets/gallery/          gallery photos
assets/docs/             PDFs (project report; add Joshua_Ogunlade_CV.pdf and a CV link later)
```

## Common edits

- **Placeholders:** everything wrapped in `<mark class="todo">…</mark>` in `index.html` is a placeholder. Replace the text and remove the `<mark>` tags. The two video links are still placeholders.
- **CV:** copy the PDF to `assets/docs/Joshua_Ogunlade_CV.pdf`, then add `<a href="assets/docs/Joshua_Ogunlade_CV.pdf" aria-label="CV" title="CV"><svg class="ic"><use href="#i-file"/></svg></a>` to the `.reach` icons in Home and a `CV` link to the footer.
- **News:** add a new `<li>` at the top of the list in the Recent news section (date, then one sentence). Keep about 6–8 items.
- **Gallery photo:** copy the image into `assets/gallery/` and add a line to `assets/js/gallery.js`, for example
  `{ src: "assets/gallery/field-test.jpg", caption: "Field test, November 2026" },`
- **Project figure or GIF:** put it in `assets/img/` and change the `<img src>` in that entry. Thumbnails show at about 180 px wide, so pick a figure that still reads small. Keep GIFs short (5–10 s, under ~5 MB).
- **Videos:** upload to YouTube (unlisted is fine) and link the "Video" button to it. Do not commit large video files (GitHub blocks files over 100 MB).
- **Tools line:** the small grey line under each project (`<p class="tools">`) lists the tools used, separated by ` · `. Tools were taken from each repo's README; check them.
- **Journey:** each row is a `<div class="tl">` with three children; put the content in the first `<div>` to sit left of the line, or in the last `<div>` to sit right of it (alternate them).
- **A new project:** copy one `<article class="entry">…</article>` block (drop the authors and venue lines if it is not a paper) in `index.html` and edit it.

## Preview locally

```
cd ~/jorshuare.github.io && python3 -m http.server 8000
```
then open http://localhost:8000
