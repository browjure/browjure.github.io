import "./cljs_env.js";
import "./cljs.core.js";
import "./org.browjure.state.js";
import "./taoensso.sente.js";
import "./taoensso.sente.packers.transit.js";
import "./cognitect.transit.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.js";
import "./helix.core.js";
import "./hx.react.js";
import "./sci.core.js";
import "./goog.object.object.js";
goog.provide('org.browjure.base');
goog.scope(function(){
  org.browjure.base.goog$module$goog$object = goog.module.get('goog.object');
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.base !== 'undefined') && (typeof org.browjure.base.router_ !== 'undefined')){
} else {
org.browjure.base.router_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
org.browjure.base.stop_router_BANG_ = (function org$browjure$base$stop_router_BANG_(){
var temp__5825__auto__ = cljs.core.deref(org.browjure.base.router_);
if(cljs.core.truth_(temp__5825__auto__)){
var stop_f = temp__5825__auto__;
return (stop_f.cljs$core$IFn$_invoke$arity$0 ? stop_f.cljs$core$IFn$_invoke$arity$0() : stop_f.call(null));
} else {
return null;
}
});
org.browjure.base._QMARK_csrf_token = (function (){var temp__5825__auto__ = document.getElementById("sente-csrf-token");
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
return el.getAttribute("data-csrf-token");
} else {
return null;
}
})();
var packer_49746 = taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$0();
var map__49663_49747 = taoensso.sente.make_channel_socket_client_BANG_.cljs$core$IFn$_invoke$arity$variadic("/chsk",org.browjure.base._QMARK_csrf_token,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ws","ws",86841443),new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856),org.browjure.base._QMARK_csrf_token,new cljs.core.Keyword(null,"packer","packer",66077544),packer_49746], null)], 0));
var map__49663_49748__$1 = cljs.core.__destructure_map(map__49663_49747);
var chsk_49749 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49663_49748__$1,new cljs.core.Keyword(null,"chsk","chsk",-863703081));
var ch_recv_49750 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49663_49748__$1,new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861));
var send_fn_49751 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49663_49748__$1,new cljs.core.Keyword(null,"send-fn","send-fn",351002041));
var state_49752 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49663_49748__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
org.browjure.base.chsk = chsk_49749;

org.browjure.base.ch_chsk = ch_recv_49750;

org.browjure.base.chsk_send_BANG_ = send_fn_49751;

org.browjure.base.chsk_state = state_49752;

org.browjure.base.registry = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"hiccup-fn","hiccup-fn",223212621),org.browjure.base.make_component,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.PersistentHashMap.fromArrays([new cljs.core.Symbol(null,"$","$",-1580747756,null),new cljs.core.Symbol("js","document","js/document",311343521,null),new cljs.core.Symbol(null,"invoke!","invoke!",1616739712,null),new cljs.core.Symbol(null,"use-combined-sub","use-combined-sub",764757410,null),new cljs.core.Symbol("js","window","js/window",-1929916804,null),new cljs.core.Symbol(null,"window-resolve","window-resolve",346312639,null),new cljs.core.Symbol(null,"set-path-value","set-path-value",424354368,null),new cljs.core.Symbol(null,"use-path-sub","use-path-sub",-792752499,null),new cljs.core.Symbol(null,"gset","gset",558136426,null),new cljs.core.Symbol(null,"render-into","render-into",1410910687,null),new cljs.core.Symbol("js","console.log","js/console.log",-2005248266,null),new cljs.core.Symbol("hx.react","f","hx.react/f",-1228046660,null),new cljs.core.Symbol(null,"tap>","tap>",1822490677,null),new cljs.core.Symbol(null,"gget","gget",-757535927,null)],[helix.core.$,document,(function() { 
var G__49753__delegate = function (args){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(org.browjure.base.invoke_BANG_,args);
};
var G__49753 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__49754__i = 0, G__49754__a = new Array(arguments.length -  0);
while (G__49754__i < G__49754__a.length) {G__49754__a[G__49754__i] = arguments[G__49754__i + 0]; ++G__49754__i;}
  args = new cljs.core.IndexedSeq(G__49754__a,0,null);
} 
return G__49753__delegate.call(this,args);};
G__49753.cljs$lang$maxFixedArity = 0;
G__49753.cljs$lang$applyTo = (function (arglist__49755){
var args = cljs.core.seq(arglist__49755);
return G__49753__delegate(args);
});
G__49753.cljs$core$IFn$_invoke$arity$variadic = G__49753__delegate;
return G__49753;
})()
,org.browjure.state.use_combined_sub,window,org.browjure.state.window_resolve,org.browjure.state.set_path_value,org.browjure.state.use_path_sub,org.browjure.base.goog$module$goog$object.set,org.browjure.state.render_into,console.log,hx.react.f,(function (){
var G__49665_49756 = cljs.core.first(arguments);
(org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1 ? org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1(G__49665_49756) : org.browjure.base.chsk_send_BANG_.call(null,G__49665_49756));

return cljs.core.tap_GT_(arguments);
}),org.browjure.base.goog$module$goog$object.get])], 0))], null));
/**
 * The `type` the page used for browjure's own modules.
 * 
 *   A PLUGIN MODULE IS LOADED THE WAY THE CORE MODULES WERE. Under
 *   shadow's :esm target every output file opens with `import`
 *   statements, which a classic script tag cannot evaluate: the browser
 *   answers `Cannot use import statement outside a module`. The client
 *   has no other way to know which kind of build it is running, and the
 *   page already says, so it is read from there rather than sent again.
 */
org.browjure.base.own_script_type = (function org$browjure$base$own_script_type(){
var or__5162__auto__ = (function (){var G__49666 = document.querySelector("script[src*='browjure.js']");
var G__49666__$1 = (((G__49666 == null))?null:G__49666.type);
if((G__49666__$1 == null)){
return null;
} else {
return cljs.core.not_empty(G__49666__$1);
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "text/javascript";
}
});
/**
 * Record `f` as the component a hiccup tag names.
 * 
 *   THE FUNCTION, NOT A SYMBOL NAMING IT. A plugin tells core which tags
 *   it draws by sending `:hiccup-tag->factory-symbol`, and core turned
 *   each symbol into a function by walking `window`. That works only
 *   because `:target :browser` puts compiled namespaces on `window`;
 *   `:target :esm` exports them instead. A plugin's own module already
 *   holds the function, so it registers that.
 */
org.browjure.base.register_component_BANG_ = (function org$browjure$base$register_component_BANG_(tag,f){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.base.registry,cljs.core.assoc,tag,f);

return f;
});
/**
 * The component a hiccup tag names, whether a plugin registered the
 *   function or only sent a symbol for it.
 */
org.browjure.base.resolve_component = (function org$browjure$base$resolve_component(tag){
var v = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.base.registry),tag);
if(cljs.core.fn_QMARK_(v)){
return v;
} else {
if((v instanceof cljs.core.Symbol)){
return org.browjure.state.window_resolve(v);
} else {
return null;

}
}
});
/**
 * Record `f` as the handler for plugin `id`.
 * 
 *   A PLUGIN SAYS WHO IT IS, RATHER THAN BEING FOUND ON `window`. Core
 *   located a plugin's handler by walking globals and munging its name,
 *   `(aget (aget (aget (aget js/window "org") id) "base") "handler")`,
 *   behind a fixed one-second timeout that hoped the module had finished
 *   loading. That works only because `:target :browser` puts every
 *   compiled namespace on `window`; `:target :esm` exports them instead,
 *   so it is also the first thing in the way of chunk 17.
 * 
 *   Called by a plugin's own base namespace when its module loads, which
 *   is the moment the handler actually exists.
 */
org.browjure.base.register_handler_BANG_ = (function org$browjure$base$register_handler_BANG_(id,f){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.base.registry,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handlers","handlers",79528781),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(id)], null),f);

return f;
});
/**
 * The handler plugin `id` registered, or nil.
 */
org.browjure.base.plugin_handler = (function org$browjure$base$plugin_handler(id){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.base.registry),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handlers","handlers",79528781),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(id)], null));
});
/**
 * Compile a sent form and make a React element of it.
 * 
 *   THE SECOND ARGUMENT IS DATA, AND IT IS NOT PRINTED. A form travels to
 *   the browser as source, so a value written into it is pr-str'd and read
 *   back by `org.browjure.state/compile`: a vector survives, a lazy seq
 *   prints as (1 2 3) and reads back as a CALL to 1, and an object with no
 *   reader fails at read. Values passed here become sci bindings instead,
 *   handed over as values, so a seq stays a seq and anything transit can
 *   carry arrives intact.
 */
org.browjure.base.make_component = (function org$browjure$base$make_component(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49760 = arguments.length;
var i__5898__auto___49761 = (0);
while(true){
if((i__5898__auto___49761 < len__5897__auto___49760)){
args__5903__auto__.push((arguments[i__5898__auto___49761]));

var G__49763 = (i__5898__auto___49761 + (1));
i__5898__auto___49761 = G__49763;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return org.browjure.base.make_component.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(org.browjure.base.make_component.cljs$core$IFn$_invoke$arity$variadic = (function (argss){
var vec__49668 = argss;
var form = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49668,(0),null);
var data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49668,(1),null);
var sources = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49668,(2),null);
var bindings = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.registry));
var seq__49671_49768 = cljs.core.seq(sources);
var chunk__49672_49769 = null;
var count__49673_49770 = (0);
var i__49674_49771 = (0);
while(true){
if((i__49674_49771 < count__49673_49770)){
var vec__49681_49778 = chunk__49672_49769.cljs$core$IIndexed$_nth$arity$2(null,i__49674_49771);
var ns_sym_49779 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49681_49778,(0),null);
var source_49780 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49681_49778,(1),null);
org.browjure.state.load_source_BANG_(bindings,ns_sym_49779,source_49780);


var G__49781 = seq__49671_49768;
var G__49782 = chunk__49672_49769;
var G__49783 = count__49673_49770;
var G__49784 = (i__49674_49771 + (1));
seq__49671_49768 = G__49781;
chunk__49672_49769 = G__49782;
count__49673_49770 = G__49783;
i__49674_49771 = G__49784;
continue;
} else {
var temp__5825__auto___49785 = cljs.core.seq(seq__49671_49768);
if(temp__5825__auto___49785){
var seq__49671_49786__$1 = temp__5825__auto___49785;
if(cljs.core.chunked_seq_QMARK_(seq__49671_49786__$1)){
var c__5694__auto___49787 = cljs.core.chunk_first(seq__49671_49786__$1);
var G__49788 = cljs.core.chunk_rest(seq__49671_49786__$1);
var G__49789 = c__5694__auto___49787;
var G__49790 = cljs.core.count(c__5694__auto___49787);
var G__49791 = (0);
seq__49671_49768 = G__49788;
chunk__49672_49769 = G__49789;
count__49673_49770 = G__49790;
i__49674_49771 = G__49791;
continue;
} else {
var vec__49684_49792 = cljs.core.first(seq__49671_49786__$1);
var ns_sym_49793 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49684_49792,(0),null);
var source_49794 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49684_49792,(1),null);
org.browjure.state.load_source_BANG_(bindings,ns_sym_49793,source_49794);


var G__49795 = cljs.core.next(seq__49671_49786__$1);
var G__49796 = null;
var G__49797 = (0);
var G__49798 = (0);
seq__49671_49768 = G__49795;
chunk__49672_49769 = G__49796;
count__49673_49770 = G__49797;
i__49674_49771 = G__49798;
continue;
}
} else {
}
}
break;
}

var compiled_component_fn = org.browjure.state.compile.cljs$core$IFn$_invoke$arity$3(form,bindings,data);
return shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.createElement(compiled_component_fn,({}),[]);
}));

(org.browjure.base.make_component.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(org.browjure.base.make_component.cljs$lang$applyTo = (function (seq49667){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49667));
}));

org.browjure.base.browjure_components__GT_react_element = (function org$browjure$base$browjure_components__GT_react_element(form){
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.vector_QMARK_(form);
if(and__5160__auto__){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.base.registry),cljs.core.first(form));
} else {
return and__5160__auto__;
}
})())){
var component = org.browjure.base.resolve_component(cljs.core.first(form));
if(cljs.core.truth_((function (){var and__5160__auto__ = component;
if(cljs.core.truth_(and__5160__auto__)){
return component.displayName;
} else {
return and__5160__auto__;
}
})())){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(helix.core.$,component,cljs.core.rest(form));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(component,cljs.core.rest(form));
}
} else {
return form;

}
});
/**
 * Answer a request the JVM is waiting on.
 * 
 *   `request-id` comes in on the command's payload; `data` is whatever the
 *   plugin produced. Without this the browser could speak, through the tap>
 *   and log bindings, but nothing on the JVM was listening for a particular
 *   answer.
 */
org.browjure.base.reply_BANG_ = (function org$browjure$base$reply_BANG_(request_id,data){
var G__49687 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("browjure","reply","browjure/reply",991412373),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(data,new cljs.core.Keyword(null,"request-id","request-id",-985684093),request_id)], null);
return (org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1 ? org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1(G__49687) : org.browjure.base.chsk_send_BANG_.call(null,G__49687));
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.base !== 'undefined') && (typeof org.browjure.base.invoke_results !== 'undefined')){
} else {
org.browjure.base.invoke_results = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
/**
 * Call a JVM var from the page, by its qualified symbol.
 * 
 *   THE JVM DECIDES, AND ITS DEFAULT IS NO. A var is reachable only when its
 *   metadata carries :browjure/servable, so naming a symbol here is a
 *   request rather than a call; anything unmarked comes back as
 *   {:error :not-servable}. The answer lands in `invoke-results` under the
 *   request-id this returns.
 * 
 *   Bound in the registry as `invoke!`, so a sent form can use it.
 */
org.browjure.base.invoke_BANG_ = (function org$browjure$base$invoke_BANG_(var_args){
var G__49689 = arguments.length;
switch (G__49689) {
case 1:
return org.browjure.base.invoke_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return org.browjure.base.invoke_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(org.browjure.base.invoke_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (f){
return org.browjure.base.invoke_BANG_.cljs$core$IFn$_invoke$arity$2(f,cljs.core.PersistentVector.EMPTY);
}));

(org.browjure.base.invoke_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (f,args){
var id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.random_uuid()));
var G__49690_49806 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("browjure","invoke","browjure/invoke",1531106429),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"f","f",-1597136552),f,new cljs.core.Keyword(null,"args","args",1315556576),args,new cljs.core.Keyword(null,"request-id","request-id",-985684093),id], null)], null);
(org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1 ? org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1(G__49690_49806) : org.browjure.base.chsk_send_BANG_.call(null,G__49690_49806));

return id;
}));

(org.browjure.base.invoke_BANG_.cljs$lang$maxFixedArity = 2);

if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.base !== 'undefined') && (typeof org.browjure.base.mounted_command !== 'undefined')){
} else {
org.browjure.base.mounted_command = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
}
/**
 * Walk `command` into React elements and render it into #app.
 */
org.browjure.base.render_view_BANG_ = (function org$browjure$base$render_view_BANG_(command){
var hiccup = clojure.walk.postwalk(org.browjure.base.browjure_components__GT_react_element,command);
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2((function (){var or__5162__auto__ = org.browjure.base.plugin_handler(new cljs.core.Keyword(null,"browjure-sablono","browjure-sablono",158864630));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return org.browjure.state.window_resolve(new cljs.core.Symbol("org.browjure.sablono.base","handler","org.browjure.sablono.base/handler",1361588756,null));
}
})(),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [hiccup], null));
});
/**
 * Re-run the mounted view from its original command. True if there was one.
 * 
 *   Resolved by name from a plugin, so the registry path can refresh the
 *   scene instead of rendering past it.
 */
org.browjure.base.rerender_view_BANG_ = (function org$browjure$base$rerender_view_BANG_(){
var temp__5825__auto__ = cljs.core.deref(org.browjure.base.mounted_command);
if(cljs.core.truth_(temp__5825__auto__)){
var c = temp__5825__auto__;
org.browjure.base.render_view_BANG_(c);

return true;
} else {
return null;
}
});
/**
 * A plugin's handler found by walking `window`, or nil.
 * 
 *   NIL RATHER THAN A THROW. This walk is the fallback for a plugin built
 *   before `register-handler!`, and it only ever worked because
 *   `:target :browser` puts compiled namespaces on `window`. Under ES
 *   modules `window.org.browjure.deck` is undefined, so the bare `aget`
 *   chain threw `Cannot read properties of undefined` from inside a sente
 *   handler, where it reads as the command failing rather than as a
 *   fallback missing.
 */
org.browjure.base.safe_window_handler = (function org$browjure$base$safe_window_handler(id,browjure_QMARK_){
try{var root = (function (){var G__49692 = (window["org"]);
if((G__49692 == null)){
return null;
} else {
return (G__49692[(cljs.core.truth_(browjure_QMARK_)?id:"browjure")]);
}
})();
var node = (cljs.core.truth_(browjure_QMARK_)?root:(function (){var G__49693 = root;
if((G__49693 == null)){
return null;
} else {
return (G__49693[clojure.string.replace(id,"-","_")]);
}
})());
var G__49694 = node;
var G__49694__$1 = (((G__49694 == null))?null:(G__49694["base"]));
if((G__49694__$1 == null)){
return null;
} else {
return (G__49694__$1["handler"]);
}
}catch (e49691){var _ = e49691;
return null;
}});
/**
 * Call `f` with the handler plugin `id` offers, once it has one.
 * 
 *   WAITS FOR THE MODULE INSTEAD OF GUESSING AT IT. A plugin registers
 *   when its module finishes loading, and this polled a single fixed
 *   second, which was long enough while a module was a local file and is
 *   not now that it imports its dependencies from a CDN: the handler was
 *   absent at one second, the window walk was reached, and it threw. All
 *   three plugins were registered a moment later.
 */
org.browjure.base.await_plugin_handler_BANG_ = (function org$browjure$base$await_plugin_handler_BANG_(id,ns_id,f){
var deadline = (Date.now() + (20000));
var attempt = (function org$browjure$base$await_plugin_handler_BANG__$_attempt(){
var temp__5823__auto__ = (function (){var or__5162__auto__ = org.browjure.base.plugin_handler(id);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = org.browjure.base.plugin_handler(ns_id);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return org.browjure.base.safe_window_handler(ns_id,cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(id,"browjure"));
}
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var h = temp__5823__auto__;
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(h) : f.call(null,h));
} else {
if((Date.now() < deadline)){
return setTimeout(org$browjure$base$await_plugin_handler_BANG__$_attempt,(100));
} else {
return console.error((""+"browjure: plugin "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(id)+" never registered a handler. Its module "+"may have failed to load."));
}
}
});
return attempt();
});
org.browjure.base.handle_command = (function org$browjure$base$handle_command(command){
var G__49697 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(command);
var G__49697__$1 = (((G__49697 instanceof cljs.core.Keyword))?G__49697.fqn:null);
switch (G__49697__$1) {
case "clear-cache":
return window.location.reload(true);

break;
case "register-plugin":
if(cljs.core.truth_(new cljs.core.Keyword(null,"base-path","base-path",495760020).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command)))){
document.head.append((function (){var G__49698 = document.createElement("script");
G__49698.setAttribute("type",org.browjure.base.own_script_type());

G__49698.setAttribute("src",new cljs.core.Keyword(null,"base-path","base-path",495760020).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command)));

return G__49698;
})());
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(org.browjure.base.registry,(function (r){
return cljs.core.merge_with.cljs$core$IFn$_invoke$arity$variadic((function (old,new$){
if(cljs.core.fn_QMARK_(old)){
return old;
} else {
return new$;
}
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([r,new cljs.core.Keyword(null,"hiccup-tag->factory-symbol","hiccup-tag->factory-symbol",2002770270).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"sablono","sablono",-1448501015).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command)))], 0));
}));

return org.browjure.base.await_plugin_handler_BANG_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(command),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"namespace","namespace",-377510372).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.name(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(command));
}
})(),(function (p1__49695_SHARP_){
return (p1__49695_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__49695_SHARP_.cljs$core$IFn$_invoke$arity$1(command) : p1__49695_SHARP_.call(null,command));
}));

break;
case "browjure/invoke-result":
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.base.invoke_results,cljs.core.assoc,new cljs.core.Keyword(null,"request-id","request-id",-985684093).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command)),new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command));

break;
case "view-sablono":
cljs.core.reset_BANG_(org.browjure.base.mounted_command,command);

return org.browjure.base.render_view_BANG_(command);

break;
case "browjure/identity":
var temp__5825__auto__ = document.getElementById("browjure-process");
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
var map__49699 = new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command);
var map__49699__$1 = cljs.core.__destructure_map(map__49699);
var pid = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49699__$1,new cljs.core.Keyword(null,"pid","pid",1018387698));
var port = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49699__$1,new cljs.core.Keyword(null,"port","port",1534937262));
var bind = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49699__$1,new cljs.core.Keyword(null,"bind","bind",-113428417));
var cwd = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49699__$1,new cljs.core.Keyword(null,"cwd","cwd",14056523));
el.setAttribute("data-pid",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(pid)));

el.setAttribute("data-port",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(port)));

el.setAttribute("data-bind",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(bind)));

el.setAttribute("data-cwd",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cwd)));

return el.setAttribute("data-identity-source","socket");
} else {
return null;
}

break;
case "symbols":
return org.browjure.base.reply_BANG_(new cljs.core.Keyword(null,"request-id","request-id",-985684093).cljs$core$IFn$_invoke$arity$1(command),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"symbols","symbols",1211743),cljs.core.vec(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.keys(new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.registry)))))),new cljs.core.Keyword(null,"tags","tags",1771418977),cljs.core.vec(cljs.core.sort.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.keys(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.base.registry),new cljs.core.Keyword(null,"bindings","bindings",1271397192))))))], null));

break;
case "set-path-value":
return org.browjure.state.set_path_value(new cljs.core.Keyword(null,"path","path",-188191168).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command)),new cljs.core.Keyword(null,"value","value",305978217).cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"payload","payload",-383036092).cljs$core$IFn$_invoke$arity$1(command)));

break;
default:
var id = cljs.core.name(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(command));
return org.browjure.base.await_plugin_handler_BANG_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(command),id,(function (p1__49696_SHARP_){
return (p1__49696_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__49696_SHARP_.cljs$core$IFn$_invoke$arity$1(command) : p1__49696_SHARP_.call(null,command));
}));

}
});
/**
 * Dispatch one sente client event-msg to `handle-command`.
 * 
 *   TWO EVENT SHAPES, because sente changed. Up to 1.16 an application event
 *   arrived nested inside the transport event, so `:event` read
 *   `[:chsk/recv [:event/echo command]]`. From 1.23 it arrives unwrapped:
 *   `[:event/echo command]`.
 * 
 *   Matching only the old shape is how browjure 0.2.0 went silent. Every
 *   message still reached the client, sente still logged
 *   `receive-buffered-evs`, and the guard was simply false, so nothing
 *   dispatched, nothing drew, and nothing was logged or thrown. Both shapes are
 *   accepted here so the library works against either sente.
 */
org.browjure.base.handler = (function org$browjure$base$handler(msg){
var vec__49700 = new cljs.core.Keyword(null,"event","event",301435442).cljs$core$IFn$_invoke$arity$1(msg);
var ev_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49700,(0),null);
var ev_data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49700,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ev_id,new cljs.core.Keyword("event","echo","event/echo",542994207))){
return org.browjure.base.handle_command(ev_data);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ev_id,new cljs.core.Keyword("chsk","recv","chsk/recv",561097091))){
var vec__49703 = ev_data;
var inner_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49703,(0),null);
var inner_data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49703,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inner_id,new cljs.core.Keyword("event","echo","event/echo",542994207))){
return org.browjure.base.handle_command(inner_data);
} else {
return null;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ev_id,new cljs.core.Keyword("chsk","state","chsk/state",-1991397620))){
var vec__49706 = ev_data;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49706,(0),null);
var new_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49706,(1),null);
if(((cljs.core.map_QMARK_(new_state)) && (cljs.core.not(new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(new_state))))){
var temp__5825__auto__ = document.getElementById("browjure-process");
if(cljs.core.truth_(temp__5825__auto__)){
var el = temp__5825__auto__;
return el.setAttribute("data-identity-source","stale");
} else {
return null;
}
} else {
return null;
}
} else {
return null;

}
}
}
});
org.browjure.base.start_router_BANG_ = (function org$browjure$base$start_router_BANG_(){
org.browjure.base.stop_router_BANG_();

return cljs.core.reset_BANG_(org.browjure.base.router_,taoensso.sente.start_client_chsk_router_BANG_(org.browjure.base.ch_chsk,org.browjure.base.handler));
});
org.browjure.base.start_router_BANG_();
org.browjure.base.pane_width_vw = (42);
/**
 * The element a replayed step's source is written into.
 * 
 *   CODE ON THE LEFT, RESULT ON THE RIGHT, because that is reading order:
 *   the form is the cause and the scene is the effect.
 * 
 *   A REAL SPLIT, NOT AN OVERLAY. This was `position:fixed` over the top,
 *   so a scene asking for the full viewport was drawn with its right
 *   third underneath the pane and its centre off to one side. #app is
 *   given the remaining width instead, so a view sized to 100% of its
 *   container fills exactly the visible half.
 * 
 *   Side by side rather than stacked: code is naturally narrow and tall,
 *   which is why editors are columns, and stacking would give it a wide
 *   short strip while halving the height a map has to work with.
 * 
 *   Created on first use, so a page that does not replay grows nothing.
 */
org.browjure.base.source_pane = (function org$browjure$base$source_pane(){
var or__5162__auto__ = document.getElementById("browjure-source");
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var el = document.createElement("pre");
var app = document.getElementById("app");
(el.id = "browjure-source");

(el.style.cssText = (""+"position:fixed;top:0;left:0;width:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(org.browjure.base.pane_width_vw)+"vw;height:100vh;"+"overflow:auto;margin:0;padding:1.5rem;box-sizing:border-box;"+"background:#1d1f21;color:#e8eaed;"+"font-family:ui-monospace,SFMono-Regular,Menlo,monospace;"+"font-size:clamp(15px,1.15vw,19px);line-height:1.6;"+"tab-size:2;white-space:pre-wrap;z-index:2147483000"));

if(cljs.core.truth_(app)){
(app.style.marginLeft = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(org.browjure.base.pane_width_vw)+"vw"));

(app.style.width = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(((100) - org.browjure.base.pane_width_vw))+"vw"));
} else {
}

document.body.appendChild(el);

return el;
}
});
/**
 * Empty the view before the next step draws into it.
 * 
 *   A STEP'S CODE MUST NOT SIT BESIDE THE PREVIOUS STEP'S PICTURE. Some
 *   commands draw nothing at all, and a deck canvas is appended outside
 *   React, so React does not remove it when the next view renders.
 */
org.browjure.base.clear_app_BANG_ = (function org$browjure$base$clear_app_BANG_(){
var temp__5825__auto__ = document.getElementById("app");
if(cljs.core.truth_(temp__5825__auto__)){
var app = temp__5825__auto__;
org.browjure.state.clear_into(app);

var seq__49709 = cljs.core.seq(cljs.core.vec(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(app.childNodes)));
var chunk__49710 = null;
var count__49711 = (0);
var i__49712 = (0);
while(true){
if((i__49712 < count__49711)){
var n = chunk__49710.cljs$core$IIndexed$_nth$arity$2(null,i__49712);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("CANVAS",n.tagName)){
app.removeChild(n);
} else {
}


var G__49836 = seq__49709;
var G__49837 = chunk__49710;
var G__49838 = count__49711;
var G__49839 = (i__49712 + (1));
seq__49709 = G__49836;
chunk__49710 = G__49837;
count__49711 = G__49838;
i__49712 = G__49839;
continue;
} else {
var temp__5825__auto____$1 = cljs.core.seq(seq__49709);
if(temp__5825__auto____$1){
var seq__49709__$1 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__49709__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__49709__$1);
var G__49840 = cljs.core.chunk_rest(seq__49709__$1);
var G__49841 = c__5694__auto__;
var G__49842 = cljs.core.count(c__5694__auto__);
var G__49843 = (0);
seq__49709 = G__49840;
chunk__49710 = G__49841;
count__49711 = G__49842;
i__49712 = G__49843;
continue;
} else {
var n = cljs.core.first(seq__49709__$1);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("CANVAS",n.tagName)){
app.removeChild(n);
} else {
}


var G__49844 = cljs.core.next(seq__49709__$1);
var G__49845 = null;
var G__49846 = (0);
var G__49847 = (0);
seq__49709 = G__49844;
chunk__49710 = G__49845;
count__49711 = G__49846;
i__49712 = G__49847;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.base !== 'undefined') && (typeof org.browjure.base.replay !== 'undefined')){
} else {
org.browjure.base.replay = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"base","base",185279322),"",new cljs.core.Keyword(null,"steps","steps",-128433302),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"at","at",1476951349),(-1),new cljs.core.Keyword(null,"applied","applied",-1208896155),cljs.core.PersistentHashSet.EMPTY], null));
}
/**
 * Consecutive commands sharing a source become ONE step.
 * 
 *   A recording captures a command per plugin registered, all of them
 *   caused by the same `init`, so navigating them one at a time showed a
 *   reader the same text three times and called it progress.
 */
org.browjure.base.group_steps = (function org$browjure$base$group_steps(n,sources){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (steps,i){
var src = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(sources,i,null);
if(((cljs.core.seq(steps)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(src,new cljs.core.Keyword(null,"source","source",-433931539).cljs$core$IFn$_invoke$arity$1(cljs.core.peek(steps)))))){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(steps,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.count(steps) - (1)),new cljs.core.Keyword(null,"commands","commands",161008658)], null),cljs.core.conj,i);
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(steps,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"commands","commands",161008658),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [i], null),new cljs.core.Keyword(null,"source","source",-433931539),src], null));
}
}),cljs.core.PersistentVector.EMPTY,cljs.core.range.cljs$core$IFn$_invoke$arity$1(n));
});
/**
 * The Previous and Next bar, created on first use.
 */
org.browjure.base.controls = (function org$browjure$base$controls(){
var or__5162__auto__ = document.getElementById("browjure-controls");
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var el = document.createElement("div");
(el.id = "browjure-controls");

(el.style.cssText = (""+"position:fixed;bottom:0;left:0;width:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(org.browjure.base.pane_width_vw)+"vw;"+"box-sizing:border-box;padding:0.75rem 1.5rem;"+"background:#111316;border-top:1px solid #333;"+"display:flex;gap:0.75rem;align-items:center;"+"font-family:system-ui,sans-serif;font-size:15px;"+"color:#c5c8c6;z-index:2147483001"));

document.body.appendChild(el);

return el;
}
});
/**
 * A control, dimmed and inert when `enabled?` is false.
 * 
 *   Disabled rather than hidden, so the bar does not move under the
 *   pointer as you step through.
 */
org.browjure.base.button = (function org$browjure$base$button(label,enabled_QMARK_,on_click){
var b = document.createElement("button");
(b.textContent = label);

(b.disabled = cljs.core.not(enabled_QMARK_));

(b.style.cssText = (""+"font:inherit;padding:0.4rem 1rem;border-radius:6px;"+"border:1px solid #444;background:#24272b;color:#e8eaed;"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(enabled_QMARK_)?"cursor:pointer;opacity:1":"cursor:default;opacity:0.35"))));

if(cljs.core.truth_(enabled_QMARK_)){
b.addEventListener("click",on_click);
} else {
}

return b;
});
org.browjure.base.render_controls_BANG_ = (function org$browjure$base$render_controls_BANG_(){
var map__49713 = cljs.core.deref(org.browjure.base.replay);
var map__49713__$1 = cljs.core.__destructure_map(map__49713);
var at = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49713__$1,new cljs.core.Keyword(null,"at","at",1476951349));
var steps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49713__$1,new cljs.core.Keyword(null,"steps","steps",-128433302));
var bar = org.browjure.base.controls();
(bar.innerHTML = "");

bar.appendChild(org.browjure.base.button("\u25C0 Previous",(at > (0)),(function (){
var G__49714 = (new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)) - (1));
return (org.browjure.base.go_to_BANG_.cljs$core$IFn$_invoke$arity$1 ? org.browjure.base.go_to_BANG_.cljs$core$IFn$_invoke$arity$1(G__49714) : org.browjure.base.go_to_BANG_.call(null,G__49714));
})));

bar.appendChild(org.browjure.base.button("Next \u25B6",(at < (cljs.core.count(steps) - (1))),(function (){
var G__49715 = (new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)) + (1));
return (org.browjure.base.go_to_BANG_.cljs$core$IFn$_invoke$arity$1 ? org.browjure.base.go_to_BANG_.cljs$core$IFn$_invoke$arity$1(G__49715) : org.browjure.base.go_to_BANG_.call(null,G__49715));
})));

var n = document.createElement("span");
(n.textContent = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((at + (1)))+" / "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.count(steps))));

(n.style.cssText = "margin-left:auto;opacity:0.7");

return bar.appendChild(n);
});
/**
 * Fetch and handle command `i`.
 */
org.browjure.base.apply_command_BANG_ = (function org$browjure$base$apply_command_BANG_(i){
var map__49717 = cljs.core.deref(org.browjure.base.replay);
var map__49717__$1 = cljs.core.__destructure_map(map__49717);
var base = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49717__$1,new cljs.core.Keyword(null,"base","base",185279322));
var applied = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49717__$1,new cljs.core.Keyword(null,"applied","applied",-1208896155));
return fetch((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(base)+"command-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(i)+".json")).then((function (p1__49716_SHARP_){
return p1__49716_SHARP_.text();
})).then((function (command_str){
var command = cognitect.transit.read(cognitect.transit.reader.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570)),command_str);
var view_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"view-sablono","view-sablono",1410763305),new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(command));
if(view_QMARK_){
org.browjure.base.clear_app_BANG_();
} else {
}

if(((view_QMARK_) || ((!(cljs.core.contains_QMARK_(applied,i)))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(org.browjure.base.replay,cljs.core.update,new cljs.core.Keyword(null,"applied","applied",-1208896155),cljs.core.conj,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([i], 0));

return org.browjure.base.handle_command(command);
} else {
return null;
}
}));
});
/**
 * Show step `i`, if there is one.
 */
org.browjure.base.go_to_BANG_ = (function org$browjure$base$go_to_BANG_(i){
var map__49718 = cljs.core.deref(org.browjure.base.replay);
var map__49718__$1 = cljs.core.__destructure_map(map__49718);
var steps = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49718__$1,new cljs.core.Keyword(null,"steps","steps",-128433302));
var at = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49718__$1,new cljs.core.Keyword(null,"at","at",1476951349));
if(((((0) <= i)) && ((((i < cljs.core.count(steps))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(i,at)))))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.base.replay,cljs.core.assoc,new cljs.core.Keyword(null,"at","at",1476951349),i);

org.browjure.base.render_controls_BANG_();

(org.browjure.base.source_pane().textContent = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"source","source",-433931539).cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,i));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());

var seq__49719_49853 = cljs.core.seq(cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(steps,(0),i));
var chunk__49726_49854 = null;
var count__49727_49855 = (0);
var i__49728_49856 = (0);
while(true){
if((i__49728_49856 < count__49727_49855)){
var earlier_49861 = chunk__49726_49854.cljs$core$IIndexed$_nth$arity$2(null,i__49728_49856);
var seq__49729_49862 = cljs.core.seq(new cljs.core.Keyword(null,"commands","commands",161008658).cljs$core$IFn$_invoke$arity$1(earlier_49861));
var chunk__49731_49863 = null;
var count__49732_49864 = (0);
var i__49733_49865 = (0);
while(true){
if((i__49733_49865 < count__49732_49864)){
var j_49866 = chunk__49731_49863.cljs$core$IIndexed$_nth$arity$2(null,i__49733_49865);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"applied","applied",-1208896155).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)),j_49866)))){
org.browjure.base.apply_command_BANG_(j_49866);


var G__49867 = seq__49729_49862;
var G__49868 = chunk__49731_49863;
var G__49869 = count__49732_49864;
var G__49870 = (i__49733_49865 + (1));
seq__49729_49862 = G__49867;
chunk__49731_49863 = G__49868;
count__49732_49864 = G__49869;
i__49733_49865 = G__49870;
continue;
} else {
var G__49871 = seq__49729_49862;
var G__49872 = chunk__49731_49863;
var G__49873 = count__49732_49864;
var G__49874 = (i__49733_49865 + (1));
seq__49729_49862 = G__49871;
chunk__49731_49863 = G__49872;
count__49732_49864 = G__49873;
i__49733_49865 = G__49874;
continue;
}
} else {
var temp__5825__auto___49875 = cljs.core.seq(seq__49729_49862);
if(temp__5825__auto___49875){
var seq__49729_49876__$1 = temp__5825__auto___49875;
if(cljs.core.chunked_seq_QMARK_(seq__49729_49876__$1)){
var c__5694__auto___49877 = cljs.core.chunk_first(seq__49729_49876__$1);
var G__49878 = cljs.core.chunk_rest(seq__49729_49876__$1);
var G__49879 = c__5694__auto___49877;
var G__49880 = cljs.core.count(c__5694__auto___49877);
var G__49881 = (0);
seq__49729_49862 = G__49878;
chunk__49731_49863 = G__49879;
count__49732_49864 = G__49880;
i__49733_49865 = G__49881;
continue;
} else {
var j_49885 = cljs.core.first(seq__49729_49876__$1);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"applied","applied",-1208896155).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)),j_49885)))){
org.browjure.base.apply_command_BANG_(j_49885);


var G__49887 = cljs.core.next(seq__49729_49876__$1);
var G__49888 = null;
var G__49889 = (0);
var G__49890 = (0);
seq__49729_49862 = G__49887;
chunk__49731_49863 = G__49888;
count__49732_49864 = G__49889;
i__49733_49865 = G__49890;
continue;
} else {
var G__49892 = cljs.core.next(seq__49729_49876__$1);
var G__49893 = null;
var G__49894 = (0);
var G__49895 = (0);
seq__49729_49862 = G__49892;
chunk__49731_49863 = G__49893;
count__49732_49864 = G__49894;
i__49733_49865 = G__49895;
continue;
}
}
} else {
}
}
break;
}

var G__49896 = seq__49719_49853;
var G__49897 = chunk__49726_49854;
var G__49898 = count__49727_49855;
var G__49899 = (i__49728_49856 + (1));
seq__49719_49853 = G__49896;
chunk__49726_49854 = G__49897;
count__49727_49855 = G__49898;
i__49728_49856 = G__49899;
continue;
} else {
var temp__5825__auto___49900 = cljs.core.seq(seq__49719_49853);
if(temp__5825__auto___49900){
var seq__49719_49901__$1 = temp__5825__auto___49900;
if(cljs.core.chunked_seq_QMARK_(seq__49719_49901__$1)){
var c__5694__auto___49903 = cljs.core.chunk_first(seq__49719_49901__$1);
var G__49904 = cljs.core.chunk_rest(seq__49719_49901__$1);
var G__49905 = c__5694__auto___49903;
var G__49906 = cljs.core.count(c__5694__auto___49903);
var G__49907 = (0);
seq__49719_49853 = G__49904;
chunk__49726_49854 = G__49905;
count__49727_49855 = G__49906;
i__49728_49856 = G__49907;
continue;
} else {
var earlier_49908 = cljs.core.first(seq__49719_49901__$1);
var seq__49720_49909 = cljs.core.seq(new cljs.core.Keyword(null,"commands","commands",161008658).cljs$core$IFn$_invoke$arity$1(earlier_49908));
var chunk__49722_49910 = null;
var count__49723_49911 = (0);
var i__49724_49912 = (0);
while(true){
if((i__49724_49912 < count__49723_49911)){
var j_49913 = chunk__49722_49910.cljs$core$IIndexed$_nth$arity$2(null,i__49724_49912);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"applied","applied",-1208896155).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)),j_49913)))){
org.browjure.base.apply_command_BANG_(j_49913);


var G__49914 = seq__49720_49909;
var G__49915 = chunk__49722_49910;
var G__49916 = count__49723_49911;
var G__49917 = (i__49724_49912 + (1));
seq__49720_49909 = G__49914;
chunk__49722_49910 = G__49915;
count__49723_49911 = G__49916;
i__49724_49912 = G__49917;
continue;
} else {
var G__49918 = seq__49720_49909;
var G__49919 = chunk__49722_49910;
var G__49920 = count__49723_49911;
var G__49921 = (i__49724_49912 + (1));
seq__49720_49909 = G__49918;
chunk__49722_49910 = G__49919;
count__49723_49911 = G__49920;
i__49724_49912 = G__49921;
continue;
}
} else {
var temp__5825__auto___49922__$1 = cljs.core.seq(seq__49720_49909);
if(temp__5825__auto___49922__$1){
var seq__49720_49923__$1 = temp__5825__auto___49922__$1;
if(cljs.core.chunked_seq_QMARK_(seq__49720_49923__$1)){
var c__5694__auto___49924 = cljs.core.chunk_first(seq__49720_49923__$1);
var G__49925 = cljs.core.chunk_rest(seq__49720_49923__$1);
var G__49926 = c__5694__auto___49924;
var G__49927 = cljs.core.count(c__5694__auto___49924);
var G__49928 = (0);
seq__49720_49909 = G__49925;
chunk__49722_49910 = G__49926;
count__49723_49911 = G__49927;
i__49724_49912 = G__49928;
continue;
} else {
var j_49930 = cljs.core.first(seq__49720_49923__$1);
if((!(cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"applied","applied",-1208896155).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)),j_49930)))){
org.browjure.base.apply_command_BANG_(j_49930);


var G__49931 = cljs.core.next(seq__49720_49923__$1);
var G__49932 = null;
var G__49933 = (0);
var G__49934 = (0);
seq__49720_49909 = G__49931;
chunk__49722_49910 = G__49932;
count__49723_49911 = G__49933;
i__49724_49912 = G__49934;
continue;
} else {
var G__49935 = cljs.core.next(seq__49720_49923__$1);
var G__49936 = null;
var G__49937 = (0);
var G__49938 = (0);
seq__49720_49909 = G__49935;
chunk__49722_49910 = G__49936;
count__49723_49911 = G__49937;
i__49724_49912 = G__49938;
continue;
}
}
} else {
}
}
break;
}

var G__49939 = cljs.core.next(seq__49719_49901__$1);
var G__49940 = null;
var G__49941 = (0);
var G__49942 = (0);
seq__49719_49853 = G__49939;
chunk__49726_49854 = G__49940;
count__49727_49855 = G__49941;
i__49728_49856 = G__49942;
continue;
}
} else {
}
}
break;
}

var seq__49735 = cljs.core.seq(new cljs.core.Keyword(null,"commands","commands",161008658).cljs$core$IFn$_invoke$arity$1(cljs.core.nth.cljs$core$IFn$_invoke$arity$2(steps,i)));
var chunk__49736 = null;
var count__49737 = (0);
var i__49738 = (0);
while(true){
if((i__49738 < count__49737)){
var j = chunk__49736.cljs$core$IIndexed$_nth$arity$2(null,i__49738);
org.browjure.base.apply_command_BANG_(j);


var G__49944 = seq__49735;
var G__49945 = chunk__49736;
var G__49946 = count__49737;
var G__49947 = (i__49738 + (1));
seq__49735 = G__49944;
chunk__49736 = G__49945;
count__49737 = G__49946;
i__49738 = G__49947;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__49735);
if(temp__5825__auto__){
var seq__49735__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__49735__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__49735__$1);
var G__49949 = cljs.core.chunk_rest(seq__49735__$1);
var G__49950 = c__5694__auto__;
var G__49951 = cljs.core.count(c__5694__auto__);
var G__49952 = (0);
seq__49735 = G__49949;
chunk__49736 = G__49950;
count__49737 = G__49951;
i__49738 = G__49952;
continue;
} else {
var j = cljs.core.first(seq__49735__$1);
org.browjure.base.apply_command_BANG_(j);


var G__49953 = cljs.core.next(seq__49735__$1);
var G__49954 = null;
var G__49955 = (0);
var G__49956 = (0);
seq__49735 = G__49953;
chunk__49736 = G__49954;
count__49737 = G__49955;
i__49738 = G__49956;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
});
/**
 * Replay a recording, a step at a time.
 * 
 *   NAVIGATED, NOT TIMED. A reader needs as long as they need on a step,
 *   and a step that has gone by cannot be got back. Previous and Next move
 *   through the recording, and the left and right arrow keys do the same.
 * 
 *   `manifest.json` carries the count and the source for each step; a
 *   recording made before that manifest existed still replays, from the
 *   count in `commands.json`.
 * 
 *   `base` is the path the files sit under, empty for a static site whose
 *   files sit beside its index.html.
 */
org.browjure.base.load_commands_BANG_ = (function org$browjure$base$load_commands_BANG_(var_args){
var G__49741 = arguments.length;
switch (G__49741) {
case 0:
return org.browjure.base.load_commands_BANG_.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return org.browjure.base.load_commands_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(org.browjure.base.load_commands_BANG_.cljs$core$IFn$_invoke$arity$0 = (function (){
return org.browjure.base.load_commands_BANG_.cljs$core$IFn$_invoke$arity$1("");
}));

(org.browjure.base.load_commands_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (base){
return fetch((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(base)+"manifest.json")).then((function (response){
if(cljs.core.truth_(response.ok)){
return response.text().then((function (manifest_str){
var map__49742 = cognitect.transit.read(cognitect.transit.reader.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"json","json",1279968570)),manifest_str);
var map__49742__$1 = cljs.core.__destructure_map(map__49742);
var count = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49742__$1,new cljs.core.Keyword(null,"count","count",2139924085));
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49742__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
cljs.core.reset_BANG_(org.browjure.base.replay,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"base","base",185279322),base,new cljs.core.Keyword(null,"steps","steps",-128433302),org.browjure.base.group_steps(count,sources),new cljs.core.Keyword(null,"at","at",1476951349),(-1),new cljs.core.Keyword(null,"applied","applied",-1208896155),cljs.core.PersistentHashSet.EMPTY], null));

org.browjure.base.render_controls_BANG_();

return org.browjure.base.go_to_BANG_((0));
}));
} else {
return fetch((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(base)+"commands.json")).then((function (p1__49739_SHARP_){
return p1__49739_SHARP_.json();
})).then((function (n){
cljs.core.reset_BANG_(org.browjure.base.replay,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"base","base",185279322),base,new cljs.core.Keyword(null,"steps","steps",-128433302),org.browjure.base.group_steps(n,cljs.core.PersistentVector.EMPTY),new cljs.core.Keyword(null,"at","at",1476951349),(-1),new cljs.core.Keyword(null,"applied","applied",-1208896155),cljs.core.PersistentHashSet.EMPTY], null));

org.browjure.base.render_controls_BANG_();

return org.browjure.base.go_to_BANG_((0));
}));
}
})).catch((function (e){
return console.log("browjure: replay failed",e);
}));
}));

(org.browjure.base.load_commands_BANG_.cljs$lang$maxFixedArity = 1);

document.addEventListener("keydown",(function (e){
if(cljs.core.seq(new cljs.core.Keyword(null,"steps","steps",-128433302).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)))){
var G__49743 = e.key;
switch (G__49743) {
case "ArrowRight":
return org.browjure.base.go_to_BANG_((new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)) + (1)));

break;
case "ArrowLeft":
return org.browjure.base.go_to_BANG_((new cljs.core.Keyword(null,"at","at",1476951349).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.replay)) - (1)));

break;
default:
return null;

}
} else {
return null;
}
}));
var log_49966 = window.console.log;
(window.console.log = (function (){
var G__49744_49967 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("browjure","log","browjure/log",-877135194),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arguments], 0))], null);
(org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1 ? org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1(G__49744_49967) : org.browjure.base.chsk_send_BANG_.call(null,G__49744_49967));

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(log_49966,arguments);
}));
(window.onerror = (function (){
var G__49745_49968 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("browjure","error","browjure/error",-1401241814),cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arguments], 0))], null);
(org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1 ? org.browjure.base.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$1(G__49745_49968) : org.browjure.base.chsk_send_BANG_.call(null,G__49745_49968));

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(window.console.error,arguments);
}));

//# sourceMappingURL=org.browjure.base.js.map
