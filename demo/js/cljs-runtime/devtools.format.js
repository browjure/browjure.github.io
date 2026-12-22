import "./cljs_env.js";
import "./cljs.core.js";
import "./devtools.context.js";
goog.provide('devtools.format');

/**
 * @interface
 */
devtools.format.IDevtoolsFormat = function(){};

var devtools$format$IDevtoolsFormat$_header$dyn_40153 = (function (value){
var x__5519__auto__ = (((value == null))?null:value);
var m__5520__auto__ = (devtools.format._header[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5520__auto__.call(null,value));
} else {
var m__5518__auto__ = (devtools.format._header["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5518__auto__.call(null,value));
} else {
throw cljs.core.missing_protocol("IDevtoolsFormat.-header",value);
}
}
});
devtools.format._header = (function devtools$format$_header(value){
if((((!((value == null)))) && ((!((value.devtools$format$IDevtoolsFormat$_header$arity$1 == null)))))){
return value.devtools$format$IDevtoolsFormat$_header$arity$1(value);
} else {
return devtools$format$IDevtoolsFormat$_header$dyn_40153(value);
}
});

var devtools$format$IDevtoolsFormat$_has_body$dyn_40158 = (function (value){
var x__5519__auto__ = (((value == null))?null:value);
var m__5520__auto__ = (devtools.format._has_body[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5520__auto__.call(null,value));
} else {
var m__5518__auto__ = (devtools.format._has_body["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5518__auto__.call(null,value));
} else {
throw cljs.core.missing_protocol("IDevtoolsFormat.-has-body",value);
}
}
});
devtools.format._has_body = (function devtools$format$_has_body(value){
if((((!((value == null)))) && ((!((value.devtools$format$IDevtoolsFormat$_has_body$arity$1 == null)))))){
return value.devtools$format$IDevtoolsFormat$_has_body$arity$1(value);
} else {
return devtools$format$IDevtoolsFormat$_has_body$dyn_40158(value);
}
});

var devtools$format$IDevtoolsFormat$_body$dyn_40171 = (function (value){
var x__5519__auto__ = (((value == null))?null:value);
var m__5520__auto__ = (devtools.format._body[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5520__auto__.call(null,value));
} else {
var m__5518__auto__ = (devtools.format._body["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(value) : m__5518__auto__.call(null,value));
} else {
throw cljs.core.missing_protocol("IDevtoolsFormat.-body",value);
}
}
});
devtools.format._body = (function devtools$format$_body(value){
if((((!((value == null)))) && ((!((value.devtools$format$IDevtoolsFormat$_body$arity$1 == null)))))){
return value.devtools$format$IDevtoolsFormat$_body$arity$1(value);
} else {
return devtools$format$IDevtoolsFormat$_body$dyn_40171(value);
}
});

devtools.format.setup_BANG_ = (function devtools$format$setup_BANG_(){
if(cljs.core.truth_(devtools.format._STAR_setup_done_STAR_)){
return null;
} else {
(devtools.format._STAR_setup_done_STAR_ = true);

devtools.format.make_template_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o40061 = temp__5823__auto__;
var temp__5823__auto____$1 = (o40061["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o40062 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o40062["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o40063 = temp__5823__auto____$2;
return (o40063["make_template"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format.make_group_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o40067 = temp__5823__auto__;
var temp__5823__auto____$1 = (o40067["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o40068 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o40068["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o40069 = temp__5823__auto____$2;
return (o40069["make_group"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format.make_reference_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o40072 = temp__5823__auto__;
var temp__5823__auto____$1 = (o40072["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o40073 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o40073["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o40074 = temp__5823__auto____$2;
return (o40074["make_reference"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format.make_surrogate_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o40075 = temp__5823__auto__;
var temp__5823__auto____$1 = (o40075["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o40076 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o40076["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o40077 = temp__5823__auto____$2;
return (o40077["make_surrogate"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format.render_markup_fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o40078 = temp__5823__auto__;
var temp__5823__auto____$1 = (o40078["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o40079 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o40079["templating"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o40080 = temp__5823__auto____$2;
return (o40080["render_markup"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format._LT_header_GT__fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o40082 = temp__5823__auto__;
var temp__5823__auto____$1 = (o40082["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o40083 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o40083["markup"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o40084 = temp__5823__auto____$2;
return (o40084["_LT_header_GT_"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

devtools.format._LT_standard_body_GT__fn = (function (){var temp__5823__auto__ = (devtools.context.get_root.call(null)["devtools"]);
if(cljs.core.truth_(temp__5823__auto__)){
var o40085 = temp__5823__auto__;
var temp__5823__auto____$1 = (o40085["formatters"]);
if(cljs.core.truth_(temp__5823__auto____$1)){
var o40086 = temp__5823__auto____$1;
var temp__5823__auto____$2 = (o40086["markup"]);
if(cljs.core.truth_(temp__5823__auto____$2)){
var o40087 = temp__5823__auto____$2;
return (o40087["_LT_standard_body_GT_"]);
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
})();

if(cljs.core.truth_(devtools.format.make_template_fn)){
} else {
throw (new Error("Assert failed: make-template-fn"));
}

if(cljs.core.truth_(devtools.format.make_group_fn)){
} else {
throw (new Error("Assert failed: make-group-fn"));
}

if(cljs.core.truth_(devtools.format.make_reference_fn)){
} else {
throw (new Error("Assert failed: make-reference-fn"));
}

if(cljs.core.truth_(devtools.format.make_surrogate_fn)){
} else {
throw (new Error("Assert failed: make-surrogate-fn"));
}

if(cljs.core.truth_(devtools.format.render_markup_fn)){
} else {
throw (new Error("Assert failed: render-markup-fn"));
}

if(cljs.core.truth_(devtools.format._LT_header_GT__fn)){
} else {
throw (new Error("Assert failed: <header>-fn"));
}

if(cljs.core.truth_(devtools.format._LT_standard_body_GT__fn)){
return null;
} else {
throw (new Error("Assert failed: <standard-body>-fn"));
}
}
});
devtools.format.render_markup = (function devtools$format$render_markup(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40192 = arguments.length;
var i__5898__auto___40193 = (0);
while(true){
if((i__5898__auto___40193 < len__5897__auto___40192)){
args__5903__auto__.push((arguments[i__5898__auto___40193]));

var G__40194 = (i__5898__auto___40193 + (1));
i__5898__auto___40193 = G__40194;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return devtools.format.render_markup.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(devtools.format.render_markup.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.render_markup_fn,args);
}));

(devtools.format.render_markup.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.render_markup.cljs$lang$applyTo = (function (seq40088){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq40088));
}));

devtools.format.make_template = (function devtools$format$make_template(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40197 = arguments.length;
var i__5898__auto___40198 = (0);
while(true){
if((i__5898__auto___40198 < len__5897__auto___40197)){
args__5903__auto__.push((arguments[i__5898__auto___40198]));

var G__40199 = (i__5898__auto___40198 + (1));
i__5898__auto___40198 = G__40199;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return devtools.format.make_template.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(devtools.format.make_template.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_template_fn,args);
}));

(devtools.format.make_template.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.make_template.cljs$lang$applyTo = (function (seq40091){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq40091));
}));

devtools.format.make_group = (function devtools$format$make_group(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40200 = arguments.length;
var i__5898__auto___40201 = (0);
while(true){
if((i__5898__auto___40201 < len__5897__auto___40200)){
args__5903__auto__.push((arguments[i__5898__auto___40201]));

var G__40203 = (i__5898__auto___40201 + (1));
i__5898__auto___40201 = G__40203;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return devtools.format.make_group.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(devtools.format.make_group.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_group_fn,args);
}));

(devtools.format.make_group.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.make_group.cljs$lang$applyTo = (function (seq40092){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq40092));
}));

devtools.format.make_surrogate = (function devtools$format$make_surrogate(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40204 = arguments.length;
var i__5898__auto___40205 = (0);
while(true){
if((i__5898__auto___40205 < len__5897__auto___40204)){
args__5903__auto__.push((arguments[i__5898__auto___40205]));

var G__40206 = (i__5898__auto___40205 + (1));
i__5898__auto___40205 = G__40206;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return devtools.format.make_surrogate.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(devtools.format.make_surrogate.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_surrogate_fn,args);
}));

(devtools.format.make_surrogate.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.make_surrogate.cljs$lang$applyTo = (function (seq40093){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq40093));
}));

devtools.format.template = (function devtools$format$template(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40208 = arguments.length;
var i__5898__auto___40210 = (0);
while(true){
if((i__5898__auto___40210 < len__5897__auto___40208)){
args__5903__auto__.push((arguments[i__5898__auto___40210]));

var G__40212 = (i__5898__auto___40210 + (1));
i__5898__auto___40210 = G__40212;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return devtools.format.template.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(devtools.format.template.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_template_fn,args);
}));

(devtools.format.template.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.template.cljs$lang$applyTo = (function (seq40097){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq40097));
}));

devtools.format.group = (function devtools$format$group(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40218 = arguments.length;
var i__5898__auto___40220 = (0);
while(true){
if((i__5898__auto___40220 < len__5897__auto___40218)){
args__5903__auto__.push((arguments[i__5898__auto___40220]));

var G__40224 = (i__5898__auto___40220 + (1));
i__5898__auto___40220 = G__40224;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return devtools.format.group.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(devtools.format.group.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_group_fn,args);
}));

(devtools.format.group.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.group.cljs$lang$applyTo = (function (seq40102){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq40102));
}));

devtools.format.surrogate = (function devtools$format$surrogate(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40226 = arguments.length;
var i__5898__auto___40227 = (0);
while(true){
if((i__5898__auto___40227 < len__5897__auto___40226)){
args__5903__auto__.push((arguments[i__5898__auto___40227]));

var G__40228 = (i__5898__auto___40227 + (1));
i__5898__auto___40227 = G__40228;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return devtools.format.surrogate.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(devtools.format.surrogate.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_surrogate_fn,args);
}));

(devtools.format.surrogate.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.surrogate.cljs$lang$applyTo = (function (seq40105){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq40105));
}));

devtools.format.reference = (function devtools$format$reference(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40249 = arguments.length;
var i__5898__auto___40250 = (0);
while(true){
if((i__5898__auto___40250 < len__5897__auto___40249)){
args__5903__auto__.push((arguments[i__5898__auto___40250]));

var G__40257 = (i__5898__auto___40250 + (1));
i__5898__auto___40250 = G__40257;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return devtools.format.reference.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(devtools.format.reference.cljs$core$IFn$_invoke$arity$variadic = (function (object,p__40118){
var vec__40119 = p__40118;
var state_override = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__40119,(0),null);
devtools.format.setup_BANG_();

return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format.make_reference_fn,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [object,(function (p1__40108_SHARP_){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([p1__40108_SHARP_,state_override], 0));
})], null));
}));

(devtools.format.reference.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(devtools.format.reference.cljs$lang$applyTo = (function (seq40109){
var G__40110 = cljs.core.first(seq40109);
var seq40109__$1 = cljs.core.next(seq40109);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__40110,seq40109__$1);
}));

devtools.format.standard_reference = (function devtools$format$standard_reference(target){
devtools.format.setup_BANG_();

var G__40130 = new cljs.core.Keyword(null,"ol","ol",932524051);
var G__40131 = new cljs.core.Keyword(null,"standard-ol-style","standard-ol-style",2143825615);
var G__40132 = (function (){var G__40133 = new cljs.core.Keyword(null,"li","li",723558921);
var G__40134 = new cljs.core.Keyword(null,"standard-li-style","standard-li-style",413442955);
var G__40135 = (devtools.format.make_reference_fn.cljs$core$IFn$_invoke$arity$1 ? devtools.format.make_reference_fn.cljs$core$IFn$_invoke$arity$1(target) : devtools.format.make_reference_fn.call(null,target));
return (devtools.format.make_template_fn.cljs$core$IFn$_invoke$arity$3 ? devtools.format.make_template_fn.cljs$core$IFn$_invoke$arity$3(G__40133,G__40134,G__40135) : devtools.format.make_template_fn.call(null,G__40133,G__40134,G__40135));
})();
return (devtools.format.make_template_fn.cljs$core$IFn$_invoke$arity$3 ? devtools.format.make_template_fn.cljs$core$IFn$_invoke$arity$3(G__40130,G__40131,G__40132) : devtools.format.make_template_fn.call(null,G__40130,G__40131,G__40132));
});
devtools.format.build_header = (function devtools$format$build_header(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40279 = arguments.length;
var i__5898__auto___40280 = (0);
while(true){
if((i__5898__auto___40280 < len__5897__auto___40279)){
args__5903__auto__.push((arguments[i__5898__auto___40280]));

var G__40283 = (i__5898__auto___40280 + (1));
i__5898__auto___40280 = G__40283;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return devtools.format.build_header.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(devtools.format.build_header.cljs$core$IFn$_invoke$arity$variadic = (function (args){
devtools.format.setup_BANG_();

return devtools.format.render_markup.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format._LT_header_GT__fn,args)], 0));
}));

(devtools.format.build_header.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(devtools.format.build_header.cljs$lang$applyTo = (function (seq40137){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq40137));
}));

devtools.format.standard_body_template = (function devtools$format$standard_body_template(var_args){
var args__5903__auto__ = [];
var len__5897__auto___40286 = arguments.length;
var i__5898__auto___40287 = (0);
while(true){
if((i__5898__auto___40287 < len__5897__auto___40286)){
args__5903__auto__.push((arguments[i__5898__auto___40287]));

var G__40288 = (i__5898__auto___40287 + (1));
i__5898__auto___40287 = G__40288;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return devtools.format.standard_body_template.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(devtools.format.standard_body_template.cljs$core$IFn$_invoke$arity$variadic = (function (lines,rest){
devtools.format.setup_BANG_();

var args = cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (x){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [x], null);
}),lines)], null),rest);
return devtools.format.render_markup.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.apply.cljs$core$IFn$_invoke$arity$2(devtools.format._LT_standard_body_GT__fn,args)], 0));
}));

(devtools.format.standard_body_template.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(devtools.format.standard_body_template.cljs$lang$applyTo = (function (seq40142){
var G__40143 = cljs.core.first(seq40142);
var seq40142__$1 = cljs.core.next(seq40142);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__40143,seq40142__$1);
}));


//# sourceMappingURL=devtools.format.js.map
