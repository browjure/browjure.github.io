import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./goog.object.object.js";
import "./sci.impl.macros.js";
import "./sci.impl.types.js";
import "./sci.impl.vars.js";
import "./sci.lang.js";
import "./goog.string.stringbuffer.js";
goog.provide('sci.impl.utils');
goog.scope(function(){
  sci.impl.utils.goog$module$goog$object = goog.module.get('goog.object');
});
cljs.core.derive.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("sci.error","parse","sci.error/parse",-264338844),new cljs.core.Keyword("sci","error","sci/error",-979082803));
sci.impl.utils.constant_QMARK_ = (function sci$impl$utils$constant_QMARK_(x){
return (((x == null)) || (((typeof x === 'number') || (((typeof x === 'string') || ((((x instanceof cljs.core.Keyword)) || (((cljs.core.boolean_QMARK_(x)) || ((x instanceof RegExp)))))))))));
});
sci.impl.utils.recur = (new Object());
sci.impl.utils.interrupt_marker = (new Object());
/**
 * True when `e` carries the private interrupt marker in its ex-data. The
 *   `some->` short-circuits on exceptions without ex-data (the common caught
 *   case), skipping the keyword lookup.
 */
sci.impl.utils.interrupt_ex_QMARK_ = (function sci$impl$utils$interrupt_ex_QMARK_(e){
var G__47120 = e;
var G__47120__$1 = (((G__47120 == null))?null:cljs.core.ex_data(G__47120));
var G__47120__$2 = (((G__47120__$1 == null))?null:new cljs.core.Keyword("sci.impl","interrupt","sci.impl/interrupt",-173536117).cljs$core$IFn$_invoke$arity$1(G__47120__$1));
if((G__47120__$2 == null)){
return null;
} else {
return (G__47120__$2 === sci.impl.utils.interrupt_marker);
}
});

sci.impl.utils._STAR_top_level_location_STAR_ = null;
sci.impl.utils.throw_error_with_location = (function sci$impl$utils$throw_error_with_location(var_args){
var G__47132 = arguments.length;
switch (G__47132) {
case 2:
return sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2 = (function (msg,iobj){
return sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$3(msg,iobj,cljs.core.PersistentArrayMap.EMPTY);
}));

(sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$3 = (function (msg,iobj,data){
var map__47137 = cljs.core.meta(iobj);
var map__47137__$1 = cljs.core.__destructure_map(map__47137);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47137__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47137__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47137__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
var file__$1 = (function (){var or__5162__auto__ = file;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.deref(sci.impl.utils.current_file);
}
})();
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(msg,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword("sci","error","sci/error",-979082803),new cljs.core.Keyword(null,"line","line",212345235),(function (){var or__5162__auto__ = line;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(sci.impl.utils._STAR_top_level_location_STAR_);
}
})(),new cljs.core.Keyword(null,"column","column",2078222095),(function (){var or__5162__auto__ = column;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(sci.impl.utils._STAR_top_level_location_STAR_);
}
})(),new cljs.core.Keyword(null,"file","file",-1269645878),file__$1], null),data], 0)));
}));

(sci.impl.utils.throw_error_with_location.cljs$lang$maxFixedArity = 3);

sci.impl.utils._STAR_in_try_STAR_ = false;
/**
 * Returns the SCI callstack of exception `e`, if available.
 */
sci.impl.utils.callstack_of = (function sci$impl$utils$callstack_of(e){
return new cljs.core.Keyword("sci.impl","callstack","sci.impl/callstack",-1621010557).cljs$core$IFn$_invoke$arity$1(cljs.core.ex_data(e));
});
sci.impl.utils.macro_QMARK_ = (function sci$impl$utils$macro_QMARK_(f){
var temp__5829__auto__ = cljs.core.meta(f);
if((temp__5829__auto__ == null)){
return null;
} else {
var m = temp__5829__auto__;
var or__5162__auto__ = new cljs.core.Keyword("sci","macro","sci/macro",-868536151).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
}
}
});
/**
 * used for allowing interop in with-out-str
 */
sci.impl.utils.allowed_append = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1("append");
sci.impl.utils.demunge = (function sci$impl$utils$demunge(s){
return cljs.core.demunge(s);
});
sci.impl.utils.rethrow_with_location_of_node = (function sci$impl$utils$rethrow_with_location_of_node(var_args){
var G__47143 = arguments.length;
switch (G__47143) {
case 3:
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$3 = (function (ctx,e,raw_node){
return sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4(ctx,new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx),e,raw_node);
}));

(sci.impl.utils.rethrow_with_location_of_node.cljs$core$IFn$_invoke$arity$4 = (function (ctx,_bindings,e,raw_node){
if(cljs.core.truth_((function (){var in_try = sci.impl.utils._STAR_in_try_STAR_;
if(((cljs.core.keyword_identical_QMARK_(in_try,new cljs.core.Keyword("sci","error","sci/error",-979082803))) || (cljs.core.keyword_identical_QMARK_(in_try,new cljs.core.Keyword("sci","callstack","sci/callstack",307069119))))){
return false;
} else {
return in_try;
}
})())){
throw e;
} else {
var stack = sci.impl.types.stack(raw_node);
var env = new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx);
var id = new cljs.core.Keyword(null,"id","id",-1388402092).cljs$core$IFn$_invoke$arity$1(ctx);
var d = cljs.core.ex_data(e);
var st = (function (){var or__5162__auto__ = (function (){var temp__5825__auto__ = new cljs.core.Keyword("sci.impl","callstack","sci.impl/callstack",-1621010557).cljs$core$IFn$_invoke$arity$1(d);
if(cljs.core.truth_(temp__5825__auto__)){
var st = temp__5825__auto__;
return st;
} else {
return null;
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.volatile_BANG_(cljs.core.List.EMPTY);
}
})();
if(cljs.core.truth_(stack)){
cljs.core._vreset_BANG_(st,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(st),stack));
} else {
}

var d__$1 = cljs.core.ex_data(e);
var wrapping_sci_error_QMARK_ = (function (){var and__5160__auto__ = cljs.core.isa_QMARK_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(d__$1),new cljs.core.Keyword("sci","error","sci/error",-979082803));
if(and__5160__auto__){
return new cljs.core.Keyword("sci.impl","callstack","sci.impl/callstack",-1621010557).cljs$core$IFn$_invoke$arity$1(d__$1);
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(wrapping_sci_error_QMARK_)){
throw e;
} else {
var ex_msg = e.message;
var map__47144 = (function (){var or__5162__auto__ = stack;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var G__47145 = env;
var G__47145__$1 = (((G__47145 == null))?null:cljs.core.deref(G__47145));
var G__47145__$2 = (((G__47145__$1 == null))?null:new cljs.core.Keyword("sci.impl","callstack","sci.impl/callstack",-1621010557).cljs$core$IFn$_invoke$arity$1(G__47145__$1));
var G__47145__$3 = (((G__47145__$2 == null))?null:cljs.core.get.cljs$core$IFn$_invoke$arity$2(G__47145__$2,id));
var G__47145__$4 = (((G__47145__$3 == null))?null:cljs.core.deref(G__47145__$3));
var G__47145__$5 = (((G__47145__$4 == null))?null:cljs.core.last(G__47145__$4));
if((G__47145__$5 == null)){
return null;
} else {
return cljs.core.meta(G__47145__$5);
}
}
})();
var map__47144__$1 = cljs.core.__destructure_map(map__47144);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47144__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47144__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var file = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47144__$1,new cljs.core.Keyword(null,"file","file",-1269645878));
if(cljs.core.truth_((function (){var and__5160__auto__ = line;
if(cljs.core.truth_(and__5160__auto__)){
return column;
} else {
return and__5160__auto__;
}
})())){
var ex_msg__$1 = ex_msg;
var phase = new cljs.core.Keyword(null,"phase","phase",575722892).cljs$core$IFn$_invoke$arity$1(d__$1);
var new_exception = (function (){var new_d = (function (){var G__47146 = new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword("sci","error","sci/error",-979082803),new cljs.core.Keyword(null,"line","line",212345235),line,new cljs.core.Keyword(null,"column","column",2078222095),column,new cljs.core.Keyword(null,"message","message",-406056002),ex_msg__$1,new cljs.core.Keyword("sci.impl","callstack","sci.impl/callstack",-1621010557),st,new cljs.core.Keyword(null,"file","file",-1269645878),file], null);
if(cljs.core.truth_(phase)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__47146,new cljs.core.Keyword(null,"phase","phase",575722892),phase);
} else {
return G__47146;
}
})();
return cljs.core.ex_info.cljs$core$IFn$_invoke$arity$3(ex_msg__$1,new_d,e);
})();
throw new_exception;
} else {
throw e;
}
}
}
}));

(sci.impl.utils.rethrow_with_location_of_node.cljs$lang$maxFixedArity = 4);

sci.impl.utils.iobj_QMARK_ = (function sci$impl$utils$iobj_QMARK_(obj){
var and__5160__auto__ = (((!((obj == null))))?(((((obj.cljs$lang$protocol_mask$partition0$ & (262144))) || ((cljs.core.PROTOCOL_SENTINEL === obj.cljs$core$IWithMeta$))))?true:false):false);
if(and__5160__auto__){
return cljs.core.meta(obj);
} else {
return and__5160__auto__;
}
});
/**
 * Only adds metadata to obj if d is not nil and if obj already has meta
 */
sci.impl.utils.vary_meta_STAR_ = (function sci$impl$utils$vary_meta_STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___47198 = arguments.length;
var i__5898__auto___47199 = (0);
while(true){
if((i__5898__auto___47199 < len__5897__auto___47198)){
args__5903__auto__.push((arguments[i__5898__auto___47199]));

var G__47200 = (i__5898__auto___47199 + (1));
i__5898__auto___47199 = G__47200;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.utils.vary_meta_STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.utils.vary_meta_STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (obj,f,args){
if(cljs.core.truth_(sci.impl.utils.iobj_QMARK_(obj))){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$4(cljs.core.vary_meta,obj,f,args);
} else {
return obj;
}
}));

(sci.impl.utils.vary_meta_STAR_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.utils.vary_meta_STAR_.cljs$lang$applyTo = (function (seq47160){
var G__47161 = cljs.core.first(seq47160);
var seq47160__$1 = cljs.core.next(seq47160);
var G__47162 = cljs.core.first(seq47160__$1);
var seq47160__$2 = cljs.core.next(seq47160__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__47161,G__47162,seq47160__$2);
}));

sci.impl.utils.strip_core_ns = (function sci$impl$utils$strip_core_ns(sym){
var G__47166 = cljs.core.namespace(sym);
switch (G__47166) {
case "clojure.core":
case "cljs.core":
case "cljd.core":
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(sym));

break;
default:
return sym;

}
});
sci.impl.utils.allowed_loop = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1("clojure.core/loop");
sci.impl.utils.allowed_recur = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1("recur");
sci.impl.utils.var_unbound = (new Object());
/**
 * Fetches namespaces from env if it exists. Else, if `create?`,
 *   produces one regardless of the existince of the namespace in env and
 *   adds it to env before returning it.
 */
sci.impl.utils.namespace_object = (function sci$impl$utils$namespace_object(env,ns_sym,create_QMARK_,attr_map){
var env_STAR_ = cljs.core.deref(env);
var ns_map = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env_STAR_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),ns_sym], null));
var or__5162__auto__ = new cljs.core.Keyword(null,"obj","obj",981763962).cljs$core$IFn$_invoke$arity$1(ns_map);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core.truth_((function (){var or__5162__auto____$1 = ns_map;
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return create_QMARK_;
}
})())){
var ns_obj = sci.lang.__GT_Namespace(ns_sym,attr_map);
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(env,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),ns_sym,new cljs.core.Keyword(null,"obj","obj",981763962)], null),ns_obj);

return ns_obj;
} else {
return null;
}
}
});
sci.impl.utils.reset_meta_BANG__STAR_ = (function sci$impl$utils$reset_meta_BANG__STAR_(x,m){
return cljs.core.reset_meta_BANG_(x,m);
});
sci.impl.utils.set_namespace_BANG_ = (function sci$impl$utils$set_namespace_BANG_(ctx,ns_sym,attr_map,set_meta_QMARK_){
var env = new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx);
var attr_map__$1 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.meta(ns_sym),attr_map], 0));
var ns_obj = sci.impl.utils.namespace_object(env,ns_sym,true,attr_map__$1);
if(cljs.core.truth_(set_meta_QMARK_)){
sci.impl.utils.reset_meta_BANG__STAR_(ns_obj,attr_map__$1);
} else {
}

return sci.impl.types.setVal(sci.impl.utils.current_ns,ns_obj);
});
sci.impl.utils.eval_form_state = cljs.core.volatile_BANG_(null);
sci.impl.utils.eval_resolve_state = cljs.core.volatile_BANG_(null);
sci.impl.utils.analyze = cljs.core.volatile_BANG_(null);
sci.impl.utils.eval = (function sci$impl$utils$eval(sci_ctx,form){
var fexpr__47167 = cljs.core.deref(sci.impl.utils.eval_form_state);
return (fexpr__47167.cljs$core$IFn$_invoke$arity$2 ? fexpr__47167.cljs$core$IFn$_invoke$arity$2(sci_ctx,form) : fexpr__47167.call(null,sci_ctx,form));
});
/**
 * Like partition-by but splits collection only when `pred` returns
 *   a truthy value. E.g. `(split-when odd? [1 2 3 4 5]) => ((1 2) (3 4) (5))`
 */
sci.impl.utils.split_when = (function sci$impl$utils$split_when(pred,coll){
var f = cljs.core.complement(pred);
return (new cljs.core.LazySeq(null,(function (){
var temp__5825__auto__ = cljs.core.seq(coll);
if(temp__5825__auto__){
var s = temp__5825__auto__;
var fst = cljs.core.first(s);
var run = cljs.core.cons(fst,cljs.core.take_while.cljs$core$IFn$_invoke$arity$2(f,cljs.core.next(s)));
return cljs.core.cons(run,(function (){var G__47168 = pred;
var G__47169 = (new cljs.core.LazySeq(null,(function (){
return cljs.core.drop.cljs$core$IFn$_invoke$arity$2(cljs.core.count(run),s);
}),null,null));
return (sci.impl.utils.split_when.cljs$core$IFn$_invoke$arity$2 ? sci.impl.utils.split_when.cljs$core$IFn$_invoke$arity$2(G__47168,G__47169) : sci.impl.utils.split_when.call(null,G__47168,G__47169));
})());
} else {
return null;
}
}),null,null));
});
sci.impl.utils.ana_macros = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 21, [new cljs.core.Symbol(null,"try","try",-1273693247,null),"null",new cljs.core.Symbol(null,"import","import",241030818,null),"null",new cljs.core.Symbol(null,"lazy-seq","lazy-seq",489632906,null),"null",new cljs.core.Symbol(null,"fn","fn",465265323,null),"null",new cljs.core.Symbol(null,"do","do",1686842252,null),"null",new cljs.core.Symbol(null,"in-ns","in-ns",-2089468466,null),"null",new cljs.core.Symbol(null,"defn","defn",-126010802,null),"null",new cljs.core.Symbol(null,"if","if",1181717262,null),"null",new cljs.core.Symbol(null,"new","new",-444906321,null),"null",new cljs.core.Symbol(null,"ns","ns",2082130287,null),"null",new cljs.core.Symbol(null,"or","or",1876275696,null),"null",new cljs.core.Symbol(null,"fn*","fn*",-752876845,null),"null",new cljs.core.Symbol(null,"expand-constructor","expand-constructor",-343741576,null),"null",new cljs.core.Symbol(null,"defmacro","defmacro",2054157304,null),"null",new cljs.core.Symbol(null,"set!","set!",250714521,null),"null",new cljs.core.Symbol(null,".",".",1975675962,null),"null",new cljs.core.Symbol(null,"var","var",870848730,null),"null",new cljs.core.Symbol(null,"resolve","resolve",56086045,null),"null",new cljs.core.Symbol(null,"and","and",668631710,null),"null",new cljs.core.Symbol(null,"def","def",597100991,null),"null",new cljs.core.Symbol(null,"expand-dot*","expand-dot*",-1946890561,null),"null"], null), null);
sci.impl.utils.maybe_destructured = (function sci$impl$utils$maybe_destructured(params,body){
if(cljs.core.every_QMARK_(cljs.core.symbol_QMARK_,params)){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"params","params",710516235),params,new cljs.core.Keyword(null,"body","body",-2049205669),body], null);
} else {
var params__$1 = params;
var new_params = cljs.core.with_meta(cljs.core.PersistentVector.EMPTY,cljs.core.meta(params__$1));
var lets = cljs.core.PersistentVector.EMPTY;
while(true){
if(cljs.core.truth_(params__$1)){
if((cljs.core.first(params__$1) instanceof cljs.core.Symbol)){
var G__47202 = cljs.core.next(params__$1);
var G__47203 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,cljs.core.first(params__$1));
var G__47204 = lets;
params__$1 = G__47202;
new_params = G__47203;
lets = G__47204;
continue;
} else {
var gparam = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("p__");
var G__47205 = cljs.core.next(params__$1);
var G__47206 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,gparam);
var G__47207 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(lets,cljs.core.first(params__$1)),gparam);
params__$1 = G__47205;
new_params = G__47206;
lets = G__47207;
continue;
}
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"params","params",710516235),new_params,new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,lets,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body], 0))))], null)], null);
}
break;
}
}
});
sci.impl.utils.unqualify_symbol = sci.impl.vars.unqualify_symbol;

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
sci.impl.utils.StackFrame = (function (line,column,end_line,end_column,ns,file,f_meta,special,__meta,__extmap,__hash){
this.line = line;
this.column = column;
this.end_line = end_line;
this.end_column = end_column;
this.ns = ns;
this.file = file;
this.f_meta = f_meta;
this.special = special;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(sci.impl.utils.StackFrame.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k47171,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__47175 = k47171;
var G__47175__$1 = (((G__47175 instanceof cljs.core.Keyword))?G__47175.fqn:null);
switch (G__47175__$1) {
case "line":
return self__.line;

break;
case "column":
return self__.column;

break;
case "end-line":
return self__.end_line;

break;
case "end-column":
return self__.end_column;

break;
case "ns":
return self__.ns;

break;
case "file":
return self__.file;

break;
case "f-meta":
return self__.f_meta;

break;
case "special":
return self__.special;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k47171,else__5472__auto__);

}
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__47176){
var vec__47177 = p__47176;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47177,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47177,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#sci.impl.utils.StackFrame{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"line","line",212345235),self__.line],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"column","column",2078222095),self__.column],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"end-line","end-line",1837326455),self__.end_line],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"end-column","end-column",1425389514),self__.end_column],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ns","ns",441598760),self__.ns],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"file","file",-1269645878),self__.file],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"f-meta","f-meta",-841484631),self__.f_meta],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"special","special",-1125941630),self__.special],null))], null),self__.__extmap));
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__47170){
var self__ = this;
var G__47170__$1 = this;
return (new cljs.core.RecordIter((0),G__47170__$1,8,new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"f-meta","f-meta",-841484631),new cljs.core.Keyword(null,"special","special",-1125941630)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,self__.end_column,self__.ns,self__.file,self__.f_meta,self__.special,self__.__meta,self__.__extmap,self__.__hash));
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (8 + cljs.core.count(self__.__extmap));
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (-2046608586 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this47172,other47173){
var self__ = this;
var this47172__$1 = this;
return (((!((other47173 == null)))) && ((((this47172__$1.constructor === other47173.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.line,other47173.line)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.column,other47173.column)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.end_line,other47173.end_line)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.end_column,other47173.end_column)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.ns,other47173.ns)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.file,other47173.file)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.f_meta,other47173.f_meta)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.special,other47173.special)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47172__$1.__extmap,other47173.__extmap)))))))))))))))))))));
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"special","special",-1125941630),null,new cljs.core.Keyword(null,"ns","ns",441598760),null,new cljs.core.Keyword(null,"f-meta","f-meta",-841484631),null,new cljs.core.Keyword(null,"file","file",-1269645878),null,new cljs.core.Keyword(null,"end-column","end-column",1425389514),null,new cljs.core.Keyword(null,"column","column",2078222095),null,new cljs.core.Keyword(null,"line","line",212345235),null,new cljs.core.Keyword(null,"end-line","end-line",1837326455),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,self__.end_column,self__.ns,self__.file,self__.f_meta,self__.special,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k47171){
var self__ = this;
var this__5476__auto____$1 = this;
var G__47180 = k47171;
var G__47180__$1 = (((G__47180 instanceof cljs.core.Keyword))?G__47180.fqn:null);
switch (G__47180__$1) {
case "line":
case "column":
case "end-line":
case "end-column":
case "ns":
case "file":
case "f-meta":
case "special":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k47171);

}
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__47170){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__47181 = cljs.core.keyword_identical_QMARK_;
var expr__47182 = k__5478__auto__;
if(cljs.core.truth_((pred__47181.cljs$core$IFn$_invoke$arity$2 ? pred__47181.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"line","line",212345235),expr__47182) : pred__47181.call(null,new cljs.core.Keyword(null,"line","line",212345235),expr__47182)))){
return (new sci.impl.utils.StackFrame(G__47170,self__.column,self__.end_line,self__.end_column,self__.ns,self__.file,self__.f_meta,self__.special,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47181.cljs$core$IFn$_invoke$arity$2 ? pred__47181.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"column","column",2078222095),expr__47182) : pred__47181.call(null,new cljs.core.Keyword(null,"column","column",2078222095),expr__47182)))){
return (new sci.impl.utils.StackFrame(self__.line,G__47170,self__.end_line,self__.end_column,self__.ns,self__.file,self__.f_meta,self__.special,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47181.cljs$core$IFn$_invoke$arity$2 ? pred__47181.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"end-line","end-line",1837326455),expr__47182) : pred__47181.call(null,new cljs.core.Keyword(null,"end-line","end-line",1837326455),expr__47182)))){
return (new sci.impl.utils.StackFrame(self__.line,self__.column,G__47170,self__.end_column,self__.ns,self__.file,self__.f_meta,self__.special,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47181.cljs$core$IFn$_invoke$arity$2 ? pred__47181.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"end-column","end-column",1425389514),expr__47182) : pred__47181.call(null,new cljs.core.Keyword(null,"end-column","end-column",1425389514),expr__47182)))){
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,G__47170,self__.ns,self__.file,self__.f_meta,self__.special,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47181.cljs$core$IFn$_invoke$arity$2 ? pred__47181.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ns","ns",441598760),expr__47182) : pred__47181.call(null,new cljs.core.Keyword(null,"ns","ns",441598760),expr__47182)))){
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,self__.end_column,G__47170,self__.file,self__.f_meta,self__.special,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47181.cljs$core$IFn$_invoke$arity$2 ? pred__47181.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"file","file",-1269645878),expr__47182) : pred__47181.call(null,new cljs.core.Keyword(null,"file","file",-1269645878),expr__47182)))){
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,self__.end_column,self__.ns,G__47170,self__.f_meta,self__.special,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47181.cljs$core$IFn$_invoke$arity$2 ? pred__47181.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"f-meta","f-meta",-841484631),expr__47182) : pred__47181.call(null,new cljs.core.Keyword(null,"f-meta","f-meta",-841484631),expr__47182)))){
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,self__.end_column,self__.ns,self__.file,G__47170,self__.special,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47181.cljs$core$IFn$_invoke$arity$2 ? pred__47181.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"special","special",-1125941630),expr__47182) : pred__47181.call(null,new cljs.core.Keyword(null,"special","special",-1125941630),expr__47182)))){
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,self__.end_column,self__.ns,self__.file,self__.f_meta,G__47170,self__.__meta,self__.__extmap,null));
} else {
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,self__.end_column,self__.ns,self__.file,self__.f_meta,self__.special,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__47170),null));
}
}
}
}
}
}
}
}
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"line","line",212345235),self__.line,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"column","column",2078222095),self__.column,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"end-line","end-line",1837326455),self__.end_line,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"end-column","end-column",1425389514),self__.end_column,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ns","ns",441598760),self__.ns,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"file","file",-1269645878),self__.file,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"f-meta","f-meta",-841484631),self__.f_meta,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"special","special",-1125941630),self__.special,null))], null),self__.__extmap));
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__47170){
var self__ = this;
var this__5468__auto____$1 = this;
return (new sci.impl.utils.StackFrame(self__.line,self__.column,self__.end_line,self__.end_column,self__.ns,self__.file,self__.f_meta,self__.special,G__47170,self__.__extmap,self__.__hash));
}));

(sci.impl.utils.StackFrame.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(sci.impl.utils.StackFrame.getBasis = (function (){
return new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"line","line",1852876762,null),new cljs.core.Symbol(null,"column","column",-576213674,null),new cljs.core.Symbol(null,"end-line","end-line",-817109314,null),new cljs.core.Symbol(null,"end-column","end-column",-1229046255,null),new cljs.core.Symbol(null,"ns","ns",2082130287,null),new cljs.core.Symbol(null,"file","file",370885649,null),new cljs.core.Symbol(null,"f-meta","f-meta",799046896,null),new cljs.core.Symbol(null,"special","special",514589897,null)], null);
}));

(sci.impl.utils.StackFrame.cljs$lang$type = true);

(sci.impl.utils.StackFrame.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"sci.impl.utils/StackFrame",null,(1),null));
}));

(sci.impl.utils.StackFrame.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"sci.impl.utils/StackFrame");
}));

/**
 * Positional factory function for sci.impl.utils/StackFrame.
 */
sci.impl.utils.__GT_StackFrame = (function sci$impl$utils$__GT_StackFrame(line,column,end_line,end_column,ns,file,f_meta,special){
return (new sci.impl.utils.StackFrame(line,column,end_line,end_column,ns,file,f_meta,special,null,null,null));
});

/**
 * Factory function for sci.impl.utils/StackFrame, taking a map of keywords to field values.
 */
sci.impl.utils.map__GT_StackFrame = (function sci$impl$utils$map__GT_StackFrame(G__47174){
var extmap__5511__auto__ = (function (){var G__47184 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__47174,new cljs.core.Keyword(null,"line","line",212345235),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword(null,"end-line","end-line",1837326455),new cljs.core.Keyword(null,"end-column","end-column",1425389514),new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"f-meta","f-meta",-841484631),new cljs.core.Keyword(null,"special","special",-1125941630)], 0));
if(cljs.core.record_QMARK_(G__47174)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__47184);
} else {
return G__47184;
}
})();
return (new sci.impl.utils.StackFrame(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(G__47174),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(G__47174),new cljs.core.Keyword(null,"end-line","end-line",1837326455).cljs$core$IFn$_invoke$arity$1(G__47174),new cljs.core.Keyword(null,"end-column","end-column",1425389514).cljs$core$IFn$_invoke$arity$1(G__47174),new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(G__47174),new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(G__47174),new cljs.core.Keyword(null,"f-meta","f-meta",-841484631).cljs$core$IFn$_invoke$arity$1(G__47174),new cljs.core.Keyword(null,"special","special",-1125941630).cljs$core$IFn$_invoke$arity$1(G__47174),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

/**
 * Stack info for a call node. Replaces per-node map building; f-meta is
 *   a plain field because namespaced keywords can't be record fields.
 */
sci.impl.utils.stack_frame = (function sci$impl$utils$stack_frame(var_args){
var G__47186 = arguments.length;
switch (G__47186) {
case 2:
return sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2 = (function (expr_meta,f_meta){
return sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$3(expr_meta,f_meta,false);
}));

(sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$3 = (function (expr_meta,f_meta,special_QMARK_){
return sci.impl.utils.__GT_StackFrame(new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(expr_meta),new cljs.core.Keyword(null,"column","column",2078222095).cljs$core$IFn$_invoke$arity$1(expr_meta),new cljs.core.Keyword(null,"end-line","end-line",1837326455).cljs$core$IFn$_invoke$arity$1(expr_meta),new cljs.core.Keyword(null,"end-column","end-column",1425389514).cljs$core$IFn$_invoke$arity$1(expr_meta),cljs.core.deref(sci.impl.utils.current_ns),cljs.core.deref(sci.impl.utils.current_file),f_meta,special_QMARK_);
}));

(sci.impl.utils.stack_frame.cljs$lang$maxFixedArity = 3);

sci.impl.utils.make_stack = (function sci$impl$utils$make_stack(var_args){
var G__47188 = arguments.length;
switch (G__47188) {
case 1:
return sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$1 = (function (expr_meta){
return sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$2(expr_meta,null);
}));

(sci.impl.utils.make_stack.cljs$core$IFn$_invoke$arity$2 = (function (expr_meta,special_QMARK_){
return sci.impl.utils.stack_frame.cljs$core$IFn$_invoke$arity$3(expr_meta,null,special_QMARK_);
}));

(sci.impl.utils.make_stack.cljs$lang$maxFixedArity = 2);

sci.impl.utils.log = (function sci$impl$utils$log(var_args){
var args__5903__auto__ = [];
var len__5897__auto___47220 = arguments.length;
var i__5898__auto___47221 = (0);
while(true){
if((i__5898__auto___47221 < len__5897__auto___47220)){
args__5903__auto__.push((arguments[i__5898__auto___47221]));

var G__47222 = (i__5898__auto___47221 + (1));
i__5898__auto___47221 = G__47222;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.utils.log.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.utils.log.cljs$core$IFn$_invoke$arity$variadic = (function (xs){
return console.log(clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",xs));
}));

(sci.impl.utils.log.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.utils.log.cljs$lang$applyTo = (function (seq47189){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq47189));
}));

sci.impl.utils.dynamic_var = (function sci$impl$utils$dynamic_var(var_args){
var G__47191 = arguments.length;
switch (G__47191) {
case 1:
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$1 = (function (name){
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3(name,null,cljs.core.meta(name));
}));

(sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$2 = (function (name,init_val){
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3(name,init_val,cljs.core.meta(name));
}));

(sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3 = (function (name,init_val,meta){
var meta__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(meta,new cljs.core.Keyword(null,"dynamic","dynamic",704819571),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"name","name",1843675177),(sci.impl.utils.unqualify_symbol.cljs$core$IFn$_invoke$arity$1 ? sci.impl.utils.unqualify_symbol.cljs$core$IFn$_invoke$arity$1(name) : sci.impl.utils.unqualify_symbol.call(null,name))], 0));
return sci.lang.__GT_Var(init_val,name,meta__$1,false,false,null,new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(meta__$1));
}));

(sci.impl.utils.dynamic_var.cljs$lang$maxFixedArity = 3);

sci.impl.utils.user_ns = sci.lang.__GT_Namespace(new cljs.core.Symbol(null,"user","user",-1122004413,null),null);
sci.impl.utils.clojure_core_ns = sci.lang.__GT_Namespace(new cljs.core.Symbol(null,"clojure.core","clojure.core",-189332625,null),null);
sci.impl.utils.current_file = sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"*file*","*file*",624866474,null),null,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"doc","doc",1913296891),"The path of the file being evaluated, as a String.\n\n  When there is no file, e.g. in the REPL, the value is not defined.",new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.utils.clojure_core_ns], null));
sci.impl.utils.current_ns = sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"*ns*","*ns*",740153818,null),sci.impl.utils.user_ns,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.utils.clojure_core_ns,new cljs.core.Keyword(null,"doc","doc",1913296891),"A sci.lang.Namespace object representing the current namespace."], null));
sci.impl.utils.current_ns_name = (function sci$impl$utils$current_ns_name(){
var curr_ns = cljs.core.deref(sci.impl.utils.current_ns);
if((curr_ns instanceof cljs.core.Symbol)){
return curr_ns;
} else {
return sci.impl.types.getName(curr_ns);
}
});
/**
 * Returns a new sci var.
 */
sci.impl.utils.new_var = (function sci$impl$utils$new_var(var_args){
var G__47193 = arguments.length;
switch (G__47193) {
case 1:
return sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$1 = (function (name){
var G__47194 = sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3(name,null,null);
sci.impl.vars.unbind(G__47194);

return G__47194;
}));

(sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$2 = (function (name,init_val){
return sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3(name,init_val,cljs.core.meta(name));
}));

(sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3 = (function (name,init_val,meta){
var meta__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(meta,new cljs.core.Keyword(null,"name","name",1843675177),(sci.impl.utils.unqualify_symbol.cljs$core$IFn$_invoke$arity$1 ? sci.impl.utils.unqualify_symbol.cljs$core$IFn$_invoke$arity$1(name) : sci.impl.utils.unqualify_symbol.call(null,name)));
return sci.lang.__GT_Var(init_val,name,meta__$1,false,null,null,new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(meta__$1));
}));

(sci.impl.utils.new_var.cljs$lang$maxFixedArity = 3);

sci.impl.utils.var_QMARK_ = (function sci$impl$utils$var_QMARK_(x){
return (x instanceof sci.lang.Var);
});
/**
 * Returns true if the :allow and :deny options in ctx permit sym.
 *   v is the value sym resolves to, or nil if absent.
 *   :deny also applies to the qualified name of var v.
 */
sci.impl.utils.permitted_QMARK_ = (function sci$impl$utils$permitted_QMARK_(ctx,sym,v){
var check_sym = sci.impl.utils.strip_core_ns(sym);
var allow = new cljs.core.Keyword(null,"allow","allow",-1857325745).cljs$core$IFn$_invoke$arity$1(ctx);
var deny = new cljs.core.Keyword(null,"deny","deny",1589338523).cljs$core$IFn$_invoke$arity$1(ctx);
return ((((cljs.core.not(allow)) || (((((sci.impl.utils.var_QMARK_(v)) && (cljs.core.not(new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599).cljs$core$IFn$_invoke$arity$1(cljs.core.meta(v)))))) || (cljs.core.contains_QMARK_(allow,check_sym)))))) && (((cljs.core.not(deny)) || ((((!(cljs.core.contains_QMARK_(deny,check_sym)))) && ((!(((sci.impl.utils.var_QMARK_(v)) && (cljs.core.contains_QMARK_(deny,sci.impl.utils.strip_core_ns(sci.impl.vars.toSymbol(v)))))))))))));
});
sci.impl.utils.namespace_QMARK_ = (function sci$impl$utils$namespace_QMARK_(x){
return (x instanceof sci.lang.Namespace);
});
sci.impl.utils.sci_type_QMARK_ = (function sci$impl$utils$sci_type_QMARK_(x){
return (x instanceof sci.lang.Type);
});
sci.impl.utils.special_syms = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 17, [new cljs.core.Symbol(null,"case*","case*",-1938255072,null),"null",new cljs.core.Symbol(null,"try","try",-1273693247,null),"null",new cljs.core.Symbol(null,"finally","finally",-1065347064,null),"null",new cljs.core.Symbol(null,"loop*","loop*",615029416,null),"null",new cljs.core.Symbol(null,"do","do",1686842252,null),"null",new cljs.core.Symbol(null,"if","if",1181717262,null),"null",new cljs.core.Symbol("clojure.core","import*","clojure.core/import*",-900668658,null),"null",new cljs.core.Symbol(null,"new","new",-444906321,null),"null",new cljs.core.Symbol(null,"deftype*","deftype*",962659890,null),"null",new cljs.core.Symbol(null,"let*","let*",1920721458,null),"null",new cljs.core.Symbol(null,"recur","recur",1202958259,null),"null",new cljs.core.Symbol(null,"set!","set!",250714521,null),"null",new cljs.core.Symbol(null,".",".",1975675962,null),"null",new cljs.core.Symbol(null,"var","var",870848730,null),"null",new cljs.core.Symbol(null,"quote","quote",1377916282,null),"null",new cljs.core.Symbol(null,"throw","throw",595905694,null),"null",new cljs.core.Symbol(null,"def","def",597100991,null),"null"], null), null);
sci.impl.utils.munge_str = (function sci$impl$utils$munge_str(name){
var sb = (new goog.string.StringBuffer());
var i_47226 = (0);
while(true){
if((i_47226 < name.length)){
var c_47227 = name.charAt(i_47226);
var sub_47228 = sci.impl.utils.goog$module$goog$object.get(cljs.core.CHAR_MAP,c_47227);
if((!((sub_47228 == null)))){
sb.append(sub_47228);
} else {
sb.append(c_47227);
}

var G__47229 = (i_47226 + (1));
i_47226 = G__47229;
continue;
} else {
}
break;
}

return sb.toString();
});

//# sourceMappingURL=sci.impl.utils.js.map
