# fjagugar.github.io

Personal presentation page of Javier Aguadero, written in plain HTML, CSS and
JavaScript with the Cielo design system. No build step.

```
site/
  index.html      English (default)
  es/index.html   Spanish
  css/            Cielo tokens and components, plus page styles
  js/main.js      Theme toggle and language preference
  img/            Portrait and favicon
```

## Run locally

```sh
docker compose up -d
```

Then open http://localhost:8090 (set `WEB_PORT` to use another port). Stop it with `docker compose down`.

Files are mounted read-only into the container, so edits under `site/` show up
on reload.

## Publishing

Every push to `master` runs `.github/workflows/pages.yml`, which publishes the
contents of `site/` to GitHub Pages (https://fjagugar.github.io). The repo's
Pages source must be set to **GitHub Actions** (Settings → Pages). The workflow
can also be run by hand from the Actions tab.
