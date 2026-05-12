# HDAN Films

Portfolio site for **Hamdan Ali** — cinematographer and director. Selected works in narrative, music video, and travel.

Live catalogue: [vimeo.com/hdanfilms](https://vimeo.com/hdanfilms)

## Structure

```
HDAN/
├── site/              # The static portfolio (deployed)
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── catalog.js     # Video catalogue (titles, durations, credits)
│   └── thumbs/        # Vimeo thumbnails
├── data/
│   └── catalog.json   # Raw Vimeo catalogue (source of truth)
├── videos/            # Local MP4 backups — gitignored (≈416 MB)
└── .claude/
    └── launch.json    # Local dev server config
```

## Local development

```bash
python3 -m http.server 5180 --directory site
# then open http://localhost:5180
```

## Updating the catalogue

The site pulls metadata from `site/catalog.js`. To refresh from Vimeo:

```bash
yt-dlp --flat-playlist --dump-json https://vimeo.com/hdanfilms > data/playlist.json
# update site/catalog.js by hand with any new titles / credits
```

Thumbnails are fetched from Vimeo's public oEmbed API and stored in `site/thumbs/<id>.jpg`.

## Deployment

The `site/` folder is published to GitHub Pages via `.github/workflows/pages.yml` on every push to `main`.

## Credits

Site by Claude · Films by Hamdan Ali
