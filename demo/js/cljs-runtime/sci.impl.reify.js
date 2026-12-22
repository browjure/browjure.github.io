import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.deftype.js";
import "./sci.impl.types.js";
goog.provide('sci.impl.reify');
sci.impl.reify.reify = (function sci$impl$reify$reify(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49874 = arguments.length;
var i__5898__auto___49875 = (0);
while(true){
if((i__5898__auto___49875 < len__5897__auto___49874)){
args__5903__auto__.push((arguments[i__5898__auto___49875]));

var G__49876 = (i__5898__auto___49875 + (1));
i__5898__auto___49875 = G__49876;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.reify.reify.cljs$core$IFn$_invoke$arity$variadic = (function (form,_,args){
var map__49509 = cljs.core.group_by(cljs.core.symbol_QMARK_,args);
var map__49509__$1 = cljs.core.__destructure_map(map__49509);
var classes = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49509__$1,true);
var methods$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__49509__$1,false);
var methods_by_name = cljs.core.group_by(cljs.core.first,methods$);
var simple_meth = (function (p1__49494_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__49494_SHARP_)){
return p1__49494_SHARP_;
} else {
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(p1__49494_SHARP_));
}
});
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__49516){
var vec__49517 = p__49516;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49517,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49517,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [simple_meth(meth),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.second)),bodies)], null);
})),methods_by_name);
var methods$__$1 = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__49526){
var vec__49527 = p__49526;
var meth = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49527,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49527,(1),null);
return cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,simple_meth(meth),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies)))),null,(1),null))))));
}),methods_by_name));
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","reify*","cljs.core/reify*",1256833160,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,cljs.core.meta(form),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.vec(classes),null,(1),null)),(new cljs.core.List(null,methods$__$1,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,arities,null,(1),null))))),null,(1),null))], 0))));
}));

(sci.impl.reify.reify.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.reify.reify.cljs$lang$applyTo = (function (seq49497){
var G__49498 = cljs.core.first(seq49497);
var seq49497__$1 = cljs.core.next(seq49497);
var G__49499 = cljs.core.first(seq49497__$1);
var seq49497__$2 = cljs.core.next(seq49497__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__49498,G__49499,seq49497__$2);
}));

sci.impl.reify.reify_STAR_ = (function sci$impl$reify$reify_STAR_(_form_meta,classes,methods$,arities){
var obj = sci.impl.types.__GT_Reified(classes,methods$,cljs.core.set(classes));
var seq__49723_49886 = cljs.core.seq(classes);
var chunk__49724_49887 = null;
var count__49725_49888 = (0);
var i__49726_49889 = (0);
while(true){
if((i__49726_49889 < count__49725_49888)){
var c_49890 = chunk__49724_49887.cljs$core$IIndexed$_nth$arity$2(null,i__49726_49889);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_49890);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_49890);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_49890,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__49723_49886,chunk__49724_49887,count__49725_49888,i__49726_49889,c_49890,obj){
return (function (p__49793){
var vec__49794 = p__49793;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49794,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49794,(1),null);
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(methods$,msym);
if(cljs.core.truth_(temp__5825__auto__)){
var f = temp__5825__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [msym,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arities","arities",-1781122917),(function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(arities,msym);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m)));
}
})(),new cljs.core.Keyword(null,"impl","impl",1677848700),f], null)], null);
} else {
return null;
}
});})(seq__49723_49886,chunk__49724_49887,count__49725_49888,i__49726_49889,c_49890,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_49890)));
} else {
}


var G__49892 = seq__49723_49886;
var G__49893 = chunk__49724_49887;
var G__49894 = count__49725_49888;
var G__49895 = (i__49726_49889 + (1));
seq__49723_49886 = G__49892;
chunk__49724_49887 = G__49893;
count__49725_49888 = G__49894;
i__49726_49889 = G__49895;
continue;
} else {
var temp__5825__auto___49896 = cljs.core.seq(seq__49723_49886);
if(temp__5825__auto___49896){
var seq__49723_49897__$1 = temp__5825__auto___49896;
if(cljs.core.chunked_seq_QMARK_(seq__49723_49897__$1)){
var c__5694__auto___49898 = cljs.core.chunk_first(seq__49723_49897__$1);
var G__49899 = cljs.core.chunk_rest(seq__49723_49897__$1);
var G__49900 = c__5694__auto___49898;
var G__49901 = cljs.core.count(c__5694__auto___49898);
var G__49902 = (0);
seq__49723_49886 = G__49899;
chunk__49724_49887 = G__49900;
count__49725_49888 = G__49901;
i__49726_49889 = G__49902;
continue;
} else {
var c_49903 = cljs.core.first(seq__49723_49897__$1);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(c_49903);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(c_49903);
} else {
return and__5160__auto__;
}
})())){
sci.impl.deftype._install_native_protocol_on_BANG_(obj,c_49903,cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.keep.cljs$core$IFn$_invoke$arity$1(((function (seq__49723_49886,chunk__49724_49887,count__49725_49888,i__49726_49889,c_49903,seq__49723_49897__$1,temp__5825__auto___49896,obj){
return (function (p__49828){
var vec__49830 = p__49828;
var msym = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49830,(0),null);
var m = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__49830,(1),null);
var temp__5825__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(methods$,msym);
if(cljs.core.truth_(temp__5825__auto____$1)){
var f = temp__5825__auto____$1;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [msym,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arities","arities",-1781122917),(function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(arities,msym);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m)));
}
})(),new cljs.core.Keyword(null,"impl","impl",1677848700),f], null)], null);
} else {
return null;
}
});})(seq__49723_49886,chunk__49724_49887,count__49725_49888,i__49726_49889,c_49903,seq__49723_49897__$1,temp__5825__auto___49896,obj))
),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(c_49903)));
} else {
}


var G__49905 = cljs.core.next(seq__49723_49897__$1);
var G__49906 = null;
var G__49907 = (0);
var G__49908 = (0);
seq__49723_49886 = G__49905;
chunk__49724_49887 = G__49906;
count__49725_49888 = G__49907;
i__49726_49889 = G__49908;
continue;
}
} else {
}
}
break;
}

return obj;
});

//# sourceMappingURL=sci.impl.reify.js.map
