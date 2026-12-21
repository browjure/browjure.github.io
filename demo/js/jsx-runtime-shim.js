/* browjure: react/jsx-runtime over the UMD React global.
 *
 * WHY THIS EXISTS. helix requires ["react/jsx-runtime" :as jsx-runtime] for
 * jsx and jsxs, and no UMD build of that module exists anywhere: React 19
 * publishes no UMD at all, and the community umd-react rebuild ships only
 * react and react-dom. The React global carries Fragment and createElement
 * and nothing else of the runtime.
 *
 * This is the classic transform expressed over createElement, which is what
 * the automatic runtime compiles to: children come out of props, a key
 * passed separately wins, and the rest are props. It is browjure's own code
 * served from browjure's own jar, so no third party is added by it.
 */
(function (React) {
  if (!React) {
    throw new Error("browjure: jsx-runtime shim loaded before React; check script order");
  }
  function jsx(type, config, maybeKey) {
    var props = {};
    for (var k in config) {
      if (Object.prototype.hasOwnProperty.call(config, k) && k !== "children") {
        props[k] = config[k];
      }
    }
    if (maybeKey !== undefined) { props.key = maybeKey; }
    var children = config ? config.children : undefined;
    if (children === undefined) { return React.createElement(type, props); }
    if (Array.isArray(children)) {
      return React.createElement.apply(null, [type, props].concat(children));
    }
    return React.createElement(type, props, children);
  }
  window.ReactJSXRuntime = { jsx: jsx, jsxs: jsx, Fragment: React.Fragment };
})(window.React);
