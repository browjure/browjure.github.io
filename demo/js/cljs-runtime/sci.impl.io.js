import "./cljs_env.js";
import "./cljs.core.js";
import "./goog.string.string.js";
import "./sci.ctx_store.js";
import "./sci.impl.copy_vars.js";
import "./sci.impl.records.js";
import "./sci.impl.utils.js";
import "./sci.impl.vars.js";
goog.provide('sci.impl.io');
/**
 * create a dynamic var with clojure.core :ns meta
 */
sci.impl.io.core_dynamic_var = (function sci$impl$io$core_dynamic_var(var_args){
var G__49261 = arguments.length;
switch (G__49261) {
case 1:
return sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1 = (function (name){
return sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$2(name,null);
}));

(sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$2 = (function (name,init_val){
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3(name,init_val,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.utils.clojure_core_ns,new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),true], null));
}));

(sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$3 = (function (name,init_val,extra_meta){
return sci.impl.utils.dynamic_var.cljs$core$IFn$_invoke$arity$3(name,init_val,cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(extra_meta,new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.utils.clojure_core_ns,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),true], 0)));
}));

(sci.impl.io.core_dynamic_var.cljs$lang$maxFixedArity = 3);

sci.impl.io.in$ = (function (){var _STAR_ctx_STAR__orig_val__49262 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__49263 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__49263);

try{var G__49264 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*in*","*in*",1130010229,null));
sci.impl.vars.unbind(G__49264);

return G__49264;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__49262);
}})();
sci.impl.io.out = (function (){var _STAR_ctx_STAR__orig_val__49265 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__49266 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__49266);

try{var G__49267 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*out*","*out*",1277591796,null));
sci.impl.vars.unbind(G__49267);

return G__49267;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__49265);
}})();
sci.impl.io.err = (function (){var _STAR_ctx_STAR__orig_val__49268 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__49269 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__49269);

try{var G__49270 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*err*","*err*",2070937226,null));
sci.impl.vars.unbind(G__49270);

return G__49270;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__49268);
}})();
sci.impl.io.print_fn = (function (){var _STAR_ctx_STAR__orig_val__49271 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__49272 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__49272);

try{var G__49273 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*print-fn*","*print-fn*",138509853,null));
sci.impl.vars.unbind(G__49273);

return G__49273;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__49271);
}})();
sci.impl.io.print_err_fn = (function (){var _STAR_ctx_STAR__orig_val__49274 = sci.ctx_store._STAR_ctx_STAR_;
var _STAR_ctx_STAR__temp_val__49275 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unrestricted","unrestricted",556818995),true], null);
(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__temp_val__49275);

try{var G__49276 = sci.impl.io.core_dynamic_var.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"*print-err-fn*","*print-err-fn*",1241679298,null));
sci.impl.vars.unbind(G__49276);

return G__49276;
}finally {(sci.ctx_store._STAR_ctx_STAR_ = _STAR_ctx_STAR__orig_val__49274);
}})();
sci.impl.io.print_meta = sci.lang.__GT_Var(cljs.core._STAR_print_meta_STAR_,new cljs.core.Symbol(null,"*print-meta*","*print-meta*",-919406644,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-meta*","*print-meta*",-919406644,null),"cljs/core.cljs",3,true,true,134,new cljs.core.Symbol(null,"any","any",-948528346,null),"If set to logical true, when printing an object, its metadata will also\n  be printed in a form that can be read back by the reader.\n\n  Defaults to false."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_length = sci.lang.__GT_Var(cljs.core._STAR_print_length_STAR_,new cljs.core.Symbol(null,"*print-length*","*print-length*",-687693654,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-length*","*print-length*",-687693654,null),"cljs/core.cljs",3,true,true,162,new cljs.core.Symbol(null,"any","any",-948528346,null),"*print-length* controls how many items of each collection the\n  printer will print. If it is bound to logical false, there is no\n  limit. Otherwise, it must be bound to an integer indicating the maximum\n  number of items of each collection to print. If a collection contains\n  more items, the printer will print items up to the limit followed by\n  '...' to represent the remaining items. The root binding is nil\n  indicating no limit."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_level = sci.lang.__GT_Var(cljs.core._STAR_print_level_STAR_,new cljs.core.Symbol(null,"*print-level*","*print-level*",-634488505,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-level*","*print-level*",-634488505,null),"cljs/core.cljs",3,true,true,175,new cljs.core.Symbol(null,"any","any",-948528346,null),"*print-level* controls how many levels deep the printer will\n  print nested objects. If it is bound to logical false, there is no\n  limit. Otherwise, it must be bound to an integer indicating the maximum\n  level to print. Each argument to print is at level 0; if an argument is a\n  collection, its items are at level 1; and so on. If an object is a\n  collection and is at a level greater than or equal to the value bound to\n  *print-level*, the printer prints '#' to represent it. The root binding\n  is nil indicating no limit."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_namespace_maps = sci.lang.__GT_Var(true,new cljs.core.Symbol(null,"*print-namespace-maps*","*print-namespace-maps*",-1759108415,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-namespace-maps*","*print-namespace-maps*",-1759108415,null),"cljs/core.cljs",3,true,true,150,new cljs.core.Symbol(null,"any","any",-948528346,null),"*print-namespace-maps* controls whether the printer will print\n  namespace map literal syntax.\n\n  Defaults to false, but the REPL binds it to true."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.flush_on_newline = sci.lang.__GT_Var(cljs.core._STAR_flush_on_newline_STAR_,new cljs.core.Symbol(null,"*flush-on-newline*","*flush-on-newline*",-737526501,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*flush-on-newline*","*flush-on-newline*",-737526501,null),"cljs/core.cljs",3,true,true,111,new cljs.core.Symbol(null,"any","any",-948528346,null),"When set to true, output will be flushed whenever a newline is printed.\n\n  Defaults to true."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_readably = sci.lang.__GT_Var(cljs.core._STAR_print_readably_STAR_,new cljs.core.Symbol(null,"*print-readably*","*print-readably*",-761361221,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-readably*","*print-readably*",-761361221,null),"cljs/core.cljs",3,true,true,126,new cljs.core.Symbol(null,"any","any",-948528346,null),"When set to logical false, strings and characters will be printed with\n  non-alphanumeric characters converted to the appropriate escape sequences.\n\n  Defaults to true"]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_dup_var = sci.lang.__GT_Var(cljs.core._STAR_print_dup_STAR_,new cljs.core.Symbol(null,"*print-dup*","*print-dup*",103854877,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-dup*","*print-dup*",103854877,null),"cljs/core.cljs",3,true,true,142,new cljs.core.Symbol(null,"any","any",-948528346,null),"When set to logical true, objects will be printed in a way that preserves\n  their type when read in later.\n\n  Defaults to false."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.print_newline = sci.lang.__GT_Var(cljs.core._STAR_print_newline_STAR_,new cljs.core.Symbol(null,"*print-newline*","*print-newline*",1478078956,null),cljs.core.PersistentHashMap.fromArrays([new cljs.core.Keyword(null,"ns","ns",441598760),new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Keyword(null,"file","file",-1269645878),new cljs.core.Keyword(null,"column","column",2078222095),new cljs.core.Keyword("sci","built-in","sci/built-in",1244659599),new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"line","line",212345235),new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Keyword(null,"doc","doc",1913296891)],[sci.impl.utils.clojure_core_ns,new cljs.core.Symbol(null,"*print-newline*","*print-newline*",1478078956,null),"cljs/core.cljs",3,true,true,118,new cljs.core.Symbol(null,"any","any",-948528346,null),"When set to logical false will drop newlines from printing calls.\n  This is to work around the implicit newlines emitted by standard JavaScript\n  console objects."]),false,null,null,sci.impl.utils.clojure_core_ns);
sci.impl.io.string_print = (function sci$impl$io$string_print(x){
var _STAR_print_fn_STAR__orig_val__49290 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_fn_STAR__temp_val__49291 = cljs.core.deref(sci.impl.io.print_fn);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__49291);

try{return cljs.core.string_print(x);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__49290);
}});
sci.impl.io.pr = (function sci$impl$io$pr(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49913 = arguments.length;
var i__5898__auto___49914 = (0);
while(true){
if((i__5898__auto___49914 < len__5897__auto___49913)){
args__5903__auto__.push((arguments[i__5898__auto___49914]));

var G__49915 = (i__5898__auto___49914 + (1));
i__5898__auto___49914 = G__49915;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.pr.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.pr.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__49706 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__49707 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__49708 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__49709 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__49710 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__49711 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__49712 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__49713 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__49714 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__49715 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__49716 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__49717 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__49718 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__49719 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__49720 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__49721 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__49714);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__49715);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__49716);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__49717);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__49718);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__49719);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__49720);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__49721);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.pr,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__49713);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__49712);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__49711);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__49710);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__49709);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__49708);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__49707);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__49706);
}}));

(sci.impl.io.pr.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.pr.cljs$lang$applyTo = (function (seq49292){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49292));
}));

sci.impl.io.flush = (function sci$impl$io$flush(){
return null;
});
sci.impl.io.newline = (function sci$impl$io$newline(){
var _STAR_print_fn_STAR__orig_val__49738 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_fn_STAR__temp_val__49739 = cljs.core.deref(sci.impl.io.print_fn);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__49739);

try{return cljs.core.newline.cljs$core$IFn$_invoke$arity$0();
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__49738);
}});
/**
 * pr to a string, returning it
 */
sci.impl.io.pr_str = (function sci$impl$io$pr_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49918 = arguments.length;
var i__5898__auto___49919 = (0);
while(true){
if((i__5898__auto___49919 < len__5897__auto___49918)){
args__5903__auto__.push((arguments[i__5898__auto___49919]));

var G__49920 = (i__5898__auto___49919 + (1));
i__5898__auto___49919 = G__49920;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.pr_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.pr_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__49741 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__49742 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__49743 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__49744 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__49745 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__49746 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__49747 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__49748 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__49749 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__49750 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__49751 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__49752 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__49753 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__49754 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__49748);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__49749);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__49750);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__49751);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__49752);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__49753);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__49754);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.pr_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__49747);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__49746);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__49745);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__49744);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__49743);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__49742);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__49741);
}}));

(sci.impl.io.pr_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.pr_str.cljs$lang$applyTo = (function (seq49740){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49740));
}));

sci.impl.io.prn = (function sci$impl$io$prn(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49925 = arguments.length;
var i__5898__auto___49926 = (0);
while(true){
if((i__5898__auto___49926 < len__5897__auto___49925)){
args__5903__auto__.push((arguments[i__5898__auto___49926]));

var G__49927 = (i__5898__auto___49926 + (1));
i__5898__auto___49926 = G__49927;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.prn.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.prn.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__49757 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__49758 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__49759 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__49760 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__49761 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__49762 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__49763 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__49764 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__49766 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__49767 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__49768 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__49769 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__49770 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__49771 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__49772 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__49773 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__49766);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__49767);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__49768);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__49769);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__49770);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__49771);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__49772);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__49773);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.prn,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__49764);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__49763);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__49762);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__49761);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__49760);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__49759);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__49758);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__49757);
}}));

(sci.impl.io.prn.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.prn.cljs$lang$applyTo = (function (seq49755){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49755));
}));

/**
 * prn to a string, returning it
 */
sci.impl.io.prn_str = (function sci$impl$io$prn_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49930 = arguments.length;
var i__5898__auto___49932 = (0);
while(true){
if((i__5898__auto___49932 < len__5897__auto___49930)){
args__5903__auto__.push((arguments[i__5898__auto___49932]));

var G__49933 = (i__5898__auto___49932 + (1));
i__5898__auto___49932 = G__49933;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.prn_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.prn_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__49779 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__49780 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__49781 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__49782 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__49783 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__49784 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__49785 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__49786 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__49787 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__49788 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__49789 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__49790 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__49791 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__49792 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__49786);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__49787);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__49788);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__49789);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__49790);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__49791);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__49792);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.prn_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__49785);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__49784);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__49783);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__49782);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__49781);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__49780);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__49779);
}}));

(sci.impl.io.prn_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.prn_str.cljs$lang$applyTo = (function (seq49778){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49778));
}));

sci.impl.io.print = (function sci$impl$io$print(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49941 = arguments.length;
var i__5898__auto___49942 = (0);
while(true){
if((i__5898__auto___49942 < len__5897__auto___49941)){
args__5903__auto__.push((arguments[i__5898__auto___49942]));

var G__50215 = (i__5898__auto___49942 + (1));
i__5898__auto___49942 = G__50215;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.print.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.print.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__49798 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__49799 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__49800 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__49801 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__49802 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__49803 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__49804 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__49805 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__49806 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__49807 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_namespace_maps_STAR__temp_val__49808 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__49809 = null;
var _STAR_print_newline_STAR__temp_val__49810 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__49811 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__49805);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__49806);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__49807);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__49808);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__49809);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__49810);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__49811);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.print,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__49804);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__49803);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__49802);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__49801);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__49800);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__49799);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__49798);
}}));

(sci.impl.io.print.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.print.cljs$lang$applyTo = (function (seq49797){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49797));
}));

/**
 * print to a string, returning it
 */
sci.impl.io.print_str = (function sci$impl$io$print_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___50226 = arguments.length;
var i__5898__auto___50227 = (0);
while(true){
if((i__5898__auto___50227 < len__5897__auto___50226)){
args__5903__auto__.push((arguments[i__5898__auto___50227]));

var G__50228 = (i__5898__auto___50227 + (1));
i__5898__auto___50227 = G__50228;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.print_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.print_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__49813 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__49814 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__49815 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__49816 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__49817 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__49818 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__49819 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__49820 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__49821 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__49822 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__49823 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__49824 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__49825 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__49826 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__49820);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__49821);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__49822);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__49823);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__49824);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__49825);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__49826);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.print_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__49819);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__49818);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__49817);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__49816);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__49815);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__49814);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__49813);
}}));

(sci.impl.io.print_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.print_str.cljs$lang$applyTo = (function (seq49812){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49812));
}));

sci.impl.io.println = (function sci$impl$io$println(var_args){
var args__5903__auto__ = [];
var len__5897__auto___50291 = arguments.length;
var i__5898__auto___50292 = (0);
while(true){
if((i__5898__auto___50292 < len__5897__auto___50291)){
args__5903__auto__.push((arguments[i__5898__auto___50292]));

var G__50293 = (i__5898__auto___50292 + (1));
i__5898__auto___50292 = G__50293;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.println.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.println.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_fn_STAR__orig_val__49834 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_length_STAR__orig_val__49835 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__49836 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__49837 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__49838 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__49839 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__49840 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__49841 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_fn_STAR__temp_val__49842 = cljs.core.deref(sci.impl.io.print_fn);
var _STAR_print_length_STAR__temp_val__49843 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__49844 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__49845 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__49846 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__49847 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__49848 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__49849 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__49842);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__49843);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__49844);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__49845);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__49846);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__49847);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__49848);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__49849);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.println,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__49841);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__49840);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__49839);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__49838);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__49837);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__49836);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__49835);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__49834);
}}));

(sci.impl.io.println.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.println.cljs$lang$applyTo = (function (seq49827){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49827));
}));

/**
 * println to a string, returning it
 */
sci.impl.io.println_str = (function sci$impl$io$println_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___50308 = arguments.length;
var i__5898__auto___50310 = (0);
while(true){
if((i__5898__auto___50310 < len__5897__auto___50308)){
args__5903__auto__.push((arguments[i__5898__auto___50310]));

var G__50312 = (i__5898__auto___50310 + (1));
i__5898__auto___50310 = G__50312;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sci.impl.io.println_str.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sci.impl.io.println_str.cljs$core$IFn$_invoke$arity$variadic = (function (objs){
var _STAR_print_length_STAR__orig_val__49854 = cljs.core._STAR_print_length_STAR_;
var _STAR_print_level_STAR__orig_val__49855 = cljs.core._STAR_print_level_STAR_;
var _STAR_print_meta_STAR__orig_val__49856 = cljs.core._STAR_print_meta_STAR_;
var _STAR_print_namespace_maps_STAR__orig_val__49857 = cljs.core._STAR_print_namespace_maps_STAR_;
var _STAR_print_readably_STAR__orig_val__49858 = cljs.core._STAR_print_readably_STAR_;
var _STAR_print_newline_STAR__orig_val__49859 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_dup_STAR__orig_val__49860 = cljs.core._STAR_print_dup_STAR_;
var _STAR_print_length_STAR__temp_val__49861 = cljs.core.deref(sci.impl.io.print_length);
var _STAR_print_level_STAR__temp_val__49862 = cljs.core.deref(sci.impl.io.print_level);
var _STAR_print_meta_STAR__temp_val__49863 = cljs.core.deref(sci.impl.io.print_meta);
var _STAR_print_namespace_maps_STAR__temp_val__49864 = cljs.core.deref(sci.impl.io.print_namespace_maps);
var _STAR_print_readably_STAR__temp_val__49865 = cljs.core.deref(sci.impl.io.print_readably);
var _STAR_print_newline_STAR__temp_val__49866 = cljs.core.deref(sci.impl.io.print_newline);
var _STAR_print_dup_STAR__temp_val__49867 = cljs.core.deref(sci.impl.io.print_dup_var);
(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__temp_val__49861);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__temp_val__49862);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__temp_val__49863);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__temp_val__49864);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__temp_val__49865);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__49866);

(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__temp_val__49867);

try{return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.println_str,objs);
}finally {(cljs.core._STAR_print_dup_STAR_ = _STAR_print_dup_STAR__orig_val__49860);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__49859);

(cljs.core._STAR_print_readably_STAR_ = _STAR_print_readably_STAR__orig_val__49858);

(cljs.core._STAR_print_namespace_maps_STAR_ = _STAR_print_namespace_maps_STAR__orig_val__49857);

(cljs.core._STAR_print_meta_STAR_ = _STAR_print_meta_STAR__orig_val__49856);

(cljs.core._STAR_print_level_STAR_ = _STAR_print_level_STAR__orig_val__49855);

(cljs.core._STAR_print_length_STAR_ = _STAR_print_length_STAR__orig_val__49854);
}}));

(sci.impl.io.println_str.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sci.impl.io.println_str.cljs$lang$applyTo = (function (seq49852){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq49852));
}));

sci.impl.io.with_out_str = (function sci$impl$io$with_out_str(var_args){
var args__5903__auto__ = [];
var len__5897__auto___50331 = arguments.length;
var i__5898__auto___50334 = (0);
while(true){
if((i__5898__auto___50334 < len__5897__auto___50331)){
args__5903__auto__.push((arguments[i__5898__auto___50334]));

var G__50335 = (i__5898__auto___50334 + (1));
i__5898__auto___50334 = G__50335;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.io.with_out_str.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.io.with_out_str.cljs$core$IFn$_invoke$arity$variadic = (function (_,___$1,body){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"s__49878__auto__","s__49878__auto__",1885523487,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"new","new",-444906321,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"goog.string.StringBuffer","goog.string.StringBuffer",-1220229842,null),null,(1),null))))),null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","binding","cljs.core/binding",2050379843,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","*print-newline*","cljs.core/*print-newline*",6231625,null),null,(1),null)),(new cljs.core.List(null,true,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","*print-fn*","cljs.core/*print-fn*",1342365176,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,new cljs.core.Symbol(null,"x__49879__auto__","x__49879__auto__",786354952,null),null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,".",".",1975675962,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"s__49878__auto__","s__49878__auto__",1885523487,null),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,sci.impl.utils.allowed_append,null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"x__49879__auto__","x__49879__auto__",786354952,null),null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body,(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","str","cljs.core/str",-1971828991,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol(null,"s__49878__auto__","s__49878__auto__",1885523487,null),null,(1),null))))),null,(1),null))], 0)))),null,(1),null))], 0))));
}));

(sci.impl.io.with_out_str.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.io.with_out_str.cljs$lang$applyTo = (function (seq49880){
var G__49881 = cljs.core.first(seq49880);
var seq49880__$1 = cljs.core.next(seq49880);
var G__49882 = cljs.core.first(seq49880__$1);
var seq49880__$2 = cljs.core.next(seq49880__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49881,G__49882,seq49880__$2);
}));


//# sourceMappingURL=sci.impl.io.js.map
