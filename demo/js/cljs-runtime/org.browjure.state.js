import "./cljs_env.js";
import "./cljs.core.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$rxjs$7_8_2.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$rxjs$7_8_2$operators.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.js";
import "./sci.core.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$react_dom$19_2_4$client.js";
import "./helix.core.js";
import "./hx.react.js";
goog.provide('org.browjure.state');
org.browjure.state.registry = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
org.browjure.state.combined_values = (function org$browjure$state$combined_values(ident){
var dataset = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.state.registry),ident);
var controls = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.state.registry),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ident,new cljs.core.Keyword("dataset","controls","dataset/controls",-1981558636)));
var keyz = cljs.core.keys(controls);
var valz = cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"subject","subject",-1411880451),cljs.core.vals(controls));
var deps = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__49629){
var vec__49630 = p__49629;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49630,(0),null);
var vec__49633 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49630,(1),null);
var dataset__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49633,(0),null);
var attribute = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49633,(1),null);
var dep_path = cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("dataset","id","dataset/id",1129473468),dataset__$1], null),(cljs.core.truth_(attribute)?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("dataset","controls","dataset/controls",-1981558636),attribute], null):null),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"subject","subject",-1411880451)], null)], 0));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.state.registry),dep_path)], null);
}),new cljs.core.Keyword("dataset","dependencies","dataset/dependencies",2019679717).cljs$core$IFn$_invoke$arity$1(dataset)));
return shadow.esm.esm_import$esm_https_$$esm_sh$rxjs$7_8_2.combineLatest(cljs.core.to_array(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(valz,cljs.core.vals(deps)))).pipe(shadow.esm.esm_import$esm_https_$$esm_sh$rxjs$7_8_2$operators.map((function (vals){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core.vector,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(keyz,cljs.core.keys(deps)),vals));
})));
});
org.browjure.state.init_leaf = (function org$browjure$state$init_leaf(path,init_val){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.state.registry,cljs.core.assoc_in,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"subject","subject",-1411880451)),(new shadow.esm.esm_import$esm_https_$$esm_sh$rxjs$7_8_2.BehaviorSubject(init_val)));

return console.log("register",cljs.core.deref(org.browjure.state.registry));
});
org.browjure.state.get_or_create_subject = (function org$browjure$state$get_or_create_subject(path,init_value){
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.state.registry),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"subject","subject",-1411880451))))){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.state.registry),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"subject","subject",-1411880451)));
} else {
org.browjure.state.init_leaf(path,init_value);

return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.state.registry),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(path,new cljs.core.Keyword(null,"subject","subject",-1411880451)));
}
});
org.browjure.state.use_path_sub = (function org$browjure$state$use_path_sub(path,init_value){
var subject = org.browjure.state.get_or_create_subject(path,init_value);
var vec__49636 = shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.useState(init_value);
var state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49636,(0),null);
var set_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49636,(1),null);
shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.useEffect((function (){
subject.subscribe(set_state);

return (function (){
return null;
});
}),[init_value]);

return state;
});
org.browjure.state.set_path_value = (function org$browjure$state$set_path_value(path,value){
return org.browjure.state.get_or_create_subject(path,value).next(value);
});
org.browjure.state.use_combined_sub = (function org$browjure$state$use_combined_sub(p__49639){
var map__49640 = p__49639;
var map__49640__$1 = cljs.core.__destructure_map(map__49640);
var deps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49640__$1,new cljs.core.Keyword(null,"deps","deps",1883360319));
var reduce_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49640__$1,new cljs.core.Keyword(null,"reduce-fn","reduce-fn",1170414925));
var init_value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49640__$1,new cljs.core.Keyword(null,"init-value","init-value",-374892331));
var path = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49640__$1,new cljs.core.Keyword(null,"path","path",-188191168));
var value = org.browjure.state.use_path_sub(path,init_value);
var dep_subjects = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__49641){
var vec__49642 = p__49641;
var dep_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49642,(0),null);
var dep_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49642,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [dep_name,org.browjure.state.get_or_create_subject(dep_path,null)], null);
}),deps));
var latest_combinations = shadow.esm.esm_import$esm_https_$$esm_sh$rxjs$7_8_2.combineLatest(cljs.core.to_array(cljs.core.vals(dep_subjects))).pipe(shadow.esm.esm_import$esm_https_$$esm_sh$rxjs$7_8_2$operators.map((function (new_vals){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$3(cljs.core.vector,cljs.core.keys(deps),new_vals));
})));
shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.useEffect((function (){
var sub = latest_combinations.subscribe((function (combined_values){
return org.browjure.state.set_path_value(path,(reduce_fn.cljs$core$IFn$_invoke$arity$1 ? reduce_fn.cljs$core$IFn$_invoke$arity$1(combined_values) : reduce_fn.call(null,combined_values)));
}));
return (function (){
return sub.unsubscribe();
});
}),[(1)]);

return value;
});
/**
 * The value a fully qualified symbol names on `window`, or nil.
 * 
 *   MUNGES, rather than only swapping hyphens for underscores. ClojureScript
 *   compiles `rerender-view!` to `rerender_view_BANG_`, and the old form
 *   looked for `rerender_view!`, found nothing and returned undefined with no
 *   error: any name carrying ! or ? or * was unreachable and silently so.
 */
org.browjure.state.window_resolve = (function org$browjure$state$window_resolve(symbol){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (o,k){
if(cljs.core.truth_(o)){
return (o[k]);
} else {
return null;
}
}),window,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(clojure.string.split.cljs$core$IFn$_invoke$arity$2(cljs.core.munge(cljs.core.namespace(symbol)),"."),cljs.core.munge(cljs.core.name(symbol))));
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.state !== 'undefined') && (typeof org.browjure.state.react_roots !== 'undefined')){
} else {
org.browjure.state.react_roots = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
/**
 * Render `el` into DOM node `node`, through a React root kept per node.
 * 
 *   React 18 replaced react-dom/render with createRoot, and React 19 removed
 *   the old function outright. A root must OUTLIVE the render: calling
 *   createRoot again on the same node builds a new tree, which unmounts the
 *   old one and throws away component state and anything a canvas holds.
 */
org.browjure.state.render_into = (function org$browjure$state$render_into(el,node){
var root = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.state.react_roots),node);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var r = shadow.esm.esm_import$esm_https_$$esm_sh$react_dom$19_2_4$client.createRoot(node);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.state.react_roots,cljs.core.assoc,node,r);

return r;
}
})();
root.render(el);

return root;
});
/**
 * Render nothing into `node`, through its existing root.
 * 
 *   Through the root rather than by emptying the node, so React is told
 *   what happened and the root stays usable for the next render.
 */
org.browjure.state.clear_into = (function org$browjure$state$clear_into(node){
var temp__5825__auto___49653 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.state.react_roots),node);
if(cljs.core.truth_(temp__5825__auto___49653)){
var root_49654 = temp__5825__auto___49653;
root_49654.render(null);
} else {
}

return node;
});
/**
 * Split a flat binding map into the sci options modern sci requires.
 * 
 *   QUALIFIED SYMBOLS NO LONGER WORK IN :bindings. Up to sci 0.1.1-alpha.6 a
 *   key like `org.browjure.deck.layers/deck` placed in `:bindings` resolved;
 *   from org.babashka/sci 0.15.60 it does not, and the form fails at analysis
 *   with "Unable to resolve symbol". Qualified names belong under
 *   `:namespaces`, keyed by namespace.
 * 
 *   This is what made browjure 0.2.0 draw nothing: every plugin registers its
 *   constructors under qualified symbols, so each one became unresolvable at
 *   once, and sente's router caught the throw, which is why it looked silent.
 */
org.browjure.state.sci_opts = (function org$browjure$state$sci_opts(bindings){
var qualified = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace,cljs.core.key),bindings);
var plain = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace,cljs.core.key),bindings);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,plain),new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,p__49645){
var vec__49646 = p__49645;
var sym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49646,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49646,(1),null);
return cljs.core.update.cljs$core$IFn$_invoke$arity$5(acc,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(sym)),cljs.core.assoc,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(sym)),v);
}),cljs.core.PersistentArrayMap.EMPTY,qualified),new cljs.core.Keyword(null,"classes","classes",2037804510),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"allow","allow",-1857325745),new cljs.core.Keyword(null,"all","all",892129742)], null)], null);
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.state !== 'undefined') && (typeof org.browjure.state.sci_context !== 'undefined')){
} else {
org.browjure.state.sci_context = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.Keyword("org.browjure.state","none","org.browjure.state/none",1963813215),new cljs.core.Keyword(null,"ctx","ctx",-493610118),null], null));
}
/**
 * The sci context for `bindings`, rebuilt only when they change.
 */
org.browjure.state.base_context = (function org$browjure$state$base_context(bindings){
var map__49649 = cljs.core.deref(org.browjure.state.sci_context);
var map__49649__$1 = cljs.core.__destructure_map(map__49649);
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49649__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var ctx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49649__$1,new cljs.core.Keyword(null,"ctx","ctx",-493610118));
if(cljs.core.truth_((function (){var and__5160__auto__ = ctx;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(key,bindings);
} else {
return and__5160__auto__;
}
})())){
return ctx;
} else {
var c = sci.core.init(org.browjure.state.sci_opts(bindings));
cljs.core.reset_BANG_(org.browjure.state.sci_context,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),bindings,new cljs.core.Keyword(null,"ctx","ctx",-493610118),c], null));

return c;
}
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.state !== 'undefined') && (typeof org.browjure.state.loaded_sources !== 'undefined')){
} else {
org.browjure.state.loaded_sources = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentHashSet.EMPTY);
}
/**
 * Evaluate ClojureScript `source` for namespace `ns-sym` into the context.
 * 
 *   WHAT THIS BUYS: a consumer's browser code becomes a real var in a real
 *   namespace, so `(declare set-tooltip set-path-value)` stops being the way
 *   to satisfy the Clojure compiler with fake vars, and a linter and an
 *   editor can both see the function. The namespace survives later renders
 *   because the context does.
 */
org.browjure.state.load_source_BANG_ = (function org$browjure$state$load_source_BANG_(bindings,ns_sym,source){
if(cljs.core.contains_QMARK_(cljs.core.deref(org.browjure.state.loaded_sources),ns_sym)){
} else {
sci.core.eval_string_STAR_(org.browjure.state.base_context(bindings),source);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(org.browjure.state.loaded_sources,cljs.core.conj,ns_sym);
}

return ns_sym;
});
/**
 * Evaluate `form` in the browser's sci context.
 * 
 *   `bindings` are the plugin registry's and key the context. `data` is
 *   per-call, merged into a live context rather than rebuilding it, so values
 *   arrive as values and the context keeps anything loaded into it.
 */
org.browjure.state.compile = (function org$browjure$state$compile(var_args){
var G__49651 = arguments.length;
switch (G__49651) {
case 2:
return org.browjure.state.compile.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return org.browjure.state.compile.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(org.browjure.state.compile.cljs$core$IFn$_invoke$arity$2 = (function (form,bindings){
return org.browjure.state.compile.cljs$core$IFn$_invoke$arity$3(form,bindings,null);
}));

(org.browjure.state.compile.cljs$core$IFn$_invoke$arity$3 = (function (form,bindings,data){
var ctx = (function (){var G__49652 = org.browjure.state.base_context(bindings);
if(cljs.core.seq(data)){
return sci.core.merge_opts(G__49652,org.browjure.state.sci_opts(data));
} else {
return G__49652;
}
})();
return sci.core.eval_string_STAR_(ctx,cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([form], 0)));
}));

(org.browjure.state.compile.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=org.browjure.state.js.map
