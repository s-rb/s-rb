# Resume data: single source of truth

Everything about my resume lives here. Both websites and the CV PDF are
generated from this repository:

| Consumer | URL | How it gets the data |
| --- | --- | --- |
| Jekyll site | https://site.surkoff.com | GitHub Actions syncs `_data` and `assets/images` on every build |
| React site | https://surkoff.com | `npm run fetch-data` pulls the same files into `src/data` |
| CV PDF | `/cv/Roman_Surkov_CV.pdf` | committed here, downloaded by both sites |

## Layout

| Path | Purpose |
| --- | --- |
| `_data/cv_data.yml` | Resume: summary, achievements, experience, education, certifications |
| `_data/projects.yml` | Projects with `links[]`, screenshots referenced from `assets/images/projects` |
| `_data/tech-stack.yml` | Tech stack groups: `primary`, `secondary`, `hobby`; icons from `assets/images/icons` |
| `_data/rus/*.yml` | Russian translations, same structure as the English files |
| `assets/images/icons/*.svg` | Flat icons used by `tech-stack.yml` |
| `assets/images/projects/*.png` | Original screenshots, the source of truth |
| `assets/images/projects/*.webp` | Generated from the PNG, this is what both sites actually serve |
| `cv/Roman_Surkov_CV.pdf` | The published CV, one file for all consumers |

## Rules

- **Edit only here.** Never edit `_data` or `assets/images` in the site
  repositories, they are overwritten on every build.
- Icons and screenshots are resolved from the YAML files, so adding an entry is
  enough to publish it. Keep the file name identical to the `icon` / `image`
  value.
- Keep the PDF name `cv/Roman_Surkov_CV.pdf`. Renaming it breaks both sites.
- Russian files in `_data/rus` mirror the English structure. They are not used by
  the UI yet, but are kept in sync so a Russian flow can be added later.

## Screenshots: how they are stored and compressed

Project screenshots are stored twice: the original PNG and a generated WebP.

- `*.png` is the master copy. Replace or add it when the screenshot changes,
  keep the file name equal to the `image` value in `_data/projects.yml`.
- `*.webp` is generated, never edited by hand. Both sites serve it, falling back
  to the PNG when the browser does not support WebP.

Generate the WebP files after adding or changing any PNG:

```bash
brew install webp        # once, provides cwebp
node scripts/prepare-images.mjs
```

The script converts every PNG next to it at quality 90 and prints the saving.
Quality 90 is chosen on purpose: these are screenshots with text, and lower
values blur small letters. To change the quality:

```bash
WEBP_QUALITY=85 node scripts/prepare-images.mjs
```

Measured on the current set: 16 screenshots went from 2.9 MB to 0.7 MB, about
76% smaller, with no visible difference at card size.

Why both files are committed:

- the PNG keeps the originals recoverable and works as a fallback;
- the WebP is what the server sends, so no conversion happens on the site build.

The links in `_data/projects.yml` always point at the `.png`. Both sites derive
the `.webp` path from it, so nothing in the YAML needs to change when a WebP is
added.

## Icons

`assets/images/icons/*.svg` are flat, single-file icons referenced by `icon` in
`_data/tech-stack.yml`. They are downloaded once by the site build and served
from the site itself, so there are no requests to GitHub at runtime.

## How consumers pull the data

Both sites use only `raw.githubusercontent.com`, never `api.github.com`, so there
is no API rate limit and no token is required:

```
https://raw.githubusercontent.com/s-rb/s-rb/main/_data/cv_data.yml
https://raw.githubusercontent.com/s-rb/s-rb/main/assets/images/icons/<name>.svg
https://raw.githubusercontent.com/s-rb/s-rb/main/cv/Roman_Surkov_CV.pdf
```

## How the PDF is generated

`.github/workflows/generate-cv.yml` runs on every change to `_data/**` or
`assets/images/**`, and on demand:

1. downloads `s-rb/site` as a tarball from `codeload.github.com` (no token,
   no API rate limit);
2. replaces its `_data` and `assets/images` with the content of this repository;
3. builds the Jekyll site and prints `/cv` to A4 with Playwright;
4. commits the result to `cv/Roman_Surkov_CV.pdf` with `[skip ci]`.

Both sites then publish that single file, so the PDF can never diverge from the
data.

Open tasks are tracked in [TODO.md](TODO.md).
