# Personal website

A minimalist, multi-page portfolio built with Astro and plain CSS.

- **Development** — Use Node.js 24. Run `npm ci` and `npm run dev`, then open the printed URL.
- **Content** — Edit public Markdown in `src/content/` and `src/pages/`. For CV updates over SSH, set `cv_repo`, `cv_ref` and `cv_path` in the ignored root `config.yaml`. Keep the source CV private.
- **After Hours** — Edit [the interests file](src/content/after-hours.ts). Set a film or series’ `approved` flag to `true` to include its poster at build time. Paste Spotify playlist share URLs into `playlist` or leave them empty.
- **Artwork** — Keep [TMDB](https://developer.themoviedb.org/docs/faq), [RAWG](https://rawg.io/tos_api) and photo attributions in the After Hours Credits section. Check the licence before commercial reuse.
- **CV** — Compile a temporary copy of the configured LaTeX file outside this repository with `pdflatex` twice. Use the website’s public contact details, check the rendered pages and links, and commit only the finished `public/cv.pdf`.
- **Verification** — Run `npm run build` and `npm run preview`. Check the site against the [requirements](spec/requirements.md).
- **Deployment** — Select GitHub Actions under Settings → Pages. Successful builds on `main` deploy to [naderkb.com](https://naderkb.com/). GitHub Free requires a public website repository.
- **Domain** — Serve the site at the domain root. [Verify ownership](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) and set `naderkb.com` in the repository’s Pages settings before [pointing DNS to GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
- **Contributing** — Start with the [requirements](spec/requirements.md) and [agent guide](AGENTS.md).
