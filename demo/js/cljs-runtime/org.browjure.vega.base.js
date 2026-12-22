import "./cljs_env.js";
import "./cljs.core.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$vega_lite$6_5_0.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$vega_embed$8_0_0.js";
import "./org.browjure.state.js";
import "./org.browjure.base.js";
goog.provide('org.browjure.vega.base');
if((typeof org !== 'undefined') && (typeof org.browjure !== 'undefined') && (typeof org.browjure.vega !== 'undefined') && (typeof org.browjure.vega.base !== 'undefined') && (typeof org.browjure.vega.base.views !== 'undefined')){
} else {
org.browjure.vega.base.views = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
}
/**
 * vega-embed `spec` into `node`, retaining the view under `id`.
 */
org.browjure.vega.base.embed_BANG_ = (function org$browjure$vega$base$embed_BANG_(id,node,spec){
return shadow.esm.esm_import$esm_https_$$esm_sh$vega_embed$8_0_0.default(node,cljs.core.clj__GT_js(spec)).then((function (result){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.vega.base.views,cljs.core.assoc,(function (){var or__5162__auto__ = id;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"default","default",-1987822328);
}
})(),result.view);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(org.browjure.vega.base.views,cljs.core.assoc,new cljs.core.Keyword(null,"last","last",1105735132),result.view);

return result;
}));
});
/**
 * Answer a :capture request with the chart as SVG.
 * 
 *   SVG RATHER THAN PNG, because Vega can give vector where deck.gl cannot:
 *   deck draws to a WebGL raster canvas and has no vector to recover, while
 *   a Vega view renders to SVG at any size. toSVG is itself asynchronous, so
 *   the reply goes out from the promise rather than from the handler.
 */
org.browjure.vega.base.capture_reply = (function org$browjure$vega$base$capture_reply(request_id,id){
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(org.browjure.vega.base.views),(function (){var or__5162__auto__ = id;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"last","last",1105735132);
}
})());
if(cljs.core.truth_(temp__5823__auto__)){
var view = temp__5823__auto__;
return view.toSVG().then((function (svg){
return org.browjure.base.reply_BANG_(request_id,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"captured","captured",704575240),true,new cljs.core.Keyword(null,"format","format",-1306924766),new cljs.core.Keyword(null,"svg","svg",856789142),new cljs.core.Keyword(null,"svg","svg",856789142),svg], null));
})).catch((function (e){
return org.browjure.base.reply_BANG_(request_id,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"captured","captured",704575240),false,new cljs.core.Keyword(null,"error","error",-978969032),(""+"toSVG failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))], null));
}));
} else {
return org.browjure.base.reply_BANG_(request_id,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"captured","captured",704575240),false,new cljs.core.Keyword(null,"error","error",-978969032),"no Vega view has been embedded",new cljs.core.Keyword(null,"known-ids","known-ids",-617424284),cljs.core.vec(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.str,cljs.core.keys(cljs.core.deref(org.browjure.vega.base.views))))], null));
}
});
org.browjure.vega.base.dataset_component = (function org$browjure$vega$base$dataset_component(p__66744){
var map__66745 = p__66744;
var map__66745__$1 = cljs.core.__destructure_map(map__66745);
var data__GT_vega_spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66745__$1,new cljs.core.Keyword("vega","data->vega-spec","vega/data->vega-spec",-155039939));
var dependencies = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66745__$1,new cljs.core.Keyword("dataset","dependencies","dataset/dependencies",2019679717));
var style = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66745__$1,new cljs.core.Keyword(null,"style","style",-496642736));
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66745__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var data__GT_vega_spec__$1 = org.browjure.state.compile.cljs$core$IFn$_invoke$arity$2((data__GT_vega_spec["rep"]),new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(org.browjure.base.registry)));
var data = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"style","style",-496642736),style,new cljs.core.Keyword(null,"ref","ref",1289896967),(function (c){
return cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__66757){
var vec__66758 = p__66757;
var dep_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66758,(0),null);
var dep_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66758,(1),null);
return org.browjure.state.get_or_create_subject(dep_path,null).subscribe((function (r){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(data,cljs.core.assoc,dep_name,r);

return org.browjure.vega.base.embed_BANG_(id,c,(function (){var G__66762 = cljs.core.deref(data);
return (data__GT_vega_spec__$1.cljs$core$IFn$_invoke$arity$1 ? data__GT_vega_spec__$1.cljs$core$IFn$_invoke$arity$1(G__66762) : data__GT_vega_spec__$1.call(null,G__66762));
})());
}));
}),dependencies));
})], null)], null);
});
org.browjure.vega.base.embed_component = (function org$browjure$vega$base$embed_component(var_args){
var args__5903__auto__ = [];
var len__5897__auto___66813 = arguments.length;
var i__5898__auto___66814 = (0);
while(true){
if((i__5898__auto___66814 < len__5897__auto___66813)){
args__5903__auto__.push((arguments[i__5898__auto___66814]));

var G__66815 = (i__5898__auto___66814 + (1));
i__5898__auto___66814 = G__66815;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return org.browjure.vega.base.embed_component.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(org.browjure.vega.base.embed_component.cljs$core$IFn$_invoke$arity$variadic = (function (specs){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),(function (){var iter__5649__auto__ = (function org$browjure$vega$base$iter__66772(s__66773){
return (new cljs.core.LazySeq(null,(function (){
var s__66773__$1 = s__66773;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__66773__$1);
if(temp__5825__auto__){
var s__66773__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__66773__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__66773__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__66775 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__66774 = (0);
while(true){
if((i__66774 < size__5648__auto__)){
var spec = cljs.core._nth(c__5647__auto__,i__66774);
cljs.core.chunk_append(b__66775,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ref","ref",1289896967),((function (i__66774,spec,c__5647__auto__,size__5648__auto__,b__66775,s__66773__$2,temp__5825__auto__){
return (function (p1__66766_SHARP_){
return org.browjure.vega.base.embed_BANG_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(spec),p1__66766_SHARP_,spec);
});})(i__66774,spec,c__5647__auto__,size__5648__auto__,b__66775,s__66773__$2,temp__5825__auto__))
], null)], null));

var G__66819 = (i__66774 + (1));
i__66774 = G__66819;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__66775),org$browjure$vega$base$iter__66772(cljs.core.chunk_rest(s__66773__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__66775),null);
}
} else {
var spec = cljs.core.first(s__66773__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ref","ref",1289896967),((function (spec,s__66773__$2,temp__5825__auto__){
return (function (p1__66766_SHARP_){
return org.browjure.vega.base.embed_BANG_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(spec),p1__66766_SHARP_,spec);
});})(spec,s__66773__$2,temp__5825__auto__))
], null)], null),org$browjure$vega$base$iter__66772(cljs.core.rest(s__66773__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(specs);
})()], null);
}));

(org.browjure.vega.base.embed_component.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(org.browjure.vega.base.embed_component.cljs$lang$applyTo = (function (seq66767){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq66767));
}));

org.browjure.vega.base.create_viz_node = (function org$browjure$vega$base$create_viz_node(){
var node = document.createElement("div");
node.setAttribute("id","vega-viz");

return document.querySelector("body").appendChild(node);
});
org.browjure.vega.base.handler = (function org$browjure$vega$base$handler(p__66782){
var map__66783 = p__66782;
var map__66783__$1 = cljs.core.__destructure_map(map__66783);
var command = map__66783__$1;
var id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66783__$1,new cljs.core.Keyword(null,"id","id",-1388402092));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66783__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var payload = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66783__$1,new cljs.core.Keyword(null,"payload","payload",-383036092));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(type,new cljs.core.Keyword(null,"register-plugin","register-plugin",1705269136))){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(org.browjure.base.registry,cljs.core.update,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.merge,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol(null,"vega-embed","vega-embed",-424822024,null),shadow.esm.esm_import$esm_https_$$esm_sh$vega_embed$8_0_0.default], null)], 0));
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(type,new cljs.core.Keyword(null,"visualize","visualize",-44099815))){
console.log("vega base handler",command);

if(cljs.core.truth_(document.getElementById("#vega-viz"))){
} else {
org.browjure.vega.base.create_viz_node();
}

org.browjure.vega.base.embed_BANG_(new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(payload),"#vega-viz",payload);
} else {
}

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(type,new cljs.core.Keyword(null,"capture","capture",-677031143))){
return org.browjure.vega.base.capture_reply(new cljs.core.Keyword(null,"request-id","request-id",-985684093).cljs$core$IFn$_invoke$arity$1(command),new cljs.core.Keyword(null,"capture-id","capture-id",1908984009).cljs$core$IFn$_invoke$arity$1(command));
} else {
return null;
}
});
org.browjure.base.register_handler_BANG_(new cljs.core.Keyword(null,"vega","vega",-1657843081),org.browjure.vega.base.handler);
org.browjure.base.register_component_BANG_(new cljs.core.Keyword(null,"vega","vega",-1657843081),org.browjure.vega.base.embed_component);
org.browjure.base.register_component_BANG_(new cljs.core.Keyword(null,"vega-component","vega-component",1654004632),org.browjure.vega.base.dataset_component);

//# sourceMappingURL=org.browjure.vega.base.js.map
