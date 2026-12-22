import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.tagged_literals.js";
import "./goog.object.object.js";
import "./sci.impl.types.js";
import "./sci.impl.jit.js";
import "./clojure.string.js";
import "./sci.ctx_store.js";
import "./sci.impl.async_macro.js";
import "./sci.impl.deftype.js";
import "./sci.impl.evaluator.js";
import "./sci.impl.faster.js";
import "./sci.impl.fns.js";
import "./sci.impl.interop.js";
import "./sci.impl.load.js";
import "./sci.impl.macros.js";
import "./sci.impl.records.js";
import "./sci.impl.resolve.js";
import "./sci.impl.utils.js";
import "./sci.impl.vars.js";
import "./sci.lang.js";
goog.provide('sci.impl.analyzer');
goog.scope(function(){
  sci.impl.analyzer.goog$module$goog$object = goog.module.get('goog.object');
});
sci.impl.analyzer.recur_target = (function sci$impl$analyzer$recur_target(ctx){
return new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536).cljs$core$IFn$_invoke$arity$1(ctx);
});
sci.impl.analyzer.with_recur_target = (function sci$impl$analyzer$with_recur_target(ctx,v){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536),v);
});
sci.impl.analyzer.without_recur_target = (function sci$impl$analyzer$without_recur_target(var_args){
var G__54515 = arguments.length;
switch (G__54515) {
case 1:
return sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1 = (function (ctx){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536),false);
}));

(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$2 = (function (ctx,reason){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ctx,new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536),false,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"no-recur-reason","no-recur-reason",-1993064353),reason], 0));
}));

(sci.impl.analyzer.without_recur_target.cljs$lang$maxFixedArity = 2);

sci.impl.analyzer.recur_target_QMARK_ = (function sci$impl$analyzer$recur_target_QMARK_(ctx){
return new cljs.core.Keyword(null,"recur-target","recur-target",-1909494536).cljs$core$IFn$_invoke$arity$1(ctx);
});
sci.impl.analyzer.throw_error_with_location = (function sci$impl$analyzer$throw_error_with_location(msg,node){
return sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$3(msg,node,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"phase","phase",575722892),"analysis"], null));
});




/**
 * True when x is an analyzed child whose value is already known: a
 *   ConstantNode, or a value that evaluates to itself (a class, a symbol, a
 *   constant collection).
 */
sci.impl.analyzer.const_node_QMARK_ = (function sci$impl$analyzer$const_node_QMARK_(x){
return (!(sci.impl.types.eval_node_QMARK_(x)));
});
sci.impl.analyzer.const_node_val = (function sci$impl$analyzer$const_node_val(x){
return x;
});
sci.impl.analyzer.analyze_children_tail = (function sci$impl$analyzer$analyze_children_tail(ctx,children){
var non_tail_ctx = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var children__$1 = cljs.core.seq(children);
var analyzed = cljs.core.PersistentVector.EMPTY;
while(true){
var temp__5823__auto__ = cljs.core.next(children__$1);
if(temp__5823__auto__){
var nxt = temp__5823__auto__;
var G__56829 = nxt;
var G__56830 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(analyzed,(function (){var G__54534 = non_tail_ctx;
var G__54535 = cljs.core.first(children__$1);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54534,G__54535) : sci.impl.analyzer.analyze.call(null,G__54534,G__54535));
})());
children__$1 = G__56829;
analyzed = G__56830;
continue;
} else {
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(analyzed,(function (){var G__54538 = ctx;
var G__54539 = cljs.core.first(children__$1);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54538,G__54539) : sci.impl.analyzer.analyze.call(null,G__54538,G__54539));
})());
}
break;
}
});
sci.impl.analyzer.return_do = (function sci$impl$analyzer$return_do(ctx,expr,children){
var child_count = cljs.core.count(children);
if((child_count > (5))){
var node1 = (function (){var G__54547 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var G__54548 = expr;
var G__54549 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3(G__54547,G__54548,G__54549) : sci.impl.analyzer.return_do.call(null,G__54547,G__54548,G__54549));
})();
var node2 = (function (){var G__54550 = ctx;
var G__54551 = expr;
var G__54552 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_do.cljs$core$IFn$_invoke$arity$3(G__54550,G__54551,G__54552) : sci.impl.analyzer.return_do.call(null,G__54550,G__54551,G__54552));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node1,ctx__$1,bindings);

return sci.impl.types.eval(node2,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"do","do",46310725),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [node1,node2], null)], null));
} else {
return n__45594__auto__;
}
} else {
var analyzed_children = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__54556 = child_count;
switch (G__54556) {
case (0):
return null;

break;
case (1):
return cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));

break;
case (2):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node0,ctx__$1,bindings);

return sci.impl.types.eval(node1,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node0,ctx__$1,bindings);

sci.impl.types.eval(node1,ctx__$1,bindings);

return sci.impl.types.eval(node2,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var node3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node0,ctx__$1,bindings);

sci.impl.types.eval(node1,ctx__$1,bindings);

sci.impl.types.eval(node2,ctx__$1,bindings);

return sci.impl.types.eval(node3,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var node3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var node4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.types.eval(node0,ctx__$1,bindings);

sci.impl.types.eval(node1,ctx__$1,bindings);

sci.impl.types.eval(node2,ctx__$1,bindings);

sci.impl.types.eval(node3,ctx__$1,bindings);

return sci.impl.types.eval(node4,ctx__$1,bindings);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__54556))));

}
})();
if((child_count > (1))){
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"do","do",46310725),analyzed_children], null));
} else {
return n__45594__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_or = (function sci$impl$analyzer$return_or(ctx,expr,children){
var child_count_SHARP_ = cljs.core.count(children);
if((child_count_SHARP_ > (5))){
var a0_SHARP_ = (function (){var G__54576 = ctx;
var G__54577 = expr;
var G__54578 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3(G__54576,G__54577,G__54578) : sci.impl.analyzer.return_or.call(null,G__54576,G__54577,G__54578));
})();
var a1_SHARP_ = (function (){var G__54579 = ctx;
var G__54580 = expr;
var G__54581 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_or.cljs$core$IFn$_invoke$arity$3(G__54579,G__54580,G__54581) : sci.impl.analyzer.return_or.call(null,G__54579,G__54580,G__54581));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a0_SHARP_,a1_SHARP_], null)], null));
} else {
return n__45594__auto__;
}
} else {
var children__$1 = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__54585 = child_count_SHARP_;
switch (G__54585) {
case (0):
return null;

break;
case (1):
var G__54588 = ctx;
var G__54589 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54588,G__54589) : sci.impl.analyzer.analyze.call(null,G__54588,G__54589));

break;
case (2):
var a0_SHARP_ = (function (){var G__54590 = ctx;
var G__54591 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54590,G__54591) : sci.impl.analyzer.analyze.call(null,G__54590,G__54591));
})();
var a1_SHARP_ = (function (){var G__54592 = ctx;
var G__54593 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54592,G__54593) : sci.impl.analyzer.analyze.call(null,G__54592,G__54593));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var a0_SHARP_ = (function (){var G__54594 = ctx;
var G__54595 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54594,G__54595) : sci.impl.analyzer.analyze.call(null,G__54594,G__54595));
})();
var a1_SHARP_ = (function (){var G__54596 = ctx;
var G__54597 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54596,G__54597) : sci.impl.analyzer.analyze.call(null,G__54596,G__54597));
})();
var a2_SHARP_ = (function (){var G__54598 = ctx;
var G__54599 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54598,G__54599) : sci.impl.analyzer.analyze.call(null,G__54598,G__54599));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
}
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var a0_SHARP_ = (function (){var G__54607 = ctx;
var G__54608 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54607,G__54608) : sci.impl.analyzer.analyze.call(null,G__54607,G__54608));
})();
var a1_SHARP_ = (function (){var G__54610 = ctx;
var G__54611 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54610,G__54611) : sci.impl.analyzer.analyze.call(null,G__54610,G__54611));
})();
var a2_SHARP_ = (function (){var G__54612 = ctx;
var G__54613 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54612,G__54613) : sci.impl.analyzer.analyze.call(null,G__54612,G__54613));
})();
var a3_SHARP_ = (function (){var G__54615 = ctx;
var G__54616 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54615,G__54616) : sci.impl.analyzer.analyze.call(null,G__54615,G__54616));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return sci.impl.types.eval(a3_SHARP_,ctx__$1,bindings);
}
}
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var a0_SHARP_ = (function (){var G__54624 = ctx;
var G__54625 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54624,G__54625) : sci.impl.analyzer.analyze.call(null,G__54624,G__54625));
})();
var a1_SHARP_ = (function (){var G__54626 = ctx;
var G__54627 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54626,G__54627) : sci.impl.analyzer.analyze.call(null,G__54626,G__54627));
})();
var a2_SHARP_ = (function (){var G__54628 = ctx;
var G__54629 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54628,G__54629) : sci.impl.analyzer.analyze.call(null,G__54628,G__54629));
})();
var a3_SHARP_ = (function (){var G__54630 = ctx;
var G__54631 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54630,G__54631) : sci.impl.analyzer.analyze.call(null,G__54630,G__54631));
})();
var a4_SHARP_ = (function (){var G__54634 = ctx;
var G__54635 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(4));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54634,G__54635) : sci.impl.analyzer.analyze.call(null,G__54634,G__54635));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var or__5162__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
var or__5162__auto____$3 = sci.impl.types.eval(a3_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(or__5162__auto____$3)){
return or__5162__auto____$3;
} else {
return sci.impl.types.eval(a4_SHARP_,ctx__$1,bindings);
}
}
}
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__54585))));

}
})();
if((child_count_SHARP_ > (1))){
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),children__$1], null));
} else {
return n__45594__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_and = (function sci$impl$analyzer$return_and(ctx,expr,children){
var child_count_SHARP_ = cljs.core.count(children);
if((child_count_SHARP_ > (5))){
var a0_SHARP_ = (function (){var G__54648 = ctx;
var G__54649 = expr;
var G__54650 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3(G__54648,G__54649,G__54650) : sci.impl.analyzer.return_and.call(null,G__54648,G__54649,G__54650));
})();
var a1_SHARP_ = (function (){var G__54651 = ctx;
var G__54652 = expr;
var G__54653 = cljs.core.drop.cljs$core$IFn$_invoke$arity$2((5),children);
return (sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.return_and.cljs$core$IFn$_invoke$arity$3(G__54651,G__54652,G__54653) : sci.impl.analyzer.return_and.call(null,G__54651,G__54652,G__54653));
})();
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"and","and",-971899817),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [a0_SHARP_,a1_SHARP_], null)], null));
} else {
return n__45594__auto__;
}
} else {
var children__$1 = sci.impl.analyzer.analyze_children_tail(ctx,children);
var node = (function (){var G__54662 = child_count_SHARP_;
switch (G__54662) {
case (0):
return true;

break;
case (1):
var G__54663 = ctx;
var G__54664 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54663,G__54664) : sci.impl.analyzer.analyze.call(null,G__54663,G__54664));

break;
case (2):
var a0_SHARP_ = (function (){var G__54666 = ctx;
var G__54667 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54666,G__54667) : sci.impl.analyzer.analyze.call(null,G__54666,G__54667));
})();
var a1_SHARP_ = (function (){var G__54668 = ctx;
var G__54669 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54668,G__54669) : sci.impl.analyzer.analyze.call(null,G__54668,G__54669));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
return sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var a0_SHARP_ = (function (){var G__54673 = ctx;
var G__54674 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54673,G__54674) : sci.impl.analyzer.analyze.call(null,G__54673,G__54674));
})();
var a1_SHARP_ = (function (){var G__54676 = ctx;
var G__54677 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54676,G__54677) : sci.impl.analyzer.analyze.call(null,G__54676,G__54677));
})();
var a2_SHARP_ = (function (){var G__54678 = ctx;
var G__54679 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54678,G__54679) : sci.impl.analyzer.analyze.call(null,G__54678,G__54679));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$1)){
return sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var a0_SHARP_ = (function (){var G__54683 = ctx;
var G__54684 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54683,G__54684) : sci.impl.analyzer.analyze.call(null,G__54683,G__54684));
})();
var a1_SHARP_ = (function (){var G__54690 = ctx;
var G__54691 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54690,G__54691) : sci.impl.analyzer.analyze.call(null,G__54690,G__54691));
})();
var a2_SHARP_ = (function (){var G__54693 = ctx;
var G__54694 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54693,G__54694) : sci.impl.analyzer.analyze.call(null,G__54693,G__54694));
})();
var a3_SHARP_ = (function (){var G__54699 = ctx;
var G__54700 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54699,G__54700) : sci.impl.analyzer.analyze.call(null,G__54699,G__54700));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$1)){
var and__5160__auto____$2 = sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$2)){
return sci.impl.types.eval(a3_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto____$2;
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var a0_SHARP_ = (function (){var G__54707 = ctx;
var G__54708 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(0));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54707,G__54708) : sci.impl.analyzer.analyze.call(null,G__54707,G__54708));
})();
var a1_SHARP_ = (function (){var G__54710 = ctx;
var G__54711 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(1));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54710,G__54711) : sci.impl.analyzer.analyze.call(null,G__54710,G__54711));
})();
var a2_SHARP_ = (function (){var G__54714 = ctx;
var G__54715 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(2));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54714,G__54715) : sci.impl.analyzer.analyze.call(null,G__54714,G__54715));
})();
var a3_SHARP_ = (function (){var G__54716 = ctx;
var G__54717 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54716,G__54717) : sci.impl.analyzer.analyze.call(null,G__54716,G__54717));
})();
var a4_SHARP_ = (function (){var G__54718 = ctx;
var G__54719 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children__$1,(4));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__54718,G__54719) : sci.impl.analyzer.analyze.call(null,G__54718,G__54719));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var and__5160__auto__ = sci.impl.types.eval(a0_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = sci.impl.types.eval(a1_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$1)){
var and__5160__auto____$2 = sci.impl.types.eval(a2_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$2)){
var and__5160__auto____$3 = sci.impl.types.eval(a3_SHARP_,ctx__$1,bindings);
if(cljs.core.truth_(and__5160__auto____$3)){
return sci.impl.types.eval(a4_SHARP_,ctx__$1,bindings);
} else {
return and__5160__auto____$3;
}
} else {
return and__5160__auto____$2;
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__54662))));

}
})();
if((child_count_SHARP_ > (1))){
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"and","and",-971899817),children__$1], null));
} else {
return n__45594__auto__;
}
} else {
return node;
}
}
});
sci.impl.analyzer.return_recur = (function sci$impl$analyzer$return_recur(ctx,expr,analyzed_children){
if(cljs.core.truth_(sci.impl.analyzer.recur_target_QMARK_(ctx))){
} else {
sci.impl.analyzer.throw_error_with_location((function (){var G__54765 = new cljs.core.Keyword(null,"no-recur-reason","no-recur-reason",-1993064353).cljs$core$IFn$_invoke$arity$1(ctx);
var G__54765__$1 = (((G__54765 instanceof cljs.core.Keyword))?G__54765.fqn:null);
switch (G__54765__$1) {
case "try":
return "Cannot recur across try";

break;
default:
return "Can only recur from tail position";

}
})(),expr);
}

var params = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(ctx);
var expected_count54756 = cljs.core.count(params);
var arg_count54757 = cljs.core.count(analyzed_children);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(expected_count54756,arg_count54757)){
} else {
sci.impl.analyzer.throw_error_with_location((""+"Mismatched argument count to recur, expected: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(expected_count54756)+" args, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arg_count54757)),expr);
}

var G__54773 = arg_count54757;
switch (G__54773) {
case (0):
var recur__52796__auto__ = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return recur__52796__auto__;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (1):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
(bindings[(0)] = eval_0);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (6):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (7):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (8):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (9):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (10):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (11):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (12):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (13):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (14):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (15):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (16):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var param15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(15));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
var eval_15 = sci.impl.types.eval(arg15,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

(bindings[(15)] = eval_15);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (17):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var param15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var param16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(16));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
var eval_15 = sci.impl.types.eval(arg15,ctx__$1,bindings);
var eval_16 = sci.impl.types.eval(arg16,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

(bindings[(15)] = eval_15);

(bindings[(16)] = eval_16);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (18):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var param15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var param16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(16));
var arg17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(17));
var param17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(17));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
var eval_15 = sci.impl.types.eval(arg15,ctx__$1,bindings);
var eval_16 = sci.impl.types.eval(arg16,ctx__$1,bindings);
var eval_17 = sci.impl.types.eval(arg17,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

(bindings[(15)] = eval_15);

(bindings[(16)] = eval_16);

(bindings[(17)] = eval_17);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (19):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var param0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var param1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var param2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var param3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var param4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var param5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var param6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var param7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var param8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var param9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var param10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var param11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var param12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var param13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var param14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var param15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var param16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(16));
var arg17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(17));
var param17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(17));
var arg18 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(18));
var param18 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(params,(18));
var recur54755 = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var eval_0 = sci.impl.types.eval(arg0,ctx__$1,bindings);
var eval_1 = sci.impl.types.eval(arg1,ctx__$1,bindings);
var eval_2 = sci.impl.types.eval(arg2,ctx__$1,bindings);
var eval_3 = sci.impl.types.eval(arg3,ctx__$1,bindings);
var eval_4 = sci.impl.types.eval(arg4,ctx__$1,bindings);
var eval_5 = sci.impl.types.eval(arg5,ctx__$1,bindings);
var eval_6 = sci.impl.types.eval(arg6,ctx__$1,bindings);
var eval_7 = sci.impl.types.eval(arg7,ctx__$1,bindings);
var eval_8 = sci.impl.types.eval(arg8,ctx__$1,bindings);
var eval_9 = sci.impl.types.eval(arg9,ctx__$1,bindings);
var eval_10 = sci.impl.types.eval(arg10,ctx__$1,bindings);
var eval_11 = sci.impl.types.eval(arg11,ctx__$1,bindings);
var eval_12 = sci.impl.types.eval(arg12,ctx__$1,bindings);
var eval_13 = sci.impl.types.eval(arg13,ctx__$1,bindings);
var eval_14 = sci.impl.types.eval(arg14,ctx__$1,bindings);
var eval_15 = sci.impl.types.eval(arg15,ctx__$1,bindings);
var eval_16 = sci.impl.types.eval(arg16,ctx__$1,bindings);
var eval_17 = sci.impl.types.eval(arg17,ctx__$1,bindings);
var eval_18 = sci.impl.types.eval(arg18,ctx__$1,bindings);
(bindings[(0)] = eval_0);

(bindings[(1)] = eval_1);

(bindings[(2)] = eval_2);

(bindings[(3)] = eval_3);

(bindings[(4)] = eval_4);

(bindings[(5)] = eval_5);

(bindings[(6)] = eval_6);

(bindings[(7)] = eval_7);

(bindings[(8)] = eval_8);

(bindings[(9)] = eval_9);

(bindings[(10)] = eval_10);

(bindings[(11)] = eval_11);

(bindings[(12)] = eval_12);

(bindings[(13)] = eval_13);

(bindings[(14)] = eval_14);

(bindings[(15)] = eval_15);

(bindings[(16)] = eval_16);

(bindings[(17)] = eval_17);

(bindings[(18)] = eval_18);

return recur54755;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
var recur__52797__auto__ = sci.impl.utils.recur;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var evaled__52798__auto__ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (a__52799__auto__){
return sci.impl.types.eval(a__52799__auto__,ctx__$1,bindings);
}),analyzed_children);
var n__5762__auto___56946 = arg_count54757;
var i__52800__auto___56947 = (0);
while(true){
if((i__52800__auto___56947 < n__5762__auto___56946)){
(bindings[(i__52800__auto___56947 | 0)] = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(evaled__52798__auto__,i__52800__auto___56947));

var G__56949 = (i__52800__auto___56947 + (1));
i__52800__auto___56947 = G__56949;
continue;
} else {
}
break;
}

return recur__52797__auto__;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

}
});
sci.impl.analyzer.analyze_children = (function sci$impl$analyzer$analyze_children(ctx,children){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__55024_SHARP_){
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,p1__55024_SHARP_) : sci.impl.analyzer.analyze.call(null,ctx,p1__55024_SHARP_));
}),children);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
sci.impl.analyzer.FnBody = (function (params,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx,__meta,__extmap,__hash){
this.params = params;
this.body = body;
this.fixed_arity = fixed_arity;
this.var_arg_name = var_arg_name;
this.self_ref_idx = self_ref_idx;
this.iden__GT_invoke_idx = iden__GT_invoke_idx;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(sci.impl.analyzer.FnBody.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k55026,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__55036 = k55026;
var G__55036__$1 = (((G__55036 instanceof cljs.core.Keyword))?G__55036.fqn:null);
switch (G__55036__$1) {
case "params":
return self__.params;

break;
case "body":
return self__.body;

break;
case "fixed-arity":
return self__.fixed_arity;

break;
case "var-arg-name":
return self__.var_arg_name;

break;
case "self-ref-idx":
return self__.self_ref_idx;

break;
case "iden->invoke-idx":
return self__.iden__GT_invoke_idx;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k55026,else__5472__auto__);

}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__55042){
var vec__55043 = p__55042;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55043,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55043,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#sci.impl.analyzer.FnBody{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"params","params",710516235),self__.params],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"body","body",-2049205669),self__.body],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),self__.fixed_arity],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),self__.var_arg_name],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),self__.self_ref_idx],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),self__.iden__GT_invoke_idx],null))], null),self__.__extmap));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__55025){
var self__ = this;
var G__55025__$1 = this;
return (new cljs.core.RecordIter((0),G__55025__$1,6,new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,self__.__hash));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (6 + cljs.core.count(self__.__extmap));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (1733662014 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this55027,other55028){
var self__ = this;
var this55027__$1 = this;
return (((!((other55028 == null)))) && ((((this55027__$1.constructor === other55028.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this55027__$1.params,other55028.params)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this55027__$1.body,other55028.body)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this55027__$1.fixed_arity,other55028.fixed_arity)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this55027__$1.var_arg_name,other55028.var_arg_name)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this55027__$1.self_ref_idx,other55028.self_ref_idx)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this55027__$1.iden__GT_invoke_idx,other55028.iden__GT_invoke_idx)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this55027__$1.__extmap,other55028.__extmap)))))))))))))))));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),null,new cljs.core.Keyword(null,"params","params",710516235),null,new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),null,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),null,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),null,new cljs.core.Keyword(null,"body","body",-2049205669),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k55026){
var self__ = this;
var this__5476__auto____$1 = this;
var G__55054 = k55026;
var G__55054__$1 = (((G__55054 instanceof cljs.core.Keyword))?G__55054.fqn:null);
switch (G__55054__$1) {
case "params":
case "body":
case "fixed-arity":
case "var-arg-name":
case "self-ref-idx":
case "iden->invoke-idx":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k55026);

}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__55025){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__55055 = cljs.core.keyword_identical_QMARK_;
var expr__55057 = k__5478__auto__;
if(cljs.core.truth_((pred__55055.cljs$core$IFn$_invoke$arity$2 ? pred__55055.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),expr__55057) : pred__55055.call(null,new cljs.core.Keyword(null,"params","params",710516235),expr__55057)))){
return (new sci.impl.analyzer.FnBody(G__55025,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__55055.cljs$core$IFn$_invoke$arity$2 ? pred__55055.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"body","body",-2049205669),expr__55057) : pred__55055.call(null,new cljs.core.Keyword(null,"body","body",-2049205669),expr__55057)))){
return (new sci.impl.analyzer.FnBody(self__.params,G__55025,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__55055.cljs$core$IFn$_invoke$arity$2 ? pred__55055.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),expr__55057) : pred__55055.call(null,new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),expr__55057)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,G__55025,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__55055.cljs$core$IFn$_invoke$arity$2 ? pred__55055.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),expr__55057) : pred__55055.call(null,new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),expr__55057)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,G__55025,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__55055.cljs$core$IFn$_invoke$arity$2 ? pred__55055.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),expr__55057) : pred__55055.call(null,new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),expr__55057)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,G__55025,self__.iden__GT_invoke_idx,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__55055.cljs$core$IFn$_invoke$arity$2 ? pred__55055.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),expr__55057) : pred__55055.call(null,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),expr__55057)))){
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,G__55025,self__.__meta,self__.__extmap,null));
} else {
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__55025),null));
}
}
}
}
}
}
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"params","params",710516235),self__.params,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"body","body",-2049205669),self__.body,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),self__.fixed_arity,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),self__.var_arg_name,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),self__.self_ref_idx,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),self__.iden__GT_invoke_idx,null))], null),self__.__extmap));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__55025){
var self__ = this;
var this__5468__auto____$1 = this;
return (new sci.impl.analyzer.FnBody(self__.params,self__.body,self__.fixed_arity,self__.var_arg_name,self__.self_ref_idx,self__.iden__GT_invoke_idx,G__55025,self__.__extmap,self__.__hash));
}));

(sci.impl.analyzer.FnBody.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(sci.impl.analyzer.FnBody.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"params","params",-1943919534,null),new cljs.core.Symbol(null,"body","body",-408674142,null),new cljs.core.Symbol(null,"fixed-arity","fixed-arity",-1067989900,null),new cljs.core.Symbol(null,"var-arg-name","var-arg-name",540506640,null),new cljs.core.Symbol(null,"self-ref-idx","self-ref-idx",255993715,null),new cljs.core.Symbol(null,"iden->invoke-idx","iden->invoke-idx",-157095499,null)], null);
}));

(sci.impl.analyzer.FnBody.cljs$lang$type = true);

(sci.impl.analyzer.FnBody.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"sci.impl.analyzer/FnBody",null,(1),null));
}));

(sci.impl.analyzer.FnBody.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"sci.impl.analyzer/FnBody");
}));

/**
 * Positional factory function for sci.impl.analyzer/FnBody.
 */
sci.impl.analyzer.__GT_FnBody = (function sci$impl$analyzer$__GT_FnBody(params,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx){
return (new sci.impl.analyzer.FnBody(params,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx,null,null,null));
});

/**
 * Factory function for sci.impl.analyzer/FnBody, taking a map of keywords to field values.
 */
sci.impl.analyzer.map__GT_FnBody = (function sci$impl$analyzer$map__GT_FnBody(G__55031){
var extmap__5511__auto__ = (function (){var G__55062 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__55031,new cljs.core.Keyword(null,"params","params",710516235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026)], 0));
if(cljs.core.record_QMARK_(G__55031)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__55062);
} else {
return G__55062;
}
})();
return (new sci.impl.analyzer.FnBody(new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(G__55031),new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(G__55031),new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(G__55031),new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887).cljs$core$IFn$_invoke$arity$1(G__55031),new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812).cljs$core$IFn$_invoke$arity$1(G__55031),new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(G__55031),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

sci.impl.analyzer.bind_params = (function sci$impl$analyzer$bind_params(bindings,param_names){
var param_count = cljs.core.count(param_names);
var i = (0);
var bindings__$1 = bindings;
var iden__GT_invoke_idx = cljs.core.PersistentArrayMap.EMPTY;
while(true){
if((i < param_count)){
var iden = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var param_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(param_names,i);
var G__56965 = (i + (1));
var G__56966 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(bindings__$1,param_name),param_name,iden);
var G__56967 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_invoke_idx,iden,i);
i = G__56965;
bindings__$1 = G__56966;
iden__GT_invoke_idx = G__56967;
continue;
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [bindings__$1,iden__GT_invoke_idx], null);
}
break;
}
});
sci.impl.analyzer.expand_fn_args_PLUS_body = (function sci$impl$analyzer$expand_fn_args_PLUS_body(p__55081,p__55082,_macro_QMARK_,fn_name,fn_id,async_QMARK_){
var map__55083 = p__55081;
var map__55083__$1 = cljs.core.__destructure_map(map__55083);
var ctx = map__55083__$1;
var fn_expr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55083__$1,new cljs.core.Keyword(null,"fn-expr","fn-expr",-933027985));
var vec__55084 = p__55082;
var seq__55085 = cljs.core.seq(vec__55084);
var first__55086 = cljs.core.first(seq__55085);
var seq__55085__$1 = cljs.core.next(seq__55085);
var binding_vector = first__55086;
var body_exprs = seq__55085__$1;
if(cljs.core.truth_(binding_vector)){
} else {
sci.impl.analyzer.throw_error_with_location("Parameter declaration missing.",fn_expr);
}

if(cljs.core.vector_QMARK_(binding_vector)){
} else {
sci.impl.analyzer.throw_error_with_location("Parameter declaration should be a vector",fn_expr);
}

var arg_count = cljs.core.count(binding_vector);
var fixed_arity = (function (){var i = (0);
while(true){
if((((i < arg_count)) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"&","&",-2144855648,null),cljs.core.nth.cljs$core$IFn$_invoke$arity$2(binding_vector,i))))){
var G__56974 = (i + (1));
i = G__56974;
continue;
} else {
return i;
}
break;
}
})();
var var_arg_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(binding_vector,(fixed_arity + (1)));
var fixed_args = cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(binding_vector,(0),fixed_arity);
var param_names = (function (){var G__55090 = fixed_args;
if(cljs.core.truth_(var_arg_name)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__55090,var_arg_name);
} else {
return G__55090;
}
})();
var ctx__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"params","params",710516235),param_names);
var vec__55087 = sci.impl.analyzer.bind_params(new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx__$1),param_names);
var bindings = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55087,(0),null);
var iden__GT_invoke_idx = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55087,(1),null);
var ctx__$2 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$1,new cljs.core.Keyword(null,"bindings","bindings",1271397192),bindings);
var ctx__$3 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$2,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),iden__GT_invoke_idx);
var ctx__$4 = cljs.core.update.cljs$core$IFn$_invoke$arity$4(ctx__$3,new cljs.core.Keyword(null,"parents","parents",-2027538891),cljs.core.conj,(function (){var or__5162__auto__ = var_arg_name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return fixed_arity;
}
})());
var _ = cljs.core._vreset_BANG_(new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$4),cljs.core.assoc_in(cljs.core._deref(new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$4)),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"parents","parents",-2027538891).cljs$core$IFn$_invoke$arity$1(ctx__$4),new cljs.core.Keyword(null,"syms","syms",-1575891762)),iden__GT_invoke_idx));
var body_exprs__$1 = (cljs.core.truth_(async_QMARK_)?(function (){var locals = cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx__$4)));
return sci.impl.async_macro.transform_async_fn_body(ctx__$4,locals,body_exprs);
})():body_exprs);
var this_as_vol = cljs.core.volatile_BANG_(false);
var ctx__$5 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$4,new cljs.core.Keyword(null,"this-as","this-as",1805440029),this_as_vol);
var body = sci.impl.analyzer.return_do(sci.impl.analyzer.with_recur_target(ctx__$5,true),fn_expr,body_exprs__$1);
var iden__GT_invoke_idx__$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$5)),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"parents","parents",-2027538891).cljs$core$IFn$_invoke$arity$1(ctx__$5),new cljs.core.Keyword(null,"syms","syms",-1575891762)));
var self_ref_idx = (cljs.core.truth_(fn_name)?cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx__$1,fn_id):null);
var G__55095 = sci.impl.analyzer.__GT_FnBody(binding_vector,body,fixed_arity,var_arg_name,self_ref_idx,iden__GT_invoke_idx__$1);
var G__55095__$1 = (cljs.core.truth_(var_arg_name)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__55095,new cljs.core.Keyword(null,"vararg-idx","vararg-idx",-590991228),cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx__$1,cljs.core.get.cljs$core$IFn$_invoke$arity$2(bindings,var_arg_name))):G__55095);
if(cljs.core.truth_(cljs.core.deref(this_as_vol))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__55095__$1,new cljs.core.Keyword(null,"this-as-idx","this-as-idx",-303187115),cljs.core.deref(this_as_vol));
} else {
return G__55095__$1;
}
});
sci.impl.analyzer.analyzed_fn_meta = (function sci$impl$analyzer$analyzed_fn_meta(ctx,m){
var meta_needs_eval_QMARK_ = (cljs.core.count(m) > (2));
var m__$1 = ((meta_needs_eval_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4((function (){var G__55097 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"meta","meta",1499536964),true);
var G__55098 = m;
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__55097,G__55098) : sci.impl.analyzer.analyze.call(null,G__55097,G__55098));
})(),cljs.core.assoc,new cljs.core.Keyword("sci.impl","op","sci.impl/op",950953978),new cljs.core.Keyword(null,"eval","eval",-1103567905)):m);
return m__$1;
});
/**
 * Returns (fn [ctx enclosed-array]) that makes the fn for one arity body.
 */
sci.impl.analyzer.fn_body_maker = (function sci$impl$analyzer$fn_body_maker(fn_body,fn_name,nsm,macro_QMARK_){
var fixed_arity = new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(fn_body);
var copy_enclosed__GT_invocation = new cljs.core.Keyword(null,"copy-enclosed->invocation","copy-enclosed->invocation",-1322388729).cljs$core$IFn$_invoke$arity$1(fn_body);
var invoc_size = new cljs.core.Keyword(null,"invoc-size","invoc-size",2053298058).cljs$core$IFn$_invoke$arity$1(fn_body);
var invoc_size__$1 = (((invoc_size === (0)))?null:invoc_size);
var body = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(fn_body);
var vararg_idx = new cljs.core.Keyword(null,"vararg-idx","vararg-idx",-590991228).cljs$core$IFn$_invoke$arity$1(fn_body);
var this_as_idx = new cljs.core.Keyword(null,"this-as-idx","this-as-idx",-303187115).cljs$core$IFn$_invoke$arity$1(fn_body);
var interpreted = (function (ctx,enclosed_array){
return sci.impl.fns.fun(ctx,enclosed_array,body,fn_name,macro_QMARK_,fixed_arity,copy_enclosed__GT_invocation,body,invoc_size__$1,nsm,vararg_idx,this_as_idx);
});
return sci.impl.jit.fn_maker(fn_body,interpreted);
});
sci.impl.analyzer.single_arity_fn = (function sci$impl$analyzer$single_arity_fn(bindings_fn,fn_body,fn_name,self_ref_in_enclosed_idx,self_ref_QMARK_,nsm,fn_meta,macro_QMARK_,capture_pairs,enclosed_array_cnt){
var maker = sci.impl.analyzer.fn_body_maker(fn_body,fn_name,nsm,macro_QMARK_);
var node = sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
var enclosed_array = (bindings_fn.cljs$core$IFn$_invoke$arity$1 ? bindings_fn.cljs$core$IFn$_invoke$arity$1(bindings) : bindings_fn.call(null,bindings));
var f = (maker.cljs$core$IFn$_invoke$arity$2 ? maker.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : maker.call(null,ctx,enclosed_array));
var f__$1 = (((fn_meta == null))?f:(function (){var fn_meta__$1 = sci.impl.types.eval(fn_meta,ctx,bindings);
return cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$3(f,cljs.core.merge,fn_meta__$1);
})());
var f__$2 = (cljs.core.truth_(macro_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$2(f__$1,(function (p1__55106_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__55106_SHARP_,new cljs.core.Keyword("sci","macro","sci/macro",-868536151),macro_QMARK_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci.impl","inner-fn","sci.impl/inner-fn",1663302998),f__$1], 0));
})):f__$1);
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f__$2);
} else {
}

return f__$2;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_((function (){var or__5162__auto__ = fn_meta;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return macro_QMARK_;
}
})())){
return node;
} else {
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mkfn","mkfn",1271003421),(function (ctx,enclosed_array){
var f = (maker.cljs$core$IFn$_invoke$arity$2 ? maker.cljs$core$IFn$_invoke$arity$2(ctx,enclosed_array) : maker.call(null,ctx,enclosed_array));
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f);
} else {
}

return f;
}),capture_pairs,enclosed_array_cnt], null));
} else {
return n__45594__auto__;
}
}
});
sci.impl.analyzer.analyze_fn_STAR_ = (function sci$impl$analyzer$analyze_fn_STAR_(ctx,p__55118){
var vec__55119 = p__55118;
var seq__55120 = cljs.core.seq(vec__55119);
var first__55121 = cljs.core.first(seq__55120);
var seq__55120__$1 = cljs.core.next(seq__55120);
var fn_sym = first__55121;
var first__55121__$1 = cljs.core.first(seq__55120__$1);
var seq__55120__$2 = cljs.core.next(seq__55120__$1);
var name_QMARK_ = first__55121__$1;
var body = seq__55120__$2;
var fn_expr = vec__55119;
var fn_expr_m = cljs.core.meta(fn_expr);
var fn_extra_m = new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073).cljs$core$IFn$_invoke$arity$1(fn_expr_m);
var macro_QMARK_ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(fn_extra_m);
var defn_name = new cljs.core.Keyword(null,"fn-name","fn-name",-766594004).cljs$core$IFn$_invoke$arity$1(fn_extra_m);
var fn_expr_m__$1 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(fn_expr_m,new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073));
var ctx__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"fn-expr","fn-expr",-933027985),fn_expr);
var fn_name = (((name_QMARK_ instanceof cljs.core.Symbol))?name_QMARK_:null);
var body__$1 = (cljs.core.truth_(fn_name)?body:cljs.core.cons(name_QMARK_,body));
var bodies = ((cljs.core.seq_QMARK_(cljs.core.first(body__$1)))?body__$1:new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [body__$1], null));
var async_QMARK_ = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(fn_expr_m__$1);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(fn_sym));
}
})();
var fn_id = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var parents = cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentVector.EMPTY)(new cljs.core.Keyword(null,"parents","parents",-2027538891).cljs$core$IFn$_invoke$arity$1(ctx__$1),fn_id);
var ctx__$2 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$1,new cljs.core.Keyword(null,"parents","parents",-2027538891),parents);
var ctx__$3 = (cljs.core.truth_(fn_name)?cljs.core.assoc_in(ctx__$2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"bindings","bindings",1271397192),fn_name], null),fn_id):ctx__$2);
var fn_name__$1 = (function (){var or__5162__auto__ = defn_name;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return fn_name;
}
})();
var bindings = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx__$3);
var bound_idens = cljs.core.set(cljs.core.vals(bindings));
var ctx__$4 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$3,new cljs.core.Keyword(null,"outer-idens","outer-idens",1197381241),bound_idens);
var closure_bindings = new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$4);
var analyzed_bodies = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__55137,body__$2){
var map__55138 = p__55137;
var map__55138__$1 = cljs.core.__destructure_map(map__55138);
var acc = map__55138__$1;
var max_fixed = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55138__$1,new cljs.core.Keyword(null,"max-fixed","max-fixed",166770124));
var min_varargs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55138__$1,new cljs.core.Keyword(null,"min-varargs","min-varargs",1999010596));
var orig_body = body__$2;
var arglist = cljs.core.first(body__$2);
var body__$3 = sci.impl.analyzer.expand_fn_args_PLUS_body(ctx__$4,body__$2,macro_QMARK_,fn_name__$1,fn_id,async_QMARK_);
var var_arg_name = new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887).cljs$core$IFn$_invoke$arity$1(body__$3);
var fixed_arity = new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(body__$3);
var new_min_varargs = (cljs.core.truth_(var_arg_name)?fixed_arity:null);
if(cljs.core.truth_((function (){var and__5160__auto__ = var_arg_name;
if(cljs.core.truth_(and__5160__auto__)){
return min_varargs;
} else {
return and__5160__auto__;
}
})())){
sci.impl.analyzer.throw_error_with_location("Can't have more than 1 variadic overload",fn_expr);
} else {
}

if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.not(var_arg_name);
if(and__5160__auto__){
var and__5160__auto____$1 = min_varargs;
if(cljs.core.truth_(and__5160__auto____$1)){
return (fixed_arity > min_varargs);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
sci.impl.analyzer.throw_error_with_location("Can't have fixed arity function with more params than variadic function",fn_expr);
} else {
}

return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(acc,new cljs.core.Keyword(null,"min-varargs","min-varargs",1999010596),new_min_varargs,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"max-fixed","max-fixed",166770124),cljs.core.max.cljs$core$IFn$_invoke$arity$2(fixed_arity,max_fixed)], 0)),new cljs.core.Keyword(null,"bodies","bodies",-1295887172),cljs.core.conj,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(body__$3,new cljs.core.Keyword(null,"orig","orig",-1678309870),orig_body)),new cljs.core.Keyword(null,"arglists","arglists",1661989754),cljs.core.conj,arglist);
}),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"bodies","bodies",-1295887172),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"arglists","arglists",1661989754),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"min-var-args","min-var-args",-1883389660),null,new cljs.core.Keyword(null,"max-fixed","max-fixed",166770124),(-1)], null),bodies);
var cb_idens_by_arity = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(closure_bindings),parents);
var cb_idens = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"syms","syms",-1575891762),cljs.core.vals(cb_idens_by_arity)));
var self_ref_QMARK_ = (cljs.core.truth_(fn_name__$1)?cljs.core.contains_QMARK_(cb_idens,fn_id):null);
var closed_over_idens = cljs.core.filter.cljs$core$IFn$_invoke$arity$2(bound_idens,cljs.core.keys(cb_idens));
var iden__GT_invoke_idx = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(closure_bindings),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.pop(parents),new cljs.core.Keyword(null,"syms","syms",-1575891762)));
var closed_over_iden__GT_binding_idx = (cljs.core.truth_(iden__GT_invoke_idx)?cljs.core.zipmap(closed_over_idens,cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,closed_over_idens)):null);
var closed_over_cnt = cljs.core.count(closed_over_idens);
var iden__GT_enclosed_idx = cljs.core.zipmap(closed_over_idens,cljs.core.range.cljs$core$IFn$_invoke$arity$1(closed_over_cnt));
var iden__GT_enclosed_idx__$1 = (cljs.core.truth_(fn_name__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_enclosed_idx,fn_id,closed_over_cnt):iden__GT_enclosed_idx);
var vec__55124 = (((function (){var or__5162__auto__ = self_ref_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.seq(closed_over_iden__GT_binding_idx);
}
})())?(function (){var enclosed_array_cnt = (function (){var G__55144 = closed_over_cnt;
if(cljs.core.truth_(fn_name__$1)){
return (G__55144 + (1));
} else {
return G__55144;
}
})();
var binding__GT_enclosed = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,iden);
if(cljs.core.truth_(temp__5825__auto__)){
var binding_idx = temp__5825__auto__;
var enclosed_idx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_enclosed_idx__$1,iden);
var G__55145 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2));
(G__55145[(0)] = binding_idx);

(G__55145[(1)] = enclosed_idx);

return G__55145;
} else {
return null;
}
}),closed_over_idens));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (bindings__$1){
var a__5759__auto__ = binding__GT_enclosed;
var l__5760__auto__ = a__5759__auto__.length;
var idx = (0);
var ret = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(enclosed_array_cnt);
while(true){
if((idx < l__5760__auto__)){
var G__57000 = (idx + (1));
var G__57001 = (function (){var idxs = (binding__GT_enclosed[idx]);
var binding_idx = (idxs[(0)]);
var binding_val = (bindings__$1[binding_idx]);
var enclosed_idx = (idxs[(1)]);
(ret[enclosed_idx] = binding_val);

return ret;
})();
idx = G__57000;
ret = G__57001;
continue;
} else {
return ret;
}
break;
}
}),enclosed_array_cnt,cljs.core.vec(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,iden);
if(cljs.core.truth_(temp__5825__auto__)){
var binding_idx = temp__5825__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [binding_idx,cljs.core.get.cljs$core$IFn$_invoke$arity$2(iden__GT_enclosed_idx__$1,iden)], null);
} else {
return null;
}
}),closed_over_idens))], null);
})():new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.constantly(null)], null));
var bindings_fn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55124,(0),null);
var enclosed_array_cnt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55124,(1),null);
var capture_pairs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55124,(2),null);
var bodies__$1 = new cljs.core.Keyword(null,"bodies","bodies",-1295887172).cljs$core$IFn$_invoke$arity$1(analyzed_bodies);
var bodies__$2 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (body__$2){
var iden__GT_invocation_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(body__$2);
var invocation_self_idx = new cljs.core.Keyword(null,"self-ref-idx","self-ref-idx",-1384537812).cljs$core$IFn$_invoke$arity$1(body__$2);
var enclosed__GT_invocation = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.keep.cljs$core$IFn$_invoke$arity$2((function (iden){
var temp__5825__auto__ = (iden__GT_invocation_idx.cljs$core$IFn$_invoke$arity$1 ? iden__GT_invocation_idx.cljs$core$IFn$_invoke$arity$1(iden) : iden__GT_invocation_idx.call(null,iden));
if(cljs.core.truth_(temp__5825__auto__)){
var invocation_idx = temp__5825__auto__;
var G__55150 = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1((2));
(G__55150[(0)] = (iden__GT_enclosed_idx__$1.cljs$core$IFn$_invoke$arity$1 ? iden__GT_enclosed_idx__$1.cljs$core$IFn$_invoke$arity$1(iden) : iden__GT_enclosed_idx__$1.call(null,iden)));

(G__55150[(1)] = invocation_idx);

return G__55150;
} else {
return null;
}
}),closed_over_idens));
var invoc_size = cljs.core.count(iden__GT_invocation_idx);
var copy_enclosed__GT_invocation = (((enclosed__GT_invocation.length > (0)))?(function (enclosed_array,invoc_array){
var a__5759__auto__ = enclosed__GT_invocation;
var l__5760__auto__ = a__5759__auto__.length;
var idx = (0);
var ret = invoc_array;
while(true){
if((idx < l__5760__auto__)){
var G__57007 = (idx + (1));
var G__57008 = (function (){var idxs = (enclosed__GT_invocation[idx]);
var enclosed_idx = (idxs[(0)]);
var enclosed_val = (enclosed_array[enclosed_idx]);
var invoc_idx = (idxs[(1)]);
(ret[invoc_idx] = enclosed_val);

return ret;
})();
idx = G__57007;
ret = G__57008;
continue;
} else {
return ret;
}
break;
}
}):null);
var body__$3 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(body__$2,new cljs.core.Keyword(null,"invoc-size","invoc-size",2053298058),invoc_size,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"invocation-self-idx","invocation-self-idx",-1258983407),invocation_self_idx,new cljs.core.Keyword(null,"copy-enclosed->invocation","copy-enclosed->invocation",-1322388729),copy_enclosed__GT_invocation,new cljs.core.Keyword(null,"enclosed->invocation-idxs","enclosed->invocation-idxs",1969813322),enclosed__GT_invocation], 0));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(body__$3,new cljs.core.Keyword(null,"jit-template","jit-template",-137079397),(new cljs.core.Delay((function (){
return sci.impl.jit.compile_template(body__$3);
}),null)));
} else {
return body__$3;
}
}),bodies__$1);
var fn_meta = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(fn_expr_m__$1,new cljs.core.Keyword(null,"line","line",212345235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"column","column",2078222095)], 0));
var fn_meta__$1 = ((cljs.core.seq(fn_meta))?(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$4,fn_meta) : sci.impl.analyzer.analyze.call(null,ctx__$4,fn_meta)):null);
var single_arity = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(bodies__$2)))?cljs.core.first(bodies__$2):null);
var nsm = sci.impl.utils.current_ns_name();
var self_ref_in_enclosed_idx = (function (){var G__55155 = enclosed_array_cnt;
if((G__55155 == null)){
return null;
} else {
return (G__55155 - (1));
}
})();
var ret_node = (cljs.core.truth_(single_arity)?sci.impl.analyzer.single_arity_fn(bindings_fn,single_arity,fn_name__$1,self_ref_in_enclosed_idx,self_ref_QMARK_,nsm,fn_meta__$1,macro_QMARK_,capture_pairs,enclosed_array_cnt):(function (){var fixed_bodies = cljs.core.remove.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),bodies__$2);
var variadic_body = cljs.core.first(cljs.core.filter.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"var-arg-name","var-arg-name",-1100024887),bodies__$2));
var fixed_cnt = ((cljs.core.seq(fixed_bodies))?(cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.max,cljs.core.map.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869),fixed_bodies)) + (1)):(0));
var fill_fixed = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (fill,fn_body){
var arity = new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(fn_body);
var maker = sci.impl.analyzer.fn_body_maker(fn_body,fn_name__$1,nsm,macro_QMARK_);
return (function (ctx__$5,enclosed_array,fixed_fns){
(fill.cljs$core$IFn$_invoke$arity$3 ? fill.cljs$core$IFn$_invoke$arity$3(ctx__$5,enclosed_array,fixed_fns) : fill.call(null,ctx__$5,enclosed_array,fixed_fns));

return (fixed_fns[arity] = (maker.cljs$core$IFn$_invoke$arity$2 ? maker.cljs$core$IFn$_invoke$arity$2(ctx__$5,enclosed_array) : maker.call(null,ctx__$5,enclosed_array)));
});
}),(function (_ctx,_enclosed_array,_fixed_fns){
return null;
}),fixed_bodies);
var variadic_maker = (cljs.core.truth_(variadic_body)?sci.impl.analyzer.fn_body_maker(variadic_body,fn_name__$1,nsm,macro_QMARK_):null);
var variadic_min = (cljs.core.truth_(variadic_body)?new cljs.core.Keyword(null,"fixed-arity","fixed-arity",1586445869).cljs$core$IFn$_invoke$arity$1(variadic_body):null);
var mk = (function (ctx__$5,enclosed_array){
var fixed_fns = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(fixed_cnt);
(fill_fixed.cljs$core$IFn$_invoke$arity$3 ? fill_fixed.cljs$core$IFn$_invoke$arity$3(ctx__$5,enclosed_array,fixed_fns) : fill_fixed.call(null,ctx__$5,enclosed_array,fixed_fns));

return sci.impl.fns.multi_arity_dispatch(fixed_fns,(cljs.core.truth_(variadic_maker)?(variadic_maker.cljs$core$IFn$_invoke$arity$2 ? variadic_maker.cljs$core$IFn$_invoke$arity$2(ctx__$5,enclosed_array) : variadic_maker.call(null,ctx__$5,enclosed_array)):null),variadic_min,fn_name__$1,macro_QMARK_);
});
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$5,bindings__$1){
var enclosed_array = (bindings_fn.cljs$core$IFn$_invoke$arity$1 ? bindings_fn.cljs$core$IFn$_invoke$arity$1(bindings__$1) : bindings_fn.call(null,bindings__$1));
var f = mk(ctx__$5,enclosed_array);
var f__$1 = (((fn_meta__$1 == null))?f:(function (){var fn_meta__$2 = sci.impl.types.eval(fn_meta__$1,ctx__$5,bindings__$1);
return cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$3(f,cljs.core.merge,fn_meta__$2);
})());
var f__$2 = (cljs.core.truth_(macro_QMARK_)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$2(f__$1,(function (p1__55117_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(p1__55117_SHARP_,new cljs.core.Keyword("sci","macro","sci/macro",-868536151),macro_QMARK_,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci.impl","inner-fn","sci.impl/inner-fn",1663302998),f__$1], 0));
})):f__$1);
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f__$2);
} else {
}

return f__$2;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_((function (){var or__5162__auto__ = fn_meta__$1;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return macro_QMARK_;
}
})())){
return node;
} else {
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mkfn","mkfn",1271003421),(function (ctx__$5,enclosed_array){
var f = mk(ctx__$5,enclosed_array);
if(cljs.core.truth_(self_ref_QMARK_)){
(enclosed_array[self_ref_in_enclosed_idx] = f);
} else {
}

return f;
}),capture_pairs,enclosed_array_cnt], null));
} else {
return n__45594__auto__;
}
}
})());
var tag = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(fn_expr_m__$1);
var arglists = (cljs.core.truth_(defn_name)?new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(analyzed_bodies):null);
var G__55167 = ret_node;
if(cljs.core.truth_((function (){var or__5162__auto__ = tag;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return arglists;
}
})())){
return cljs.core.with_meta(G__55167,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arglists","arglists",1661989754),arglists,new cljs.core.Keyword(null,"tag","tag",-1290361223),tag], null));
} else {
return G__55167;
}
});
/**
 * :syms = closed over values
 */
sci.impl.analyzer.update_parents = (function sci$impl$analyzer$update_parents(ctx,closure_bindings,ob){
var parents = new cljs.core.Keyword(null,"parents","parents",-2027538891).cljs$core$IFn$_invoke$arity$1(ctx);
var new_cb = cljs.core._vreset_BANG_(closure_bindings,(function (cb){
var entry = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cb,parents);
var iden__GT_invoke_idx = new cljs.core.Keyword(null,"syms","syms",-1575891762).cljs$core$IFn$_invoke$arity$1(entry);
if(cljs.core.contains_QMARK_(iden__GT_invoke_idx,ob)){
return cb;
} else {
return cljs.core.assoc_in(cb,parents,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(entry,new cljs.core.Keyword(null,"syms","syms",-1575891762),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_invoke_idx,ob,cljs.core.count(iden__GT_invoke_idx))));
}
})(cljs.core._deref(closure_bindings)));
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"syms","syms",-1575891762).cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(new_cb,parents)),ob);
});
sci.impl.analyzer.analyze_let_STAR_ = (function sci$impl$analyzer$analyze_let_STAR_(ctx,expr,destructured_let_bindings,exprs){
if((cljs.core.count(destructured_let_bindings) > (10))){
var G__55175 = ctx;
var G__55176 = expr;
var G__55177 = cljs.core.take.cljs$core$IFn$_invoke$arity$2((10),destructured_let_bindings);
var G__55178 = new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"let*","let*",1920721458,null),cljs.core.vec(cljs.core.drop.cljs$core$IFn$_invoke$arity$2((10),destructured_let_bindings)),exprs),cljs.core.meta(expr))], null);
return (sci.impl.analyzer.analyze_let_STAR_.cljs$core$IFn$_invoke$arity$4 ? sci.impl.analyzer.analyze_let_STAR_.cljs$core$IFn$_invoke$arity$4(G__55175,G__55176,G__55177,G__55178) : sci.impl.analyzer.analyze_let_STAR_.call(null,G__55175,G__55176,G__55177,G__55178));
} else {
var rt = sci.impl.analyzer.recur_target(ctx);
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var stack = sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),true);
var vec__55179 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__55182,p__55183){
var vec__55184 = p__55182;
var ctx__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55184,(0),null);
var let_nodes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55184,(1),null);
var idens = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55184,(2),null);
var vec__55187 = p__55183;
var binding_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55187,(0),null);
var binding_value = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55187,(1),null);
var this_as_binding_QMARK_ = (sci.impl.fns.this_as_sentinel === binding_value);
var m = cljs.core.meta(binding_value);
var t = (cljs.core.truth_(m)?new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(m):null);
var binding_name__$1 = (cljs.core.truth_(t)?cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(binding_name,cljs.core.assoc,new cljs.core.Keyword(null,"tag","tag",-1290361223),t):binding_name);
var new_iden = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var cb = new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$2);
var idx = sci.impl.analyzer.update_parents(ctx__$2,cb,new_iden);
var _ = ((this_as_binding_QMARK_)?(function (){var temp__5825__auto__ = new cljs.core.Keyword(null,"this-as","this-as",1805440029).cljs$core$IFn$_invoke$arity$1(ctx__$2);
if(cljs.core.truth_(temp__5825__auto__)){
var ta = temp__5825__auto__;
return cljs.core.vreset_BANG_(ta,idx);
} else {
return null;
}
})():null);
var v = ((this_as_binding_QMARK_)?sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
return (bindings[idx]);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)):(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$2,binding_value) : sci.impl.analyzer.analyze.call(null,ctx__$2,binding_value)));
var iden__GT_invoke_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(ctx__$2);
var iden__GT_invoke_idx__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(iden__GT_invoke_idx,new_iden,idx);
var ctx__$3 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx__$2,new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),iden__GT_invoke_idx__$1);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.update.cljs$core$IFn$_invoke$arity$3(ctx__$3,new cljs.core.Keyword(null,"bindings","bindings",1271397192),(function (p1__55172_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__55172_SHARP_,binding_name__$1),binding_name__$1,new_iden);
})),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(let_nodes,v),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(idens,new_iden)], null);
}),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [ctx__$1,cljs.core.PersistentVector.EMPTY,cljs.core.PersistentVector.EMPTY], null),cljs.core.partition.cljs$core$IFn$_invoke$arity$2((2),destructured_let_bindings));
var ctx__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55179,(0),null);
var let_nodes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55179,(1),null);
var idens = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55179,(2),null);
var body = sci.impl.analyzer.return_do(sci.impl.analyzer.with_recur_target(ctx__$2,rt),expr,exprs);
var iden__GT_invoke_idx = new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026).cljs$core$IFn$_invoke$arity$1(ctx__$2);
var idxs = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(iden__GT_invoke_idx,idens);
var node = (function (){var G__55190 = cljs.core.count(idxs);
switch (G__55190) {
case (0):
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (1):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (2):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(1));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
var idx1 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(1)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

var val1 = sci.impl.types.eval(node1,ctx__$3,bindings);
(bindings[idx1] = val1);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (3):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(2));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
var idx1 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(1)) | 0);
var idx2 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(2)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

var val1 = sci.impl.types.eval(node1,ctx__$3,bindings);
(bindings[idx1] = val1);

var val2 = sci.impl.types.eval(node2,ctx__$3,bindings);
(bindings[idx2] = val2);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (4):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(2));
var node3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(3));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
var idx1 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(1)) | 0);
var idx2 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(2)) | 0);
var idx3 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(3)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

var val1 = sci.impl.types.eval(node1,ctx__$3,bindings);
(bindings[idx1] = val1);

var val2 = sci.impl.types.eval(node2,ctx__$3,bindings);
(bindings[idx2] = val2);

var val3 = sci.impl.types.eval(node3,ctx__$3,bindings);
(bindings[idx3] = val3);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
case (5):
var node0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(0));
var node1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(1));
var node2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(2));
var node3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(3));
var node4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(let_nodes,(4));
var idx0 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(0)) | 0);
var idx1 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(1)) | 0);
var idx2 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(2)) | 0);
var idx3 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(3)) | 0);
var idx4 = (cljs.core.nth.cljs$core$IFn$_invoke$arity$2(idxs,(4)) | 0);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$3,bindings){
var val0 = sci.impl.types.eval(node0,ctx__$3,bindings);
(bindings[idx0] = val0);

var val1 = sci.impl.types.eval(node1,ctx__$3,bindings);
(bindings[idx1] = val1);

var val2 = sci.impl.types.eval(node2,ctx__$3,bindings);
(bindings[idx2] = val2);

var val3 = sci.impl.types.eval(node3,ctx__$3,bindings);
(bindings[idx3] = val3);

var val4 = sci.impl.types.eval(node4,ctx__$3,bindings);
(bindings[idx4] = val4);

return sci.impl.types.eval(body,ctx__$3,bindings);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__55190))));

}
})();
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"let","let",-1282412701),idxs,let_nodes,body], null));
} else {
return n__45594__auto__;
}
}
});
sci.impl.analyzer.init_var_BANG_ = (function sci$impl$analyzer$init_var_BANG_(ctx,name,expr){
var cnn_57090 = sci.impl.utils.current_ns_name();
var env_57091 = new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx);
var the_current_ns_57092 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(cljs.core.deref(env_57091),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cnn_57090], null),cljs.core.PersistentArrayMap.EMPTY);
var refers_57093 = new cljs.core.Keyword(null,"refers","refers",158076809).cljs$core$IFn$_invoke$arity$1(the_current_ns_57092);
var the_current_ns_57094__$1 = (function (){var temp__5823__auto__ = (function (){var and__5160__auto__ = refers_57093;
if(cljs.core.truth_(and__5160__auto__)){
return refers_57093.get(name);
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var x = temp__5823__auto__;
return sci.impl.analyzer.throw_error_with_location((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name)+" already refers to "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x)+" in namespace "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cnn_57090)),expr);
} else {
if(cljs.core.truth_(the_current_ns_57092.get(name))){
return the_current_ns_57092;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(the_current_ns_57092,name,(function (){var G__55214 = sci.lang.__GT_Var(null,name,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),name,new cljs.core.Keyword(null,"ns","ns",441598760),cljs.core.deref(sci.impl.utils.current_ns),new cljs.core.Keyword(null,"file","file",-1269645878),cljs.core.deref(sci.impl.utils.current_file)], null),false,false,null,cljs.core.deref(sci.impl.utils.current_ns));
G__55214.sci$impl$vars$IVar$unbind$arity$1(null);

return G__55214;
})());
}
}
})();
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(env_57091,(function (env__$1){
return cljs.core.update.cljs$core$IFn$_invoke$arity$5(env__$1,new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cljs.core.assoc,cnn_57090,the_current_ns_57094__$1);
}));

return null;
});
sci.impl.analyzer.analyze_def = (function sci$impl$analyzer$analyze_def(ctx,expr){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var vec__55215 = expr;
var _def = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55215,(0),null);
var var_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55215,(1),null);
var _QMARK_docstring = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55215,(2),null);
var _QMARK_init = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55215,(3),null);
var curr_ns = cljs.core.deref(sci.impl.utils.current_ns);
var simple_QMARK_ = cljs.core.simple_symbol_QMARK_(var_name);
if(((simple_QMARK_) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(var_name),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.types.getName(curr_ns))))))){
} else {
sci.impl.analyzer.throw_error_with_location("Var name should be simple symbol.",expr);
}

var var_name__$1 = ((simple_QMARK_)?var_name:cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(var_name)));
sci.impl.analyzer.init_var_BANG_(ctx__$1,var_name__$1,expr);

var arg_count = cljs.core.count(expr);
var docstring = ((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((4),arg_count)) && (typeof _QMARK_docstring === 'string')))?_QMARK_docstring:null);
var expected_arg_count = (cljs.core.truth_(docstring)?(4):(3));
if((arg_count <= expected_arg_count)){
} else {
throw (new Error("Too many arguments to def"));
}

var init = (cljs.core.truth_(docstring)?_QMARK_init:_QMARK_docstring);
var init__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),arg_count))?sci.impl.utils.var_unbound:(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,init) : sci.impl.analyzer.analyze.call(null,ctx__$1,init)));
var expr_loc = cljs.core.meta(expr);
var expr_loc_QMARK_ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(expr_loc);
var var_meta = cljs.core.meta(var_name__$1);
var m = (cljs.core.truth_(expr_loc_QMARK_)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(var_meta,new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(expr_loc)),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(expr_loc)):(function (){var top_level_loc = sci.impl.utils._STAR_top_level_location_STAR_;
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(var_meta,new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(top_level_loc)),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(top_level_loc));
})());
var m_needs_eval_QMARK_ = var_meta;
var m__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,new cljs.core.Keyword(null,"ns","ns",441598760),curr_ns);
var m__$2 = (cljs.core.truth_(docstring)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m__$1,new cljs.core.Keyword(null,"doc","doc",1913296891),docstring):m__$1);
var m__$3 = (cljs.core.truth_(m_needs_eval_QMARK_)?(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,m__$2) : sci.impl.analyzer.analyze.call(null,ctx__$1,m__$2)):sci.impl.types.__GT_constant(m__$2));
var file = cljs.core.deref(sci.impl.utils.current_file);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.eval_def(ctx__$2,bindings,var_name__$1,init__$1,m__$3,file);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.analyze_loop_STAR_ = (function sci$impl$analyzer$analyze_loop_STAR_(ctx,expr){
var bv = cljs.core.second(expr);
var syms = cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),bv);
var body = cljs.core.nnext(expr);
var expansion = cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"let*","let*",1920721458,null),null,(1),null)),(new cljs.core.List(null,bv,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"fn*","fn*",-752876845,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(syms),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body], 0)))),syms),cljs.core.meta(expr)),null,(1),null))], 0))));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,expansion) : sci.impl.analyzer.analyze.call(null,ctx,expansion));
});
sci.impl.analyzer.analyze_lazy_seq = (function sci$impl$analyzer$analyze_lazy_seq(ctx,expr){
var body = cljs.core.rest(expr);
var ctx__$1 = sci.impl.analyzer.with_recur_target(ctx,true);
var ana = sci.impl.analyzer.return_do(ctx__$1,expr,body);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return (new cljs.core.LazySeq(null,(function (){
return sci.impl.types.eval(ana,ctx__$2,bindings);
}),null,null));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.return_if = (function sci$impl$analyzer$return_if(ctx,expr){
var exprs = cljs.core.rest(expr);
var children = sci.impl.analyzer.analyze_children(ctx,exprs);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(expr),null,true);
var G__55225 = cljs.core.count(children);
switch (G__55225) {
case (0):
case (1):
return sci.impl.analyzer.throw_error_with_location("Too few arguments to if",expr);

break;
case (2):
var condition = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(1));
if(sci.impl.analyzer.const_node_QMARK_(condition)){
if(cljs.core.truth_(sci.impl.analyzer.const_node_val(condition))){
return then;
} else {
return null;
}
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
if(cljs.core.truth_(sci.impl.types.eval(condition,ctx__$1,bindings))){
return sci.impl.types.eval(then,ctx__$1,bindings);
} else {
return null;
}
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"if","if",-458814265),condition,then,null], null):null));
}

break;
case (3):
var condition = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var then = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(1));
var else$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(2));
if(sci.impl.analyzer.const_node_QMARK_(condition)){
if(cljs.core.truth_(sci.impl.analyzer.const_node_val(condition))){
return then;
} else {
return else$;
}
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
if(cljs.core.truth_(sci.impl.types.eval(condition,ctx__$1,bindings))){
return sci.impl.types.eval(then,ctx__$1,bindings);
} else {
return sci.impl.types.eval(else$,ctx__$1,bindings);
}
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"if","if",-458814265),condition,then,else$], null):null));
}

break;
default:
return sci.impl.analyzer.throw_error_with_location("Too many arguments to if",expr);

}
});
sci.impl.analyzer.analyze_case_STAR_ = (function sci$impl$analyzer$analyze_case_STAR_(ctx,expr){
var vec__55229 = expr;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55229,(0),null);
var ge = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55229,(1),null);
var _shift = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55229,(2),null);
var _mask = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55229,(3),null);
var default$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55229,(4),null);
var imap = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55229,(5),null);
var ctx_wo_rt = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var case_val = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx_wo_rt,ge) : sci.impl.analyzer.analyze.call(null,ctx_wo_rt,ge));
var case_default = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,default$) : sci.impl.analyzer.analyze.call(null,ctx,default$));
var case_map = cljs.core.reduce_kv((function (m,_k,p__55233){
var vec__55234 = p__55233;
var test = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55234,(0),null);
var result = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55234,(1),null);
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,test,(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,result) : sci.impl.analyzer.analyze.call(null,ctx,result)));
}),cljs.core.PersistentArrayMap.EMPTY,imap);
var tests = cljs.core.vec(cljs.core.keys(case_map));
var idx_map = cljs.core.zipmap(tests,cljs.core.range.cljs$core$IFn$_invoke$arity$0());
var branches = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(case_map,tests);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return sci.impl.evaluator.eval_case.cljs$core$IFn$_invoke$arity$5(ctx__$1,bindings,case_map,case_val,case_default);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"case","case",1143702196),case_val,idx_map,branches,case_default], null):null));
});
sci.impl.analyzer.analyze_try = (function sci$impl$analyzer$analyze_try(ctx,expr){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$2(ctx,new cljs.core.Keyword(null,"try","try",1380742522));
var body = cljs.core.next(expr);
var stack = sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),true);
var vec__55242 = (function (){var exprs = body;
var body_exprs = cljs.core.PersistentVector.EMPTY;
var catch_exprs = cljs.core.PersistentVector.EMPTY;
var finally_expr = null;
while(true){
if(exprs){
var expr__$1 = cljs.core.first(exprs);
var exprs__$1 = cljs.core.next(exprs);
if(((cljs.core.seq_QMARK_(expr__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"catch","catch",-1616370245,null),cljs.core.first(expr__$1))))){
var G__57110 = exprs__$1;
var G__57111 = body_exprs;
var G__57112 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(catch_exprs,expr__$1);
var G__57113 = finally_expr;
exprs = G__57110;
body_exprs = G__57111;
catch_exprs = G__57112;
finally_expr = G__57113;
continue;
} else {
if(((cljs.core.not(exprs__$1)) && (((cljs.core.seq_QMARK_(expr__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"finally","finally",-1065347064,null),cljs.core.first(expr__$1))))))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [body_exprs,catch_exprs,expr__$1], null);
} else {
var G__57114 = exprs__$1;
var G__57115 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(body_exprs,expr__$1);
var G__57116 = catch_exprs;
var G__57117 = finally_expr;
exprs = G__57114;
body_exprs = G__57115;
catch_exprs = G__57116;
finally_expr = G__57117;
continue;

}
}
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [body_exprs,catch_exprs,finally_expr], null);
}
break;
}
})();
var body_exprs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55242,(0),null);
var catches = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55242,(1),null);
var finally$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55242,(2),null);
var body__$1 = (function (){var G__55251 = ctx__$1;
var G__55252 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),body_exprs);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__55251,G__55252) : sci.impl.analyzer.analyze.call(null,G__55251,G__55252));
})();
var catches__$1 = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (c){
var vec__55255 = c;
var seq__55256 = cljs.core.seq(vec__55255);
var first__55257 = cljs.core.first(seq__55256);
var seq__55256__$1 = cljs.core.next(seq__55256);
var _ = first__55257;
var first__55257__$1 = cljs.core.first(seq__55256__$1);
var seq__55256__$2 = cljs.core.next(seq__55256__$1);
var ex = first__55257__$1;
var first__55257__$2 = cljs.core.first(seq__55256__$2);
var seq__55256__$3 = cljs.core.next(seq__55256__$2);
var binding = first__55257__$2;
var body__$2 = seq__55256__$3;
var temp__5823__auto__ = (function (){var G__55261 = ex;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("js","Error","js/Error",-1692659266,null),G__55261)){
return Error;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("js","Object","js/Object",61215323,null),G__55261)){
return Object;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"default","default",-1987822328),G__55261)){
return new cljs.core.Keyword(null,"default","default",-1987822328);
} else {
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,ex) : sci.impl.analyzer.analyze.call(null,ctx__$1,ex));

}
}
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var clazz = temp__5823__auto__;
var ex_iden = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var closure_bindings = new cljs.core.Keyword(null,"closure-bindings","closure-bindings",112932037).cljs$core$IFn$_invoke$arity$1(ctx__$1);
var ex_idx = sci.impl.analyzer.update_parents(ctx__$1,closure_bindings,ex_iden);
var ctx__$2 = cljs.core.assoc_in(cljs.core.update_in.cljs$core$IFn$_invoke$arity$3(ctx__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"bindings","bindings",1271397192)], null),(function (bindings){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(bindings,binding),binding,ex_iden);
})),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iden->invoke-idx","iden->invoke-idx",-1797627026),ex_iden], null),ex_idx);
var analyzed_body = (function (){var G__55262 = ctx__$2;
var G__55263 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),body__$2);
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__55262,G__55263) : sci.impl.analyzer.analyze.call(null,G__55262,G__55263));
})();
var sci_error = (function (){var m = cljs.core.meta(ex);
if(cljs.core.truth_(new cljs.core.Keyword("sci","error","sci/error",-979082803).cljs$core$IFn$_invoke$arity$1(m))){
return new cljs.core.Keyword("sci","error","sci/error",-979082803);
} else {
if(cljs.core.truth_(new cljs.core.Keyword("sci","callstack","sci/callstack",307069119).cljs$core$IFn$_invoke$arity$1(m))){
return new cljs.core.Keyword("sci","error","sci/error",-979082803);
} else {
return null;
}
}
})();
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),clazz,new cljs.core.Keyword(null,"ex-idx","ex-idx",795118805),ex_idx,new cljs.core.Keyword(null,"body","body",-2049205669),analyzed_body,new cljs.core.Keyword(null,"ex","ex",-1413771341),ex,new cljs.core.Keyword(null,"sci-error","sci-error",1671934579),sci_error], null);
} else {
return sci.impl.analyzer.throw_error_with_location((""+"Unable to resolve classname: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ex)),ex);
}
}),catches);
var sci_error = cljs.core.some(new cljs.core.Keyword(null,"sci-error","sci-error",1671934579),catches__$1);
var in_try = (function (){var or__5162__auto__ = sci_error;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core.seq(catches__$1)){
return true;
} else {
return null;
}
}
})();
var finally$__$1 = (cljs.core.truth_(finally$)?(function (){var G__55264 = ctx__$1;
var G__55265 = cljs.core.cons(new cljs.core.Symbol(null,"do","do",1686842252,null),cljs.core.rest(finally$));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__55264,G__55265) : sci.impl.analyzer.analyze.call(null,G__55264,G__55265));
})():null);
var node = sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.eval_try(ctx__$2,bindings,body__$1,catches__$1,finally$__$1,sci_error,in_try);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if((new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx__$1) == null)){
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"try","try",1380742522),body__$1,catches__$1,finally$__$1,sci_error], null));
} else {
return n__45594__auto__;
}
} else {
return node;
}
});
sci.impl.analyzer.analyze_throw = (function sci$impl$analyzer$analyze_throw(ctx,p__55268){
var vec__55269 = p__55268;
var _throw = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55269,(0),null);
var ex = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55269,(1),null);
var expr = vec__55269;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),cljs.core.count(expr))){
} else {
sci.impl.analyzer.throw_error_with_location("Too many arguments to throw",expr);
}

var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var ana = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,ex) : sci.impl.analyzer.analyze.call(null,ctx__$1,ex));
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(expr),null,true);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx__$2,bindings,sci.impl.types.eval(ana,ctx__$2,bindings),this$);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.analyze_dot = (function sci$impl$analyzer$analyze_dot(ctx,p__55278){
var vec__55279 = p__55278;
var seq__55280 = cljs.core.seq(vec__55279);
var first__55281 = cljs.core.first(seq__55280);
var seq__55280__$1 = cljs.core.next(seq__55280);
var _dot = first__55281;
var first__55281__$1 = cljs.core.first(seq__55280__$1);
var seq__55280__$2 = cljs.core.next(seq__55280__$1);
var instance_expr = first__55281__$1;
var first__55281__$2 = cljs.core.first(seq__55280__$2);
var seq__55280__$3 = cljs.core.next(seq__55280__$2);
var method_expr = first__55281__$2;
var args = seq__55280__$3;
var expr = vec__55279;
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var vec__55282 = ((cljs.core.seq_QMARK_(method_expr))?method_expr:cljs.core.cons(method_expr,args));
var seq__55283 = cljs.core.seq(vec__55282);
var first__55284 = cljs.core.first(seq__55283);
var seq__55283__$1 = cljs.core.next(seq__55283);
var method_expr__$1 = first__55284;
var args__$1 = seq__55283__$1;
var instance_expr__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,instance_expr) : sci.impl.analyzer.analyze.call(null,ctx__$1,instance_expr));
var method_name = cljs.core.name(method_expr__$1);
var args__$2 = ((args__$1)?sci.impl.analyzer.analyze_children(ctx__$1,args__$1):null);
var res = (function (){var field_access = clojure.string.starts_with_QMARK_(method_name,"-");
var meth_name = ((field_access)?cljs.core.subs.cljs$core$IFn$_invoke$arity$2(method_name,(1)):method_name);
var meth_name_STAR_ = meth_name;
var meth_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(meth_name_STAR_);
var meth_name__$1 = sci.impl.utils.munge_str(meth_name);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var allowed_QMARK_ = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx__$1);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (method_expr__$1 === sci.impl.utils.allowed_append);
}
})();
var args__$3 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$2);
return cljs.core.with_meta((function (){var G__55285 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.boolean$(allowed_QMARK_),field_access], null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,true], null),G__55285)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.allowed_instance_field_invocation(ctx__$2,bindings,instance_expr__$1,meth_name__$1);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iget","iget",-1152500765),instance_expr__$1,meth_name__$1,stack], null):null));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,false], null),G__55285)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.allowed_instance_method_invocation(ctx__$2,bindings,instance_expr__$1,meth_name__$1,args__$3,null);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"imeth","imeth",2042736914),instance_expr__$1,meth_name__$1,cljs.core.vec(args__$3),stack], null):null));
} else {
var cache = cljs.core.volatile_BANG_(null);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.evaluator.eval_instance_method_invocation(ctx__$2,bindings,instance_expr__$1,meth_name__$1,meth_name_STAR_,meth_sym,field_access,args__$3,allowed_QMARK_,null,null,cache);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));

}
}
})(),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword("sci.impl.analyzer","instance-expr","sci.impl.analyzer/instance-expr",629338719),instance_expr__$1,new cljs.core.Keyword("sci.impl.analyzer","method-name","sci.impl.analyzer/method-name",-842600667),method_name], null));
})();
return res;
});
/**
 * Expands (. x method)
 */
sci.impl.analyzer.expand_dot_STAR__STAR_ = (function sci$impl$analyzer$expand_dot_STAR__STAR_(ctx,expr){
if((cljs.core.count(expr) < (3))){
throw (new Error("Malformed member expression, expecting (.member target ...)"));
} else {
}

return sci.impl.analyzer.analyze_dot(ctx,expr);
});
/**
 * Expands (.foo x)
 */
sci.impl.analyzer.expand_dot_STAR_ = (function sci$impl$analyzer$expand_dot_STAR_(ctx,p__55288){
var vec__55289 = p__55288;
var seq__55290 = cljs.core.seq(vec__55289);
var first__55291 = cljs.core.first(seq__55290);
var seq__55290__$1 = cljs.core.next(seq__55290);
var method_name = first__55291;
var first__55291__$1 = cljs.core.first(seq__55290__$1);
var seq__55290__$2 = cljs.core.next(seq__55290__$1);
var obj = first__55291__$1;
var args = seq__55290__$2;
var expr = vec__55289;
if((cljs.core.count(expr) < (2))){
throw (new Error("Malformed member expression, expecting (.member target ...)"));
} else {
}

return sci.impl.analyzer.analyze_dot(ctx,cljs.core.with_meta((new cljs.core.List(null,new cljs.core.Symbol(null,".",".",1975675962,null),(new cljs.core.List(null,obj,(new cljs.core.List(null,cljs.core.cons(cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(cljs.core.name(method_name),(1))),args),null,(1),null)),(2),null)),(3),null)),cljs.core.meta(expr)));
});
sci.impl.analyzer.analyze_new = (function sci$impl$analyzer$analyze_new(ctx,p__55298){
var vec__55299 = p__55298;
var seq__55300 = cljs.core.seq(vec__55299);
var first__55301 = cljs.core.first(seq__55300);
var seq__55300__$1 = cljs.core.next(seq__55300);
var _new = first__55301;
var first__55301__$1 = cljs.core.first(seq__55300__$1);
var seq__55300__$2 = cljs.core.next(seq__55300__$1);
var class_sym = first__55301__$1;
var args = seq__55300__$2;
var expr = vec__55299;
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
if((class_sym instanceof cljs.core.Symbol)){
var temp__5823__auto__ = (function (){var or__5162__auto__ = (function (){var temp__5825__auto__ = (function (){var temp__5825__auto__ = sci.impl.interop.resolve_class_opts(ctx__$1,class_sym);
if(cljs.core.truth_(temp__5825__auto__)){
var opts = temp__5825__auto__;
var or__5162__auto__ = new cljs.core.Keyword(null,"constructor","constructor",-1953928811).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(opts);
}
} else {
return null;
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var clazz = temp__5825__auto__;
return clazz;
} else {
return null;
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$3(ctx__$1,class_sym,false);
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var class$ = temp__5823__auto__;
var args__$1 = sci.impl.analyzer.analyze_children(ctx__$1,args);
var var_QMARK_ = sci.impl.utils.var_QMARK_(class$);
var maybe_var = ((var_QMARK_)?class$:null);
var maybe_record = ((var_QMARK_)?cljs.core.deref(maybe_var):(((class$ instanceof cljs.core.Symbol))?class$:(((class$ instanceof sci.lang.Type))?class$:null)));
var maybe_record_constructor = (cljs.core.truth_(maybe_record)?new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(maybe_record)):null);
if(cljs.core.truth_(maybe_record_constructor)){
var G__55309 = ctx__$1;
var G__55310 = expr;
var G__55311 = maybe_record_constructor;
var G__55312 = args__$1;
var G__55313 = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var G__55314 = null;
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__55309,G__55310,G__55311,G__55312,G__55313,G__55314) : sci.impl.analyzer.return_call.call(null,G__55309,G__55310,G__55311,G__55312,G__55313,G__55314));
} else {
if(var_QMARK_){
var args__$2 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$1);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$2,bindings,cljs.core.deref(maybe_var),args__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(sci.impl.types.eval_node_QMARK_(class$)){
var args__$2 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$1);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$2,bindings,sci.impl.types.eval(class$,ctx__$2,bindings),args__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
var children = args__$1;
var args__$2 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$1);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$2,bindings,class$,args__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx__$1))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"jsctor","jsctor",1354511287),class$,cljs.core.vec(children)], null):null):null));

}
}
}
} else {
var temp__5823__auto____$1 = sci.impl.records.resolve_record_class(ctx__$1,class_sym);
if(cljs.core.truth_(temp__5823__auto____$1)){
var record = temp__5823__auto____$1;
var args__$1 = sci.impl.analyzer.analyze_children(ctx__$1,args);
var G__55320 = ctx__$1;
var G__55321 = expr;
var G__55322 = new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(record));
var G__55323 = args__$1;
var G__55324 = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
var G__55325 = null;
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__55320,G__55321,G__55322,G__55323,G__55324,G__55325) : sci.impl.analyzer.return_call.call(null,G__55320,G__55321,G__55322,G__55323,G__55324,G__55325));
} else {
return sci.impl.analyzer.throw_error_with_location((""+"Unable to resolve classname: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(class_sym)),class_sym);
}
}
} else {
var class$ = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,class_sym) : sci.impl.analyzer.analyze.call(null,ctx__$1,class_sym));
var args__$1 = sci.impl.analyzer.analyze_children(ctx__$1,args);
var args__$2 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(args__$1);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$2,bindings,sci.impl.types.eval(class$,ctx__$2,bindings),args__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
});
sci.impl.analyzer.expand_constructor = (function sci$impl$analyzer$expand_constructor(ctx,p__55328){
var vec__55330 = p__55328;
var seq__55331 = cljs.core.seq(vec__55330);
var first__55332 = cljs.core.first(seq__55331);
var seq__55331__$1 = cljs.core.next(seq__55331);
var constructor_sym = first__55332;
var args = seq__55331__$1;
var constructor_name = cljs.core.name(constructor_sym);
var class_sym = cljs.core.with_meta(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(constructor_sym),cljs.core.subs.cljs$core$IFn$_invoke$arity$3(constructor_name,(0),(((constructor_name).length) - (1)))),cljs.core.meta(constructor_sym));
return sci.impl.analyzer.analyze_new(ctx,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"new","new",-444906321,null),class_sym,args),cljs.core.meta(constructor_sym)));
});
sci.impl.analyzer.return_ns_op = (function sci$impl$analyzer$return_ns_op(_ctx,f,expr,analyzed_args){
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(f,ctx,analyzed_args);
}catch (e55335){if((e55335 instanceof Error)){
var e = e55335;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e,this$);
} else {
throw e55335;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.analyze_ns_form = (function sci$impl$analyzer$analyze_ns_form(ctx,p__55338){
var vec__55339 = p__55338;
var seq__55340 = cljs.core.seq(vec__55339);
var first__55341 = cljs.core.first(seq__55340);
var seq__55340__$1 = cljs.core.next(seq__55340);
var _ns = first__55341;
var first__55341__$1 = cljs.core.first(seq__55340__$1);
var seq__55340__$2 = cljs.core.next(seq__55340__$1);
var ns_name = first__55341__$1;
var exprs = seq__55340__$2;
var expr = vec__55339;
if((ns_name instanceof cljs.core.Symbol)){
} else {
throw (new Error((""+"Namespace name must be symbol, got: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ns_name], 0))))));
}

var vec__55342 = (function (){var fexpr = cljs.core.first(exprs);
if(typeof fexpr === 'string'){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [fexpr,cljs.core.next(exprs)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,exprs], null);
}
})();
var docstring = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55342,(0),null);
var exprs__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55342,(1),null);
var vec__55345 = (function (){var m = cljs.core.first(exprs__$1);
if(cljs.core.map_QMARK_(m)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [m,cljs.core.next(exprs__$1)], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,exprs__$1], null);
}
})();
var attr_map = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55345,(0),null);
var exprs__$2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55345,(1),null);
var attr_map__$1 = (cljs.core.truth_(docstring)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(attr_map,new cljs.core.Keyword(null,"doc","doc",1913296891),docstring):attr_map);
sci.impl.utils.set_namespace_BANG_(ctx,ns_name,attr_map__$1,true);

var exprs__$3 = exprs__$2;
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if(cljs.core.truth_(exprs__$3)){
var vec__55361 = cljs.core.first(exprs__$3);
var seq__55362 = cljs.core.seq(vec__55361);
var first__55363 = cljs.core.first(seq__55362);
var seq__55362__$1 = cljs.core.next(seq__55362);
var k = first__55363;
var args = seq__55362__$1;
var expr__$1 = vec__55361;
var G__55364 = k;
var G__55364__$1 = (((G__55364 instanceof cljs.core.Keyword))?G__55364.fqn:null);
switch (G__55364__$1) {
case "require":
case "require-macros":
case "use":
case "import":
case "refer-clojure":
case "refer-global":
case "require-global":
var G__57151 = cljs.core.next(exprs__$3);
var G__57152 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,sci.impl.analyzer.return_ns_op(ctx,(function (){var G__55365 = k;
var G__55365__$1 = (((G__55365 instanceof cljs.core.Keyword))?G__55365.fqn:null);
switch (G__55365__$1) {
case "require":
return sci.impl.load.eval_require;

break;
case "require-macros":
return sci.impl.load.eval_require_macros;

break;
case "refer-global":
return sci.impl.load.eval_refer_global;

break;
case "require-global":
return sci.impl.load.eval_require_global;

break;
case "use":
return sci.impl.load.eval_use;

break;
case "import":
return sci.impl.evaluator.eval_import;

break;
case "refer-clojure":
return ((function (exprs__$3,ret,G__55365,G__55365__$1,G__55364,G__55364__$1,vec__55361,seq__55362,first__55363,seq__55362__$1,k,args,expr__$1,vec__55342,docstring,exprs__$1,vec__55345,attr_map,exprs__$2,attr_map__$1,vec__55339,seq__55340,first__55341,seq__55340__$1,_ns,first__55341__$1,seq__55340__$2,ns_name,exprs,expr){
return (function() { 
var G__57156__delegate = function (ctx__$1,args__$1){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(sci.impl.load.eval_refer,ctx__$1,new cljs.core.Symbol(null,"clojure.core","clojure.core",-189332625,null),args__$1);
};
var G__57156 = function (ctx__$1,var_args){
var args__$1 = null;
if (arguments.length > 1) {
var G__57158__i = 0, G__57158__a = new Array(arguments.length -  1);
while (G__57158__i < G__57158__a.length) {G__57158__a[G__57158__i] = arguments[G__57158__i + 1]; ++G__57158__i;}
  args__$1 = new cljs.core.IndexedSeq(G__57158__a,0,null);
} 
return G__57156__delegate.call(this,ctx__$1,args__$1);};
G__57156.cljs$lang$maxFixedArity = 1;
G__57156.cljs$lang$applyTo = (function (arglist__57159){
var ctx__$1 = cljs.core.first(arglist__57159);
var args__$1 = cljs.core.rest(arglist__57159);
return G__57156__delegate(ctx__$1,args__$1);
});
G__57156.cljs$core$IFn$_invoke$arity$variadic = G__57156__delegate;
return G__57156;
})()
;
;})(exprs__$3,ret,G__55365,G__55365__$1,G__55364,G__55364__$1,vec__55361,seq__55362,first__55363,seq__55362__$1,k,args,expr__$1,vec__55342,docstring,exprs__$1,vec__55345,attr_map,exprs__$2,attr_map__$1,vec__55339,seq__55340,first__55341,seq__55340__$1,_ns,first__55341__$1,seq__55340__$2,ns_name,exprs,expr))

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__55365__$1))));

}
})(),expr__$1,args));
exprs__$3 = G__57151;
ret = G__57152;
continue;

break;
case "gen-class":
var G__57160 = cljs.core.next(exprs__$3);
var G__57161 = ret;
exprs__$3 = G__57160;
ret = G__57161;
continue;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__55364__$1))));

}
} else {
return sci.impl.analyzer.return_do(ctx,expr,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,sci.impl.types.__GT_NodeR(((function (exprs__$3,ret,vec__55342,docstring,exprs__$1,vec__55345,attr_map,exprs__$2,attr_map__$1,vec__55339,seq__55340,first__55341,seq__55340__$1,_ns,first__55341__$1,seq__55340__$2,ns_name,exprs,expr){
return (function (this$,ctx__$1,bindings){
sci.impl.load.add_loaded_lib(cljs.core.deref(new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx__$1)),ns_name);

return null;
});})(exprs__$3,ret,vec__55342,docstring,exprs__$1,vec__55345,attr_map,exprs__$2,attr_map__$1,vec__55339,seq__55340,first__55341,seq__55340__$1,_ns,first__55341__$1,seq__55340__$2,ns_name,exprs,expr))
,null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null))));
}
break;
}
});
sci.impl.analyzer.analyze_var = (function sci$impl$analyzer$analyze_var(ctx,p__55375){
var vec__55376 = p__55375;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55376,(0),null);
var var_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55376,(1),null);
var expr = vec__55376;
var or__5162__auto__ = cljs.core.second(sci.impl.resolve.lookup.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.PersistentArrayMap.EMPTY),var_name,false,null,true));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return sci.impl.analyzer.throw_error_with_location((""+"Unable to resolve var: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(var_name)),expr);
}
});
sci.impl.analyzer.analyze_set_BANG_ = (function sci$impl$analyzer$analyze_set_BANG_(ctx,p__55379){
var vec__55380 = p__55379;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55380,(0),null);
var obj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55380,(1),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__55380,(2),null);
var expr = vec__55380;
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((4),cljs.core.count(expr))) && (clojure.string.starts_with_QMARK_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)),"-")))){
var obj__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,obj) : sci.impl.analyzer.analyze.call(null,ctx,obj));
var prop = sci.impl.utils.munge_str(cljs.core.subs.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)),(1)));
var v__$1 = (function (){var G__55384 = ctx;
var G__55385 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(expr,(3));
return (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(G__55384,G__55385) : sci.impl.analyzer.analyze.call(null,G__55384,G__55385));
})();
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var obj__$2 = sci.impl.types.eval(obj__$1,ctx__$1,bindings);
var v__$2 = sci.impl.types.eval(v__$1,ctx__$1,bindings);
sci.impl.analyzer.goog$module$goog$object.set(obj__$2,prop,v__$2);

return v__$2;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iset","iset",1329907704),obj__$1,prop,v__$1], null):null):null));
} else {
if((obj instanceof cljs.core.Symbol)){
var sym = obj;
var obj__$1 = sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$2(ctx,obj);
var v__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,v) : sci.impl.analyzer.analyze.call(null,ctx,v));
if(sci.impl.utils.var_QMARK_(obj__$1)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var v__$2 = sci.impl.types.eval(v__$1,ctx__$1,bindings);
return sci.impl.types.setVal(obj__$1,v__$2);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"mutable","mutable",875778266).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(obj__$1)))){
var instance = sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$2(ctx,new cljs.core.Symbol(null,"__sci_this","__sci_this",-193704996,null));
var mutator = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"local->mutator","local->mutator",1004070878).cljs$core$IFn$_invoke$arity$1(ctx),sym);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var v__$2 = sci.impl.types.eval(v__$1,ctx__$1,bindings);
var instance__$1 = sci.impl.types.eval(instance,ctx__$1,bindings);
return (mutator.cljs$core$IFn$_invoke$arity$2 ? mutator.cljs$core$IFn$_invoke$arity$2(instance__$1,v__$2) : mutator.call(null,instance__$1,v__$2));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.analyzer.throw_error_with_location("Invalid assignment target",expr);

}
}
} else {
if(cljs.core.seq_QMARK_(obj)){
var obj__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,obj) : sci.impl.analyzer.analyze.call(null,ctx,obj));
var v__$1 = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,v) : sci.impl.analyzer.analyze.call(null,ctx,v));
var info = cljs.core.meta(obj__$1);
var k = sci.impl.utils.munge_str(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("sci.impl.analyzer","method-name","sci.impl.analyzer/method-name",-842600667).cljs$core$IFn$_invoke$arity$1(info),(1)));
var obj__$2 = new cljs.core.Keyword("sci.impl.analyzer","instance-expr","sci.impl.analyzer/instance-expr",629338719).cljs$core$IFn$_invoke$arity$1(info);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var obj__$3 = sci.impl.types.eval(obj__$2,ctx__$1,bindings);
var v__$2 = sci.impl.types.eval(v__$1,ctx__$1,bindings);
sci.impl.analyzer.goog$module$goog$object.set(obj__$3,k,v__$2);

return v__$2;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx))?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"iset","iset",1329907704),obj__$2,k,v__$1], null):null):null));
} else {
return sci.impl.analyzer.throw_error_with_location("Invalid assignment target",expr);

}
}
}
});
sci.impl.analyzer.return_binding_call = (function sci$impl$analyzer$return_binding_call(ctx,expr,idx,f,analyzed_children,stack){
var idx__$1 = (idx | 0);
var node = (function (){var G__55392 = ctx;
var G__55393 = expr;
var G__55394 = f;
var G__55395 = analyzed_children;
var G__55396 = stack;
var G__55397 = (function (_ctx,bindings,_f){
return (bindings[idx__$1]);
});
return (sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6 ? sci.impl.analyzer.return_call.cljs$core$IFn$_invoke$arity$6(G__55392,G__55393,G__55394,G__55395,G__55396,G__55397) : sci.impl.analyzer.return_call.call(null,G__55392,G__55393,G__55394,G__55395,G__55396,G__55397));
})();
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-bind","call-bind",111386844),idx__$1,analyzed_children,stack], null));
} else {
return n__45594__auto__;
}
});
sci.impl.analyzer.return_call = (function sci$impl$analyzer$return_call(_ctx,expr,f,analyzed_children,stack,wrap){
var node__53519__auto__ = (function (){var G__55416 = cljs.core.count(analyzed_children);
switch (G__55416) {
case (0):
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var fexpr__55418 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55418.cljs$core$IFn$_invoke$arity$0 ? fexpr__55418.cljs$core$IFn$_invoke$arity$0() : fexpr__55418.call(null));
}catch (e55417){if((e55417 instanceof Error)){
var e__53518__auto__ = e55417;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55417;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
}catch (e55419){if((e55419 instanceof Error)){
var e__53518__auto__ = e55419;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55419;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (1):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55423 = sci.impl.types.eval(arg0,ctx,bindings);
var fexpr__55422 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55422.cljs$core$IFn$_invoke$arity$1 ? fexpr__55422.cljs$core$IFn$_invoke$arity$1(G__55423) : fexpr__55422.call(null,G__55423));
}catch (e55421){if((e55421 instanceof Error)){
var e__53518__auto__ = e55421;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55421;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if((arg0 instanceof sci.impl.types.BindingNode)){
var bidx0 = arg0.idx;
var pred__55426 = cljs.core.identical_QMARK_;
var expr__55427 = f;
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.pos_QMARK_,expr__55427) : pred__55426.call(null,cljs.core.pos_QMARK_,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) > (0));
}catch (e55430){if((e55430 instanceof Error)){
var e__53518__auto__ = e55430;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55430;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.dec,expr__55427) : pred__55426.call(null,cljs.core.dec,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (1));
}catch (e55432){if((e55432 instanceof Error)){
var e__53518__auto__ = e55432;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55432;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_dec,expr__55427) : pred__55426.call(null,cljs.core.unchecked_dec,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (1));
}catch (e55433){if((e55433 instanceof Error)){
var e__53518__auto__ = e55433;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55433;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_inc,expr__55427) : pred__55426.call(null,cljs.core.unchecked_inc,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (1));
}catch (e55435){if((e55435 instanceof Error)){
var e__53518__auto__ = e55435;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55435;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.nil_QMARK_,expr__55427) : pred__55426.call(null,cljs.core.nil_QMARK_,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) == null);
}catch (e55437){if((e55437 instanceof Error)){
var e__53518__auto__ = e55437;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55437;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.zero_QMARK_,expr__55427) : pred__55426.call(null,cljs.core.zero_QMARK_,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) === (0));
}catch (e55438){if((e55438 instanceof Error)){
var e__53518__auto__ = e55438;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55438;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.not,expr__55427) : pred__55426.call(null,cljs.core.not,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.not((bindings[bidx0]));
}catch (e55439){if((e55439 instanceof Error)){
var e__53518__auto__ = e55439;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55439;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.neg_QMARK_,expr__55427) : pred__55426.call(null,cljs.core.neg_QMARK_,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) < (0));
}catch (e55442){if((e55442 instanceof Error)){
var e__53518__auto__ = e55442;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55442;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55426.cljs$core$IFn$_invoke$arity$2 ? pred__55426.cljs$core$IFn$_invoke$arity$2(cljs.core.inc,expr__55427) : pred__55426.call(null,cljs.core.inc,expr__55427)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (1));
}catch (e55443){if((e55443 instanceof Error)){
var e__53518__auto__ = e55443;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55443;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55445 = (bindings[bidx0]);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__55445) : f.call(null,G__55445));
}catch (e55444){if((e55444 instanceof Error)){
var e__53518__auto__ = e55444;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55444;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
}
}
}
}
}
}
}
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55449 = sci.impl.types.eval(arg0,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__55449) : f.call(null,G__55449));
}catch (e55447){if((e55447 instanceof Error)){
var e__53518__auto__ = e55447;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55447;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55456 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55457 = sci.impl.types.eval(arg1,ctx,bindings);
var fexpr__55455 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55455.cljs$core$IFn$_invoke$arity$2 ? fexpr__55455.cljs$core$IFn$_invoke$arity$2(G__55456,G__55457) : fexpr__55455.call(null,G__55456,G__55457));
}catch (e55453){if((e55453 instanceof Error)){
var e__53518__auto__ = e55453;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55453;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if((((arg0 instanceof sci.impl.types.BindingNode)) && ((arg1 instanceof sci.impl.types.BindingNode)))){
var bidx0 = arg0.idx;
var bidx1 = arg1.idx;
var pred__55460 = cljs.core.identical_QMARK_;
var expr__55461 = f;
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ__EQ_,expr__55461) : pred__55460.call(null,cljs.core._EQ__EQ_,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) === (bindings[bidx1]));
}catch (e55463){if((e55463 instanceof Error)){
var e__53518__auto__ = e55463;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55463;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._LT_,expr__55461) : pred__55460.call(null,cljs.core._LT_,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) < (bindings[bidx1]));
}catch (e55466){if((e55466 instanceof Error)){
var e__53518__auto__ = e55466;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55466;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,expr__55461) : pred__55460.call(null,cljs.core._GT_,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) > (bindings[bidx1]));
}catch (e55475){if((e55475 instanceof Error)){
var e__53518__auto__ = e55475;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55475;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,expr__55461) : pred__55460.call(null,cljs.core._EQ_,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((bindings[bidx0]),(bindings[bidx1]));
}catch (e55476){if((e55476 instanceof Error)){
var e__53518__auto__ = e55476;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55476;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._,expr__55461) : pred__55460.call(null,cljs.core._,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (bindings[bidx1]));
}catch (e55477){if((e55477 instanceof Error)){
var e__53518__auto__ = e55477;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55477;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core.get,expr__55461) : pred__55460.call(null,cljs.core.get,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.get.cljs$core$IFn$_invoke$arity$2((bindings[bidx0]),(bindings[bidx1]));
}catch (e55478){if((e55478 instanceof Error)){
var e__53518__auto__ = e55478;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55478;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._LT__EQ_,expr__55461) : pred__55460.call(null,cljs.core._LT__EQ_,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) <= (bindings[bidx1]));
}catch (e55480){if((e55480 instanceof Error)){
var e__53518__auto__ = e55480;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55480;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_,expr__55461) : pred__55460.call(null,cljs.core._STAR_,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) * (bindings[bidx1]));
}catch (e55482){if((e55482 instanceof Error)){
var e__53518__auto__ = e55482;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55482;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_multiply,expr__55461) : pred__55460.call(null,cljs.core.unchecked_multiply,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) * (bindings[bidx1]));
}catch (e55483){if((e55483 instanceof Error)){
var e__53518__auto__ = e55483;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55483;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_add,expr__55461) : pred__55460.call(null,cljs.core.unchecked_add,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (bindings[bidx1]));
}catch (e55485){if((e55485 instanceof Error)){
var e__53518__auto__ = e55485;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55485;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core.rem,expr__55461) : pred__55460.call(null,cljs.core.rem,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.rem((bindings[bidx0]),(bindings[bidx1]));
}catch (e55486){if((e55486 instanceof Error)){
var e__53518__auto__ = e55486;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55486;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._GT__EQ_,expr__55461) : pred__55460.call(null,cljs.core._GT__EQ_,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) >= (bindings[bidx1]));
}catch (e55487){if((e55487 instanceof Error)){
var e__53518__auto__ = e55487;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55487;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,expr__55461) : pred__55460.call(null,cljs.core._PLUS_,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) + (bindings[bidx1]));
}catch (e55489){if((e55489 instanceof Error)){
var e__53518__auto__ = e55489;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55489;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55460.cljs$core$IFn$_invoke$arity$2 ? pred__55460.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_subtract,expr__55461) : pred__55460.call(null,cljs.core.unchecked_subtract,expr__55461)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return ((bindings[bidx0]) - (bindings[bidx1]));
}catch (e55490){if((e55490 instanceof Error)){
var e__53518__auto__ = e55490;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55490;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55492 = (bindings[bidx0]);
var G__55493 = (bindings[bidx1]);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__55492,G__55493) : f.call(null,G__55492,G__55493));
}catch (e55491){if((e55491 instanceof Error)){
var e__53518__auto__ = e55491;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55491;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
}
}
}
}
}
}
}
}
}
}
}
}
} else {
if((((((arg0 instanceof sci.impl.types.BindingNode)) || ((!(sci.impl.types.eval_node_QMARK_(arg0)))))) && ((((arg1 instanceof sci.impl.types.BindingNode)) || ((!(sci.impl.types.eval_node_QMARK_(arg1)))))))){
var bnd0 = (arg0 instanceof sci.impl.types.BindingNode);
var rv0 = ((bnd0)?arg0.idx:arg0);
var bnd1 = (arg1 instanceof sci.impl.types.BindingNode);
var rv1 = ((bnd1)?arg1.idx:arg1);
var pred__55495 = cljs.core.identical_QMARK_;
var expr__55496 = f;
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ__EQ_,expr__55496) : pred__55495.call(null,cljs.core._EQ__EQ_,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) === ((bnd1)?(bindings[rv1]):rv1));
}catch (e55499){if((e55499 instanceof Error)){
var e__53518__auto__ = e55499;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55499;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._LT_,expr__55496) : pred__55495.call(null,cljs.core._LT_,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) < ((bnd1)?(bindings[rv1]):rv1));
}catch (e55501){if((e55501 instanceof Error)){
var e__53518__auto__ = e55501;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55501;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._GT_,expr__55496) : pred__55495.call(null,cljs.core._GT_,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) > ((bnd1)?(bindings[rv1]):rv1));
}catch (e55504){if((e55504 instanceof Error)){
var e__53518__auto__ = e55504;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55504;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._EQ_,expr__55496) : pred__55495.call(null,cljs.core._EQ_,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e55505){if((e55505 instanceof Error)){
var e__53518__auto__ = e55505;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55505;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._,expr__55496) : pred__55495.call(null,cljs.core._,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) - ((bnd1)?(bindings[rv1]):rv1));
}catch (e55509){if((e55509 instanceof Error)){
var e__53518__auto__ = e55509;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55509;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core.get,expr__55496) : pred__55495.call(null,cljs.core.get,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.get.cljs$core$IFn$_invoke$arity$2(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e55525){if((e55525 instanceof Error)){
var e__53518__auto__ = e55525;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55525;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._LT__EQ_,expr__55496) : pred__55495.call(null,cljs.core._LT__EQ_,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) <= ((bnd1)?(bindings[rv1]):rv1));
}catch (e55526){if((e55526 instanceof Error)){
var e__53518__auto__ = e55526;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55526;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_,expr__55496) : pred__55495.call(null,cljs.core._STAR_,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) * ((bnd1)?(bindings[rv1]):rv1));
}catch (e55529){if((e55529 instanceof Error)){
var e__53518__auto__ = e55529;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55529;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_multiply,expr__55496) : pred__55495.call(null,cljs.core.unchecked_multiply,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) * ((bnd1)?(bindings[rv1]):rv1));
}catch (e55531){if((e55531 instanceof Error)){
var e__53518__auto__ = e55531;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55531;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_add,expr__55496) : pred__55495.call(null,cljs.core.unchecked_add,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) + ((bnd1)?(bindings[rv1]):rv1));
}catch (e55534){if((e55534 instanceof Error)){
var e__53518__auto__ = e55534;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55534;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core.rem,expr__55496) : pred__55495.call(null,cljs.core.rem,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.rem(((bnd0)?(bindings[rv0]):rv0),((bnd1)?(bindings[rv1]):rv1));
}catch (e55547){if((e55547 instanceof Error)){
var e__53518__auto__ = e55547;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55547;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._GT__EQ_,expr__55496) : pred__55495.call(null,cljs.core._GT__EQ_,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) >= ((bnd1)?(bindings[rv1]):rv1));
}catch (e55558){if((e55558 instanceof Error)){
var e__53518__auto__ = e55558;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55558;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core._PLUS_,expr__55496) : pred__55495.call(null,cljs.core._PLUS_,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) + ((bnd1)?(bindings[rv1]):rv1));
}catch (e55560){if((e55560 instanceof Error)){
var e__53518__auto__ = e55560;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55560;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
if(cljs.core.truth_((pred__55495.cljs$core$IFn$_invoke$arity$2 ? pred__55495.cljs$core$IFn$_invoke$arity$2(cljs.core.unchecked_subtract,expr__55496) : pred__55495.call(null,cljs.core.unchecked_subtract,expr__55496)))){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return (((bnd0)?(bindings[rv0]):rv0) - ((bnd1)?(bindings[rv1]):rv1));
}catch (e55561){if((e55561 instanceof Error)){
var e__53518__auto__ = e55561;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55561;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55563 = ((bnd0)?(bindings[rv0]):rv0);
var G__55564 = ((bnd1)?(bindings[rv1]):rv1);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__55563,G__55564) : f.call(null,G__55563,G__55564));
}catch (e55562){if((e55562 instanceof Error)){
var e__53518__auto__ = e55562;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55562;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
}
}
}
}
}
}
}
}
}
}
}
}
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55568 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55569 = sci.impl.types.eval(arg1,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(G__55568,G__55569) : f.call(null,G__55568,G__55569));
}catch (e55567){if((e55567 instanceof Error)){
var e__53518__auto__ = e55567;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55567;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
}

break;
case (3):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55572 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55573 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55574 = sci.impl.types.eval(arg2,ctx,bindings);
var fexpr__55571 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55571.cljs$core$IFn$_invoke$arity$3 ? fexpr__55571.cljs$core$IFn$_invoke$arity$3(G__55572,G__55573,G__55574) : fexpr__55571.call(null,G__55572,G__55573,G__55574));
}catch (e55570){if((e55570 instanceof Error)){
var e__53518__auto__ = e55570;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55570;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55579 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55580 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55581 = sci.impl.types.eval(arg2,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(G__55579,G__55580,G__55581) : f.call(null,G__55579,G__55580,G__55581));
}catch (e55577){if((e55577 instanceof Error)){
var e__53518__auto__ = e55577;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55577;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (4):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55589 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55590 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55591 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55592 = sci.impl.types.eval(arg3,ctx,bindings);
var fexpr__55588 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55588.cljs$core$IFn$_invoke$arity$4 ? fexpr__55588.cljs$core$IFn$_invoke$arity$4(G__55589,G__55590,G__55591,G__55592) : fexpr__55588.call(null,G__55589,G__55590,G__55591,G__55592));
}catch (e55583){if((e55583 instanceof Error)){
var e__53518__auto__ = e55583;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55583;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55611 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55612 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55613 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55614 = sci.impl.types.eval(arg3,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$4 ? f.cljs$core$IFn$_invoke$arity$4(G__55611,G__55612,G__55613,G__55614) : f.call(null,G__55611,G__55612,G__55613,G__55614));
}catch (e55602){if((e55602 instanceof Error)){
var e__53518__auto__ = e55602;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55602;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (5):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55624 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55625 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55626 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55627 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55628 = sci.impl.types.eval(arg4,ctx,bindings);
var fexpr__55623 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55623.cljs$core$IFn$_invoke$arity$5 ? fexpr__55623.cljs$core$IFn$_invoke$arity$5(G__55624,G__55625,G__55626,G__55627,G__55628) : fexpr__55623.call(null,G__55624,G__55625,G__55626,G__55627,G__55628));
}catch (e55622){if((e55622 instanceof Error)){
var e__53518__auto__ = e55622;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55622;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55631 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55632 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55633 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55634 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55635 = sci.impl.types.eval(arg4,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$5 ? f.cljs$core$IFn$_invoke$arity$5(G__55631,G__55632,G__55633,G__55634,G__55635) : f.call(null,G__55631,G__55632,G__55633,G__55634,G__55635));
}catch (e55630){if((e55630 instanceof Error)){
var e__53518__auto__ = e55630;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55630;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (6):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55641 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55642 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55643 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55644 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55645 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55646 = sci.impl.types.eval(arg5,ctx,bindings);
var fexpr__55640 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55640.cljs$core$IFn$_invoke$arity$6 ? fexpr__55640.cljs$core$IFn$_invoke$arity$6(G__55641,G__55642,G__55643,G__55644,G__55645,G__55646) : fexpr__55640.call(null,G__55641,G__55642,G__55643,G__55644,G__55645,G__55646));
}catch (e55638){if((e55638 instanceof Error)){
var e__53518__auto__ = e55638;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55638;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55649 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55650 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55651 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55652 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55653 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55654 = sci.impl.types.eval(arg5,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$6 ? f.cljs$core$IFn$_invoke$arity$6(G__55649,G__55650,G__55651,G__55652,G__55653,G__55654) : f.call(null,G__55649,G__55650,G__55651,G__55652,G__55653,G__55654));
}catch (e55648){if((e55648 instanceof Error)){
var e__53518__auto__ = e55648;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55648;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (7):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55659 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55660 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55661 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55662 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55663 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55664 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55665 = sci.impl.types.eval(arg6,ctx,bindings);
var fexpr__55658 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55658.cljs$core$IFn$_invoke$arity$7 ? fexpr__55658.cljs$core$IFn$_invoke$arity$7(G__55659,G__55660,G__55661,G__55662,G__55663,G__55664,G__55665) : fexpr__55658.call(null,G__55659,G__55660,G__55661,G__55662,G__55663,G__55664,G__55665));
}catch (e55656){if((e55656 instanceof Error)){
var e__53518__auto__ = e55656;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55656;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55670 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55671 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55672 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55673 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55674 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55675 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55676 = sci.impl.types.eval(arg6,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$7 ? f.cljs$core$IFn$_invoke$arity$7(G__55670,G__55671,G__55672,G__55673,G__55674,G__55675,G__55676) : f.call(null,G__55670,G__55671,G__55672,G__55673,G__55674,G__55675,G__55676));
}catch (e55669){if((e55669 instanceof Error)){
var e__53518__auto__ = e55669;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55669;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (8):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55679 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55680 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55681 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55682 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55683 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55684 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55685 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55686 = sci.impl.types.eval(arg7,ctx,bindings);
var fexpr__55678 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55678.cljs$core$IFn$_invoke$arity$8 ? fexpr__55678.cljs$core$IFn$_invoke$arity$8(G__55679,G__55680,G__55681,G__55682,G__55683,G__55684,G__55685,G__55686) : fexpr__55678.call(null,G__55679,G__55680,G__55681,G__55682,G__55683,G__55684,G__55685,G__55686));
}catch (e55677){if((e55677 instanceof Error)){
var e__53518__auto__ = e55677;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55677;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55690 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55691 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55692 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55693 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55694 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55695 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55696 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55697 = sci.impl.types.eval(arg7,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$8 ? f.cljs$core$IFn$_invoke$arity$8(G__55690,G__55691,G__55692,G__55693,G__55694,G__55695,G__55696,G__55697) : f.call(null,G__55690,G__55691,G__55692,G__55693,G__55694,G__55695,G__55696,G__55697));
}catch (e55689){if((e55689 instanceof Error)){
var e__53518__auto__ = e55689;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55689;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (9):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55702 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55703 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55704 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55705 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55706 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55707 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55708 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55709 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55710 = sci.impl.types.eval(arg8,ctx,bindings);
var fexpr__55701 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55701.cljs$core$IFn$_invoke$arity$9 ? fexpr__55701.cljs$core$IFn$_invoke$arity$9(G__55702,G__55703,G__55704,G__55705,G__55706,G__55707,G__55708,G__55709,G__55710) : fexpr__55701.call(null,G__55702,G__55703,G__55704,G__55705,G__55706,G__55707,G__55708,G__55709,G__55710));
}catch (e55700){if((e55700 instanceof Error)){
var e__53518__auto__ = e55700;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55700;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55717 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55718 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55719 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55720 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55721 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55722 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55723 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55724 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55725 = sci.impl.types.eval(arg8,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$9 ? f.cljs$core$IFn$_invoke$arity$9(G__55717,G__55718,G__55719,G__55720,G__55721,G__55722,G__55723,G__55724,G__55725) : f.call(null,G__55717,G__55718,G__55719,G__55720,G__55721,G__55722,G__55723,G__55724,G__55725));
}catch (e55712){if((e55712 instanceof Error)){
var e__53518__auto__ = e55712;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55712;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (10):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55730 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55731 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55732 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55733 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55734 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55735 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55736 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55737 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55738 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55739 = sci.impl.types.eval(arg9,ctx,bindings);
var fexpr__55729 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55729.cljs$core$IFn$_invoke$arity$10 ? fexpr__55729.cljs$core$IFn$_invoke$arity$10(G__55730,G__55731,G__55732,G__55733,G__55734,G__55735,G__55736,G__55737,G__55738,G__55739) : fexpr__55729.call(null,G__55730,G__55731,G__55732,G__55733,G__55734,G__55735,G__55736,G__55737,G__55738,G__55739));
}catch (e55728){if((e55728 instanceof Error)){
var e__53518__auto__ = e55728;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55728;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55743 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55744 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55745 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55746 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55747 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55748 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55749 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55750 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55751 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55752 = sci.impl.types.eval(arg9,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$10 ? f.cljs$core$IFn$_invoke$arity$10(G__55743,G__55744,G__55745,G__55746,G__55747,G__55748,G__55749,G__55750,G__55751,G__55752) : f.call(null,G__55743,G__55744,G__55745,G__55746,G__55747,G__55748,G__55749,G__55750,G__55751,G__55752));
}catch (e55742){if((e55742 instanceof Error)){
var e__53518__auto__ = e55742;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55742;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (11):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55758 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55759 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55760 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55761 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55762 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55763 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55764 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55765 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55766 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55767 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55768 = sci.impl.types.eval(arg10,ctx,bindings);
var fexpr__55757 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55757.cljs$core$IFn$_invoke$arity$11 ? fexpr__55757.cljs$core$IFn$_invoke$arity$11(G__55758,G__55759,G__55760,G__55761,G__55762,G__55763,G__55764,G__55765,G__55766,G__55767,G__55768) : fexpr__55757.call(null,G__55758,G__55759,G__55760,G__55761,G__55762,G__55763,G__55764,G__55765,G__55766,G__55767,G__55768));
}catch (e55756){if((e55756 instanceof Error)){
var e__53518__auto__ = e55756;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55756;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55771 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55772 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55773 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55774 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55775 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55776 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55777 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55778 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55779 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55780 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55781 = sci.impl.types.eval(arg10,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$11 ? f.cljs$core$IFn$_invoke$arity$11(G__55771,G__55772,G__55773,G__55774,G__55775,G__55776,G__55777,G__55778,G__55779,G__55780,G__55781) : f.call(null,G__55771,G__55772,G__55773,G__55774,G__55775,G__55776,G__55777,G__55778,G__55779,G__55780,G__55781));
}catch (e55769){if((e55769 instanceof Error)){
var e__53518__auto__ = e55769;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55769;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (12):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55785 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55786 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55787 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55788 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55789 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55790 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55791 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55792 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55793 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55794 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55795 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55796 = sci.impl.types.eval(arg11,ctx,bindings);
var fexpr__55784 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55784.cljs$core$IFn$_invoke$arity$12 ? fexpr__55784.cljs$core$IFn$_invoke$arity$12(G__55785,G__55786,G__55787,G__55788,G__55789,G__55790,G__55791,G__55792,G__55793,G__55794,G__55795,G__55796) : fexpr__55784.call(null,G__55785,G__55786,G__55787,G__55788,G__55789,G__55790,G__55791,G__55792,G__55793,G__55794,G__55795,G__55796));
}catch (e55783){if((e55783 instanceof Error)){
var e__53518__auto__ = e55783;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55783;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55800 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55801 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55802 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55803 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55804 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55805 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55806 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55807 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55808 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55809 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55810 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55811 = sci.impl.types.eval(arg11,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$12 ? f.cljs$core$IFn$_invoke$arity$12(G__55800,G__55801,G__55802,G__55803,G__55804,G__55805,G__55806,G__55807,G__55808,G__55809,G__55810,G__55811) : f.call(null,G__55800,G__55801,G__55802,G__55803,G__55804,G__55805,G__55806,G__55807,G__55808,G__55809,G__55810,G__55811));
}catch (e55799){if((e55799 instanceof Error)){
var e__53518__auto__ = e55799;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55799;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (13):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55817 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55818 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55819 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55820 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55821 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55822 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55823 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55824 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55825 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55826 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55827 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55828 = sci.impl.types.eval(arg11,ctx,bindings);
var G__55829 = sci.impl.types.eval(arg12,ctx,bindings);
var fexpr__55816 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55816.cljs$core$IFn$_invoke$arity$13 ? fexpr__55816.cljs$core$IFn$_invoke$arity$13(G__55817,G__55818,G__55819,G__55820,G__55821,G__55822,G__55823,G__55824,G__55825,G__55826,G__55827,G__55828,G__55829) : fexpr__55816.call(null,G__55817,G__55818,G__55819,G__55820,G__55821,G__55822,G__55823,G__55824,G__55825,G__55826,G__55827,G__55828,G__55829));
}catch (e55815){if((e55815 instanceof Error)){
var e__53518__auto__ = e55815;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55815;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55834 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55835 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55837 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55839 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55841 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55843 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55844 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55845 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55846 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55847 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55848 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55849 = sci.impl.types.eval(arg11,ctx,bindings);
var G__55850 = sci.impl.types.eval(arg12,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$13 ? f.cljs$core$IFn$_invoke$arity$13(G__55834,G__55835,G__55837,G__55839,G__55841,G__55843,G__55844,G__55845,G__55846,G__55847,G__55848,G__55849,G__55850) : f.call(null,G__55834,G__55835,G__55837,G__55839,G__55841,G__55843,G__55844,G__55845,G__55846,G__55847,G__55848,G__55849,G__55850));
}catch (e55831){if((e55831 instanceof Error)){
var e__53518__auto__ = e55831;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55831;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (14):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55862 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55863 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55864 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55865 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55866 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55867 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55868 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55869 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55870 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55871 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55872 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55873 = sci.impl.types.eval(arg11,ctx,bindings);
var G__55874 = sci.impl.types.eval(arg12,ctx,bindings);
var G__55875 = sci.impl.types.eval(arg13,ctx,bindings);
var fexpr__55861 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55861.cljs$core$IFn$_invoke$arity$14 ? fexpr__55861.cljs$core$IFn$_invoke$arity$14(G__55862,G__55863,G__55864,G__55865,G__55866,G__55867,G__55868,G__55869,G__55870,G__55871,G__55872,G__55873,G__55874,G__55875) : fexpr__55861.call(null,G__55862,G__55863,G__55864,G__55865,G__55866,G__55867,G__55868,G__55869,G__55870,G__55871,G__55872,G__55873,G__55874,G__55875));
}catch (e55859){if((e55859 instanceof Error)){
var e__53518__auto__ = e55859;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55859;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55883 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55884 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55885 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55886 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55887 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55888 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55889 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55890 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55891 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55892 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55893 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55894 = sci.impl.types.eval(arg11,ctx,bindings);
var G__55895 = sci.impl.types.eval(arg12,ctx,bindings);
var G__55896 = sci.impl.types.eval(arg13,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$14 ? f.cljs$core$IFn$_invoke$arity$14(G__55883,G__55884,G__55885,G__55886,G__55887,G__55888,G__55889,G__55890,G__55891,G__55892,G__55893,G__55894,G__55895,G__55896) : f.call(null,G__55883,G__55884,G__55885,G__55886,G__55887,G__55888,G__55889,G__55890,G__55891,G__55892,G__55893,G__55894,G__55895,G__55896));
}catch (e55881){if((e55881 instanceof Error)){
var e__53518__auto__ = e55881;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55881;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (15):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55913 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55914 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55915 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55916 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55917 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55918 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55919 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55920 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55921 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55922 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55923 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55924 = sci.impl.types.eval(arg11,ctx,bindings);
var G__55925 = sci.impl.types.eval(arg12,ctx,bindings);
var G__55926 = sci.impl.types.eval(arg13,ctx,bindings);
var G__55927 = sci.impl.types.eval(arg14,ctx,bindings);
var fexpr__55912 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55912.cljs$core$IFn$_invoke$arity$15 ? fexpr__55912.cljs$core$IFn$_invoke$arity$15(G__55913,G__55914,G__55915,G__55916,G__55917,G__55918,G__55919,G__55920,G__55921,G__55922,G__55923,G__55924,G__55925,G__55926,G__55927) : fexpr__55912.call(null,G__55913,G__55914,G__55915,G__55916,G__55917,G__55918,G__55919,G__55920,G__55921,G__55922,G__55923,G__55924,G__55925,G__55926,G__55927));
}catch (e55911){if((e55911 instanceof Error)){
var e__53518__auto__ = e55911;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55911;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55929 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55930 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55931 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55932 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55933 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55934 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55935 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55936 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55937 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55938 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55939 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55940 = sci.impl.types.eval(arg11,ctx,bindings);
var G__55941 = sci.impl.types.eval(arg12,ctx,bindings);
var G__55942 = sci.impl.types.eval(arg13,ctx,bindings);
var G__55943 = sci.impl.types.eval(arg14,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$15 ? f.cljs$core$IFn$_invoke$arity$15(G__55929,G__55930,G__55931,G__55932,G__55933,G__55934,G__55935,G__55936,G__55937,G__55938,G__55939,G__55940,G__55941,G__55942,G__55943) : f.call(null,G__55929,G__55930,G__55931,G__55932,G__55933,G__55934,G__55935,G__55936,G__55937,G__55938,G__55939,G__55940,G__55941,G__55942,G__55943));
}catch (e55928){if((e55928 instanceof Error)){
var e__53518__auto__ = e55928;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55928;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (16):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55950 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55951 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55952 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55953 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55954 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55955 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55956 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55957 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55958 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55959 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55960 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55961 = sci.impl.types.eval(arg11,ctx,bindings);
var G__55962 = sci.impl.types.eval(arg12,ctx,bindings);
var G__55963 = sci.impl.types.eval(arg13,ctx,bindings);
var G__55964 = sci.impl.types.eval(arg14,ctx,bindings);
var G__55966 = sci.impl.types.eval(arg15,ctx,bindings);
var fexpr__55949 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55949.cljs$core$IFn$_invoke$arity$16 ? fexpr__55949.cljs$core$IFn$_invoke$arity$16(G__55950,G__55951,G__55952,G__55953,G__55954,G__55955,G__55956,G__55957,G__55958,G__55959,G__55960,G__55961,G__55962,G__55963,G__55964,G__55966) : fexpr__55949.call(null,G__55950,G__55951,G__55952,G__55953,G__55954,G__55955,G__55956,G__55957,G__55958,G__55959,G__55960,G__55961,G__55962,G__55963,G__55964,G__55966));
}catch (e55948){if((e55948 instanceof Error)){
var e__53518__auto__ = e55948;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55948;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55970 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55971 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55972 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55973 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55974 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55975 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55976 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55977 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55978 = sci.impl.types.eval(arg8,ctx,bindings);
var G__55979 = sci.impl.types.eval(arg9,ctx,bindings);
var G__55980 = sci.impl.types.eval(arg10,ctx,bindings);
var G__55981 = sci.impl.types.eval(arg11,ctx,bindings);
var G__55982 = sci.impl.types.eval(arg12,ctx,bindings);
var G__55983 = sci.impl.types.eval(arg13,ctx,bindings);
var G__55984 = sci.impl.types.eval(arg14,ctx,bindings);
var G__55985 = sci.impl.types.eval(arg15,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$16 ? f.cljs$core$IFn$_invoke$arity$16(G__55970,G__55971,G__55972,G__55973,G__55974,G__55975,G__55976,G__55977,G__55978,G__55979,G__55980,G__55981,G__55982,G__55983,G__55984,G__55985) : f.call(null,G__55970,G__55971,G__55972,G__55973,G__55974,G__55975,G__55976,G__55977,G__55978,G__55979,G__55980,G__55981,G__55982,G__55983,G__55984,G__55985));
}catch (e55968){if((e55968 instanceof Error)){
var e__53518__auto__ = e55968;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55968;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (17):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__55991 = sci.impl.types.eval(arg0,ctx,bindings);
var G__55992 = sci.impl.types.eval(arg1,ctx,bindings);
var G__55993 = sci.impl.types.eval(arg2,ctx,bindings);
var G__55994 = sci.impl.types.eval(arg3,ctx,bindings);
var G__55995 = sci.impl.types.eval(arg4,ctx,bindings);
var G__55996 = sci.impl.types.eval(arg5,ctx,bindings);
var G__55997 = sci.impl.types.eval(arg6,ctx,bindings);
var G__55998 = sci.impl.types.eval(arg7,ctx,bindings);
var G__55999 = sci.impl.types.eval(arg8,ctx,bindings);
var G__56000 = sci.impl.types.eval(arg9,ctx,bindings);
var G__56001 = sci.impl.types.eval(arg10,ctx,bindings);
var G__56002 = sci.impl.types.eval(arg11,ctx,bindings);
var G__56003 = sci.impl.types.eval(arg12,ctx,bindings);
var G__56004 = sci.impl.types.eval(arg13,ctx,bindings);
var G__56005 = sci.impl.types.eval(arg14,ctx,bindings);
var G__56006 = sci.impl.types.eval(arg15,ctx,bindings);
var G__56007 = sci.impl.types.eval(arg16,ctx,bindings);
var fexpr__55990 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__55990.cljs$core$IFn$_invoke$arity$17 ? fexpr__55990.cljs$core$IFn$_invoke$arity$17(G__55991,G__55992,G__55993,G__55994,G__55995,G__55996,G__55997,G__55998,G__55999,G__56000,G__56001,G__56002,G__56003,G__56004,G__56005,G__56006,G__56007) : fexpr__55990.call(null,G__55991,G__55992,G__55993,G__55994,G__55995,G__55996,G__55997,G__55998,G__55999,G__56000,G__56001,G__56002,G__56003,G__56004,G__56005,G__56006,G__56007));
}catch (e55989){if((e55989 instanceof Error)){
var e__53518__auto__ = e55989;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e55989;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__56016 = sci.impl.types.eval(arg0,ctx,bindings);
var G__56017 = sci.impl.types.eval(arg1,ctx,bindings);
var G__56018 = sci.impl.types.eval(arg2,ctx,bindings);
var G__56019 = sci.impl.types.eval(arg3,ctx,bindings);
var G__56020 = sci.impl.types.eval(arg4,ctx,bindings);
var G__56021 = sci.impl.types.eval(arg5,ctx,bindings);
var G__56022 = sci.impl.types.eval(arg6,ctx,bindings);
var G__56023 = sci.impl.types.eval(arg7,ctx,bindings);
var G__56024 = sci.impl.types.eval(arg8,ctx,bindings);
var G__56025 = sci.impl.types.eval(arg9,ctx,bindings);
var G__56026 = sci.impl.types.eval(arg10,ctx,bindings);
var G__56027 = sci.impl.types.eval(arg11,ctx,bindings);
var G__56028 = sci.impl.types.eval(arg12,ctx,bindings);
var G__56029 = sci.impl.types.eval(arg13,ctx,bindings);
var G__56030 = sci.impl.types.eval(arg14,ctx,bindings);
var G__56031 = sci.impl.types.eval(arg15,ctx,bindings);
var G__56032 = sci.impl.types.eval(arg16,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$17 ? f.cljs$core$IFn$_invoke$arity$17(G__56016,G__56017,G__56018,G__56019,G__56020,G__56021,G__56022,G__56023,G__56024,G__56025,G__56026,G__56027,G__56028,G__56029,G__56030,G__56031,G__56032) : f.call(null,G__56016,G__56017,G__56018,G__56019,G__56020,G__56021,G__56022,G__56023,G__56024,G__56025,G__56026,G__56027,G__56028,G__56029,G__56030,G__56031,G__56032));
}catch (e56011){if((e56011 instanceof Error)){
var e__53518__auto__ = e56011;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e56011;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (18):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var arg17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(17));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__56039 = sci.impl.types.eval(arg0,ctx,bindings);
var G__56040 = sci.impl.types.eval(arg1,ctx,bindings);
var G__56041 = sci.impl.types.eval(arg2,ctx,bindings);
var G__56042 = sci.impl.types.eval(arg3,ctx,bindings);
var G__56043 = sci.impl.types.eval(arg4,ctx,bindings);
var G__56044 = sci.impl.types.eval(arg5,ctx,bindings);
var G__56045 = sci.impl.types.eval(arg6,ctx,bindings);
var G__56046 = sci.impl.types.eval(arg7,ctx,bindings);
var G__56047 = sci.impl.types.eval(arg8,ctx,bindings);
var G__56048 = sci.impl.types.eval(arg9,ctx,bindings);
var G__56049 = sci.impl.types.eval(arg10,ctx,bindings);
var G__56050 = sci.impl.types.eval(arg11,ctx,bindings);
var G__56051 = sci.impl.types.eval(arg12,ctx,bindings);
var G__56052 = sci.impl.types.eval(arg13,ctx,bindings);
var G__56053 = sci.impl.types.eval(arg14,ctx,bindings);
var G__56054 = sci.impl.types.eval(arg15,ctx,bindings);
var G__56055 = sci.impl.types.eval(arg16,ctx,bindings);
var G__56056 = sci.impl.types.eval(arg17,ctx,bindings);
var fexpr__56038 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__56038.cljs$core$IFn$_invoke$arity$18 ? fexpr__56038.cljs$core$IFn$_invoke$arity$18(G__56039,G__56040,G__56041,G__56042,G__56043,G__56044,G__56045,G__56046,G__56047,G__56048,G__56049,G__56050,G__56051,G__56052,G__56053,G__56054,G__56055,G__56056) : fexpr__56038.call(null,G__56039,G__56040,G__56041,G__56042,G__56043,G__56044,G__56045,G__56046,G__56047,G__56048,G__56049,G__56050,G__56051,G__56052,G__56053,G__56054,G__56055,G__56056));
}catch (e56036){if((e56036 instanceof Error)){
var e__53518__auto__ = e56036;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e56036;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__56061 = sci.impl.types.eval(arg0,ctx,bindings);
var G__56062 = sci.impl.types.eval(arg1,ctx,bindings);
var G__56063 = sci.impl.types.eval(arg2,ctx,bindings);
var G__56064 = sci.impl.types.eval(arg3,ctx,bindings);
var G__56065 = sci.impl.types.eval(arg4,ctx,bindings);
var G__56066 = sci.impl.types.eval(arg5,ctx,bindings);
var G__56067 = sci.impl.types.eval(arg6,ctx,bindings);
var G__56068 = sci.impl.types.eval(arg7,ctx,bindings);
var G__56069 = sci.impl.types.eval(arg8,ctx,bindings);
var G__56070 = sci.impl.types.eval(arg9,ctx,bindings);
var G__56071 = sci.impl.types.eval(arg10,ctx,bindings);
var G__56072 = sci.impl.types.eval(arg11,ctx,bindings);
var G__56073 = sci.impl.types.eval(arg12,ctx,bindings);
var G__56074 = sci.impl.types.eval(arg13,ctx,bindings);
var G__56075 = sci.impl.types.eval(arg14,ctx,bindings);
var G__56076 = sci.impl.types.eval(arg15,ctx,bindings);
var G__56077 = sci.impl.types.eval(arg16,ctx,bindings);
var G__56078 = sci.impl.types.eval(arg17,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$18 ? f.cljs$core$IFn$_invoke$arity$18(G__56061,G__56062,G__56063,G__56064,G__56065,G__56066,G__56067,G__56068,G__56069,G__56070,G__56071,G__56072,G__56073,G__56074,G__56075,G__56076,G__56077,G__56078) : f.call(null,G__56061,G__56062,G__56063,G__56064,G__56065,G__56066,G__56067,G__56068,G__56069,G__56070,G__56071,G__56072,G__56073,G__56074,G__56075,G__56076,G__56077,G__56078));
}catch (e56060){if((e56060 instanceof Error)){
var e__53518__auto__ = e56060;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e56060;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
case (19):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(1));
var arg2 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(2));
var arg3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(3));
var arg4 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(4));
var arg5 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(5));
var arg6 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(6));
var arg7 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(7));
var arg8 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(8));
var arg9 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(9));
var arg10 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(10));
var arg11 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(11));
var arg12 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(12));
var arg13 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(13));
var arg14 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(14));
var arg15 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(15));
var arg16 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(16));
var arg17 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(17));
var arg18 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(analyzed_children,(18));
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__56088 = sci.impl.types.eval(arg0,ctx,bindings);
var G__56089 = sci.impl.types.eval(arg1,ctx,bindings);
var G__56090 = sci.impl.types.eval(arg2,ctx,bindings);
var G__56091 = sci.impl.types.eval(arg3,ctx,bindings);
var G__56092 = sci.impl.types.eval(arg4,ctx,bindings);
var G__56093 = sci.impl.types.eval(arg5,ctx,bindings);
var G__56094 = sci.impl.types.eval(arg6,ctx,bindings);
var G__56095 = sci.impl.types.eval(arg7,ctx,bindings);
var G__56096 = sci.impl.types.eval(arg8,ctx,bindings);
var G__56097 = sci.impl.types.eval(arg9,ctx,bindings);
var G__56098 = sci.impl.types.eval(arg10,ctx,bindings);
var G__56099 = sci.impl.types.eval(arg11,ctx,bindings);
var G__56100 = sci.impl.types.eval(arg12,ctx,bindings);
var G__56101 = sci.impl.types.eval(arg13,ctx,bindings);
var G__56102 = sci.impl.types.eval(arg14,ctx,bindings);
var G__56103 = sci.impl.types.eval(arg15,ctx,bindings);
var G__56104 = sci.impl.types.eval(arg16,ctx,bindings);
var G__56105 = sci.impl.types.eval(arg17,ctx,bindings);
var G__56106 = sci.impl.types.eval(arg18,ctx,bindings);
var fexpr__56087 = (wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f));
return (fexpr__56087.cljs$core$IFn$_invoke$arity$19 ? fexpr__56087.cljs$core$IFn$_invoke$arity$19(G__56088,G__56089,G__56090,G__56091,G__56092,G__56093,G__56094,G__56095,G__56096,G__56097,G__56098,G__56099,G__56100,G__56101,G__56102,G__56103,G__56104,G__56105,G__56106) : fexpr__56087.call(null,G__56088,G__56089,G__56090,G__56091,G__56092,G__56093,G__56094,G__56095,G__56096,G__56097,G__56098,G__56099,G__56100,G__56101,G__56102,G__56103,G__56104,G__56105,G__56106));
}catch (e56085){if((e56085 instanceof Error)){
var e__53518__auto__ = e56085;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e56085;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{var G__56118 = sci.impl.types.eval(arg0,ctx,bindings);
var G__56119 = sci.impl.types.eval(arg1,ctx,bindings);
var G__56120 = sci.impl.types.eval(arg2,ctx,bindings);
var G__56121 = sci.impl.types.eval(arg3,ctx,bindings);
var G__56122 = sci.impl.types.eval(arg4,ctx,bindings);
var G__56123 = sci.impl.types.eval(arg5,ctx,bindings);
var G__56124 = sci.impl.types.eval(arg6,ctx,bindings);
var G__56125 = sci.impl.types.eval(arg7,ctx,bindings);
var G__56126 = sci.impl.types.eval(arg8,ctx,bindings);
var G__56127 = sci.impl.types.eval(arg9,ctx,bindings);
var G__56128 = sci.impl.types.eval(arg10,ctx,bindings);
var G__56129 = sci.impl.types.eval(arg11,ctx,bindings);
var G__56130 = sci.impl.types.eval(arg12,ctx,bindings);
var G__56131 = sci.impl.types.eval(arg13,ctx,bindings);
var G__56132 = sci.impl.types.eval(arg14,ctx,bindings);
var G__56133 = sci.impl.types.eval(arg15,ctx,bindings);
var G__56134 = sci.impl.types.eval(arg16,ctx,bindings);
var G__56135 = sci.impl.types.eval(arg17,ctx,bindings);
var G__56136 = sci.impl.types.eval(arg18,ctx,bindings);
return (f.cljs$core$IFn$_invoke$arity$19 ? f.cljs$core$IFn$_invoke$arity$19(G__56118,G__56119,G__56120,G__56121,G__56122,G__56123,G__56124,G__56125,G__56126,G__56127,G__56128,G__56129,G__56130,G__56131,G__56132,G__56133,G__56134,G__56135,G__56136) : f.call(null,G__56118,G__56119,G__56120,G__56121,G__56122,G__56123,G__56124,G__56125,G__56126,G__56127,G__56128,G__56129,G__56130,G__56131,G__56132,G__56133,G__56134,G__56135,G__56136));
}catch (e56114){if((e56114 instanceof Error)){
var e__53518__auto__ = e56114;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e__53518__auto__,this$);
} else {
throw e56114;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

break;
default:
if(cljs.core.truth_(wrap)){
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
return sci.impl.evaluator.fn_call(ctx,bindings,(wrap.cljs$core$IFn$_invoke$arity$3 ? wrap.cljs$core$IFn$_invoke$arity$3(ctx,bindings,f) : wrap.call(null,ctx,bindings,f)),analyzed_children);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
return sci.impl.evaluator.fn_call(ctx,bindings,f,analyzed_children);
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}

}
})();
var tag__53520__auto__ = new cljs.core.Keyword(null,"tag","tag",-1290361223).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(expr));
var G__56146 = node__53519__auto__;
if(cljs.core.truth_(tag__53520__auto__)){
return cljs.core.with_meta(G__56146,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),tag__53520__auto__], null));
} else {
return G__56146;
}
});
sci.impl.analyzer.analyze_quote = (function sci$impl$analyzer$analyze_quote(_ctx,expr){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((2),cljs.core.count(expr))){
} else {
sci.impl.analyzer.throw_error_with_location("Wrong number of args (0) passed to quote",expr);
}

var snd = cljs.core.second(expr);
return sci.impl.types.__GT_constant(snd);
});
sci.impl.analyzer.analyze_import = (function sci$impl$analyzer$analyze_import(_ctx,expr){
var args = cljs.core.rest(expr);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),null);
return sci.impl.types.__GT_NodeR((function (this$,ctx,bindings){
try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(sci.impl.evaluator.eval_import,ctx,args);
}catch (e56161){if((e56161 instanceof Error)){
var e = e56161;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,bindings,e,this$);
} else {
throw e56161;

}
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
});
sci.impl.analyzer.binding_macro_QMARK_ = (function sci$impl$analyzer$binding_macro_QMARK_(f){
var and__5160__auto__ = sci.impl.utils.var_QMARK_(f);
if(and__5160__auto__){
var m = cljs.core.meta(f);
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"binding","binding",-2114503176,null),new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m))) && ((sci.impl.utils.clojure_core_ns === new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m))));
} else {
return and__5160__auto__;
}
});
/**
 * Returns a node for a binding form, or nil if a name does not resolve to a dynamic var.
 */
sci.impl.analyzer.analyze_binding = (function sci$impl$analyzer$analyze_binding(ctx,expr){
var vec__56203 = expr;
var seq__56204 = cljs.core.seq(vec__56203);
var first__56205 = cljs.core.first(seq__56204);
var seq__56204__$1 = cljs.core.next(seq__56204);
var _ = first__56205;
var first__56205__$1 = cljs.core.first(seq__56204__$1);
var seq__56204__$2 = cljs.core.next(seq__56204__$1);
var bvec = first__56205__$1;
var body = seq__56204__$2;
if(((cljs.core.vector_QMARK_(bvec)) && (cljs.core.even_QMARK_(cljs.core.count(bvec))))){
var vars_STAR_ = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (sym){
if((sym instanceof cljs.core.Symbol)){
return cljs.core.second(sci.impl.resolve.lookup.cljs$core$IFn$_invoke$arity$5(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192),cljs.core.PersistentArrayMap.EMPTY),sym,false,null,true));
} else {
return null;
}
}),cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),bvec));
if(cljs.core.every_QMARK_((function (p1__56199_SHARP_){
var and__5160__auto__ = sci.impl.utils.var_QMARK_(p1__56199_SHARP_);
if(and__5160__auto__){
return sci.impl.vars.dynamic_QMARK_(p1__56199_SHARP_);
} else {
return and__5160__auto__;
}
}),vars_STAR_)){
cljs.core.run_BANG_((function (p1__56200_SHARP_){
return sci.impl.vars.setThreadBound(p1__56200_SHARP_,true);
}),vars_STAR_);

var vals = sci.impl.analyzer.analyze_children(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),cljs.core.rest(bvec)));
var body__$1 = sci.impl.analyzer.return_do(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$2(ctx,new cljs.core.Keyword(null,"try","try",1380742522)),expr,body);
var stack = sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(expr),true);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(vars_STAR_))){
var v0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vars_STAR_,(0));
var e0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(vals,(0));
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.vars.push_thread_binding(v0,sci.impl.types.eval(e0,ctx__$1,bindings));

try{return sci.impl.types.eval(body__$1,ctx__$1,bindings);
}catch (e56215){var e = e56215;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx__$1,bindings,e,body__$1);
}finally {sci.impl.vars.pop_thread_bindings();
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
sci.impl.vars.push_thread_bindings((function (){var m = cljs.core.PersistentArrayMap.EMPTY;
var vs = cljs.core.seq(vars_STAR_);
var es = cljs.core.seq(vals);
while(true){
if(vs){
var G__57400 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,cljs.core.first(vs),sci.impl.types.eval(cljs.core.first(es),ctx__$1,bindings));
var G__57401 = cljs.core.next(vs);
var G__57402 = cljs.core.next(es);
m = G__57400;
vs = G__57401;
es = G__57402;
continue;
} else {
return m;
}
break;
}
})());

try{return sci.impl.types.eval(body__$1,ctx__$1,bindings);
}catch (e56277){var e = e56277;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx__$1,bindings,e,body__$1);
}finally {sci.impl.vars.pop_thread_bindings();
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
} else {
return null;
}
} else {
return null;
}
});
sci.impl.analyzer.dispatch_special = (function sci$impl$analyzer$dispatch_special(ctx,expr,f,top_level_QMARK_){
var G__56285 = f;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"deftype*","deftype*",962659890,null),G__56285)){
return sci.impl.deftype.analyze_deftype_STAR_(ctx,expr,top_level_QMARK_);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,".",".",1975675962,null),G__56285)){
return sci.impl.analyzer.expand_dot_STAR__STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"and","and",668631710,null),G__56285)){
return sci.impl.analyzer.return_and(ctx,expr,cljs.core.rest(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"import","import",241030818,null),G__56285)){
return sci.impl.analyzer.analyze_import(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null),G__56285)){
return sci.impl.analyzer.analyze_fn_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"if","if",1181717262,null),G__56285)){
return sci.impl.analyzer.return_if(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"loop*","loop*",615029416,null),G__56285)){
return sci.impl.analyzer.analyze_loop_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"do","do",1686842252,null),G__56285)){
return sci.impl.analyzer.return_do(ctx,expr,cljs.core.rest(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"expand-constructor","expand-constructor",-343741576,null),G__56285)){
return sci.impl.analyzer.expand_constructor(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"def","def",597100991,null),G__56285)){
return sci.impl.analyzer.analyze_def(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),G__56285)){
return sci.impl.analyzer.analyze_quote(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"let*","let*",1920721458,null),G__56285)){
return sci.impl.analyzer.analyze_let_STAR_(ctx,expr,cljs.core.second(expr),cljs.core.nnext(expr));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"expand-dot*","expand-dot*",-1946890561,null),G__56285)){
return sci.impl.analyzer.expand_dot_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"ns","ns",2082130287,null),G__56285)){
return sci.impl.analyzer.analyze_ns_form(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol("clojure.core","import*","clojure.core/import*",-900668658,null),G__56285)){
return sci.impl.analyzer.analyze_import(ctx,cljs.core.with_meta(cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"import","import",241030818,null),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.symbol,cljs.core.rest(expr))),cljs.core.meta(expr)));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"case*","case*",-1938255072,null),G__56285)){
return sci.impl.analyzer.analyze_case_STAR_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"set!","set!",250714521,null),G__56285)){
return sci.impl.analyzer.analyze_set_BANG_(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"recur","recur",1202958259,null),G__56285)){
var children = sci.impl.analyzer.analyze_children(sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.rest(expr));
var node = sci.impl.analyzer.return_recur(ctx,expr,children);
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"recur","recur",-437573268),children], null));
} else {
return n__45594__auto__;
}
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"new","new",-444906321,null),G__56285)){
return sci.impl.analyzer.analyze_new(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"var","var",870848730,null),G__56285)){
return sci.impl.analyzer.analyze_var(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"lazy-seq","lazy-seq",489632906,null),G__56285)){
return sci.impl.analyzer.analyze_lazy_seq(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"throw","throw",595905694,null),G__56285)){
return sci.impl.analyzer.analyze_throw(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"try","try",-1273693247,null),G__56285)){
return sci.impl.analyzer.analyze_try(ctx,expr);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"or","or",1876275696,null),G__56285)){
return sci.impl.analyzer.return_or(ctx,expr,cljs.core.rest(expr));
} else {
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__56285))));

}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
sci.impl.analyzer.analyze_call = (function sci$impl$analyzer$analyze_call(ctx,expr,m,top_level_QMARK_){
var m__54207__auto__ = m;
var loc__54208__auto__ = (cljs.core.truth_((function (){var and__5160__auto__ = top_level_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = m__54207__auto__;
if(cljs.core.truth_(and__5160__auto____$1)){
return new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(m__54207__auto__);
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(m__54207__auto__),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(m__54207__auto__)], null):null);
if(cljs.core.truth_(loc__54208__auto__)){
(sci.impl.utils._STAR_top_level_location_STAR_ = loc__54208__auto__);
} else {
}

try{try{var f_STAR_ = cljs.core.first(expr);
if(cljs.core.truth_((function (){var or__5162__auto__ = (f_STAR_ instanceof cljs.core.Symbol);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var and__5160__auto__ = sci.impl.utils.var_QMARK_(f_STAR_);
if(and__5160__auto__){
return sci.impl.utils.macro_QMARK_(f_STAR_);
} else {
return and__5160__auto__;
}
}
})())){
var fsym = f_STAR_;
var special_sym = cljs.core.get.cljs$core$IFn$_invoke$arity$2(sci.impl.utils.special_syms,f_STAR_);
var _ = (cljs.core.truth_((function (){var and__5160__auto__ = special_sym;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword(null,"check-permissions","check-permissions",669054317).cljs$core$IFn$_invoke$arity$1(ctx);
} else {
return and__5160__auto__;
}
})())?sci.impl.resolve.check_permission_BANG_(ctx,f_STAR_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [special_sym,null], null)):null);
var f = (cljs.core.truth_(special_sym)?special_sym:(((f_STAR_ instanceof cljs.core.Symbol))?sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$3(ctx,f_STAR_,true):f_STAR_
));
var f_meta = cljs.core.meta(f);
var eval_QMARK_ = (function (){var and__5160__auto__ = f_meta;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword("sci.impl","op","sci.impl/op",950953978).cljs$core$IFn$_invoke$arity$1(f_meta);
} else {
return and__5160__auto__;
}
})();
var fast_path = new cljs.core.Keyword("sci.impl","fast-path","sci.impl/fast-path",1273254676).cljs$core$IFn$_invoke$arity$1(f_meta);
var f__$1 = (function (){var or__5162__auto__ = fast_path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return f;
}
})();
if(cljs.core.truth_((function (){var and__5160__auto__ = f_meta;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword("sci.impl.analyzer","static-access","sci.impl.analyzer/static-access",-79014000).cljs$core$IFn$_invoke$arity$1(f_meta);
} else {
return and__5160__auto__;
}
})())){
var vec__56390 = f__$1;
var class$ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__56390,(0),null);
var method_path = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__56390,(1),null);
var last_path = cljs.core.last(method_path);
var ctor_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",last_path);
var method_len = cljs.core.count(method_path);
var subpath = method_path.slice((0),(method_len - (1)));
var lookup_fn = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),method_len))?cljs.core.constantly([class$,last_path]):(function (){
return [sci.impl.interop.get_static_fields(class$,subpath),last_path];
}));
var vec__56393 = (function (){try{return lookup_fn();
}catch (e56399){var ___$1 = e56399;
return null;
}})();
var class$__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__56393,(0),null);
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__56393,(1),null);
var children = sci.impl.analyzer.analyze_children(ctx,cljs.core.rest(expr));
var children__$1 = cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(children);
if(cljs.core.truth_(class$__$1)){
if(ctor_QMARK_){
var ctor = class$__$1;
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$1,bindings,ctor,children__$1);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx))?new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"jsctor","jsctor",1354511287),ctor,cljs.core.vec(children__$1)], null):null):null));
} else {
if(sci.impl.types.eval_node_QMARK_(class$__$1)){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var class$__$2 = sci.impl.types.eval(class$__$1,ctx__$1,bindings);
var method = (class$__$2[method_name]);
return sci.impl.interop.invoke_static_method(ctx__$1,bindings,class$__$2,method,children__$1);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
var method = (class$__$1[method_name]);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
try{return sci.impl.interop.invoke_static_method(ctx__$1,bindings,class$__$1,method,children__$1);
}catch (e56415){var e = e56415;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx__$1,e,this$);
}}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?(cljs.core.truth_(new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995).cljs$core$IFn$_invoke$arity$1(ctx))?new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"jsstatic","jsstatic",-3360433),method,class$__$1,cljs.core.vec(children__$1),stack], null):null):null));
}
}
} else {
if(ctor_QMARK_){
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var arr = lookup_fn();
var ctor = (arr[(0)]);
return sci.impl.interop.invoke_js_constructor_STAR_(ctx__$1,bindings,ctor,children__$1);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var arr = lookup_fn();
var class$__$2 = (arr[(0)]);
var method_name__$1 = (arr[(1)]);
var method = (class$__$2[method_name__$1]);
return sci.impl.interop.invoke_static_method(ctx__$1,bindings,class$__$2,method,children__$1);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
}
} else {
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.not(eval_QMARK_);
if(and__5160__auto__){
var and__5160__auto____$1 = (f__$1 instanceof cljs.core.Symbol);
if(and__5160__auto____$1){
var or__5162__auto__ = special_sym;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.contains_QMARK_(sci.impl.utils.ana_macros,f__$1);
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
})())){
return sci.impl.analyzer.dispatch_special(ctx,expr,f__$1,top_level_QMARK_);
} else {
try{if(cljs.core.truth_(sci.impl.utils.macro_QMARK_(f__$1))){
var or__5162__auto__ = ((sci.impl.analyzer.binding_macro_QMARK_(f__$1))?sci.impl.analyzer.analyze_binding(ctx,expr):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var f__$2 = ((sci.impl.utils.var_QMARK_(f__$1))?cljs.core.deref(f__$1):f__$1);
var f__$3 = (function (){var or__5162__auto____$1 = f__$2.afn;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return f__$2;
}
})();
var v = (function (){var _STAR_ctx_STAR__orig_val__56436 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__56437 = ctx;
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__56437);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(f__$3,expr,new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.rest(expr));
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__56436);
}})();
var v__$1 = ((cljs.core.seq_QMARK_(v))?cljs.core.with_meta(v,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([m,cljs.core.meta(v)], 0))):v);
var expanded = (cljs.core.truth_(new cljs.core.Keyword("sci.impl","macroexpanding","sci.impl/macroexpanding",2113471825).cljs$core$IFn$_invoke$arity$1(ctx))?v__$1:(cljs.core.truth_((function (){var and__5160__auto__ = top_level_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core.seq_QMARK_(v__$1)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"do","do",1686842252,null),cljs.core.first(v__$1))));
} else {
return and__5160__auto__;
}
})())?sci.impl.types.__GT_EvalForm(v__$1):(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3(ctx,v__$1,top_level_QMARK_) : sci.impl.analyzer.analyze.call(null,ctx,v__$1,top_level_QMARK_))
));
return expanded;
}
} else {
var rest_forms = cljs.core.rest(expr);
var temp__5823__auto__ = new cljs.core.Keyword("sci.impl","inlined","sci.impl/inlined",-478453593).cljs$core$IFn$_invoke$arity$1(f_meta);
if(cljs.core.truth_(temp__5823__auto__)){
var f__$2 = temp__5823__auto__;
var children = sci.impl.analyzer.analyze_children(ctx,rest_forms);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
var node = sci.impl.analyzer.return_call(ctx,expr,f__$2,children,stack,null);
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f__$2,children,stack], null));
} else {
return n__45594__auto__;
}
} else {
var temp__5823__auto____$1 = new cljs.core.Keyword("sci.impl","op","sci.impl/op",950953978).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(f__$1));
if(cljs.core.truth_(temp__5823__auto____$1)){
var op = temp__5823__auto____$1;
var G__56450 = op;
var G__56450__$1 = (((G__56450 instanceof cljs.core.Keyword))?G__56450.fqn:null);
switch (G__56450__$1) {
case "resolve-sym":
return sci.impl.analyzer.return_binding_call(ctx,expr,new cljs.core.Keyword("sci.impl","idx","sci.impl/idx",700902278).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(f__$1)),f__$1,sci.impl.analyzer.analyze_children(ctx,rest_forms),sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta));

break;
default:
var children = sci.impl.analyzer.analyze_children(ctx,rest_forms);
return sci.impl.analyzer.return_call(ctx,expr,f__$1,children,sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta),null);

}
} else {
var self_ref_QMARK_ = new cljs.core.Keyword(null,"self-ref?","self-ref?",412808630).cljs$core$IFn$_invoke$arity$1(ctx);
if(cljs.core.truth_((function (){var and__5160__auto__ = self_ref_QMARK_;
if(cljs.core.truth_(and__5160__auto__)){
return (self_ref_QMARK_.cljs$core$IFn$_invoke$arity$1 ? self_ref_QMARK_.cljs$core$IFn$_invoke$arity$1(f__$1) : self_ref_QMARK_.call(null,f__$1));
} else {
return and__5160__auto__;
}
})())){
var children = sci.impl.analyzer.analyze_children(ctx,rest_forms);
return sci.impl.analyzer.return_call(ctx,expr,f__$1,children,sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta),(function (___$1,bindings,___$2){
return cljs.core.deref(bindings.get(fsym));
}));
} else {
var children = sci.impl.analyzer.analyze_children(ctx,rest_forms);
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
var node = sci.impl.analyzer.return_call(ctx,expr,f__$1,children,stack,((sci.impl.utils.var_QMARK_(f__$1))?(function (___$1,___$2,v){
return cljs.core.deref(v);
}):null));
if(sci.impl.utils.var_QMARK_(f__$1)){
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-var","call-var",-1567210009),f__$1,children,stack], null));
} else {
return n__45594__auto__;
}
} else {
if(cljs.core.fn_QMARK_(f__$1)){
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f__$1,children,stack], null));
} else {
return n__45594__auto__;
}
} else {
return node;

}
}
}
}
}
}
}catch (e56427){if((e56427 instanceof Error)){
var e = e56427;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,(function (){var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,f_meta);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return null;
}),stack,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
})());
} else {
throw e56427;

}
}
}
}
} else {
if((f_STAR_ instanceof cljs.core.Keyword)){
var children = sci.impl.analyzer.analyze_children(ctx,cljs.core.rest(expr));
var ccount = cljs.core.count(children);
var G__56459 = ccount;
switch (G__56459) {
case (1):
var arg = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var n__45594__auto__ = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return f_STAR_.cljs$core$IFn$_invoke$arity$1(sci.impl.types.eval(arg,ctx__$1,bindings));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),cljs.core.get,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [arg,f_STAR_], null),null], null));
} else {
return n__45594__auto__;
}

break;
case (2):
var arg0 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(0));
var arg1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(children,(1));
var n__45594__auto__ = sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return f_STAR_.cljs$core$IFn$_invoke$arity$2(sci.impl.types.eval(arg0,ctx__$1,bindings),sci.impl.types.eval(arg1,ctx__$1,bindings));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),cljs.core.get,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [arg0,f_STAR_,arg1], null),null], null));
} else {
return n__45594__auto__;
}

break;
default:
return sci.impl.analyzer.throw_error_with_location((""+"Wrong number of args ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ccount)+") passed to: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(f_STAR_)),expr);

}
} else {
var f = (sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx,f_STAR_) : sci.impl.analyzer.analyze.call(null,ctx,f_STAR_));
var children = sci.impl.analyzer.analyze_children(ctx,cljs.core.rest(expr));
var stack = sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(m,null);
var node = sci.impl.analyzer.return_call(ctx,expr,f,children,stack,((sci.impl.utils.var_QMARK_(f))?(function (ctx__$1,bindings,f__$1){
return sci.impl.types.eval(cljs.core.deref(f__$1),ctx__$1,bindings);
}):(function (ctx__$1,bindings,f__$1){
return sci.impl.types.eval(f__$1,ctx__$1,bindings);
})));
if(sci.impl.utils.var_QMARK_(f)){
return node;
} else {
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-node","call-node",512605698),f,children,stack], null));
} else {
return n__45594__auto__;
}
}

}
}
}catch (e56345){var e = e56345;
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3(ctx,e,sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return null;
}),sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$1(m),(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)));
}}finally {if(cljs.core.truth_(loc__54208__auto__)){
(sci.impl.utils._STAR_top_level_location_STAR_ = null);
} else {
}
}});
sci.impl.analyzer.map_fn = (function sci$impl$analyzer$map_fn(children_count){
if((children_count <= (16))){
return (function() { 
var G__57407__delegate = function (rest__56557_SHARP_){
return cljs.core.PersistentArrayMap.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__56557_SHARP_));
};
var G__57407 = function (var_args){
var rest__56557_SHARP_ = null;
if (arguments.length > 0) {
var G__57408__i = 0, G__57408__a = new Array(arguments.length -  0);
while (G__57408__i < G__57408__a.length) {G__57408__a[G__57408__i] = arguments[G__57408__i + 0]; ++G__57408__i;}
  rest__56557_SHARP_ = new cljs.core.IndexedSeq(G__57408__a,0,null);
} 
return G__57407__delegate.call(this,rest__56557_SHARP_);};
G__57407.cljs$lang$maxFixedArity = 0;
G__57407.cljs$lang$applyTo = (function (arglist__57409){
var rest__56557_SHARP_ = cljs.core.seq(arglist__57409);
return G__57407__delegate(rest__56557_SHARP_);
});
G__57407.cljs$core$IFn$_invoke$arity$variadic = G__57407__delegate;
return G__57407;
})()
;
} else {
return (function() { 
var G__57410__delegate = function (rest__56560_SHARP_){
return cljs.core.PersistentHashMap.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__56560_SHARP_));
};
var G__57410 = function (var_args){
var rest__56560_SHARP_ = null;
if (arguments.length > 0) {
var G__57411__i = 0, G__57411__a = new Array(arguments.length -  0);
while (G__57411__i < G__57411__a.length) {G__57411__a[G__57411__i] = arguments[G__57411__i + 0]; ++G__57411__i;}
  rest__56560_SHARP_ = new cljs.core.IndexedSeq(G__57411__a,0,null);
} 
return G__57410__delegate.call(this,rest__56560_SHARP_);};
G__57410.cljs$lang$maxFixedArity = 0;
G__57410.cljs$lang$applyTo = (function (arglist__57412){
var rest__56560_SHARP_ = cljs.core.seq(arglist__57412);
return G__57410__delegate(rest__56560_SHARP_);
});
G__57410.cljs$core$IFn$_invoke$arity$variadic = G__57410__delegate;
return G__57410;
})()
;
}
});
sci.impl.analyzer.return_map = (function sci$impl$analyzer$return_map(ctx,the_map,analyzed_children){
var mf = sci.impl.analyzer.map_fn(cljs.core.count(analyzed_children));
var node = sci.impl.analyzer.return_call(ctx,the_map,mf,analyzed_children,null,null);
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),mf,analyzed_children,null], null));
} else {
return n__45594__auto__;
}
});
sci.impl.analyzer.constant_node_QMARK_ = (function sci$impl$analyzer$constant_node_QMARK_(x){
return (!(sci.impl.types.eval_node_QMARK_(x)));
});
sci.impl.analyzer.analyze_map = (function sci$impl$analyzer$analyze_map(ctx,expr,m){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var children = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.cat,expr);
var analyzed_children = sci.impl.analyzer.analyze_children(ctx__$1,children);
var const_QMARK_ = cljs.core.every_QMARK_(sci.impl.analyzer.constant_node_QMARK_,analyzed_children);
var same_QMARK_ = ((const_QMARK_)?cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(children,analyzed_children):null);
var const_val = ((const_QMARK_)?(cljs.core.truth_(same_QMARK_)?expr:(function (){var mf = sci.impl.analyzer.map_fn(cljs.core.count(analyzed_children));
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(mf,analyzed_children);
})()):null);
var analyzed_map = ((const_QMARK_)?sci.impl.types.__GT_constant(const_val):sci.impl.analyzer.return_map(ctx__$1,expr,analyzed_children));
var analyzed_meta = (cljs.core.truth_(m)?(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,m) : sci.impl.analyzer.analyze.call(null,ctx__$1,m)):null);
var ret = (cljs.core.truth_(analyzed_meta)?sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
var coll = sci.impl.types.eval(analyzed_map,ctx__$2,bindings);
var md = sci.impl.types.eval(analyzed_meta,ctx__$2,bindings);
return cljs.core.with_meta(coll,md);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)):analyzed_map);
return ret;
});
/**
 * Returns analyzed vector or set
 */
sci.impl.analyzer.analyze_vec_or_set = (function sci$impl$analyzer$analyze_vec_or_set(ctx,f1,f2,expr,m){
var ctx__$1 = sci.impl.analyzer.without_recur_target.cljs$core$IFn$_invoke$arity$1(ctx);
var analyzed_meta = (cljs.core.truth_(m)?(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 ? sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2(ctx__$1,m) : sci.impl.analyzer.analyze.call(null,ctx__$1,m)):null);
var analyzed_children = sci.impl.analyzer.analyze_children(ctx__$1,expr);
var const_QMARK_ = cljs.core.every_QMARK_(sci.impl.analyzer.constant_node_QMARK_,analyzed_children);
var set_expr_QMARK_ = cljs.core.set_QMARK_(expr);
var same_QMARK_ = ((const_QMARK_) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(((set_expr_QMARK_)?(function (){var or__5162__auto__ = cljs.core.seq(expr);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.PersistentVector.EMPTY;
}
})():expr),analyzed_children)));
var const_val = ((const_QMARK_)?((same_QMARK_)?((cljs.core.empty_QMARK_(expr))?((set_expr_QMARK_)?cljs.core.PersistentHashSet.EMPTY:cljs.core.PersistentVector.EMPTY):expr):(f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(analyzed_children) : f1.call(null,analyzed_children))):null);
var analyzed_coll = ((const_QMARK_)?sci.impl.types.__GT_constant(const_val):(function (){var node = sci.impl.analyzer.return_call(ctx__$1,expr,f2,analyzed_children,null,null);
var n__45594__auto__ = node;
if(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(n__45594__auto__,new cljs.core.Keyword(null,"ast","ast",-860334068),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-direct","call-direct",-577809260),f2,analyzed_children,null], null));
} else {
return n__45594__auto__;
}
})());
var ret = (cljs.core.truth_(analyzed_meta)?sci.impl.types.__GT_NodeR((function (this$,ctx__$2,bindings){
var coll = sci.impl.types.eval(analyzed_coll,ctx__$2,bindings);
var md = sci.impl.types.eval(analyzed_meta,ctx__$2,bindings);
return cljs.core.with_meta(coll,md);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null)):analyzed_coll);
return ret;
});
sci.impl.analyzer.analyze_js_obj = (function sci$impl$analyzer$analyze_js_obj(ctx,js_val){
var v = js_val.val;
if(cljs.core.map_QMARK_(v)){
var ks = cljs.core.keys(v);
var ks__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.name,ks);
var vs = cljs.core.vals(v);
var vs__$1 = sci.impl.analyzer.analyze_children(ctx,vs);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.js_obj,cljs.core.interleave.cljs$core$IFn$_invoke$arity$2(ks__$1,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__56642_SHARP_){
return sci.impl.types.eval(p1__56642_SHARP_,ctx__$1,bindings);
}),vs__$1)));
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
} else {
var vs = sci.impl.analyzer.analyze_children(ctx,v);
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
var arr = [];
cljs.core.run_BANG_((function (p1__56643_SHARP_){
return arr.push(sci.impl.types.eval(p1__56643_SHARP_,ctx__$1,bindings));
}),vs);

return arr;
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?null:null));
}
});
sci.impl.analyzer.analyze = (function sci$impl$analyzer$analyze(var_args){
var G__56654 = arguments.length;
switch (G__56654) {
case 2:
return sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$2 = (function (ctx,expr){
return sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3(ctx,expr,false);
}));

(sci.impl.analyzer.analyze.cljs$core$IFn$_invoke$arity$3 = (function (ctx,expr,top_level_QMARK_){
var m = cljs.core.meta(expr);
if(sci.impl.utils.constant_QMARK_(expr)){
return sci.impl.types.__GT_constant(expr);
} else {
if((expr instanceof cljs.core.Symbol)){
var v = sci.impl.resolve.resolve_symbol.cljs$core$IFn$_invoke$arity$4(ctx,expr,false,m);
var mv = cljs.core.meta(v);
if(sci.impl.utils.constant_QMARK_(v)){
return sci.impl.types.__GT_constant(v);
} else {
if(sci.impl.utils.var_QMARK_(v)){
if(cljs.core.truth_(new cljs.core.Keyword(null,"const","const",1709929842).cljs$core$IFn$_invoke$arity$1(mv))){
return cljs.core.deref(v);
} else {
if(cljs.core.truth_(sci.impl.vars.isMacro(v))){
throw (new Error((""+"Can't take value of a macro: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)+"")));
} else {
return sci.impl.types.__GT_NodeR((function (this$,ctx__$1,bindings){
return cljs.core._deref(v);
}),null,(cljs.core.truth_(cljs.core.deref(sci.impl.types.jit_enabled))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vderef","vderef",1052920660),v], null):null));
}
}
} else {
return v;

}
}
} else {
if(cljs.core.record_QMARK_(expr)){
return expr;
} else {
if(cljs.core.map_QMARK_(expr)){
return sci.impl.analyzer.analyze_map(ctx,expr,m);
} else {
if((expr instanceof cljs.tagged_literals.JSValue)){
return sci.impl.analyzer.analyze_js_obj(ctx,expr);
} else {
if(cljs.core.vector_QMARK_(expr)){
return sci.impl.analyzer.analyze_vec_or_set(ctx,cljs.core.identity,cljs.core.vector,expr,m);
} else {
if(cljs.core.set_QMARK_(expr)){
return sci.impl.analyzer.analyze_vec_or_set(ctx,cljs.core.set,(function() { 
var G__57414__delegate = function (rest__56650_SHARP_){
return cljs.core.PersistentHashSet.createWithCheck(cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(rest__56650_SHARP_));
};
var G__57414 = function (var_args){
var rest__56650_SHARP_ = null;
if (arguments.length > 0) {
var G__57415__i = 0, G__57415__a = new Array(arguments.length -  0);
while (G__57415__i < G__57415__a.length) {G__57415__a[G__57415__i] = arguments[G__57415__i + 0]; ++G__57415__i;}
  rest__56650_SHARP_ = new cljs.core.IndexedSeq(G__57415__a,0,null);
} 
return G__57414__delegate.call(this,rest__56650_SHARP_);};
G__57414.cljs$lang$maxFixedArity = 0;
G__57414.cljs$lang$applyTo = (function (arglist__57416){
var rest__56650_SHARP_ = cljs.core.seq(arglist__57416);
return G__57414__delegate(rest__56650_SHARP_);
});
G__57414.cljs$core$IFn$_invoke$arity$variadic = G__57414__delegate;
return G__57414;
})()
,expr,m);
} else {
if(cljs.core.seq_QMARK_(expr)){
if(cljs.core.seq(expr)){
return sci.impl.analyzer.analyze_call(ctx,expr,m,top_level_QMARK_);
} else {
return expr;
}
} else {
return expr;

}
}
}
}
}
}
}
}
}));

(sci.impl.analyzer.analyze.cljs$lang$maxFixedArity = 3);

cljs.core.vreset_BANG_(sci.impl.utils.analyze,sci.impl.analyzer.analyze);

//# sourceMappingURL=sci.impl.analyzer.js.map
