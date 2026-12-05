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
| `assets/images/projects/*.png` | Screenshots used by `projects.yml` |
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

## How consumers pull the data

Both sites use only `raw.githubusercontent.com`, never `api.github.com`, so there
is no API rate limit and no token is required:

```
https://raw.githubusercontent.com/s-rb/s-rb/main/_data/cv_data.yml
https://raw.githubusercontent.com/s-rb/s-rb/main/assets/images/icons/<name>.svg
https://raw.githubusercontent.com/s-rb/s-rb/main/cv/Roman_Surkov_CV.pdf
```

## TODO

- Generate `cv/Roman_Surkov_CV.pdf` automatically from the data instead of
  committing a manually printed file.
- Trigger both site builds from a `push` here via `repository_dispatch`.
- Wire the Russian data in `_data/rus` into a language switch.
