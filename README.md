# Zixu Gao · Academic Homepage

A React and Vite personal website based on [Anleeno Academic](https://github.com/Anleeno/anleeno-academic). See [LICENSE](LICENSE) and [CONTENT-LICENSE.md](CONTENT-LICENSE.md) for the upstream code and content terms.

## Local development

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Edit [site.json](config/site.json) for site metadata, [hero.json](config/hero.json) for your profile and links, and [about.json](config/about.json) for your bio. To add a profile photo, place it in `src/assets/` and set `profileImage` in `hero.json` to its `assets/...` path.

News, publications, experience, and projects appear when their configuration lists contain entries. Education and awards also require `enabled: true`. See the [configuration guide](config/README.md).

## GitHub Pages

In the repository's **Settings → Pages**, select **GitHub Actions** as the source. The included workflow validates and builds the site from `main` and deploys `dist/` to GitHub Pages. Vite uses relative asset URLs for both project and root sites.

```sh
npm test
npm run build
```
