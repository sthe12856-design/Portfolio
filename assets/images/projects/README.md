# Project thumbnails

One folder per project: `assets/images/projects/<project-slug>/`.

- Name the main picture `thumbnail.webp` (or `.jpg`), 16:9, about 1280x720, **under 200 KB**.
- In `data/projects.js` set, for example:
  `thumbnail: "assets/images/projects/mzansibuilds/thumbnail.webp"`
- Use dummy data only. Blur names, numbers, emails, logos and URLs before saving the file here.
  Never commit an unblurred original: git keeps it in history even after you delete it.
