import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./goog.string.string.js";
import "./sablono.normalize.js";
import "./sablono.util.js";
import "./sablono.interpreter.js";
import "./goog.dom.dom.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.js";
goog.provide('sablono.core');
/**
 * The React.js create element function.
 */
sablono.core.create_element = shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.createElement;
/**
 * The React.js Fragment.
 */
sablono.core.fragment = shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.Fragment;
/**
 * Add an optional attribute argument to a function that returns a element vector.
 */
sablono.core.wrap_attrs = (function sablono$core$wrap_attrs(func){
return (function() { 
var G__65120__delegate = function (args){
if(cljs.core.map_QMARK_(cljs.core.first(args))){
var vec__64792 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(func,cljs.core.rest(args));
var seq__64793 = cljs.core.seq(vec__64792);
var first__64794 = cljs.core.first(seq__64793);
var seq__64793__$1 = cljs.core.next(seq__64793);
var tag = first__64794;
var body = seq__64793__$1;
if(cljs.core.map_QMARK_(cljs.core.first(body))){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tag,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.first(body),cljs.core.first(args)], 0))], null),cljs.core.rest(body));
} else {
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tag,cljs.core.first(args)], null),body);
}
} else {
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(func,args);
}
};
var G__65120 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__65123__i = 0, G__65123__a = new Array(arguments.length -  0);
while (G__65123__i < G__65123__a.length) {G__65123__a[G__65123__i] = arguments[G__65123__i + 0]; ++G__65123__i;}
  args = new cljs.core.IndexedSeq(G__65123__a,0,null);
} 
return G__65120__delegate.call(this,args);};
G__65120.cljs$lang$maxFixedArity = 0;
G__65120.cljs$lang$applyTo = (function (arglist__65124){
var args = cljs.core.seq(arglist__65124);
return G__65120__delegate(args);
});
G__65120.cljs$core$IFn$_invoke$arity$variadic = G__65120__delegate;
return G__65120;
})()
;
});
sablono.core.update_arglists = (function sablono$core$update_arglists(arglists){
var iter__5649__auto__ = (function sablono$core$update_arglists_$_iter__64799(s__64800){
return (new cljs.core.LazySeq(null,(function (){
var s__64800__$1 = s__64800;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__64800__$1);
if(temp__5825__auto__){
var s__64800__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__64800__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__64800__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__64802 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__64801 = (0);
while(true){
if((i__64801 < size__5648__auto__)){
var args = cljs.core._nth(c__5647__auto__,i__64801);
cljs.core.chunk_append(b__64802,cljs.core.vec(cljs.core.cons(new cljs.core.Symbol(null,"attr-map?","attr-map?",116307443,null),args)));

var G__65125 = (i__64801 + (1));
i__64801 = G__65125;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__64802),sablono$core$update_arglists_$_iter__64799(cljs.core.chunk_rest(s__64800__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__64802),null);
}
} else {
var args = cljs.core.first(s__64800__$2);
return cljs.core.cons(cljs.core.vec(cljs.core.cons(new cljs.core.Symbol(null,"attr-map?","attr-map?",116307443,null),args)),sablono$core$update_arglists_$_iter__64799(cljs.core.rest(s__64800__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(arglists);
});
/**
 * Include a list of external stylesheet files.
 */
sablono.core.include_css = (function sablono$core$include_css(var_args){
var args__5903__auto__ = [];
var len__5897__auto___65126 = arguments.length;
var i__5898__auto___65127 = (0);
while(true){
if((i__5898__auto___65127 < len__5897__auto___65126)){
args__5903__auto__.push((arguments[i__5898__auto___65127]));

var G__65128 = (i__5898__auto___65127 + (1));
i__5898__auto___65127 = G__65128;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return sablono.core.include_css.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(sablono.core.include_css.cljs$core$IFn$_invoke$arity$variadic = (function (styles){
var iter__5649__auto__ = (function sablono$core$iter__64822(s__64823){
return (new cljs.core.LazySeq(null,(function (){
var s__64823__$1 = s__64823;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__64823__$1);
if(temp__5825__auto__){
var s__64823__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__64823__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__64823__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__64825 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__64824 = (0);
while(true){
if((i__64824 < size__5648__auto__)){
var style = cljs.core._nth(c__5647__auto__,i__64824);
cljs.core.chunk_append(b__64825,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"link","link",-1769163468),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"text/css",new cljs.core.Keyword(null,"href","href",-793805698),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([style], 0)),new cljs.core.Keyword(null,"rel","rel",1378823488),"stylesheet"], null)], null));

var G__65129 = (i__64824 + (1));
i__64824 = G__65129;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__64825),sablono$core$iter__64822(cljs.core.chunk_rest(s__64823__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__64825),null);
}
} else {
var style = cljs.core.first(s__64823__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"link","link",-1769163468),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"text/css",new cljs.core.Keyword(null,"href","href",-793805698),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([style], 0)),new cljs.core.Keyword(null,"rel","rel",1378823488),"stylesheet"], null)], null),sablono$core$iter__64822(cljs.core.rest(s__64823__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(styles);
}));

(sablono.core.include_css.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(sablono.core.include_css.cljs$lang$applyTo = (function (seq64813){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq64813));
}));

/**
 * Include the JavaScript library at `src`.
 */
sablono.core.include_js = (function sablono$core$include_js(src){
return goog.dom.appendChild(goog.dom.getDocument().body,goog.dom.createDom("script",({"src": src})));
});
/**
 * Include Facebook's React JavaScript library.
 */
sablono.core.include_react = (function sablono$core$include_react(){
return sablono.core.include_js("http://fb.me/react-0.12.2.js");
});
/**
 * Wraps some content in a HTML hyperlink with the supplied URL.
 */
sablono.core.link_to64835 = (function sablono$core$link_to64835(var_args){
var args__5903__auto__ = [];
var len__5897__auto___65130 = arguments.length;
var i__5898__auto___65131 = (0);
while(true){
if((i__5898__auto___65131 < len__5897__auto___65130)){
args__5903__auto__.push((arguments[i__5898__auto___65131]));

var G__65132 = (i__5898__auto___65131 + (1));
i__5898__auto___65131 = G__65132;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return sablono.core.link_to64835.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(sablono.core.link_to64835.cljs$core$IFn$_invoke$arity$variadic = (function (url,content){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"href","href",-793805698),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([url], 0))], null),content], null);
}));

(sablono.core.link_to64835.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(sablono.core.link_to64835.cljs$lang$applyTo = (function (seq64836){
var G__64837 = cljs.core.first(seq64836);
var seq64836__$1 = cljs.core.next(seq64836);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__64837,seq64836__$1);
}));


sablono.core.link_to = sablono.core.wrap_attrs(sablono.core.link_to64835);
/**
 * Wraps some content in a HTML hyperlink with the supplied e-mail
 *   address. If no content provided use the e-mail address as content.
 */
sablono.core.mail_to64844 = (function sablono$core$mail_to64844(var_args){
var args__5903__auto__ = [];
var len__5897__auto___65136 = arguments.length;
var i__5898__auto___65137 = (0);
while(true){
if((i__5898__auto___65137 < len__5897__auto___65136)){
args__5903__auto__.push((arguments[i__5898__auto___65137]));

var G__65138 = (i__5898__auto___65137 + (1));
i__5898__auto___65137 = G__65138;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return sablono.core.mail_to64844.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(sablono.core.mail_to64844.cljs$core$IFn$_invoke$arity$variadic = (function (e_mail,p__64848){
var vec__64849 = p__64848;
var content = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__64849,(0),null);
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"a","a",-2123407586),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"href","href",-793805698),(""+"mailto:"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_mail))], null),(function (){var or__5162__auto__ = content;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return e_mail;
}
})()], null);
}));

(sablono.core.mail_to64844.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(sablono.core.mail_to64844.cljs$lang$applyTo = (function (seq64845){
var G__64846 = cljs.core.first(seq64845);
var seq64845__$1 = cljs.core.next(seq64845);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__64846,seq64845__$1);
}));


sablono.core.mail_to = sablono.core.wrap_attrs(sablono.core.mail_to64844);
/**
 * Wrap a collection in an unordered list.
 */
sablono.core.unordered_list64852 = (function sablono$core$unordered_list64852(coll){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ul","ul",-1349521403),(function (){var iter__5649__auto__ = (function sablono$core$unordered_list64852_$_iter__64854(s__64855){
return (new cljs.core.LazySeq(null,(function (){
var s__64855__$1 = s__64855;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__64855__$1);
if(temp__5825__auto__){
var s__64855__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__64855__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__64855__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__64857 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__64856 = (0);
while(true){
if((i__64856 < size__5648__auto__)){
var x = cljs.core._nth(c__5647__auto__,i__64856);
cljs.core.chunk_append(b__64857,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),x], null));

var G__65139 = (i__64856 + (1));
i__64856 = G__65139;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__64857),sablono$core$unordered_list64852_$_iter__64854(cljs.core.chunk_rest(s__64855__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__64857),null);
}
} else {
var x = cljs.core.first(s__64855__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),x], null),sablono$core$unordered_list64852_$_iter__64854(cljs.core.rest(s__64855__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(coll);
})()], null);
});

sablono.core.unordered_list = sablono.core.wrap_attrs(sablono.core.unordered_list64852);
/**
 * Wrap a collection in an ordered list.
 */
sablono.core.ordered_list64863 = (function sablono$core$ordered_list64863(coll){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ol","ol",932524051),(function (){var iter__5649__auto__ = (function sablono$core$ordered_list64863_$_iter__64864(s__64865){
return (new cljs.core.LazySeq(null,(function (){
var s__64865__$1 = s__64865;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__64865__$1);
if(temp__5825__auto__){
var s__64865__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__64865__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__64865__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__64867 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__64866 = (0);
while(true){
if((i__64866 < size__5648__auto__)){
var x = cljs.core._nth(c__5647__auto__,i__64866);
cljs.core.chunk_append(b__64867,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),x], null));

var G__65142 = (i__64866 + (1));
i__64866 = G__65142;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__64867),sablono$core$ordered_list64863_$_iter__64864(cljs.core.chunk_rest(s__64865__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__64867),null);
}
} else {
var x = cljs.core.first(s__64865__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"li","li",723558921),x], null),sablono$core$ordered_list64863_$_iter__64864(cljs.core.rest(s__64865__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(coll);
})()], null);
});

sablono.core.ordered_list = sablono.core.wrap_attrs(sablono.core.ordered_list64863);
/**
 * Create an image element.
 */
sablono.core.image64868 = (function sablono$core$image64868(var_args){
var G__64871 = arguments.length;
switch (G__64871) {
case 1:
return sablono.core.image64868.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.image64868.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.image64868.cljs$core$IFn$_invoke$arity$1 = (function (src){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"img","img",1442687358),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"src","src",-1651076051),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([src], 0))], null)], null);
}));

(sablono.core.image64868.cljs$core$IFn$_invoke$arity$2 = (function (src,alt){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"img","img",1442687358),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"src","src",-1651076051),sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([src], 0)),new cljs.core.Keyword(null,"alt","alt",-3214426),alt], null)], null);
}));

(sablono.core.image64868.cljs$lang$maxFixedArity = 2);


sablono.core.image = sablono.core.wrap_attrs(sablono.core.image64868);
sablono.core._STAR_group_STAR_ = cljs.core.PersistentVector.EMPTY;
/**
 * Create a field name from the supplied argument the current field group.
 */
sablono.core.make_name = (function sablono$core$make_name(name){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2((function (p1__64874_SHARP_,p2__64875_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__64874_SHARP_)+"["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p2__64875_SHARP_)+"]");
}),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sablono.core._STAR_group_STAR_,sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([name], 0))));
});
/**
 * Create a field id from the supplied argument and current field group.
 */
sablono.core.make_id = (function sablono$core$make_id(name){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2((function (p1__64880_SHARP_,p2__64881_SHARP_){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__64880_SHARP_)+"-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p2__64881_SHARP_));
}),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(sablono.core._STAR_group_STAR_,sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([name], 0))));
});
/**
 * Creates a new <input> element.
 */
sablono.core.input_field_STAR_ = (function sablono$core$input_field_STAR_(var_args){
var G__64887 = arguments.length;
switch (G__64887) {
case 2:
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (type,name){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name)], null)], null);
}));

(sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3 = (function (type,name,value){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name),new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = value;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return undefined;
}
})()], null)], null);
}));

(sablono.core.input_field_STAR_.cljs$lang$maxFixedArity = 3);

/**
 * Creates a color input field.
 */
sablono.core.color_field64893 = (function sablono$core$color_field64893(var_args){
var G__64895 = arguments.length;
switch (G__64895) {
case 1:
return sablono.core.color_field64893.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.color_field64893.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.color_field64893.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"color","color",-1642760596,null))),name__64759__auto__);
}));

(sablono.core.color_field64893.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"color","color",-1642760596,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.color_field64893.cljs$lang$maxFixedArity = 2);


sablono.core.color_field = sablono.core.wrap_attrs(sablono.core.color_field64893);

/**
 * Creates a date input field.
 */
sablono.core.date_field64898 = (function sablono$core$date_field64898(var_args){
var G__64900 = arguments.length;
switch (G__64900) {
case 1:
return sablono.core.date_field64898.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.date_field64898.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.date_field64898.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"date","date",177097065,null))),name__64759__auto__);
}));

(sablono.core.date_field64898.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"date","date",177097065,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.date_field64898.cljs$lang$maxFixedArity = 2);


sablono.core.date_field = sablono.core.wrap_attrs(sablono.core.date_field64898);

/**
 * Creates a datetime input field.
 */
sablono.core.datetime_field64905 = (function sablono$core$datetime_field64905(var_args){
var G__64907 = arguments.length;
switch (G__64907) {
case 1:
return sablono.core.datetime_field64905.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.datetime_field64905.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.datetime_field64905.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"datetime","datetime",2135207229,null))),name__64759__auto__);
}));

(sablono.core.datetime_field64905.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"datetime","datetime",2135207229,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.datetime_field64905.cljs$lang$maxFixedArity = 2);


sablono.core.datetime_field = sablono.core.wrap_attrs(sablono.core.datetime_field64905);

/**
 * Creates a datetime-local input field.
 */
sablono.core.datetime_local_field64909 = (function sablono$core$datetime_local_field64909(var_args){
var G__64912 = arguments.length;
switch (G__64912) {
case 1:
return sablono.core.datetime_local_field64909.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.datetime_local_field64909.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.datetime_local_field64909.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"datetime-local","datetime-local",-507312697,null))),name__64759__auto__);
}));

(sablono.core.datetime_local_field64909.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"datetime-local","datetime-local",-507312697,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.datetime_local_field64909.cljs$lang$maxFixedArity = 2);


sablono.core.datetime_local_field = sablono.core.wrap_attrs(sablono.core.datetime_local_field64909);

/**
 * Creates a email input field.
 */
sablono.core.email_field64913 = (function sablono$core$email_field64913(var_args){
var G__64915 = arguments.length;
switch (G__64915) {
case 1:
return sablono.core.email_field64913.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.email_field64913.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.email_field64913.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"email","email",-1238619063,null))),name__64759__auto__);
}));

(sablono.core.email_field64913.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"email","email",-1238619063,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.email_field64913.cljs$lang$maxFixedArity = 2);


sablono.core.email_field = sablono.core.wrap_attrs(sablono.core.email_field64913);

/**
 * Creates a file input field.
 */
sablono.core.file_field64917 = (function sablono$core$file_field64917(var_args){
var G__64919 = arguments.length;
switch (G__64919) {
case 1:
return sablono.core.file_field64917.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.file_field64917.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.file_field64917.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"file","file",370885649,null))),name__64759__auto__);
}));

(sablono.core.file_field64917.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"file","file",370885649,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.file_field64917.cljs$lang$maxFixedArity = 2);


sablono.core.file_field = sablono.core.wrap_attrs(sablono.core.file_field64917);

/**
 * Creates a hidden input field.
 */
sablono.core.hidden_field64920 = (function sablono$core$hidden_field64920(var_args){
var G__64922 = arguments.length;
switch (G__64922) {
case 1:
return sablono.core.hidden_field64920.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.hidden_field64920.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.hidden_field64920.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"hidden","hidden",1328025435,null))),name__64759__auto__);
}));

(sablono.core.hidden_field64920.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"hidden","hidden",1328025435,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.hidden_field64920.cljs$lang$maxFixedArity = 2);


sablono.core.hidden_field = sablono.core.wrap_attrs(sablono.core.hidden_field64920);

/**
 * Creates a month input field.
 */
sablono.core.month_field64924 = (function sablono$core$month_field64924(var_args){
var G__64927 = arguments.length;
switch (G__64927) {
case 1:
return sablono.core.month_field64924.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.month_field64924.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.month_field64924.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"month","month",-319717006,null))),name__64759__auto__);
}));

(sablono.core.month_field64924.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"month","month",-319717006,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.month_field64924.cljs$lang$maxFixedArity = 2);


sablono.core.month_field = sablono.core.wrap_attrs(sablono.core.month_field64924);

/**
 * Creates a number input field.
 */
sablono.core.number_field64929 = (function sablono$core$number_field64929(var_args){
var G__64932 = arguments.length;
switch (G__64932) {
case 1:
return sablono.core.number_field64929.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.number_field64929.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.number_field64929.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"number","number",-1084057331,null))),name__64759__auto__);
}));

(sablono.core.number_field64929.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"number","number",-1084057331,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.number_field64929.cljs$lang$maxFixedArity = 2);


sablono.core.number_field = sablono.core.wrap_attrs(sablono.core.number_field64929);

/**
 * Creates a password input field.
 */
sablono.core.password_field64934 = (function sablono$core$password_field64934(var_args){
var G__64937 = arguments.length;
switch (G__64937) {
case 1:
return sablono.core.password_field64934.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.password_field64934.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.password_field64934.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"password","password",2057553998,null))),name__64759__auto__);
}));

(sablono.core.password_field64934.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"password","password",2057553998,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.password_field64934.cljs$lang$maxFixedArity = 2);


sablono.core.password_field = sablono.core.wrap_attrs(sablono.core.password_field64934);

/**
 * Creates a range input field.
 */
sablono.core.range_field64938 = (function sablono$core$range_field64938(var_args){
var G__64940 = arguments.length;
switch (G__64940) {
case 1:
return sablono.core.range_field64938.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.range_field64938.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.range_field64938.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"range","range",-1014743483,null))),name__64759__auto__);
}));

(sablono.core.range_field64938.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"range","range",-1014743483,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.range_field64938.cljs$lang$maxFixedArity = 2);


sablono.core.range_field = sablono.core.wrap_attrs(sablono.core.range_field64938);

/**
 * Creates a search input field.
 */
sablono.core.search_field64941 = (function sablono$core$search_field64941(var_args){
var G__64943 = arguments.length;
switch (G__64943) {
case 1:
return sablono.core.search_field64941.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.search_field64941.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.search_field64941.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"search","search",-1089495947,null))),name__64759__auto__);
}));

(sablono.core.search_field64941.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"search","search",-1089495947,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.search_field64941.cljs$lang$maxFixedArity = 2);


sablono.core.search_field = sablono.core.wrap_attrs(sablono.core.search_field64941);

/**
 * Creates a tel input field.
 */
sablono.core.tel_field64944 = (function sablono$core$tel_field64944(var_args){
var G__64946 = arguments.length;
switch (G__64946) {
case 1:
return sablono.core.tel_field64944.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.tel_field64944.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.tel_field64944.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"tel","tel",1864669686,null))),name__64759__auto__);
}));

(sablono.core.tel_field64944.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"tel","tel",1864669686,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.tel_field64944.cljs$lang$maxFixedArity = 2);


sablono.core.tel_field = sablono.core.wrap_attrs(sablono.core.tel_field64944);

/**
 * Creates a text input field.
 */
sablono.core.text_field64948 = (function sablono$core$text_field64948(var_args){
var G__64950 = arguments.length;
switch (G__64950) {
case 1:
return sablono.core.text_field64948.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.text_field64948.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.text_field64948.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"text","text",-150030170,null))),name__64759__auto__);
}));

(sablono.core.text_field64948.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"text","text",-150030170,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.text_field64948.cljs$lang$maxFixedArity = 2);


sablono.core.text_field = sablono.core.wrap_attrs(sablono.core.text_field64948);

/**
 * Creates a time input field.
 */
sablono.core.time_field64957 = (function sablono$core$time_field64957(var_args){
var G__64961 = arguments.length;
switch (G__64961) {
case 1:
return sablono.core.time_field64957.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.time_field64957.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.time_field64957.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"time","time",-1268547887,null))),name__64759__auto__);
}));

(sablono.core.time_field64957.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"time","time",-1268547887,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.time_field64957.cljs$lang$maxFixedArity = 2);


sablono.core.time_field = sablono.core.wrap_attrs(sablono.core.time_field64957);

/**
 * Creates a url input field.
 */
sablono.core.url_field64971 = (function sablono$core$url_field64971(var_args){
var G__64973 = arguments.length;
switch (G__64973) {
case 1:
return sablono.core.url_field64971.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.url_field64971.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.url_field64971.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"url","url",1916828573,null))),name__64759__auto__);
}));

(sablono.core.url_field64971.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"url","url",1916828573,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.url_field64971.cljs$lang$maxFixedArity = 2);


sablono.core.url_field = sablono.core.wrap_attrs(sablono.core.url_field64971);

/**
 * Creates a week input field.
 */
sablono.core.week_field64977 = (function sablono$core$week_field64977(var_args){
var G__64981 = arguments.length;
switch (G__64981) {
case 1:
return sablono.core.week_field64977.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.week_field64977.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.week_field64977.cljs$core$IFn$_invoke$arity$1 = (function (name__64759__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"week","week",314058249,null))),name__64759__auto__);
}));

(sablono.core.week_field64977.cljs$core$IFn$_invoke$arity$2 = (function (name__64759__auto__,value__64760__auto__){
return sablono.core.input_field_STAR_.cljs$core$IFn$_invoke$arity$3((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"week","week",314058249,null))),name__64759__auto__,value__64760__auto__);
}));

(sablono.core.week_field64977.cljs$lang$maxFixedArity = 2);


sablono.core.week_field = sablono.core.wrap_attrs(sablono.core.week_field64977);
sablono.core.file_upload = sablono.core.file_field;
/**
 * Creates a check box.
 */
sablono.core.check_box64983 = (function sablono$core$check_box64983(var_args){
var G__64985 = arguments.length;
switch (G__64985) {
case 1:
return sablono.core.check_box64983.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.check_box64983.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sablono.core.check_box64983.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.check_box64983.cljs$core$IFn$_invoke$arity$1 = (function (name){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name)], null)], null);
}));

(sablono.core.check_box64983.cljs$core$IFn$_invoke$arity$2 = (function (name,checked_QMARK_){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name),new cljs.core.Keyword(null,"checked","checked",-50955819),checked_QMARK_], null)], null);
}));

(sablono.core.check_box64983.cljs$core$IFn$_invoke$arity$3 = (function (name,checked_QMARK_,value){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"checkbox",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name),new cljs.core.Keyword(null,"value","value",305978217),value,new cljs.core.Keyword(null,"checked","checked",-50955819),checked_QMARK_], null)], null);
}));

(sablono.core.check_box64983.cljs$lang$maxFixedArity = 3);


sablono.core.check_box = sablono.core.wrap_attrs(sablono.core.check_box64983);
/**
 * Creates a radio button.
 */
sablono.core.radio_button64988 = (function sablono$core$radio_button64988(var_args){
var G__64991 = arguments.length;
switch (G__64991) {
case 1:
return sablono.core.radio_button64988.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.radio_button64988.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sablono.core.radio_button64988.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.radio_button64988.cljs$core$IFn$_invoke$arity$1 = (function (group){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(group),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([group], 0)))], null)], null);
}));

(sablono.core.radio_button64988.cljs$core$IFn$_invoke$arity$2 = (function (group,checked_QMARK_){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(group),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([group], 0))),new cljs.core.Keyword(null,"checked","checked",-50955819),checked_QMARK_], null)], null);
}));

(sablono.core.radio_button64988.cljs$core$IFn$_invoke$arity$3 = (function (group,checked_QMARK_,value){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),"radio",new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(group),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([group], 0)))+"-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sablono.util.as_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([value], 0))))),new cljs.core.Keyword(null,"value","value",305978217),value,new cljs.core.Keyword(null,"checked","checked",-50955819),checked_QMARK_], null)], null);
}));

(sablono.core.radio_button64988.cljs$lang$maxFixedArity = 3);


sablono.core.radio_button = sablono.core.wrap_attrs(sablono.core.radio_button64988);
sablono.core.hash_key = (function sablono$core$hash_key(x){
return goog.string.hashCode(cljs.core.pr_str.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([x], 0)));
});
/**
 * Creates a seq of option tags from a collection.
 */
sablono.core.select_options65015 = (function sablono$core$select_options65015(coll){
var iter__5649__auto__ = (function sablono$core$select_options65015_$_iter__65021(s__65022){
return (new cljs.core.LazySeq(null,(function (){
var s__65022__$1 = s__65022;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__65022__$1);
if(temp__5825__auto__){
var s__65022__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__65022__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__65022__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__65024 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__65023 = (0);
while(true){
if((i__65023 < size__5648__auto__)){
var x = cljs.core._nth(c__5647__auto__,i__65023);
cljs.core.chunk_append(b__65024,((cljs.core.sequential_QMARK_(x))?(function (){var vec__65036 = x;
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65036,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65036,(1),null);
var disabled_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65036,(2),null);
var disabled_QMARK___$1 = cljs.core.boolean$(disabled_QMARK_);
if(cljs.core.sequential_QMARK_(val)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"optgroup","optgroup",1738282218),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(text),new cljs.core.Keyword(null,"label","label",1718410804),text], null),(sablono.core.select_options65015.cljs$core$IFn$_invoke$arity$1 ? sablono.core.select_options65015.cljs$core$IFn$_invoke$arity$1(val) : sablono.core.select_options65015.call(null,val))], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"disabled","disabled",-1529784218),disabled_QMARK___$1,new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(val),new cljs.core.Keyword(null,"value","value",305978217),val], null),text], null);
}
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(x),new cljs.core.Keyword(null,"value","value",305978217),x], null),x], null)));

var G__65218 = (i__65023 + (1));
i__65023 = G__65218;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__65024),sablono$core$select_options65015_$_iter__65021(cljs.core.chunk_rest(s__65022__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__65024),null);
}
} else {
var x = cljs.core.first(s__65022__$2);
return cljs.core.cons(((cljs.core.sequential_QMARK_(x))?(function (){var vec__65040 = x;
var text = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65040,(0),null);
var val = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65040,(1),null);
var disabled_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65040,(2),null);
var disabled_QMARK___$1 = cljs.core.boolean$(disabled_QMARK_);
if(cljs.core.sequential_QMARK_(val)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"optgroup","optgroup",1738282218),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(text),new cljs.core.Keyword(null,"label","label",1718410804),text], null),(sablono.core.select_options65015.cljs$core$IFn$_invoke$arity$1 ? sablono.core.select_options65015.cljs$core$IFn$_invoke$arity$1(val) : sablono.core.select_options65015.call(null,val))], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"disabled","disabled",-1529784218),disabled_QMARK___$1,new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(val),new cljs.core.Keyword(null,"value","value",305978217),val], null),text], null);
}
})():new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),sablono.core.hash_key(x),new cljs.core.Keyword(null,"value","value",305978217),x], null),x], null)),sablono$core$select_options65015_$_iter__65021(cljs.core.rest(s__65022__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(coll);
});

sablono.core.select_options = sablono.core.wrap_attrs(sablono.core.select_options65015);
/**
 * Creates a drop-down box using the <select> tag.
 */
sablono.core.drop_down65051 = (function sablono$core$drop_down65051(var_args){
var G__65055 = arguments.length;
switch (G__65055) {
case 2:
return sablono.core.drop_down65051.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return sablono.core.drop_down65051.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.drop_down65051.cljs$core$IFn$_invoke$arity$2 = (function (name,options){
return sablono.core.drop_down65051.cljs$core$IFn$_invoke$arity$3(name,options,null);
}));

(sablono.core.drop_down65051.cljs$core$IFn$_invoke$arity$3 = (function (name,options,selected){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name)], null),sablono.core.select_options(options,selected)], null);
}));

(sablono.core.drop_down65051.cljs$lang$maxFixedArity = 3);


sablono.core.drop_down = sablono.core.wrap_attrs(sablono.core.drop_down65051);
/**
 * Creates a text area element.
 */
sablono.core.text_area65057 = (function sablono$core$text_area65057(var_args){
var G__65059 = arguments.length;
switch (G__65059) {
case 1:
return sablono.core.text_area65057.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return sablono.core.text_area65057.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(sablono.core.text_area65057.cljs$core$IFn$_invoke$arity$1 = (function (name){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"textarea","textarea",-650375824),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name)], null)], null);
}));

(sablono.core.text_area65057.cljs$core$IFn$_invoke$arity$2 = (function (name,value){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"textarea","textarea",-650375824),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"name","name",1843675177),sablono.core.make_name(name),new cljs.core.Keyword(null,"id","id",-1388402092),sablono.core.make_id(name),new cljs.core.Keyword(null,"value","value",305978217),(function (){var or__5162__auto__ = value;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return undefined;
}
})()], null)], null);
}));

(sablono.core.text_area65057.cljs$lang$maxFixedArity = 2);


sablono.core.text_area = sablono.core.wrap_attrs(sablono.core.text_area65057);
/**
 * Creates a label for an input field with the supplied name.
 */
sablono.core.label65062 = (function sablono$core$label65062(name,text){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"label","label",1718410804),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"htmlFor","htmlFor",-1050291720),sablono.core.make_id(name)], null),text], null);
});

sablono.core.label = sablono.core.wrap_attrs(sablono.core.label65062);
/**
 * Creates a submit button.
 */
sablono.core.submit_button65063 = (function sablono$core$submit_button65063(text){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"submit",new cljs.core.Keyword(null,"value","value",305978217),text], null)], null);
});

sablono.core.submit_button = sablono.core.wrap_attrs(sablono.core.submit_button65063);
/**
 * Creates a form reset button.
 */
sablono.core.reset_button65070 = (function sablono$core$reset_button65070(text){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),"reset",new cljs.core.Keyword(null,"value","value",305978217),text], null)], null);
});

sablono.core.reset_button = sablono.core.wrap_attrs(sablono.core.reset_button65070);
/**
 * Create a form that points to a particular method and route.
 *   e.g. (form-to [:put "/post"]
 *       ...)
 */
sablono.core.form_to65074 = (function sablono$core$form_to65074(var_args){
var args__5903__auto__ = [];
var len__5897__auto___65246 = arguments.length;
var i__5898__auto___65247 = (0);
while(true){
if((i__5898__auto___65247 < len__5897__auto___65246)){
args__5903__auto__.push((arguments[i__5898__auto___65247]));

var G__65248 = (i__5898__auto___65247 + (1));
i__5898__auto___65247 = G__65248;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return sablono.core.form_to65074.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(sablono.core.form_to65074.cljs$core$IFn$_invoke$arity$variadic = (function (p__65080,body){
var vec__65081 = p__65080;
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65081,(0),null);
var action = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65081,(1),null);
var method_str = clojure.string.upper_case(cljs.core.name(method));
var action_uri = sablono.util.to_uri(action);
return cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"get","get",1683182755),null,new cljs.core.Keyword(null,"post","post",269697687),null], null), null),method))?new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"method","method",55703592),method_str,new cljs.core.Keyword(null,"action","action",-811238024),action_uri], null)], null):new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"form","form",-1624062471),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"method","method",55703592),"POST",new cljs.core.Keyword(null,"action","action",-811238024),action_uri], null),sablono.core.hidden_field(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),(3735928559)], null),"_method",method_str)], null)),body));
}));

(sablono.core.form_to65074.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(sablono.core.form_to65074.cljs$lang$applyTo = (function (seq65076){
var G__65078 = cljs.core.first(seq65076);
var seq65076__$1 = cljs.core.next(seq65076);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__65078,seq65076__$1);
}));


sablono.core.form_to = sablono.core.wrap_attrs(sablono.core.form_to65074);

//# sourceMappingURL=sablono.core.js.map
