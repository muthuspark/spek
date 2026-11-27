# spec-reader

Open a local web viewer for an OpenSpec project without installing Spek globally.

```bash
npx spec-reader --port 5173
```

This downloads and runs Spek without a global install or adding it to your project. Run it from a directory containing `openspec/`; Spek opens that project at http://127.0.0.1:5173. If you start it elsewhere, choose a project in the UI.

Use `--port` to choose another local port:

```bash
npx spec-reader --port 8080
```

Then open http://127.0.0.1:8080.

If npm cannot resolve the package using its configured registry, use the npm registry explicitly:

```bash
npx --registry=https://registry.npmjs.org --yes spec-reader@1.9.3 --port 5173
```

Pass `--no-open` to print the local URL without opening a browser. Press Ctrl+C to stop Spek.

Requires Node.js 20 or later.
