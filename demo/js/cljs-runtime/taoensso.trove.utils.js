import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('taoensso.trove.utils');
/**
 * System line separator
 */
taoensso.trove.utils.nl = "\n";
var cons_QMARK__57274 = (function (x){
return (x instanceof cljs.core.Cons);
});
taoensso.trove.utils.const_form_QMARK_ = (function taoensso$trove$utils$const_form_QMARK_(form){
if(cljs.core.list_QMARK_(form)){
return false;
} else {
if(cons_QMARK__57274(form)){
return false;
} else {
if(cljs.core.coll_QMARK_(form)){
return cljs.core.every_QMARK_(taoensso.trove.utils.const_form_QMARK_,form);
} else {
return true;

}
}
}
});
/**
 * Returns [line column] from meta on given macro `&form`.
 */
taoensso.trove.utils.callsite_coords = (function taoensso$trove$utils$callsite_coords(macro_form){
var temp__5825__auto__ = cljs.core.meta(macro_form);
if(cljs.core.truth_(temp__5825__auto__)){
var map__57258 = temp__5825__auto__;
var map__57258__$1 = cljs.core.__destructure_map(map__57258);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__57258__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__57258__$1,new cljs.core.Keyword(null,"column","column",2078222095));
if(cljs.core.truth_(line)){
if(cljs.core.truth_(column)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [line,column], null);
} else {
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [line], null);
}
} else {
return null;
}
} else {
return null;
}
});
/**
 * Assocs each kv to given ?map iff its value is not nil.
 */
taoensso.trove.utils.assoc_some = (function taoensso$trove$utils$assoc_some(var_args){
var G__57260 = arguments.length;
switch (G__57260) {
case 3:
return taoensso.trove.utils.assoc_some.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 2:
return taoensso.trove.utils.assoc_some.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(taoensso.trove.utils.assoc_some.cljs$core$IFn$_invoke$arity$3 = (function (m,k,v){
if((!((v == null)))){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m,k,v);
} else {
return m;
}
}));

(taoensso.trove.utils.assoc_some.cljs$core$IFn$_invoke$arity$2 = (function (m,m_kvs){
return cljs.core.reduce_kv(taoensso.trove.utils.assoc_some,m,m_kvs);
}));

(taoensso.trove.utils.assoc_some.cljs$lang$maxFixedArity = 3);

taoensso.trove.utils.assoc_log_fn_meta = (function taoensso$trove$utils$assoc_log_fn_meta(log_fn,k,v){
var m = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.meta(log_fn),k,v);
return cljs.core.with_meta(log_fn,m);
});
/**
 * `:foo.bar/baz` -> "::baz", etc.
 */
taoensso.trove.utils.format_id = (function taoensso$trove$utils$format_id(ns,x){
if((x instanceof cljs.core.Keyword)){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(x),ns)){
return (""+"::"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(x)));
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x));
}
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(x));
}
});

//# sourceMappingURL=taoensso.trove.utils.js.map
