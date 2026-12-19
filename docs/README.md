# ArgusQuery user docs

The user documentation site (VitePress · Korean and English), published to
GitHub Pages (https://sizzlei.github.io/argusQuery-app/) by
`.github/workflows/docs.yml`.

```sh
cd docs
npm ci
npm run dev      # local preview
npm run build    # what CI builds
```

The pages under `ko/` and `en/` are copied from the documentation drafts with
`sync.mjs` — edit the drafts and sync again rather than editing pages here, or
the two drift apart:

```sh
node sync.mjs <drafts folder>                 # copies ko/ and en/
node sync.mjs <drafts folder> --hold a.md     # leaves a page out (not public yet)
```

The sync removes `<!-- 검토 메모 … -->` review notes, keeps screenshot
placeholders as comments, and writes the held pages to `.vitepress/held.json`
so links to them don't fail the build.
