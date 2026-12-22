import "./cljs_env.js";
import "./cljs.core.js";
import "./org.browjure.state.js";
import "./org.browjure.base.js";
import "./sablono.interpreter.js";
import "./org.browjure.deck.layers.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.js";
import "./goog.object.object.js";
import "./cognitect.transit.js";
import "./cljs_bean.core.js";
import "./helix.core.js";
import "./helix.dom.js";
import "./sci.core.js";
goog.provide('org.browjure.deck.base');
goog.scope(function(){
  org.browjure.deck.base.goog$module$goog$object = goog.module.get('goog.object');
});
org.browjure.deck.base.active_layers = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
org.browjure.deck.base.plugin_context = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
org.browjure.deck.base.assoc_cljs_data = (function org$browjure$deck$base$assoc_cljs_data(o,data){
org.browjure.deck.base.goog$module$goog$object.set(o,"data",cljs.core.to_array(data));

return o;
});
org.browjure.deck.base.set_tooltip = (function org$browjure$deck$base$set_tooltip(var_args){
var G__49657 = arguments.length;
switch (G__49657) {
case 2:
return org.browjure.deck.base.set_tooltip.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return org.browjure.deck.base.set_tooltip.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(org.browjure.deck.base.set_tooltip.cljs$core$IFn$_invoke$arity$2 = (function (p__49658,label){
var vec__49659 = p__49658;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49659,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49659,(1),null);
return org.browjure.deck.base.set_tooltip.cljs$core$IFn$_invoke$arity$3(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [x,y], null),label,cljs.core.PersistentArrayMap.EMPTY);
}));

(org.browjure.deck.base.set_tooltip.cljs$core$IFn$_invoke$arity$3 = (function (p__49662,label,p__49663){
var vec__49664 = p__49662;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49664,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49664,(1),null);
var map__49667 = p__49663;
var map__49667__$1 = cljs.core.__destructure_map(map__49667);
var font_color = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__49667__$1,new cljs.core.Keyword(null,"font-color","font-color",-2019660285),"white");
var tooltip = document.getElementById("tooltip");
var el = (cljs.core.truth_(tooltip)?tooltip:(function (){var new_el = document.createElement("div");
new_el.setAttribute("id","tooltip");

document.body.append(new_el);

return new_el;
})());
if(cljs.core.truth_(label)){
(el.innerHTML = label);

(el.style.display = "block");

(el.style.position = "absolute");

(el.style.zIndex = (10));

(el.style.left = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((x + (20)))+"px"));

(el.style.top = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((y + (20)))+"px"));

return (el.style.color = font_color);
} else {
return (el.style.display = "none");
}
}));

(org.browjure.deck.base.set_tooltip.cljs$lang$maxFixedArity = 3);

org.browjure.deck.base.set_hiccup_tooltip = (function org$browjure$deck$base$set_hiccup_tooltip(p__49668,hiccup){
var vec__49669 = p__49668;
var x = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49669,(0),null);
var y = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49669,(1),null);
var tooltip = document.getElementById("tooltip");
var el = (cljs.core.truth_(tooltip)?tooltip:(function (){var new_el = document.createElement("div");
new_el.setAttribute("id","tooltip");

document.body.append(new_el);

return new_el;
})());
if(cljs.core.truth_(hiccup)){
org.browjure.state.render_into(sablono.interpreter.element(hiccup),el);

(el.style.display = "block");

(el.style.position = "absolute");

(el.style.zIndex = (10));

(el.style.left = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((x + (20)))+"px"));

return (el.style.top = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((y + (20)))+"px"));
} else {
return (el.style.display = "none");
}
});
org.browjure.deck.base.compile_and_add_layer = (function org$browjure$deck$base$compile_and_add_layer(layer_props){
var compiled_layer_props = cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__49672){
var vec__49673 = p__49672;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49673,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49673,(1),null);
if(cljs.core.truth_(cognitect.transit.tagged_value_QMARK_(v))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,sci.core.eval_string.cljs$core$IFn$_invoke$arity$2(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","comp","cljs.core/comp",-2137591872,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","clj->js","cljs.core/clj->js",-1490083117,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,(v["rep"]),null,(1),null))], 0))))], 0)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"bindings","bindings",1271397192),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Symbol("js","console.log","js/console.log",-2005248266,null),console.log,new cljs.core.Symbol("js","document","js/document",311343521,null),document,new cljs.core.Symbol(null,"data-filter","data-filter",819088047,null),(function (p__49676){
var map__49677 = p__49676;
var map__49677__$1 = cljs.core.__destructure_map(map__49677);
var fp64 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49677__$1,new cljs.core.Keyword(null,"fp64","fp64",1314988535));
var filter_size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49677__$1,new cljs.core.Keyword(null,"filter-size","filter-size",-437273305));
return (new shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.DataFilterExtension(({"filterSize": filter_size, "fp64": fp64})));
}),new cljs.core.Symbol(null,"DataFilterExtension","DataFilterExtension",-1060952149,null),shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.DataFilterExtension,new cljs.core.Symbol(null,"set-tooltip","set-tooltip",-550723715,null),org.browjure.deck.base.set_tooltip,new cljs.core.Symbol(null,"set-hiccup-tooltip","set-hiccup-tooltip",2017825951,null),org.browjure.deck.base.set_hiccup_tooltip], null),new cljs.core.Keyword(null,"classes","classes",2037804510),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"allow","allow",-1857325745),new cljs.core.Keyword(null,"all","all",892129742)], null)], null))], null);
} else {
return null;
}
}),layer_props)));
var uses_functions_QMARK_ = cljs.core.some((function (p__49678){
var vec__49679 = p__49678;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49679,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49679,(1),null);
return cognitect.transit.tagged_value_QMARK_(v);
}),layer_props);
if(cljs.core.truth_(uses_functions_QMARK_)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.deck.base.active_layers,cljs.core.assoc,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(layer_props),cljs.core.apply.cljs$core$IFn$_invoke$arity$2((function (){var G__49682 = new cljs.core.Keyword(null,"layer-type","layer-type",816560917).cljs$core$IFn$_invoke$arity$1(layer_props);
return (org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1 ? org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1(G__49682) : org.browjure.deck.layers.key__GT_class.call(null,G__49682));
})(),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"geo-json-layer","geo-json-layer",1279697285),null], null), null),new cljs.core.Keyword(null,"layer-type","layer-type",816560917).cljs$core$IFn$_invoke$arity$1(layer_props)))?cljs_bean.core.__GT_js.cljs$core$IFn$_invoke$arity$1(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([layer_props,compiled_layer_props], 0))):org.browjure.deck.base.assoc_cljs_data(cljs_bean.core.__GT_js.cljs$core$IFn$_invoke$arity$1(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([layer_props,compiled_layer_props], 0))),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(layer_props)))], null)));

return (org.browjure.deck.base.rerender.cljs$core$IFn$_invoke$arity$0 ? org.browjure.deck.base.rerender.cljs$core$IFn$_invoke$arity$0() : org.browjure.deck.base.rerender.call(null));
} else {
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.deck.base.active_layers,cljs.core.assoc,new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(layer_props),cljs.core.apply.cljs$core$IFn$_invoke$arity$2((function (){var G__49683 = new cljs.core.Keyword(null,"layer-type","layer-type",816560917).cljs$core$IFn$_invoke$arity$1(layer_props);
return (org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1 ? org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1(G__49683) : org.browjure.deck.layers.key__GT_class.call(null,G__49683));
})(),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs_bean.core.__GT_js.cljs$core$IFn$_invoke$arity$1(layer_props)], null)));

return (org.browjure.deck.base.rerender.cljs$core$IFn$_invoke$arity$0 ? org.browjure.deck.base.rerender.cljs$core$IFn$_invoke$arity$0() : org.browjure.deck.base.rerender.call(null));
}
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.deck !== 'undefined') && (typeof org.browjure.deck.base !== 'undefined') && (typeof org.browjure.deck.base.default_view_state !== 'undefined')){
} else {
org.browjure.deck.base.default_view_state = cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"latitude","latitude",394867543),37.618889,new cljs.core.Keyword(null,"longitude","longitude",-1268876372),-122.375,new cljs.core.Keyword(null,"zoom","zoom",-1827487038),(10),new cljs.core.Keyword(null,"bearing","bearing",-1189702101),(0),new cljs.core.Keyword(null,"pitch","pitch",1495126700),(0)], null));
}
/**
 * Basemap used when a context carries none: Esri's World Light Gray Base.
 * 
 *   MUTED, BECAUSE A BASEMAP IS A BACKGROUND. OpenStreetMap standard was the
 *   default and it competes with the data drawn over it: green parkland and
 *   colored road classes read as values when the layer above is a population
 *   ramp. This one is grey and label-light, so a scene's own colors are the
 *   only colors.
 * 
 *   Keyless, like the OSM tiles it replaces. Note `{z}/{y}/{x}`, which is
 *   Esri's row-before-column order rather than the usual one; deck's TileLayer
 *   substitutes each placeholder wherever it appears, so the order costs
 *   nothing.
 * 
 *   react-map-gl is gone. Version 8 publishes no root export and no StaticMap,
 *   and 6 predates React 18. deck's own TileLayer needs no account and no
 *   second canvas, which also means a capture of the scene includes the map.
 * 
 *   CARTO's keyless light_all is deliberately not used: it answers 200 with a
 *   2 KB 4-bit PNG reading API KEY REQUIRED, which looks like a working
 *   basemap in the network tab. Measured 2026-12-21 by the geo-grid session,
 *   who chose this layer and whose numbers these are: 2,049 bytes for CARTO's
 *   placeholder against 6,877 for an Esri tile of real content.
 */
org.browjure.deck.base.default_basemap = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"provider","provider",-302056900),new cljs.core.Keyword(null,"esri-light-gray","esri-light-gray",-342880788),new cljs.core.Keyword(null,"url","url",276297046),(""+"https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/"+"World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"),new cljs.core.Keyword(null,"attribution","attribution",1937239286),"Esri, HERE, Garmin, (c) OpenStreetMap contributors"], null);
/**
 * A raster basemap as a deck layer, from `config`, or nil for :provider :none.
 * 
 *   Takes its configuration as an argument rather than reading a global: a
 *   mapbox token belongs to the context that supplied it, so two scenes in one
 *   page can differ and nothing has to be reset between them.
 * 
 *   Goes in :layers, ahead of the scene's own, rather than in :children, so
 *   there is one canvas rather than two. CARTO's keyless endpoint is
 *   deliberately not the default: it answers 200 with a PNG reading API KEY
 *   REQUIRED, which looks like a working basemap in the network tab.
 */
org.browjure.deck.base.basemap_layer = (function org$browjure$deck$base$basemap_layer(config){
var map__49684 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([org.browjure.deck.base.default_basemap,new cljs.core.Keyword(null,"basemap","basemap",417666872).cljs$core$IFn$_invoke$arity$1(config)], 0));
var map__49684__$1 = cljs.core.__destructure_map(map__49684);
var bm = map__49684__$1;
var provider = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49684__$1,new cljs.core.Keyword(null,"provider","provider",-302056900));
var url = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49684__$1,new cljs.core.Keyword(null,"url","url",276297046));
var token = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"mapbox-token","mapbox-token",1742898605).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"mapbox-token","mapbox-token",1742898605).cljs$core$IFn$_invoke$arity$1(bm);
}
})();
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(provider,new cljs.core.Keyword(null,"none","none",1333468478))){
return null;
} else {
var G__49686 = cljs.core.clj__GT_js(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"id","id",-1388402092),"browjure-basemap",new cljs.core.Keyword(null,"data","data",-232669377),(cljs.core.truth_((function (){var and__5160__auto__ = token;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(provider,new cljs.core.Keyword(null,"mapbox","mapbox",-2091402321));
} else {
return and__5160__auto__;
}
})())?(""+"https://api.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.png?access_token="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(token)):url),new cljs.core.Keyword(null,"minZoom","minZoom",1002989305),(0),new cljs.core.Keyword(null,"maxZoom","maxZoom",566190639),(19),new cljs.core.Keyword(null,"tileSize","tileSize",997837978),(256),new cljs.core.Keyword(null,"renderSubLayers","renderSubLayers",-1693220223),(function (props){
var p = cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$variadic(props,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"keywordize-keys","keywordize-keys",1310784252),false], 0));
var bbox = org.browjure.deck.base.goog$module$goog$object.get(org.browjure.deck.base.goog$module$goog$object.get(props,"tile"),"bbox");
var G__49688 = cljs.core.clj__GT_js(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p,"data"),"image",org.browjure.deck.base.goog$module$goog$object.get(props,"data"),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["bounds",new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [org.browjure.deck.base.goog$module$goog$object.get(bbox,"west"),org.browjure.deck.base.goog$module$goog$object.get(bbox,"south"),org.browjure.deck.base.goog$module$goog$object.get(bbox,"east"),org.browjure.deck.base.goog$module$goog$object.get(bbox,"north")], null)], 0)));
var fexpr__49687 = (org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1 ? org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"bitmap-layer","bitmap-layer",-326483793)) : org.browjure.deck.layers.key__GT_class.call(null,new cljs.core.Keyword(null,"bitmap-layer","bitmap-layer",-326483793)));
return (fexpr__49687.cljs$core$IFn$_invoke$arity$1 ? fexpr__49687.cljs$core$IFn$_invoke$arity$1(G__49688) : fexpr__49687.call(null,G__49688));
})], null));
var fexpr__49685 = (org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1 ? org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"tile-layer","tile-layer",192729190)) : org.browjure.deck.layers.key__GT_class.call(null,new cljs.core.Keyword(null,"tile-layer","tile-layer",192729190)));
return (fexpr__49685.cljs$core$IFn$_invoke$arity$1 ? fexpr__49685.cljs$core$IFn$_invoke$arity$1(G__49686) : fexpr__49685.call(null,G__49686));
}
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.deck !== 'undefined') && (typeof org.browjure.deck.base !== 'undefined') && (typeof org.browjure.deck.base.view_states !== 'undefined')){
} else {
org.browjure.deck.base.view_states = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
/**
 * deck's :onViewStateChange, recording the viewport under `id`.
 */
org.browjure.deck.base.remember_view_state = (function org$browjure$deck$base$remember_view_state(id){
return (function() { 
var G__49744__delegate = function (e,_){
var temp__5825__auto___49745 = org.browjure.deck.base.goog$module$goog$object.get(e,"viewState");
if(cljs.core.truth_(temp__5825__auto___49745)){
var vs_49746 = temp__5825__auto___49745;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(org.browjure.deck.base.view_states,cljs.core.update,id,cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"viewport","viewport",443342715),vs_49746], 0));
} else {
}

return org.browjure.deck.base.goog$module$goog$object.get(e,"viewState");
};
var G__49744 = function (e,var_args){
var _ = null;
if (arguments.length > 1) {
var G__49747__i = 0, G__49747__a = new Array(arguments.length -  1);
while (G__49747__i < G__49747__a.length) {G__49747__a[G__49747__i] = arguments[G__49747__i + 1]; ++G__49747__i;}
  _ = new cljs.core.IndexedSeq(G__49747__a,0,null);
} 
return G__49744__delegate.call(this,e,_);};
G__49744.cljs$lang$maxFixedArity = 1;
G__49744.cljs$lang$applyTo = (function (arglist__49748){
var e = cljs.core.first(arglist__49748);
var _ = cljs.core.rest(arglist__49748);
return G__49744__delegate(e,_);
});
G__49744.cljs$core$IFn$_invoke$arity$variadic = G__49744__delegate;
return G__49744;
})()
;
});
/**
 * The remembered viewport for `id`, else `fallback`.
 */
org.browjure.deck.base.view_state_for = (function org$browjure$deck$base$view_state_for(id,fallback){
var or__5162__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.deck.base.view_states),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,new cljs.core.Keyword(null,"viewport","viewport",443342715)], null));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return fallback;
}
});
/**
 * The viewport scene `id` should open at, given the caller's `asked`.
 * 
 *   A REMEMBERED VIEWPORT OUTRANKS THE CALLER, BUT ONLY FOR THE SAME CAMERA.
 *   Keeping the viewport across a redraw is the point: `visualize` re-sends
 *   the whole form, React remounts, and a fresh deck would otherwise snap
 *   back to `:initialViewState` and throw away a pan. But the memory used to
 *   outrank every later camera too, so a scene over one place followed by a
 *   scene over another drew the second at the first's viewport, off screen,
 *   with nothing in the console.
 * 
 *   So each entry records the camera it is relative to. When the caller asks
 *   for a camera it has not asked for before, that is a new scene rather than
 *   a redraw of the old one: the memory is dropped and the new camera used.
 *   Panning after that is remembered against the new camera.
 * 
 *   Comparison is by value through `js->clj`, because both sides are JS
 *   objects built by `clj->js` and `=` on those is identity.
 */
org.browjure.deck.base.camera_for = (function org$browjure$deck$base$camera_for(id,asked){
var map__49689 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.deck.base.view_states),id);
var map__49689__$1 = cljs.core.__destructure_map(map__49689);
var viewport = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49689__$1,new cljs.core.Keyword(null,"viewport","viewport",443342715));
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49689__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var changed_QMARK_ = (((!((asked == null)))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$1(asked),cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$1(from))));
if(changed_QMARK_){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.deck.base.view_states,cljs.core.assoc,id,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"from","from",1815293044),asked], null));
} else {
}

if(changed_QMARK_){
return asked;
} else {
var or__5162__auto__ = viewport;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return asked;
}
}
});
/**
 * Prepare a deck-component's props: the viewport it last had, plus the
 *   registry's layers alongside the ones the caller gave.
 * 
 *   ONE SCENE. `draw` and `visualize` used to build separate decks, so a
 *   draw after a visualize replaced the scene. A view built by visualize now
 *   carries the registry's layers too, and `rerender` refreshes that view
 *   rather than rendering past it.
 */
org.browjure.deck.base.deck_scene = (function org$browjure$deck$base$deck_scene(id,props){
var own = cljs.core.vec((function (){var or__5162__auto__ = (function (){var G__49690 = new cljs.core.Keyword(null,"layers","layers",1944875032).cljs$core$IFn$_invoke$arity$1(props);
if((G__49690 == null)){
return null;
} else {
return cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(G__49690);
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})());
var registry = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,cljs.core.vals(cljs.core.deref(org.browjure.deck.base.active_layers)));
var base = org.browjure.deck.base.basemap_layer(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.deref(org.browjure.deck.base.plugin_context),props], 0)));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(props,new cljs.core.Keyword(null,"glOptions","glOptions",417744457),cljs.core.clj__GT_js(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"preserveDrawingBuffer","preserveDrawingBuffer",187464949),true], null),new cljs.core.Keyword(null,"glOptions","glOptions",417744457).cljs$core$IFn$_invoke$arity$1(props)], 0))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"useDevicePixels","useDevicePixels",-570772944),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"useDevicePixels","useDevicePixels",-570772944).cljs$core$IFn$_invoke$arity$1(props);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(org.browjure.deck.base.plugin_context),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"capture","capture",-677031143),new cljs.core.Keyword(null,"device-pixels","device-pixels",2069646702)], null),true);
}
})(),new cljs.core.Keyword(null,"layers","layers",1944875032),cljs.core.to_array(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [base], null),own,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([registry], 0)))),new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837),org.browjure.deck.base.camera_for(id,new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837).cljs$core$IFn$_invoke$arity$1(props)),new cljs.core.Keyword(null,"onViewStateChange","onViewStateChange",-387161693),org.browjure.deck.base.remember_view_state(id)], 0));
});
/**
 * Return `props` with the viewport the user last set, under `id`.
 * 
 *   Applied to the MERGED props, not to a default, because a caller passing
 *   its own :initialViewState wins the macro's merge and would otherwise
 *   override the remembered view. Also installs :onViewStateChange so the
 *   viewport keeps being recorded.
 */
org.browjure.deck.base.deck_view_state = (function org$browjure$deck$base$deck_view_state(id,props){
var camera = org.browjure.deck.base.camera_for(id,new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837).cljs$core$IFn$_invoke$arity$1(props));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(props,new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837),camera,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"onViewStateChange","onViewStateChange",-387161693),org.browjure.deck.base.remember_view_state(id)], 0));
});
/**
 * Drop the remembered viewport for `id`, so the next draw re-frames.
 */
org.browjure.deck.base.forget_view_state_BANG_ = (function org$browjure$deck$base$forget_view_state_BANG_(id){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(org.browjure.deck.base.view_states,cljs.core.dissoc,id);
});
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.deck !== 'undefined') && (typeof org.browjure.deck.base !== 'undefined') && (typeof org.browjure.deck.base.decks !== 'undefined')){
} else {
org.browjure.deck.base.decks = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
/**
 * Create or update the deck for `id`, drawing into `container`.
 * 
 *   The container is one of the things React replaces on a remount, so the
 *   canvas is kept here and re-parented rather than rebuilt.
 */
org.browjure.deck.base.render_deck_BANG_ = (function org$browjure$deck$base$render_deck_BANG_(id,container,props){
var map__49691 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.deck.base.decks),id);
var map__49691__$1 = cljs.core.__destructure_map(map__49691);
var deck = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49691__$1,new cljs.core.Keyword(null,"deck","deck",1145325705));
var canvas = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49691__$1,new cljs.core.Keyword(null,"canvas","canvas",-1798817489));
var applied = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49691__$1,new cljs.core.Keyword(null,"applied","applied",-1208896155));
var props__$1 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(props,new cljs.core.Keyword(null,"children","children",-940561982),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"parent","parent",-878878779),new cljs.core.Keyword(null,"canvas","canvas",-1798817489)], 0));
if(cljs.core.truth_(deck)){
if(cljs.core.truth_((function (){var and__5160__auto__ = canvas;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = container;
if(cljs.core.truth_(and__5160__auto____$1)){
return (!((canvas.parentNode === container)));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
container.appendChild(canvas);
} else {
}

var asked_49749 = new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837).cljs$core$IFn$_invoke$arity$1(props__$1);
var moved_QMARK__49750 = (((!((asked_49749 == null)))) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$1(asked_49749),cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$1(applied))));
deck.setProps(cljs.core.clj__GT_js(((moved_QMARK__49750)?props__$1:cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props__$1,new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837)))));

if(moved_QMARK__49750){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.deck.base.decks,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [id,new cljs.core.Keyword(null,"applied","applied",-1208896155)], null),asked_49749);
} else {
}

return deck;
} else {
var cv = document.createElement("canvas");
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("static",getComputedStyle(container).position)){
(container.style.position = "relative");
} else {
}

var seq__49692_49751 = cljs.core.seq(cljs.core.vec(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(container.childNodes)));
var chunk__49693_49752 = null;
var count__49694_49753 = (0);
var i__49695_49754 = (0);
while(true){
if((i__49695_49754 < count__49694_49753)){
var n_49755 = chunk__49693_49752.cljs$core$IIndexed$_nth$arity$2(null,i__49695_49754);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((3),n_49755.nodeType)){
container.removeChild(n_49755);
} else {
}


var G__49756 = seq__49692_49751;
var G__49757 = chunk__49693_49752;
var G__49758 = count__49694_49753;
var G__49759 = (i__49695_49754 + (1));
seq__49692_49751 = G__49756;
chunk__49693_49752 = G__49757;
count__49694_49753 = G__49758;
i__49695_49754 = G__49759;
continue;
} else {
var temp__5825__auto___49760 = cljs.core.seq(seq__49692_49751);
if(temp__5825__auto___49760){
var seq__49692_49761__$1 = temp__5825__auto___49760;
if(cljs.core.chunked_seq_QMARK_(seq__49692_49761__$1)){
var c__5694__auto___49762 = cljs.core.chunk_first(seq__49692_49761__$1);
var G__49763 = cljs.core.chunk_rest(seq__49692_49761__$1);
var G__49764 = c__5694__auto___49762;
var G__49765 = cljs.core.count(c__5694__auto___49762);
var G__49766 = (0);
seq__49692_49751 = G__49763;
chunk__49693_49752 = G__49764;
count__49694_49753 = G__49765;
i__49695_49754 = G__49766;
continue;
} else {
var n_49767 = cljs.core.first(seq__49692_49761__$1);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((3),n_49767.nodeType)){
container.removeChild(n_49767);
} else {
}


var G__49768 = cljs.core.next(seq__49692_49761__$1);
var G__49769 = null;
var G__49770 = (0);
var G__49771 = (0);
seq__49692_49751 = G__49768;
chunk__49693_49752 = G__49769;
count__49694_49753 = G__49770;
i__49695_49754 = G__49771;
continue;
}
} else {
}
}
break;
}

(cv.style.width = "100%");

(cv.style.height = "100%");

(cv.style.display = "block");

container.appendChild(cv);

var d = (new org.browjure.deck.layers.deck_class(cljs.core.clj__GT_js(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(props__$1,new cljs.core.Keyword(null,"canvas","canvas",-1798817489),cv))));
if((container.clientHeight < (2))){
console.warn((""+"browjure/deck: the container for "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([id], 0)))+" is "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(container.clientHeight)+" pixels tall, so the scene"+" will not be visible. deck sizes itself from its container;"+" give it a height."));
} else {
}

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.deck.base.decks,cljs.core.assoc,id,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"deck","deck",1145325705),d,new cljs.core.Keyword(null,"canvas","canvas",-1798817489),cv,new cljs.core.Keyword(null,"applied","applied",-1208896155),new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837).cljs$core$IFn$_invoke$arity$1(props__$1)], null));

return d;
}
});
/**
 * The basemap from `config`, when there is one, then the scene's own layers.
 */
org.browjure.deck.base.scene_layers = (function org$browjure$deck$base$scene_layers(config,layers){
return cljs.core.to_array(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,cljs.core.cons(org.browjure.deck.base.basemap_layer(config),layers)));
});
/**
 * A sized element inside #app for the registry's scene.
 * 
 *   #app HAS NO HEIGHT OF ITS OWN. It is a bare div in the page browjure
 *   serves, so it is as tall as whatever is in it, and a deck sized from
 *   its container then collapses: measured 2026-12-21, an empty #app gave
 *   a canvas one pixel tall and a page that looked blank while every
 *   signal a caller checks said healthy. Reported by
 *   procedures-workbench, who caught it by the byte size of a screenshot.
 * 
 *   Owned here rather than guessed at in `render-deck!`, because a
 *   container a caller passes is theirs to size and this one is ours.
 */
org.browjure.deck.base.registry_host = (function org$browjure$deck$base$registry_host(){
var app = document.getElementById("app");
var or__5162__auto__ = document.getElementById("browjure-deck-host");
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var el = document.createElement("div");
(el.id = "browjure-deck-host");

(el.style.cssText = "width:100%;height:100vh");

var G__49696_49772 = document.getElementById("browjure-opening");
if((G__49696_49772 == null)){
} else {
G__49696_49772.remove();
}

app.appendChild(el);

return el;
}
});
org.browjure.deck.base.registry_deck_into_app_BANG_ = (function org$browjure$deck$base$registry_deck_into_app_BANG_(){
return org.browjure.deck.base.render_deck_BANG_(new cljs.core.Keyword(null,"registry","registry",1021159018),org.browjure.deck.base.registry_host(),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"controller","controller",2013778659),true,new cljs.core.Keyword(null,"pickingRadius","pickingRadius",473010889),(10),new cljs.core.Keyword(null,"glOptions","glOptions",417744457),({"preserveDrawingBuffer": true}),new cljs.core.Keyword(null,"useDevicePixels","useDevicePixels",-570772944),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(org.browjure.deck.base.plugin_context),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"capture","capture",-677031143),new cljs.core.Keyword(null,"device-pixels","device-pixels",2069646702)], null),true),new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837),org.browjure.deck.base.view_state_for(new cljs.core.Keyword(null,"registry","registry",1021159018),org.browjure.deck.base.default_view_state),new cljs.core.Keyword(null,"onViewStateChange","onViewStateChange",-387161693),org.browjure.deck.base.remember_view_state(new cljs.core.Keyword(null,"registry","registry",1021159018)),new cljs.core.Keyword(null,"layers","layers",1944875032),org.browjure.deck.base.scene_layers(cljs.core.deref(org.browjure.deck.base.plugin_context),cljs.core.vals(cljs.core.deref(org.browjure.deck.base.active_layers)))], null));
});
/**
 * Redraw after the registry changed.
 * 
 *   ONE SCENE, NOT TWO. When a `visualize` view is mounted, this refreshes
 *   THAT view, and the registry's layers reach the page because a
 *   deck-component includes them. Rendering a second deck straight into #app
 *   is what used to unmount a `visualize` scene: a `draw` after a `visualize`
 *   left the registry's layers alone on the page and reset the view, measured
 *   on 2026-12-20 as 99.99% of the frame changing.
 * 
 *   With no view mounted, `draw` is the whole scene and the registry's deck
 *   goes into #app as before.
 */
org.browjure.deck.base.rerender = (function org$browjure$deck$base$rerender(){
var refresh = org.browjure.base.rerender_view_BANG_;
var or__5162__auto__ = (function (){var and__5160__auto__ = refresh;
if(cljs.core.truth_(and__5160__auto__)){
return (refresh.cljs$core$IFn$_invoke$arity$0 ? refresh.cljs$core$IFn$_invoke$arity$0() : refresh.call(null));
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return org.browjure.deck.base.registry_deck_into_app_BANG_();
}
});
/**
 * The deck canvas as a PNG data URL, or nil when there is no canvas.
 * 
 *   PRESERVEDRAWINGBUFFER IS THE WHOLE TRICK. A WebGL canvas is cleared
 *   after the frame is composited unless its context was made with that
 *   flag, and toDataURL then returns a blank image of the right size and
 *   raises nothing: a capture that looks like it worked.
 */
org.browjure.deck.base.capture_png = (function org$browjure$deck$base$capture_png(){
var temp__5825__auto__ = document.querySelector("canvas");
if(cljs.core.truth_(temp__5825__auto__)){
var c = temp__5825__auto__;
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"png","png",551930691),new cljs.core.Keyword(null,"width","width",-384071477),c.width,new cljs.core.Keyword(null,"height","height",1025178622),c.height,new cljs.core.Keyword(null,"device-pixel-ratio","device-pixel-ratio",1715494416),(((c.clientWidth > (0)))?(c.width / c.clientWidth):(function (){var or__5162__auto__ = window.devicePixelRatio;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (1);
}
})()),new cljs.core.Keyword(null,"window-device-pixel-ratio","window-device-pixel-ratio",1534335756),(function (){var or__5162__auto__ = window.devicePixelRatio;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (1);
}
})(),new cljs.core.Keyword(null,"data-url","data-url",-1627669834),c.toDataURL("image/png")], null);
} else {
return null;
}
});
/**
 * Answer a :capture request with the canvas, the viewport and what is in it.
 */
org.browjure.deck.base.capture_reply = (function org$browjure$deck$base$capture_reply(request_id){
var shot = org.browjure.deck.base.capture_png();
return org.browjure.base.reply_BANG_(request_id,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"captured","captured",704575240),(!((shot == null))),new cljs.core.Keyword(null,"layer-ids","layer-ids",-1499832310),cljs.core.vec(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.keys(cljs.core.deref(org.browjure.deck.base.active_layers)))),new cljs.core.Keyword(null,"view-state","view-state",-976675614),(function (){var G__49697 = (function (){var or__5162__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.deck.base.view_states),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"deck-component","deck-component",484676833),new cljs.core.Keyword(null,"viewport","viewport",443342715)], null));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.deck.base.view_states),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"registry","registry",1021159018),new cljs.core.Keyword(null,"viewport","viewport",443342715)], null));
}
})();
if((G__49697 == null)){
return null;
} else {
return cljs.core.js__GT_clj.cljs$core$IFn$_invoke$arity$1(G__49697);
}
})()], null),shot], 0)));
});
org.browjure.deck.base.handler = (function org$browjure$deck$base$handler(p__49699){
var map__49700 = p__49699;
var map__49700__$1 = cljs.core.__destructure_map(map__49700);
var command = map__49700__$1;
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49700__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49700__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var payload = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49700__$1,new cljs.core.Keyword(null,"payload","payload",-383036092));
console.log("deck handler command: ",command);

var G__49701 = type;
var G__49701__$1 = (((G__49701 instanceof cljs.core.Keyword))?G__49701.fqn:null);
switch (G__49701__$1) {
case "mapbox-token":
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.deck.base.plugin_context,cljs.core.update,new cljs.core.Keyword(null,"mapbox-token","mapbox-token",1742898605),(function (p1__49698_SHARP_){
var or__5162__auto__ = p1__49698_SHARP_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return payload;
}
}));

break;
case "register-plugin":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(org.browjure.base.registry,cljs.core.update,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.merge,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__49702){
var vec__49703 = p__49702;
var key = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49703,(0),null);
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49703,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("org.browjure.deck.layers",cljs.core.name(key)),class$], null);
}),org.browjure.deck.layers.key__GT_class)),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Symbol("js","document","js/document",311343521,null),new cljs.core.Symbol(null,"deck-view-state","deck-view-state",-35210427,null),new cljs.core.Symbol(null,"render-deck!","render-deck!",-1773324407,null),new cljs.core.Symbol(null,"data-filter","data-filter",819088047,null),new cljs.core.Symbol(null,"deck-scene","deck-scene",562631391,null),new cljs.core.Symbol(null,"set-hiccup-tooltip","set-hiccup-tooltip",2017825951,null),new cljs.core.Symbol(null,"deck-remember-view-state","deck-remember-view-state",485473039,null),new cljs.core.Symbol(null,"set-tooltip","set-tooltip",-550723715,null),new cljs.core.Symbol(null,"DataFilterExtension","DataFilterExtension",-1060952149,null),new cljs.core.Symbol("js","console.log","js/console.log",-2005248266,null)],[document,org.browjure.deck.base.deck_view_state,org.browjure.deck.base.render_deck_BANG_,(function (p__49706){
var map__49707 = p__49706;
var map__49707__$1 = cljs.core.__destructure_map(map__49707);
var fp64 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49707__$1,new cljs.core.Keyword(null,"fp64","fp64",1314988535));
var filter_size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49707__$1,new cljs.core.Keyword(null,"filter-size","filter-size",-437273305));
return (new shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.DataFilterExtension(({"filterSize": filter_size, "fp64": fp64})));
}),org.browjure.deck.base.deck_scene,org.browjure.deck.base.set_hiccup_tooltip,org.browjure.deck.base.remember_view_state,org.browjure.deck.base.set_tooltip,shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.DataFilterExtension,console.log])], 0))], 0));

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(org.browjure.deck.base.plugin_context,cljs.core.merge,cljs.core.select_keys(payload,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mapbox-token","mapbox-token",1742898605),new cljs.core.Keyword(null,"basemap","basemap",417666872),new cljs.core.Keyword(null,"capture","capture",-677031143)], null)));

break;
case "capture":
return org.browjure.deck.base.capture_reply(new cljs.core.Keyword(null,"request-id","request-id",-985684093).cljs$core$IFn$_invoke$arity$1(command));

break;
case "visualize":
org.browjure.deck.base.compile_and_add_layer(payload);

return org.browjure.deck.base.rerender();

break;
case "erase":
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(org.browjure.deck.base.active_layers,cljs.core.dissoc,payload);

return org.browjure.deck.base.rerender();

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__49701__$1))));

}
});
org.browjure.deck.base.compile = (function org$browjure$deck$base$compile(form){
return sci.core.eval_string.cljs$core$IFn$_invoke$arity$2(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([form], 0)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"bindings","bindings",1271397192),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Symbol("js","console.log","js/console.log",-2005248266,null),console.log,new cljs.core.Symbol("js","document","js/document",311343521,null),document,new cljs.core.Symbol(null,"set-tooltip","set-tooltip",-550723715,null),org.browjure.deck.base.set_tooltip,new cljs.core.Symbol(null,"data-filter","data-filter",819088047,null),(function (p__49708){
var map__49709 = p__49708;
var map__49709__$1 = cljs.core.__destructure_map(map__49709);
var fp64 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49709__$1,new cljs.core.Keyword(null,"fp64","fp64",1314988535));
var filter_size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49709__$1,new cljs.core.Keyword(null,"filter-size","filter-size",-437273305));
return (new shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.DataFilterExtension(({"filterSize": filter_size, "fp64": fp64})));
}),new cljs.core.Symbol(null,"DataFilterExtension","DataFilterExtension",-1060952149,null),shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.DataFilterExtension,new cljs.core.Symbol(null,"set-path-value","set-path-value",424354368,null),org.browjure.state.set_path_value], null),new cljs.core.Keyword(null,"classes","classes",2037804510),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"allow","allow",-1857325745),new cljs.core.Keyword(null,"all","all",892129742)], null)], null));
});
org.browjure.deck.base.compile_layer_props = (function org$browjure$deck$base$compile_layer_props(layer_props){
var compiled_layer_props = cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (p__49710){
var vec__49711 = p__49710;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49711,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49711,(1),null);
if(cljs.core.truth_(cognitect.transit.tagged_value_QMARK_(v))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [k,sci.core.eval_string.cljs$core$IFn$_invoke$arity$2(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","comp","cljs.core/comp",-2137591872,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","clj->js","cljs.core/clj->js",-1490083117,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,(v["rep"]),null,(1),null))], 0))))], 0)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"bindings","bindings",1271397192),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Symbol("js","console.log","js/console.log",-2005248266,null),console.log,new cljs.core.Symbol("js","document","js/document",311343521,null),document,new cljs.core.Symbol(null,"data-filter","data-filter",819088047,null),(function (p__49714){
var map__49715 = p__49714;
var map__49715__$1 = cljs.core.__destructure_map(map__49715);
var fp64 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49715__$1,new cljs.core.Keyword(null,"fp64","fp64",1314988535));
var filter_size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49715__$1,new cljs.core.Keyword(null,"filter-size","filter-size",-437273305));
return (new shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.DataFilterExtension(({"filterSize": filter_size, "fp64": fp64})));
}),new cljs.core.Symbol(null,"DataFilterExtension","DataFilterExtension",-1060952149,null),shadow.esm.esm_import$esm_https_$$esm_sh$$deck_gl$extensions$9_4_2.DataFilterExtension,new cljs.core.Symbol(null,"set-tooltip","set-tooltip",-550723715,null),org.browjure.deck.base.set_tooltip,new cljs.core.Symbol(null,"set-path-value","set-path-value",424354368,null),org.browjure.state.set_path_value], null),new cljs.core.Keyword(null,"classes","classes",2037804510),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"allow","allow",-1857325745),new cljs.core.Keyword(null,"all","all",892129742)], null)], null))], null);
} else {
return null;
}
}),layer_props)));
var uses_functions_QMARK_ = cljs.core.some((function (p__49716){
var vec__49717 = p__49716;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49717,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49717,(1),null);
return cognitect.transit.tagged_value_QMARK_(v);
}),layer_props);
if(cljs.core.truth_(uses_functions_QMARK_)){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2((function (){var G__49720 = new cljs.core.Keyword(null,"layer-type","layer-type",816560917).cljs$core$IFn$_invoke$arity$1(layer_props);
return (org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1 ? org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1(G__49720) : org.browjure.deck.layers.key__GT_class.call(null,G__49720));
})(),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"geo-json-layer","geo-json-layer",1279697285),null], null), null),new cljs.core.Keyword(null,"layer-type","layer-type",816560917).cljs$core$IFn$_invoke$arity$1(layer_props)))?cljs_bean.core.__GT_js.cljs$core$IFn$_invoke$arity$1(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([layer_props,compiled_layer_props], 0))):org.browjure.deck.base.assoc_cljs_data(cljs_bean.core.__GT_js.cljs$core$IFn$_invoke$arity$1(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([layer_props,compiled_layer_props], 0))),new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(layer_props)))], null));
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2((function (){var G__49721 = new cljs.core.Keyword(null,"layer-type","layer-type",816560917).cljs$core$IFn$_invoke$arity$1(layer_props);
return (org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1 ? org.browjure.deck.layers.key__GT_class.cljs$core$IFn$_invoke$arity$1(G__49721) : org.browjure.deck.layers.key__GT_class.call(null,G__49721));
})(),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs_bean.core.__GT_js.cljs$core$IFn$_invoke$arity$1(layer_props)], null));
}
});
org.browjure.deck.base.embed_component = (function org$browjure$deck$base$embed_component(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49774 = arguments.length;
var i__5898__auto___49775 = (0);
while(true){
if((i__5898__auto___49775 < len__5897__auto___49774)){
args__5903__auto__.push((arguments[i__5898__auto___49775]));

var G__49776 = (i__5898__auto___49775 + (1));
i__5898__auto___49775 = G__49776;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return org.browjure.deck.base.embed_component.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(org.browjure.deck.base.embed_component.cljs$core$IFn$_invoke$arity$variadic = (function (config_or_layers){
var layers = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"layer-type","layer-type",816560917),config_or_layers);
var config = (function (){var or__5162__auto__ = cljs.core.some(cljs.core.identity,cljs.core.filter.cljs$core$IFn$_invoke$arity$2(cljs.core.map_QMARK_,config_or_layers));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.PersistentArrayMap.EMPTY;
}
})();
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"width","width",-384071477),"600px",new cljs.core.Keyword(null,"height","height",1025178622),"600px"], null),new cljs.core.Keyword(null,"ref","ref",1289896967),(function (c){
if(cljs.core.truth_(c)){
return org.browjure.deck.base.render_deck_BANG_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"embed","embed",-1354913349);
}
})(),c,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"controller","controller",2013778659),true,new cljs.core.Keyword(null,"pickingRadius","pickingRadius",473010889),(10),new cljs.core.Keyword(null,"glOptions","glOptions",417744457),({"preserveDrawingBuffer": true}),new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837),(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"initial-view-state","initial-view-state",1367461903).cljs$core$IFn$_invoke$arity$1(config);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return org.browjure.deck.base.default_view_state;
}
})(),new cljs.core.Keyword(null,"layers","layers",1944875032),org.browjure.deck.base.scene_layers(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.deref(org.browjure.deck.base.plugin_context),config], 0)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(org.browjure.deck.base.compile_layer_props,layers))], null));
} else {
return null;
}
})], null),new cljs.core.Keyword(null,"container-props","container-props",-1692729191).cljs$core$IFn$_invoke$arity$1(config)], 0))], null);
}));

(org.browjure.deck.base.embed_component.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(org.browjure.deck.base.embed_component.cljs$lang$applyTo = (function (seq49722){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49722));
}));


org.browjure.deck.base.deck_component = (function (){var G__49724 = (function org$browjure$deck$base$deck_component_render(props__43747__auto__,maybe_ref__43748__auto__){
var vec__49725 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [helix.core.extract_cljs_props(props__43747__auto__),maybe_ref__43748__auto__], null);
var props = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49725,(0),null);

var dep_values = cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__49729){
var vec__49730 = p__49729;
var dep_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49730,(0),null);
var dep_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49730,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [dep_name,org.browjure.state.use_path_sub(dep_path,null)], null);
}),new cljs.core.Keyword("dataset","dependencies","dataset/dependencies",2019679717).cljs$core$IFn$_invoke$arity$1(props))));
var view_state = org.browjure.state.use_path_sub(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"view-state","view-state",-976675614)], null),null);
var map__49728 = props;
var map__49728__$1 = cljs.core.__destructure_map(map__49728);
var data__GT_layers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49728__$1,new cljs.core.Keyword("deck","data->layers","deck/data->layers",-2136602585));
var data__GT_layers__$1 = org.browjure.deck.base.compile((data__GT_layers["rep"]));
var container_props_fn = (cljs.core.truth_(new cljs.core.Keyword(null,"container-props-fn","container-props-fn",1109831263).cljs$core$IFn$_invoke$arity$1(props))?org.browjure.deck.base.compile((new cljs.core.Keyword(null,"container-props-fn","container-props-fn",1109831263).cljs$core$IFn$_invoke$arity$1(props)["rep"])):(function (){
return cljs.core.PersistentArrayMap.EMPTY;
}));
var container_props = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"container-props","container-props",-1692729191).cljs$core$IFn$_invoke$arity$1(props),(container_props_fn.cljs$core$IFn$_invoke$arity$1 ? container_props_fn.cljs$core$IFn$_invoke$arity$1(dep_values) : container_props_fn.call(null,dep_values))], 0));
var G__49733 = "div";
var G__49734 = helix.impl.props.merge_obj((function (){var obj49737 = ({"ref":(function (c){
if(cljs.core.truth_(c)){
return org.browjure.deck.base.render_deck_BANG_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(props);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"deck-component","deck-component",484676833);
}
})(),c,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"controller","controller",2013778659),true,new cljs.core.Keyword(null,"pickingRadius","pickingRadius",473010889),(10),new cljs.core.Keyword(null,"glOptions","glOptions",417744457),({"preserveDrawingBuffer": true}),new cljs.core.Keyword(null,"initialViewState","initialViewState",740431837),(function (){var or__5162__auto__ = cljs.core.clj__GT_js(view_state);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"initial-view-state","initial-view-state",1367461903).cljs$core$IFn$_invoke$arity$1(props);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return org.browjure.deck.base.default_view_state;
}
}
})(),new cljs.core.Keyword(null,"layers","layers",1944875032),cljs.core.partial.cljs$core$IFn$_invoke$arity$3(org.browjure.deck.base.scene_layers,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.deref(org.browjure.deck.base.plugin_context),props], 0)),cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__49738){
var vec__49739 = p__49738;
var layer_type = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49739,(0),null);
var layers = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49739,(1),null);
return cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (layer){
return org.browjure.deck.base.compile_layer_props(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(layer,new cljs.core.Keyword(null,"layer-type","layer-type",816560917),layer_type));
}),layers));
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(data__GT_layers__$1.cljs$core$IFn$_invoke$arity$1 ? data__GT_layers__$1.cljs$core$IFn$_invoke$arity$1(dep_values) : data__GT_layers__$1.call(null,dep_values))], 0)))], null));
} else {
return null;
}
})});
return obj49737;
})(),helix.impl.props._dom_props.cljs$core$IFn$_invoke$arity$1(container_props));
var G__49735 = helix.impl.props.or_undefined((""+"deck"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(props))));
return (helix.core.jsx.cljs$core$IFn$_invoke$arity$3 ? helix.core.jsx.cljs$core$IFn$_invoke$arity$3(G__49733,G__49734,G__49735) : helix.core.jsx.call(null,G__49733,G__49734,G__49735));
});
if(goog.DEBUG === true){
var G__49742 = G__49724;
(G__49742.displayName = "org.browjure.deck.base/deck-component");

return G__49742;
} else {
return G__49724;
}
})();



org.browjure.base.register_handler_BANG_(new cljs.core.Keyword(null,"deck","deck",1145325705),org.browjure.deck.base.handler);
org.browjure.base.register_component_BANG_(new cljs.core.Keyword(null,"deck","deck",1145325705),org.browjure.deck.base.embed_component);
org.browjure.base.register_component_BANG_(new cljs.core.Keyword(null,"deck-component","deck-component",484676833),org.browjure.deck.base.deck_component);

//# sourceMappingURL=org.browjure.deck.base.js.map
