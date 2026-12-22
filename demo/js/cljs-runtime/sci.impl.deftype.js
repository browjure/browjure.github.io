import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.ctx_store.js";
import "./sci.impl.types.js";
import "./sci.impl.utils.js";
import "./sci.impl.vars.js";
import "./sci.lang.js";
goog.provide('sci.impl.deftype');
/**
 * Returns protocol-impls with each method impl moved to the first protocol in the same namespace with a method of that name.
 */
sci.impl.deftype.merge_shared_methods = (function sci$impl$deftype$merge_shared_methods(ctx,protocol_impls){
var protocol_ns = (function (protocol_name){
var p = (function (){var G__48589 = ctx;
var G__48590 = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx);
var G__48591 = protocol_name;
var fexpr__48588 = cljs.core.deref(sci.impl.utils.eval_resolve_state);
return (fexpr__48588.cljs$core$IFn$_invoke$arity$3 ? fexpr__48588.cljs$core$IFn$_invoke$arity$3(G__48589,G__48590,G__48591) : fexpr__48588.call(null,G__48589,G__48590,G__48591));
})();
var p__$1 = ((sci.impl.utils.var_QMARK_(p))?cljs.core.deref(p):p);
if(((cljs.core.map_QMARK_(p__$1)) && (cljs.core.not(new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(p__$1))))){
return new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(p__$1);
} else {
return null;
}
});
return new cljs.core.Keyword(null,"groups","groups",-136896102).cljs$core$IFn$_invoke$arity$1(cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__48596,p__48597){
var map__48598 = p__48596;
var map__48598__$1 = cljs.core.__destructure_map(map__48598);
var groups = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__48598__$1,new cljs.core.Keyword(null,"groups","groups",-136896102));
var owner = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__48598__$1,new cljs.core.Keyword(null,"owner","owner",-392611939));
var vec__48599 = p__48597;
var seq__48600 = cljs.core.seq(vec__48599);
var first__48601 = cljs.core.first(seq__48600);
var seq__48600__$1 = cljs.core.next(seq__48600);
var protocol_name = first__48601;
var impls = seq__48600__$1;
var pns = protocol_ns(protocol_name);
var idx = cljs.core.count(groups);
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,impl){
var k = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [pns,cljs.core.first(impl)], null);
var target = (cljs.core.truth_(pns)?cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"owner","owner",-392611939).cljs$core$IFn$_invoke$arity$1(acc),k):null);
if(cljs.core.truth_(target)){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(acc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"groups","groups",-136896102),target], null),cljs.core.conj,impl);
} else {
var G__48602 = cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(acc,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"groups","groups",-136896102),idx], null),cljs.core.conj,impl);
if(cljs.core.truth_(pns)){
return cljs.core.assoc_in(G__48602,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"owner","owner",-392611939),k], null),idx);
} else {
return G__48602;
}
}
}),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"groups","groups",-136896102),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(groups,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [protocol_name], null)),new cljs.core.Keyword(null,"owner","owner",-392611939),owner], null),impls);
}),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"groups","groups",-136896102),cljs.core.PersistentVector.EMPTY,new cljs.core.Keyword(null,"owner","owner",-392611939),cljs.core.PersistentArrayMap.EMPTY], null),protocol_impls));
});
sci.impl.deftype.hex_hash = (function sci$impl$deftype$hex_hash(this$){
return cljs.core.hash(this$).toString((16));
});
if((typeof sci !== 'undefined') && (typeof sci.impl !== 'undefined') && (typeof sci.impl.deftype !== 'undefined') && (typeof sci.impl.deftype.to_string !== 'undefined')){
} else {
sci.impl.deftype.to_string = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__48609 = cljs.core.get_global_hierarchy;
return (fexpr__48609.cljs$core$IFn$_invoke$arity$0 ? fexpr__48609.cljs$core$IFn$_invoke$arity$0() : fexpr__48609.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("sci.impl.deftype","to-string"),sci.impl.types.type_impl,new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}

sci.impl.deftype.to_string.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (this$){
var t = sci.impl.types.type_impl(this$);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(t)+"@"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.deftype.hex_hash(this$)));
}));
sci.impl.deftype.clojure_str = (function sci$impl$deftype$clojure_str(v){
var n = sci.impl.types.type_impl(v);
return (""+"#object["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(n)+" 0x"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.deftype.hex_hash(v))+" \""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.deftype.to_string.cljs$core$IFn$_invoke$arity$1(v))+"\"]");
});

/**
 * @interface
 */
sci.impl.deftype.SciPrintMethod = function(){};

var sci$impl$deftype$SciPrintMethod$_sci_print_method$dyn_48991 = (function (x,w){
var x__5519__auto__ = (((x == null))?null:x);
var m__5520__auto__ = (sci.impl.deftype._sci_print_method[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(x,w) : m__5520__auto__.call(null,x,w));
} else {
var m__5518__auto__ = (sci.impl.deftype._sci_print_method["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(x,w) : m__5518__auto__.call(null,x,w));
} else {
throw cljs.core.missing_protocol("SciPrintMethod.-sci-print-method",x);
}
}
});
sci.impl.deftype._sci_print_method = (function sci$impl$deftype$_sci_print_method(x,w){
if((((!((x == null)))) && ((!((x.sci$impl$deftype$SciPrintMethod$_sci_print_method$arity$2 == null)))))){
return x.sci$impl$deftype$SciPrintMethod$_sci_print_method$arity$2(x,w);
} else {
return sci$impl$deftype$SciPrintMethod$_sci_print_method$dyn_48991(x,w);
}
});


/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {sci.impl.types.ICustomType}
 * @implements {sci.impl.types.SciTypeInstance}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {sci.impl.types.IBox}
*/
sci.impl.deftype.SciType = (function (rec_name,type,type_meta,ext_map){
this.rec_name = rec_name;
this.type = type;
this.type_meta = type_meta;
this.ext_map = ext_map;
this.cljs$lang$protocol_mask$partition0$ = 2147483649;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(sci.impl.deftype.SciType.prototype.toString = (function (){
var self__ = this;
var this$ = this;
return sci.impl.deftype.to_string.cljs$core$IFn$_invoke$arity$1(this$);
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$SciTypeInstance$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.deftype.SciType.prototype.sci$impl$types$SciTypeInstance$_get_type$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.type;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$SciTypeInstance$_mutate$arity$3 = (function (_,k,v){
var self__ = this;
var ___$1 = this;
(self__.ext_map = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.ext_map,k,v));

return v;
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this$,w,opts){
var self__ = this;
var this$__$1 = this;
return sci.impl.types.sci_pr_writer.cljs$core$IFn$_invoke$arity$3(this$__$1,w,opts);
}));

(sci.impl.deftype.SciType.prototype.call = (function (unused__23375__auto__){
var self__ = this;
var self__ = this;
var G__48621 = (arguments.length - (1));
switch (G__48621) {
case (0):
return self__.cljs$core$IFn$_invoke$arity$0();

break;
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
case (2):
return self__.cljs$core$IFn$_invoke$arity$2((arguments[(1)]),(arguments[(2)]));

break;
case (3):
return self__.cljs$core$IFn$_invoke$arity$3((arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case (4):
return self__.cljs$core$IFn$_invoke$arity$4((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case (5):
return self__.cljs$core$IFn$_invoke$arity$5((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
case (6):
return self__.cljs$core$IFn$_invoke$arity$6((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]));

break;
case (7):
return self__.cljs$core$IFn$_invoke$arity$7((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]));

break;
case (8):
return self__.cljs$core$IFn$_invoke$arity$8((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]));

break;
case (9):
return self__.cljs$core$IFn$_invoke$arity$9((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]));

break;
case (10):
return self__.cljs$core$IFn$_invoke$arity$10((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]));

break;
case (11):
return self__.cljs$core$IFn$_invoke$arity$11((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]));

break;
case (12):
return self__.cljs$core$IFn$_invoke$arity$12((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]));

break;
case (13):
return self__.cljs$core$IFn$_invoke$arity$13((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]));

break;
case (14):
return self__.cljs$core$IFn$_invoke$arity$14((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]));

break;
case (15):
return self__.cljs$core$IFn$_invoke$arity$15((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]));

break;
case (16):
return self__.cljs$core$IFn$_invoke$arity$16((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]));

break;
case (17):
return self__.cljs$core$IFn$_invoke$arity$17((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]));

break;
case (18):
return self__.cljs$core$IFn$_invoke$arity$18((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]));

break;
case (19):
return self__.cljs$core$IFn$_invoke$arity$19((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]),(arguments[(19)]));

break;
case (20):
return self__.cljs$core$IFn$_invoke$arity$20((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]),(arguments[(19)]),(arguments[(20)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(sci.impl.deftype.SciType.prototype.apply = (function (self__,args48620){
var self__ = this;
var self____$1 = this;
var args__23376__auto__ = cljs.core.aclone(args48620);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__23376__auto__.length > (20)))?(function (){var G__48639 = args__23376__auto__.slice((0),(20));
G__48639.push(args__23376__auto__.slice((20)));

return G__48639;
})():args__23376__auto__)));
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$0 = (function (){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$1(this$);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$1 = (function (a){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$2(this$,a);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$2 = (function (a,b){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$3(this$,a,b);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$3 = (function (a,b,c){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$4(this$,a,b,c);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$4 = (function (a,b,c,d){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$5(this$,a,b,c,d);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$5 = (function (a,b,c,d,e){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$6(this$,a,b,c,d,e);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$6 = (function (a,b,c,d,e,f){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$7(this$,a,b,c,d,e,f);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$7 = (function (a,b,c,d,e,f,g){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$8(this$,a,b,c,d,e,f,g);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$8 = (function (a,b,c,d,e,f,g,h){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$9(this$,a,b,c,d,e,f,g,h);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$9 = (function (a,b,c,d,e,f,g,h,i){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$10(this$,a,b,c,d,e,f,g,h,i);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$10 = (function (a,b,c,d,e,f,g,h,i,j){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$11(this$,a,b,c,d,e,f,g,h,i,j);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$11 = (function (a,b,c,d,e,f,g,h,i,j,k){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$12(this$,a,b,c,d,e,f,g,h,i,j,k);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$12 = (function (a,b,c,d,e,f,g,h,i,j,k,l){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$13(this$,a,b,c,d,e,f,g,h,i,j,k,l);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$13 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$14(this$,a,b,c,d,e,f,g,h,i,j,k,l,m);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$14 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$15(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$15 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$16(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$16 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$17(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$17 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$18(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$18 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$19(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$19 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$20(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s);
}));

(sci.impl.deftype.SciType.prototype.cljs$core$IFn$_invoke$arity$20 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){
var self__ = this;
var this$ = this;
return sci.impl.types.sci_invoke.cljs$core$IFn$_invoke$arity$21(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s, new cljs.core.IndexedSeq([t],0,null));
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$IBox$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.deftype.SciType.prototype.sci$impl$types$IBox$getVal$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ext_map;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$getMethods$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$getInterfaces$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$getProtocols$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(sci.impl.deftype.SciType.prototype.sci$impl$types$ICustomType$getFields$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ext_map;
}));

(sci.impl.deftype.SciType.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"rec-name","rec-name",407587896,null),new cljs.core.Symbol(null,"type","type",-1480165421,null),new cljs.core.Symbol(null,"type-meta","type-meta",73475445,null),cljs.core.with_meta(new cljs.core.Symbol(null,"ext-map","ext-map",-1560591553,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"mutable","mutable",875778266),true], null))], null);
}));

(sci.impl.deftype.SciType.cljs$lang$type = true);

(sci.impl.deftype.SciType.cljs$lang$ctorStr = "sci.impl.deftype/SciType");

(sci.impl.deftype.SciType.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"sci.impl.deftype/SciType");
}));

/**
 * Positional factory function for sci.impl.deftype/SciType.
 */
sci.impl.deftype.__GT_SciType = (function sci$impl$deftype$__GT_SciType(rec_name,type,type_meta,ext_map){
return (new sci.impl.deftype.SciType(rec_name,type,type_meta,ext_map));
});

/**
 * Fresh prototype chaining to base-class's (SciType or SciRecord), so
 *   native protocol methods can be installed per sci type without affecting
 *   other sci types.
 */
sci.impl.deftype.new_js_prototype = (function sci$impl$deftype$new_js_prototype(var_args){
var G__48665 = arguments.length;
switch (G__48665) {
case 0:
return sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$0 = (function (){
return sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$1(sci.impl.deftype.SciType);
}));

(sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$1 = (function (base_class){
return Object.create(base_class.prototype);
}));

(sci.impl.deftype.new_js_prototype.cljs$lang$maxFixedArity = 1);

/**
 * Installs a JS accessor on the type's prototype for each field, so
 *   host-style interop on instances resolves fields like compiled CLJS:
 *   (.-field x) reads the field and, on deftypes, (set! (.-field x) v)
 *   mutates it. A field shadows inherited members like toString when it
 *   shares the name. One-time cost per type definition; instance
 *   construction and host-object interop are unaffected.
 */
sci.impl.deftype._install_field_accessors_BANG_ = (function sci$impl$deftype$_install_field_accessors_BANG_(proto,fields,record_QMARK_){
var seq__48669 = cljs.core.seq(fields);
var chunk__48670 = null;
var count__48671 = (0);
var i__48672 = (0);
while(true){
if((i__48672 < count__48671)){
var field = chunk__48670.cljs$core$IIndexed$_nth$arity$2(null,i__48672);
Object.defineProperty(proto,sci.impl.utils.munge_str((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(field))),(cljs.core.truth_(record_QMARK_)?(function (){var k = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(field);
return ({"get": ((function (seq__48669,chunk__48670,count__48671,i__48672,k,field){
return (function (){
var self = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(self,k);
});})(seq__48669,chunk__48670,count__48671,i__48672,k,field))
, "configurable": true});
})():({"get": ((function (seq__48669,chunk__48670,count__48671,i__48672,field){
return (function (){
var self = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(sci.impl.types.getVal(self),field);
});})(seq__48669,chunk__48670,count__48671,i__48672,field))
, "set": ((function (seq__48669,chunk__48670,count__48671,i__48672,field){
return (function (v){
var self = this;
return sci.impl.types._mutate(self,field,v);
});})(seq__48669,chunk__48670,count__48671,i__48672,field))
, "configurable": true})));


var G__49010 = seq__48669;
var G__49011 = chunk__48670;
var G__49012 = count__48671;
var G__49013 = (i__48672 + (1));
seq__48669 = G__49010;
chunk__48670 = G__49011;
count__48671 = G__49012;
i__48672 = G__49013;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__48669);
if(temp__5825__auto__){
var seq__48669__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__48669__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__48669__$1);
var G__49014 = cljs.core.chunk_rest(seq__48669__$1);
var G__49015 = c__5694__auto__;
var G__49016 = cljs.core.count(c__5694__auto__);
var G__49017 = (0);
seq__48669 = G__49014;
chunk__48670 = G__49015;
count__48671 = G__49016;
i__48672 = G__49017;
continue;
} else {
var field = cljs.core.first(seq__48669__$1);
Object.defineProperty(proto,sci.impl.utils.munge_str((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(field))),(cljs.core.truth_(record_QMARK_)?(function (){var k = cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(field);
return ({"get": ((function (seq__48669,chunk__48670,count__48671,i__48672,k,field,seq__48669__$1,temp__5825__auto__){
return (function (){
var self = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(self,k);
});})(seq__48669,chunk__48670,count__48671,i__48672,k,field,seq__48669__$1,temp__5825__auto__))
, "configurable": true});
})():({"get": ((function (seq__48669,chunk__48670,count__48671,i__48672,field,seq__48669__$1,temp__5825__auto__){
return (function (){
var self = this;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(sci.impl.types.getVal(self),field);
});})(seq__48669,chunk__48670,count__48671,i__48672,field,seq__48669__$1,temp__5825__auto__))
, "set": ((function (seq__48669,chunk__48670,count__48671,i__48672,field,seq__48669__$1,temp__5825__auto__){
return (function (v){
var self = this;
return sci.impl.types._mutate(self,field,v);
});})(seq__48669,chunk__48670,count__48671,i__48672,field,seq__48669__$1,temp__5825__auto__))
, "configurable": true})));


var G__49018 = cljs.core.next(seq__48669__$1);
var G__49019 = null;
var G__49020 = (0);
var G__49021 = (0);
seq__48669 = G__49018;
chunk__48670 = G__49019;
count__48671 = G__49020;
i__48672 = G__49021;
continue;
}
} else {
return null;
}
}
break;
}
});
sci.impl.deftype.ensure_js_prototype = (function sci$impl$deftype$ensure_js_prototype(t){
var data = sci.impl.types.getVal(t);
var or__5162__auto__ = new cljs.core.Keyword("sci.impl","js-prototype","sci.impl/js-prototype",-1642231402).cljs$core$IFn$_invoke$arity$1(data);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var proto = sci.impl.deftype.new_js_prototype.cljs$core$IFn$_invoke$arity$0();
sci.impl.types.setVal(t,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(data,new cljs.core.Keyword("sci.impl","js-prototype","sci.impl/js-prototype",-1642231402),proto));

return proto;
}
});
/**
 * Adapts a sci fn to the CLJS protocol slot calling convention: the
 *   receiver comes in as JS `this` while the first positional argument may be
 *   null (`o.slot(null, k)` for ^not-native invokes).
 */
sci.impl.deftype.with_js_this = (function sci$impl$deftype$with_js_this(arity,impl){
var G__48694 = arity;
switch (G__48694) {
case (1):
return (function (_){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$1 ? impl.cljs$core$IFn$_invoke$arity$1(self) : impl.call(null,self));
});

break;
case (2):
return (function (_,a){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$2 ? impl.cljs$core$IFn$_invoke$arity$2(self,a) : impl.call(null,self,a));
});

break;
case (3):
return (function (_,a,b){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$3 ? impl.cljs$core$IFn$_invoke$arity$3(self,a,b) : impl.call(null,self,a,b));
});

break;
case (4):
return (function (_,a,b,c){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$4 ? impl.cljs$core$IFn$_invoke$arity$4(self,a,b,c) : impl.call(null,self,a,b,c));
});

break;
case (5):
return (function (_,a,b,c,d){
var self = this;
return (impl.cljs$core$IFn$_invoke$arity$5 ? impl.cljs$core$IFn$_invoke$arity$5(self,a,b,c,d) : impl.call(null,self,a,b,c,d));
});

break;
default:
return (function() { 
var G__49025__delegate = function (args){
var self = this;
return cljs.core.apply.cljs$core$IFn$_invoke$arity$3(impl,self,cljs.core.rest(args));
};
var G__49025 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__49026__i = 0, G__49026__a = new Array(arguments.length -  0);
while (G__49026__i < G__49026__a.length) {G__49026__a[G__49026__i] = arguments[G__49026__i + 0]; ++G__49026__i;}
  args = new cljs.core.IndexedSeq(G__49026__a,0,null);
} 
return G__49025__delegate.call(this,args);};
G__49025.cljs$lang$maxFixedArity = 0;
G__49025.cljs$lang$applyTo = (function (arglist__49027){
var args = cljs.core.seq(arglist__49027);
return G__49025__delegate(args);
});
G__49025.cljs$core$IFn$_invoke$arity$variadic = G__49025__delegate;
return G__49025;
})()
;

}
});
/**
 * Installs method impls for a native CLJS protocol (entry created with
 *   sci.core/copy-var on a protocol) on JS object `obj`: a per-type prototype
 *   for deftype, a single instance for reify.
 */
sci.impl.deftype._install_native_protocol_on_BANG_ = (function sci$impl$deftype$_install_native_protocol_on_BANG_(obj,proto_map,impls){
var native_methods = new cljs.core.Keyword(null,"native-methods","native-methods",-280481425).cljs$core$IFn$_invoke$arity$1(proto_map);
var fexpr__48698_49028 = new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(proto_map);
(fexpr__48698_49028.cljs$core$IFn$_invoke$arity$1 ? fexpr__48698_49028.cljs$core$IFn$_invoke$arity$1(obj) : fexpr__48698_49028.call(null,obj));

var seq__48700_49029 = cljs.core.seq(impls);
var chunk__48701_49030 = null;
var count__48702_49031 = (0);
var i__48703_49032 = (0);
while(true){
if((i__48703_49032 < count__48702_49031)){
var vec__48749_49033 = chunk__48701_49030.cljs$core$IIndexed$_nth$arity$2(null,i__48703_49032);
var msym_49034 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48749_49033,(0),null);
var map__48752_49035 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48749_49033,(1),null);
var map__48752_49036__$1 = cljs.core.__destructure_map(map__48752_49035);
var arities_49037 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__48752_49036__$1,new cljs.core.Keyword(null,"arities","arities",-1781122917));
var impl_49038 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__48752_49036__$1,new cljs.core.Keyword(null,"impl","impl",1677848700));
var m_49040 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(native_methods,msym_49034);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_49034)+" not found on protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var seq__48753_49042 = cljs.core.seq(arities_49037);
var chunk__48754_49043 = null;
var count__48755_49044 = (0);
var i__48756_49045 = (0);
while(true){
if((i__48756_49045 < count__48755_49044)){
var arity_49046 = chunk__48754_49043.cljs$core$IIndexed$_nth$arity$2(null,i__48756_49045);
var setter_49047 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m_49040),arity_49046);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Invalid arity "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_49046)+" for method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_49034)+" of protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var G__48761_49048 = obj;
var G__48762_49049 = sci.impl.deftype.with_js_this(arity_49046,impl_49038);
(setter_49047.cljs$core$IFn$_invoke$arity$2 ? setter_49047.cljs$core$IFn$_invoke$arity$2(G__48761_49048,G__48762_49049) : setter_49047.call(null,G__48761_49048,G__48762_49049));


var G__49050 = seq__48753_49042;
var G__49051 = chunk__48754_49043;
var G__49052 = count__48755_49044;
var G__49053 = (i__48756_49045 + (1));
seq__48753_49042 = G__49050;
chunk__48754_49043 = G__49051;
count__48755_49044 = G__49052;
i__48756_49045 = G__49053;
continue;
} else {
var temp__5825__auto___49054 = cljs.core.seq(seq__48753_49042);
if(temp__5825__auto___49054){
var seq__48753_49055__$1 = temp__5825__auto___49054;
if(cljs.core.chunked_seq_QMARK_(seq__48753_49055__$1)){
var c__5694__auto___49056 = cljs.core.chunk_first(seq__48753_49055__$1);
var G__49057 = cljs.core.chunk_rest(seq__48753_49055__$1);
var G__49058 = c__5694__auto___49056;
var G__49059 = cljs.core.count(c__5694__auto___49056);
var G__49060 = (0);
seq__48753_49042 = G__49057;
chunk__48754_49043 = G__49058;
count__48755_49044 = G__49059;
i__48756_49045 = G__49060;
continue;
} else {
var arity_49061 = cljs.core.first(seq__48753_49055__$1);
var setter_49062 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m_49040),arity_49061);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Invalid arity "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_49061)+" for method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_49034)+" of protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var G__48763_49063 = obj;
var G__48764_49064 = sci.impl.deftype.with_js_this(arity_49061,impl_49038);
(setter_49062.cljs$core$IFn$_invoke$arity$2 ? setter_49062.cljs$core$IFn$_invoke$arity$2(G__48763_49063,G__48764_49064) : setter_49062.call(null,G__48763_49063,G__48764_49064));


var G__49068 = cljs.core.next(seq__48753_49055__$1);
var G__49069 = null;
var G__49070 = (0);
var G__49071 = (0);
seq__48753_49042 = G__49068;
chunk__48754_49043 = G__49069;
count__48755_49044 = G__49070;
i__48756_49045 = G__49071;
continue;
}
} else {
}
}
break;
}


var G__49072 = seq__48700_49029;
var G__49073 = chunk__48701_49030;
var G__49074 = count__48702_49031;
var G__49075 = (i__48703_49032 + (1));
seq__48700_49029 = G__49072;
chunk__48701_49030 = G__49073;
count__48702_49031 = G__49074;
i__48703_49032 = G__49075;
continue;
} else {
var temp__5825__auto___49077 = cljs.core.seq(seq__48700_49029);
if(temp__5825__auto___49077){
var seq__48700_49078__$1 = temp__5825__auto___49077;
if(cljs.core.chunked_seq_QMARK_(seq__48700_49078__$1)){
var c__5694__auto___49079 = cljs.core.chunk_first(seq__48700_49078__$1);
var G__49080 = cljs.core.chunk_rest(seq__48700_49078__$1);
var G__49081 = c__5694__auto___49079;
var G__49082 = cljs.core.count(c__5694__auto___49079);
var G__49083 = (0);
seq__48700_49029 = G__49080;
chunk__48701_49030 = G__49081;
count__48702_49031 = G__49082;
i__48703_49032 = G__49083;
continue;
} else {
var vec__48765_49084 = cljs.core.first(seq__48700_49078__$1);
var msym_49085 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48765_49084,(0),null);
var map__48768_49086 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48765_49084,(1),null);
var map__48768_49087__$1 = cljs.core.__destructure_map(map__48768_49086);
var arities_49088 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__48768_49087__$1,new cljs.core.Keyword(null,"arities","arities",-1781122917));
var impl_49089 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__48768_49087__$1,new cljs.core.Keyword(null,"impl","impl",1677848700));
var m_49090 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(native_methods,msym_49085);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_49085)+" not found on protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var seq__48770_49091 = cljs.core.seq(arities_49088);
var chunk__48771_49092 = null;
var count__48772_49093 = (0);
var i__48773_49094 = (0);
while(true){
if((i__48773_49094 < count__48772_49093)){
var arity_49095 = chunk__48771_49092.cljs$core$IIndexed$_nth$arity$2(null,i__48773_49094);
var setter_49096 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m_49090),arity_49095);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Invalid arity "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_49095)+" for method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_49085)+" of protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var G__48778_49097 = obj;
var G__48779_49098 = sci.impl.deftype.with_js_this(arity_49095,impl_49089);
(setter_49096.cljs$core$IFn$_invoke$arity$2 ? setter_49096.cljs$core$IFn$_invoke$arity$2(G__48778_49097,G__48779_49098) : setter_49096.call(null,G__48778_49097,G__48779_49098));


var G__49099 = seq__48770_49091;
var G__49100 = chunk__48771_49092;
var G__49101 = count__48772_49093;
var G__49102 = (i__48773_49094 + (1));
seq__48770_49091 = G__49099;
chunk__48771_49092 = G__49100;
count__48772_49093 = G__49101;
i__48773_49094 = G__49102;
continue;
} else {
var temp__5825__auto___49103__$1 = cljs.core.seq(seq__48770_49091);
if(temp__5825__auto___49103__$1){
var seq__48770_49104__$1 = temp__5825__auto___49103__$1;
if(cljs.core.chunked_seq_QMARK_(seq__48770_49104__$1)){
var c__5694__auto___49105 = cljs.core.chunk_first(seq__48770_49104__$1);
var G__49106 = cljs.core.chunk_rest(seq__48770_49104__$1);
var G__49107 = c__5694__auto___49105;
var G__49108 = cljs.core.count(c__5694__auto___49105);
var G__49109 = (0);
seq__48770_49091 = G__49106;
chunk__48771_49092 = G__49107;
count__48772_49093 = G__49108;
i__48773_49094 = G__49109;
continue;
} else {
var arity_49110 = cljs.core.first(seq__48770_49104__$1);
var setter_49111 = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"setters","setters",1079616252).cljs$core$IFn$_invoke$arity$1(m_49090),arity_49110);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw (new Error((""+"Invalid arity "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_49110)+" for method "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msym_49085)+" of protocol "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(proto_map)))));
}
})();
var G__48780_49112 = obj;
var G__48781_49113 = sci.impl.deftype.with_js_this(arity_49110,impl_49089);
(setter_49111.cljs$core$IFn$_invoke$arity$2 ? setter_49111.cljs$core$IFn$_invoke$arity$2(G__48780_49112,G__48781_49113) : setter_49111.call(null,G__48780_49112,G__48781_49113));


var G__49115 = cljs.core.next(seq__48770_49104__$1);
var G__49116 = null;
var G__49117 = (0);
var G__49118 = (0);
seq__48770_49091 = G__49115;
chunk__48771_49092 = G__49116;
count__48772_49093 = G__49117;
i__48773_49094 = G__49118;
continue;
}
} else {
}
}
break;
}


var G__49122 = cljs.core.next(seq__48700_49078__$1);
var G__49123 = null;
var G__49124 = (0);
var G__49125 = (0);
seq__48700_49029 = G__49122;
chunk__48701_49030 = G__49123;
count__48702_49031 = G__49124;
i__48703_49032 = G__49125;
continue;
}
} else {
}
}
break;
}

return null;
});
/**
 * Installs method impls for a native CLJS protocol on the JS prototype of
 *   sci type `t`.
 */
sci.impl.deftype._install_native_protocol_BANG_ = (function sci$impl$deftype$_install_native_protocol_BANG_(t,proto_map,impls){
return sci.impl.deftype._install_native_protocol_on_BANG_(sci.impl.deftype.ensure_js_prototype(t),proto_map,impls);
});
sci.impl.deftype.__GT_type_impl = (function sci$impl$deftype$__GT_type_impl(rec_name,type,type_meta,m){
var temp__5823__auto__ = (((type instanceof sci.lang.Type))?new cljs.core.Keyword("sci.impl","js-prototype","sci.impl/js-prototype",-1642231402).cljs$core$IFn$_invoke$arity$1(type.sci$impl$types$IBox$getVal$arity$1(null)):null);
if(cljs.core.truth_(temp__5823__auto__)){
var proto = temp__5823__auto__;
var obj = Object.create(proto);
sci.impl.deftype.SciType.call(obj,rec_name,type,type_meta,m);

return obj;
} else {
return (new sci.impl.deftype.SciType(rec_name,type,type_meta,m));
}
});
sci.impl.types.sci_pr_writer.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword(null,"default","default",-1987822328),(function (this$,w,opts){
if((((!((this$ == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === this$.sci$impl$types$SciTypeInstance$))))?true:false):false)){
if((((!((this$ == null))))?(((((this$.cljs$lang$protocol_mask$partition0$ & (67108864))) || ((cljs.core.PROTOCOL_SENTINEL === this$.cljs$core$IRecord$))))?true:false):false)){
return cljs.core.write_all.cljs$core$IFn$_invoke$arity$variadic(w,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"#"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.types.type_impl(this$))+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this$)))], 0));
} else {
return cljs.core.write_all.cljs$core$IFn$_invoke$arity$variadic(w,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([sci.impl.deftype.clojure_str(this$)], 0));
}
} else {
return cljs.core._pr_writer(this$,w,opts);
}
}));
/**
 * Generate the common deftype boilerplate: declare, def type, defn factory, protocol-impls.
 */
sci.impl.deftype.emit_deftype = (function sci$impl$deftype$emit_deftype(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49126 = arguments.length;
var i__5898__auto___49127 = (0);
while(true){
if((i__5898__auto___49127 < len__5897__auto___49126)){
args__5903__auto__.push((arguments[i__5898__auto___49127]));

var G__49128 = (i__5898__auto___49127 + (1));
i__5898__auto___49127 = G__49128;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((5) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((5)),(0),null)):null);
return sci.impl.deftype.emit_deftype.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),argseq__5904__auto__);
});

(sci.impl.deftype.emit_deftype.cljs$core$IFn$_invoke$arity$variadic = (function (rec_type,record_name,factory_fn_sym,fields,factory_fn_body,p__48791){
var vec__48792 = p__48791;
var protocol_impls = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48792,(0),null);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","declare","cljs.core/declare",1312638100,null),null,(1),null)),(new cljs.core.List(null,factory_fn_sym,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","-create-type","sci.impl.deftype/-create-type",-1020101113,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword("sci.impl","type-name","sci.impl/type-name",-1528979388),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,rec_type,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666),(new cljs.core.List(null,new cljs.core.Symbol(null,"var","var",870848730,null),(new cljs.core.List(null,factory_fn_sym,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl","fields","sci.impl/fields",-1615298507),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,fields,null,(1),null)),(2),null))], null),null,(1),null))))),null,(1),null)),(new cljs.core.List(null,factory_fn_body,null,(1),null)),protocol_impls,(new cljs.core.List(null,record_name,null,(1),null))], 0))));
}));

(sci.impl.deftype.emit_deftype.cljs$lang$maxFixedArity = (5));

/** @this {Function} */
(sci.impl.deftype.emit_deftype.cljs$lang$applyTo = (function (seq48785){
var G__48786 = cljs.core.first(seq48785);
var seq48785__$1 = cljs.core.next(seq48785);
var G__48787 = cljs.core.first(seq48785__$1);
var seq48785__$2 = cljs.core.next(seq48785__$1);
var G__48788 = cljs.core.first(seq48785__$2);
var seq48785__$3 = cljs.core.next(seq48785__$2);
var G__48789 = cljs.core.first(seq48785__$3);
var seq48785__$4 = cljs.core.next(seq48785__$3);
var G__48790 = cljs.core.first(seq48785__$4);
var seq48785__$5 = cljs.core.next(seq48785__$4);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__48786,G__48787,G__48788,G__48789,G__48790,seq48785__$5);
}));

/**
 * Generate record type creation and protocol implementations (no factory fns).
 */
sci.impl.deftype.emit_record_type = (function sci$impl$deftype$emit_record_type(rec_type,record_name,constructor_fn_sym,map_factory_sym,fields,protocol_impls){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.records","-create-record-type","sci.impl.records/-create-record-type",558578550,null),null,(1),null)),(new cljs.core.List(null,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword("sci.impl","type-name","sci.impl/type-name",-1528979388),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,rec_type,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl","record","sci.impl/record",-1939193950),true,new cljs.core.Keyword("sci.impl","constructor","sci.impl/constructor",1320345666),(new cljs.core.List(null,new cljs.core.Symbol(null,"var","var",870848730,null),(new cljs.core.List(null,constructor_fn_sym,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl.record","map-constructor","sci.impl.record/map-constructor",1072184780),(new cljs.core.List(null,new cljs.core.Symbol(null,"var","var",870848730,null),(new cljs.core.List(null,map_factory_sym,null,(1),null)),(2),null)),new cljs.core.Keyword("sci.impl","fields","sci.impl/fields",-1615298507),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,fields,null,(1),null)),(2),null))], null),null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls,(new cljs.core.List(null,record_name,null,(1),null))], 0))));
});
/**
 * Record-specific path — protocol implementations with keyword-based field access.
 */
sci.impl.deftype.analyze_defrecord_STAR_ = (function sci$impl$deftype$analyze_defrecord_STAR_(ctx,form,rec_type,record_name,constructor_fn_sym,map_factory_sym,field_set,protocol_impls){
var transform_bodies = (function (bodies){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (impl){
var args = cljs.core.first(impl);
var body = cljs.core.rest(impl);
var destr = sci.impl.utils.maybe_destructured(args,body);
var args__$1 = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(destr);
var body__$1 = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(destr);
var orig_this_sym = cljs.core.first(args__$1);
var rest_args = cljs.core.rest(args__$1);
var shadows_this_QMARK_ = cljs.core.some((function (p1__48822_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(orig_this_sym,p1__48822_SHARP_);
}),rest_args);
var this_sym = (cljs.core.truth_(shadows_this_QMARK_)?cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("this_"):orig_this_sym);
var args__$2 = (cljs.core.truth_(shadows_this_QMARK_)?cljs.core.vec(cljs.core.cons(this_sym,rest_args)):args__$1);
var bindings = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (field){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [field,(new cljs.core.List(null,cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(field),(new cljs.core.List(null,this_sym,null,(1),null)),(2),null))], null);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.disj,field_set,args__$2)], 0));
var bindings__$1 = (cljs.core.truth_(shadows_this_QMARK_)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(bindings,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [orig_this_sym,this_sym], null)):bindings);
var bindings__$2 = cljs.core.vec(bindings__$1);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,args__$2,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,bindings__$2,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body__$1], 0)))),null,(1),null)))));
}),bodies);
});
var protocol_impls__$1 = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__48829){
var vec__48832 = p__48829;
var seq__48833 = cljs.core.seq(vec__48832);
var first__48834 = cljs.core.first(seq__48833);
var seq__48833__$1 = cljs.core.next(seq__48833);
var protocol_name = first__48834;
var impls = seq__48833__$1;
var impls__$1 = cljs.core.group_by(cljs.core.first,impls);
var protocol = (function (){var G__48837 = ctx;
var G__48838 = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx);
var G__48839 = protocol_name;
var fexpr__48836 = cljs.core.deref(sci.impl.utils.eval_resolve_state);
return (fexpr__48836.cljs$core$IFn$_invoke$arity$3 ? fexpr__48836.cljs$core$IFn$_invoke$arity$3(G__48837,G__48838,G__48839) : fexpr__48836.call(null,G__48837,G__48838,G__48839));
})();
var protocol__$1 = (function (){var or__5162__auto__ = protocol;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"Object","Object",61210754,null),protocol_name)){
return new cljs.core.Keyword("sci.impl.deftype","object","sci.impl.deftype/object",-248099673);
} else {
return null;
}
}
})();
var _ = (cljs.core.truth_(protocol__$1)?null:sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2((""+"Protocol not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_name)),form));
var protocol__$2 = ((sci.impl.utils.var_QMARK_(protocol__$1))?cljs.core.deref(protocol__$1):protocol__$1);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(protocol__$2);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(protocol__$2);
} else {
return and__5160__auto__;
}
})())){
var method_impls = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__48840){
var vec__48841 = p__48840;
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48841,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48841,(1),null);
var bodies__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies);
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.first)),bodies__$1);
var bodies__$2 = transform_bodies(bodies__$1);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(method_name)),null,(1),null)),(2),null)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arities","arities",-1781122917),arities,new cljs.core.Keyword(null,"impl","impl",1677848700),cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),bodies__$2)))], null)], null);
})),impls__$1);
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","-install-native-protocol!","sci.impl.deftype/-install-native-protocol!",1125598713,null),null,(1),null)),(new cljs.core.List(null,rec_type,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,protocol_name,null,(1),null)),(new cljs.core.List(null,method_impls,null,(1),null))], 0))))], null);
} else {
var protocol_var = new cljs.core.Keyword(null,"var","var",-769682797).cljs$core$IFn$_invoke$arity$1(protocol__$2);
var ___$1 = (cljs.core.truth_(protocol_var)?sci.impl.vars.alter_var_root.cljs$core$IFn$_invoke$arity$2(protocol_var,(function (p1__48823_SHARP_){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(cljs.core.update.cljs$core$IFn$_invoke$arity$4(p1__48823_SHARP_,new cljs.core.Keyword(null,"satisfies","satisfies",-311664218),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentHashSet.EMPTY),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rec_type))),new cljs.core.Keyword(null,"implementers","implementers",697552167),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentHashSet.EMPTY),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rec_type)));
})):null);
var protocol_ns = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(protocol__$2);
var pns = (cljs.core.truth_(protocol_ns)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.types.getName(protocol_ns))):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("sci.impl.deftype","object","sci.impl.deftype/object",-248099673),protocol__$2))?"sci.impl.records":null));
var fq_meth_name = (function (p1__48824_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__48824_SHARP_)){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(pns,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__48824_SHARP_)));
} else {
return p1__48824_SHARP_;
}
});
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__48851){
var vec__48852 = p__48851;
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48852,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48852,(1),null);
var bodies__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies);
var bodies__$2 = transform_bodies(bodies__$1);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("clojure.core","defmethod","clojure.core/defmethod",-346593352,null),null,(1),null)),(new cljs.core.List(null,fq_meth_name(method_name),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,rec_type,null,(1),null)),bodies__$2], 0))));
}),impls__$1);
}
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls], 0));
return sci.impl.deftype.emit_record_type(rec_type,record_name,constructor_fn_sym,map_factory_sym,cljs.core.vec(field_set),protocol_impls__$1);
});
/**
 * Analyzer handler for deftype* special form.
 * Generates the type definition and protocol implementations,
 * then analyzes the result.
 */
sci.impl.deftype.analyze_deftype_STAR_ = (function sci$impl$deftype$analyze_deftype_STAR_(ctx,p__48895,top_level_QMARK_){
var vec__48896 = p__48895;
var seq__48897 = cljs.core.seq(vec__48896);
var first__48898 = cljs.core.first(seq__48897);
var seq__48897__$1 = cljs.core.next(seq__48897);
var _ = first__48898;
var first__48898__$1 = cljs.core.first(seq__48897__$1);
var seq__48897__$2 = cljs.core.next(seq__48897__$1);
var tagged_name = first__48898__$1;
var first__48898__$2 = cljs.core.first(seq__48897__$2);
var seq__48897__$3 = cljs.core.next(seq__48897__$2);
var class_name = first__48898__$2;
var first__48898__$3 = cljs.core.first(seq__48897__$3);
var seq__48897__$4 = cljs.core.next(seq__48897__$3);
var fields = first__48898__$3;
var first__48898__$4 = cljs.core.first(seq__48897__$4);
var seq__48897__$5 = cljs.core.next(seq__48897__$4);
var _kw = first__48898__$4;
var first__48898__$5 = cljs.core.first(seq__48897__$5);
var seq__48897__$6 = cljs.core.next(seq__48897__$5);
var interfaces = first__48898__$5;
var methods$ = seq__48897__$6;
var form = vec__48896;
var record_name = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(tagged_name));
var rec_type = class_name;
var iface_meta = cljs.core.meta(interfaces);
var record_QMARK_ = new cljs.core.Keyword(null,"record","record",-779106859).cljs$core$IFn$_invoke$arity$1(iface_meta);
var factory_fn_str = (""+"->"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name));
var factory_fn_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(factory_fn_str);
var method_counts = new cljs.core.Keyword(null,"method-counts","method-counts",2100765591).cljs$core$IFn$_invoke$arity$1(iface_meta);
var protocol_impls = (function (){var all_methods = cljs.core.vec(methods$);
var ifaces = cljs.core.seq(interfaces);
var counts = cljs.core.seq(method_counts);
var offset = ((0) | 0);
var result = cljs.core.PersistentVector.EMPTY;
while(true){
if(ifaces){
var cnt = (cljs.core.first(counts) | 0);
var impls = cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(all_methods,offset,(offset + cnt));
var G__49130 = cljs.core.next(ifaces);
var G__49131 = cljs.core.next(counts);
var G__49132 = (offset + cnt);
var G__49133 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(result,cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.first(ifaces)], null),impls));
ifaces = G__49130;
counts = G__49131;
offset = G__49132;
result = G__49133;
continue;
} else {
return result;
}
break;
}
})();
var protocol_impls__$1 = sci.impl.deftype.merge_shared_methods(ctx,protocol_impls);
var field_set = cljs.core.set(fields);
var ___$1 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx),cljs.core.update_in,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.namespace(tagged_name)),new cljs.core.Keyword(null,"types","types",590030639)], null),cljs.core.assoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([record_name,sci.lang.__GT_Type(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("sci.impl","type-name","sci.impl/type-name",-1528979388),rec_type], null))], 0));
var result = (cljs.core.truth_(record_QMARK_)?(function (){var constructor_fn_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+"__"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(factory_fn_str)+"__ctor__"));
var map_factory_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+"map->"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name)));
return sci.impl.deftype.analyze_defrecord_STAR_(ctx,form,rec_type,record_name,constructor_fn_sym,map_factory_sym,field_set,protocol_impls__$1);
})():(function (){var transform_bodies = (function (bodies){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (impl){
var args = cljs.core.first(impl);
var body = cljs.core.rest(impl);
var destr = sci.impl.utils.maybe_destructured(args,body);
var args__$1 = new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(destr);
var body__$1 = new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(destr);
var orig_this_sym = cljs.core.first(args__$1);
var rest_args = cljs.core.rest(args__$1);
var this_sym = new cljs.core.Symbol(null,"__sci_this","__sci_this",-193704996,null);
var args__$2 = cljs.core.vec(cljs.core.cons(this_sym,rest_args));
var ext_map_binding = cljs.core.gensym.cljs$core$IFn$_invoke$arity$0();
var bindings = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [ext_map_binding,(new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","-inner-impl","sci.impl.deftype/-inner-impl",528349233,null),(new cljs.core.List(null,this_sym,null,(1),null)),(2),null))], null);
var bindings__$1 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(bindings,cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (field){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [field,(new cljs.core.List(null,new cljs.core.Symbol(null,"get","get",-971253014,null),(new cljs.core.List(null,ext_map_binding,(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,field,null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null))], null);
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core.disj,field_set,args__$2)], 0)));
var bindings__$2 = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(bindings__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [orig_this_sym,this_sym], null));
var bindings__$3 = cljs.core.vec(bindings__$2);
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,args__$2,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,bindings__$3,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body__$1], 0)))),null,(1),null)))));
}),bodies);
});
var analyze_ctx = cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(ctx,new cljs.core.Keyword(null,"deftype-fields","deftype-fields",-222569172),field_set,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"local->mutator","local->mutator",1004070878),cljs.core.zipmap(field_set,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (field){
return (function (this$,v){
return sci.impl.types._mutate(this$,field,v);
});
}),field_set))], 0));
var protocol_impls__$2 = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic((function (p__48945){
var vec__48946 = p__48945;
var seq__48947 = cljs.core.seq(vec__48946);
var first__48948 = cljs.core.first(seq__48947);
var seq__48947__$1 = cljs.core.next(seq__48947);
var protocol_name = first__48948;
var impls = seq__48947__$1;
var impls__$1 = cljs.core.group_by(cljs.core.first,impls);
var protocol = (function (){var or__5162__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"Object","Object",61210754,null),protocol_name))?new cljs.core.Keyword("sci.impl.deftype","object","sci.impl.deftype/object",-248099673):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var G__48954 = ctx;
var G__48955 = new cljs.core.Keyword(null,"bindings","bindings",1271397192).cljs$core$IFn$_invoke$arity$1(ctx);
var G__48956 = protocol_name;
var fexpr__48953 = cljs.core.deref(sci.impl.utils.eval_resolve_state);
return (fexpr__48953.cljs$core$IFn$_invoke$arity$3 ? fexpr__48953.cljs$core$IFn$_invoke$arity$3(G__48954,G__48955,G__48956) : fexpr__48953.call(null,G__48954,G__48955,G__48956));
}
})();
var ___$2 = (cljs.core.truth_(protocol)?null:sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2((""+"Protocol not found: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol_name)),form));
var protocol__$1 = ((sci.impl.utils.var_QMARK_(protocol))?cljs.core.deref(protocol):protocol);
if(cljs.core.truth_((function (){var and__5160__auto__ = cljs.core.map_QMARK_(protocol__$1);
if(and__5160__auto__){
return new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354).cljs$core$IFn$_invoke$arity$1(protocol__$1);
} else {
return and__5160__auto__;
}
})())){
var method_impls = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (p__48957){
var vec__48958 = p__48957;
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48958,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48958,(1),null);
var bodies__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies);
var arities = cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentHashSet.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(cljs.core.comp.cljs$core$IFn$_invoke$arity$2(cljs.core.count,cljs.core.first)),bodies__$1);
var bodies__$2 = transform_bodies(bodies__$1);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(method_name)),null,(1),null)),(2),null)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"arities","arities",-1781122917),arities,new cljs.core.Keyword(null,"impl","impl",1677848700),cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),null,(1),null)),bodies__$2)))], null)], null);
})),impls__$1);
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__48965 = analyze_ctx;
var G__48966 = cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","-install-native-protocol!","sci.impl.deftype/-install-native-protocol!",1125598713,null),null,(1),null)),(new cljs.core.List(null,rec_type,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,protocol_name,null,(1),null)),(new cljs.core.List(null,method_impls,null,(1),null))], 0))));
var fexpr__48964 = cljs.core.deref(sci.impl.utils.analyze);
return (fexpr__48964.cljs$core$IFn$_invoke$arity$2 ? fexpr__48964.cljs$core$IFn$_invoke$arity$2(G__48965,G__48966) : fexpr__48964.call(null,G__48965,G__48966));
})()], null);
} else {
var protocol_var = new cljs.core.Keyword(null,"var","var",-769682797).cljs$core$IFn$_invoke$arity$1(protocol__$1);
var ___$3 = (cljs.core.truth_(protocol_var)?sci.impl.vars.alter_var_root.cljs$core$IFn$_invoke$arity$variadic(protocol_var,cljs.core.update,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"satisfies","satisfies",-311664218),cljs.core.fnil.cljs$core$IFn$_invoke$arity$2(cljs.core.conj,cljs.core.PersistentHashSet.EMPTY),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rec_type))], 0)):null);
var protocol_ns = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(protocol__$1);
var pns = (cljs.core.truth_(protocol_ns)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sci.impl.types.getName(protocol_ns))):((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword("sci.impl.deftype","object","sci.impl.deftype/object",-248099673),protocol__$1))?"sci.impl.deftype":null));
var fq_meth_name = (function (p1__48864_SHARP_){
if(cljs.core.simple_symbol_QMARK_(p1__48864_SHARP_)){
return cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(pns,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__48864_SHARP_)));
} else {
return p1__48864_SHARP_;
}
});
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__48971){
var vec__48972 = p__48971;
var method_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48972,(0),null);
var bodies = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48972,(1),null);
var bodies__$1 = cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.rest,bodies);
var bodies__$2 = transform_bodies(bodies__$1);
var G__48976 = analyze_ctx;
var G__48977 = cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("clojure.core","defmethod","clojure.core/defmethod",-346593352,null),null,(1),null)),(new cljs.core.List(null,fq_meth_name(method_name),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,rec_type,null,(1),null)),bodies__$2], 0))));
var fexpr__48975 = cljs.core.deref(sci.impl.utils.analyze);
return (fexpr__48975.cljs$core$IFn$_invoke$arity$2 ? fexpr__48975.cljs$core$IFn$_invoke$arity$2(G__48976,G__48977) : fexpr__48975.call(null,G__48976,G__48977));
}),impls__$1);
}
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls__$1], 0));
return sci.impl.deftype.emit_deftype.cljs$core$IFn$_invoke$arity$variadic(rec_type,record_name,factory_fn_sym,fields,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","defn","cljs.core/defn",-1606493717,null),null,(1),null)),(new cljs.core.List(null,cljs.core.with_meta(factory_fn_sym,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"doc","doc",1913296891),(""+"Positional factory function for class "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rec_type)+".")], null)),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,fields,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("sci.impl.deftype","->type-impl","sci.impl.deftype/->type-impl",-2121297742,null),null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),null,(1),null)),(new cljs.core.List(null,rec_type,null,(1),null))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,record_name,null,(1),null)),(new cljs.core.List(null,record_name,null,(1),null)),(new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","zipmap","cljs.core/zipmap",-1902130674,null),null,(1),null)),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,fields,null,(1),null)),(2),null)),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,fields,null,(1),null))], 0)))),null,(1),null))], 0)))),null,(1),null))], 0)))),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls__$2], 0));
})());
if(cljs.core.truth_(top_level_QMARK_)){
return sci.impl.types.__GT_EvalForm(result);
} else {
var fexpr__48980 = cljs.core.deref(sci.impl.utils.analyze);
return (fexpr__48980.cljs$core$IFn$_invoke$arity$2 ? fexpr__48980.cljs$core$IFn$_invoke$arity$2(ctx,result) : fexpr__48980.call(null,ctx,result));
}
});
/**
 * Macro expansion for deftype. Emits a (do (declare ->TypeName) (deftype* ...) (import ...))
 * so that macroexpand reveals the constructor for static-analysis tools (e.g. Clerk).
 * The declare is overwritten at analysis time by analyze-deftype*.
 */
sci.impl.deftype.deftype_macro = (function sci$impl$deftype$deftype_macro(var_args){
var args__5903__auto__ = [];
var len__5897__auto___49166 = arguments.length;
var i__5898__auto___49167 = (0);
while(true){
if((i__5898__auto___49167 < len__5897__auto___49166)){
args__5903__auto__.push((arguments[i__5898__auto___49167]));

var G__49168 = (i__5898__auto___49167 + (1));
i__5898__auto___49167 = G__49168;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((4) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((4)),(0),null)):null);
return sci.impl.deftype.deftype_macro.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),argseq__5904__auto__);
});

(sci.impl.deftype.deftype_macro.cljs$core$IFn$_invoke$arity$variadic = (function (p__48987,_,record_name,fields,raw_protocol_impls){
var vec__48988 = p__48987;
var _fname = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48988,(0),null);
var ns_name = sci.impl.utils.current_ns_name();
var tagged_name = cljs.core.symbol.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns_name)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name)));
var class_name = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.munge(ns_name))+"."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name)));
var factory_fn_sym = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+"->"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(record_name)));
var protocol_impls = sci.impl.utils.split_when(cljs.core.symbol_QMARK_,raw_protocol_impls);
var interfaces = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(cljs.core.first,protocol_impls);
var method_counts = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (p1__48981_SHARP_){
return cljs.core.count(cljs.core.rest(p1__48981_SHARP_));
}),protocol_impls);
var methods$ = cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.rest,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([protocol_impls], 0));
return (new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"declare","declare",654042991,null),(new cljs.core.List(null,factory_fn_sym,null,(1),null)),(2),null)),(new cljs.core.List(null,cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Symbol(null,"deftype*","deftype*",962659890,null),tagged_name,class_name,fields,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"implements","implements",1804973047),cljs.core.with_meta(interfaces,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"method-counts","method-counts",2100765591),method_counts], null)),methods$], 0)),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"import","import",241030818,null),(new cljs.core.List(null,(new cljs.core.List(null,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns_name))),(new cljs.core.List(null,record_name,null,(1),null)),(2),null)),null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null)),(4),null));
}));

(sci.impl.deftype.deftype_macro.cljs$lang$maxFixedArity = (4));

/** @this {Function} */
(sci.impl.deftype.deftype_macro.cljs$lang$applyTo = (function (seq48982){
var G__48983 = cljs.core.first(seq48982);
var seq48982__$1 = cljs.core.next(seq48982);
var G__48984 = cljs.core.first(seq48982__$1);
var seq48982__$2 = cljs.core.next(seq48982__$1);
var G__48985 = cljs.core.first(seq48982__$2);
var seq48982__$3 = cljs.core.next(seq48982__$2);
var G__48986 = cljs.core.first(seq48982__$3);
var seq48982__$4 = cljs.core.next(seq48982__$3);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__48983,G__48984,G__48985,G__48986,seq48982__$4);
}));


//# sourceMappingURL=sci.impl.deftype.js.map
