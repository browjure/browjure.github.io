# browjure.org

The landing page and recorded demo for [browjure](https://github.com/browjure/browjure), served by GitHub Pages at [browjure.org](https://browjure.org).

- `index.md` and `_layouts/` are the landing page, built by Jekyll.
- `demo/` is a recorded browjure session: `index.html` loads three compiled bundles and replays `command-*.json` through the same handler the websocket uses, so it needs no JVM. It was recorded in 2021 and is generated output, committed because GitHub Pages serves files rather than building ClojureScript.
