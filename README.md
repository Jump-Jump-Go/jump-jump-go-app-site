# jump-jump-go.app

The download page for **Jump Jump Go** (iPhone & iPad, Android, Mac, Windows, and the web version), served by GitHub Pages from `main` at **https://jump-jump-go.app/** (`CNAME`).

Plain static files, no build step: `index.html`, `style.css`, `app.js` (highlights the visitor's platform) and `assets/`. Until the apps are released, every download button says *Coming soon*; replace each `<span class="btn">` with a link to the store page or download when it exists.

The general site about the game is https://jump-jump-go.com/.

## Everything game-related comes from core

`jump-jump-go-core` is the single source of the game's images and text. This site takes its icons and screenshots from it, as listed in `core-sync.json`, and `tools/sync_from_core.py` rebuilds them. **Don't edit those files by hand: change them in core.**

The **Sync from core** workflow runs the script and commits any change to `main` when core changes (core's "Notify consumers" workflow sends `core-updated`), once a day, and from its Run workflow button. It needs the `CORE_READ_TOKEN` secret (Contents: read on core). To run it locally: `python3 tools/sync_from_core.py <path to core>` (needs Pillow).
