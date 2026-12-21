---
layout: default
title: Home
---

<div class="hero" markdown="0">
  <h1>browjure</h1>
  <p>A browser as a display for a Clojure REPL.</p>
</div>

## The gap this fills

A Clojure notebook regenerates a page: you change a form, the tool re-runs what it must and produces a new document. That is the right shape for a report, and the wrong shape for a map you are turning while you think. Every regeneration throws away where you had panned to, what tiles had loaded, and the selection you were holding.

Browjure keeps one page open instead. It starts a web server in your REPL's JVM, opens a browser at it, and lets you send a function to that page and have it render. What crosses the wire is the form you wrote and the values you choose to push at it, so a dataset is reduced where your own namespaces are and only the result is drawn. A redraw keeps the viewport, because the scene is updated rather than rebuilt.

## How it works

```clojure
(require '[org.browjure.server :refer [init launch!]]
         '[org.browjure.deck.plugin :as deck])

(def ctx (init {:plugins {:deck deck/plugin}}))
(launch! ctx)
```

`init` compiles the plugins' ClojureScript, starts an HTTP server with a websocket channel, and registers each plugin's macros. `launch!` opens the browser. From then on the page is a display you draw into from the REPL.

A form travels as source and is evaluated in the browser by [sci](https://github.com/babashka/sci), against the names each plugin registers. Browjure checks a form for symbols the page cannot resolve before it sends it, so a mistake is an error at the REPL rather than silence in a console.

Browjure also reads the [Kindly](https://github.com/scicloj/kindly) annotation vocabulary, so a value that says what it is renders without naming browjure, and the same value renders in [Clay](https://scicloj.github.io/clay/) too.

## The components

Each is a separate library that registers itself into the one above. Add the coordinate for the ones you want.

**[browjure](https://github.com/browjure/browjure).** The server, the browser-side base application and the interpreter registry every plugin registers into.

**[sablono](https://github.com/browjure/browjure-sablono).** The hiccup renderer. Loaded by every `init`, so it is the least optional of these.

**[deck](https://github.com/browjure/browjure-deck).** [deck.gl](https://deck.gl) layers for geospatial scenes, driven through deck's own class so a redraw keeps the camera.

**[vega](https://github.com/browjure/browjure-vega).** [Vega and Vega-Lite](https://vega.github.io/vega-lite/), with layer constructors generated from the Vega-Lite schema.

**[material-ui](https://github.com/browjure/browjure-material-ui).** Material-UI controls, for a page that needs to be driven as well as read.

**[codemirror](https://github.com/browjure/browjure-codemirror).** A code editor component.

**[luma](https://github.com/browjure/browjure-luma).** [luma.gl](https://luma.gl), the WebGL engine a custom layer would be written against.

**[d3](https://github.com/browjure/browjure-d3).** [D3](https://d3js.org) for everything the others do not cover.

No npm. Every JavaScript dependency is declared with a global and a URL and loaded from a CDN, so a project using these installs nothing and needs no `yarn`.

## See it

**[A recorded walkthrough](/demo/)** is browjure documenting itself: a session that sets up a context, sends a form, and ends with a deck.gl map over the San Francisco peninsula driven by Material-UI sliders, with the code for each step shown beside it.

Nothing is running behind that page. It is the session's own wire traffic, replayed through the same handler the websocket uses, which is why it works with no JVM and why it can be served as a static site at all. **It was recorded in 2021** and the API it shows has moved on since.

## Status

Pre-1.0 and in active revision. Source is at [github.com/browjure](https://github.com/browjure).
