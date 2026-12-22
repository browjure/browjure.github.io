import "./cljs_env.js";
import "./cljs.core.js";
import "./devtools.util.js";
import "./devtools.context.js";
goog.provide('devtools.reporter');
devtools.reporter.issues_url = "https://github.com/binaryage/cljs-devtools/issues";
devtools.reporter.report_internal_error_BANG_ = (function devtools$reporter$report_internal_error_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___44016 = arguments.length;
var i__5898__auto___44017 = (0);
while(true){
if((i__5898__auto___44017 < len__5897__auto___44016)){
args__5903__auto__.push((arguments[i__5898__auto___44017]));

var G__44019 = (i__5898__auto___44017 + (1));
i__5898__auto___44017 = G__44019;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return devtools.reporter.report_internal_error_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(devtools.reporter.report_internal_error_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (e,p__43916){
var vec__43917 = p__43916;
var context = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43917,(0),null);
var footer = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__43917,(1),null);
var console__$1 = devtools.context.get_console.call(null);
try{var message = (((e instanceof Error))?(function (){var or__5162__auto__ = e.message;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return e;
}
})():e);
var header = ["%cCLJS DevTools Error%c%s","background-color:red;color:white;font-weight:bold;padding:0px 3px;border-radius:2px;","color:red",(""+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(message))];
var context_msg = (""+"In "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(devtools.util.get_lib_info())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(context)?(""+", "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(context)+"."):"."))+"\n\n");
var footer_msg = (((!((footer == null))))?footer:(""+"\n\n"+"---\n"+"Please report the issue here: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(devtools.reporter.issues_url)));
var details = [context_msg,e,footer_msg];
var group_collapsed = (console__$1["groupCollapsed"]);
var log = (console__$1["log"]);
var group_end = (console__$1["groupEnd"]);
if(cljs.core.truth_(group_collapsed)){
} else {
throw (new Error("Assert failed: group-collapsed"));
}

if(cljs.core.truth_(log)){
} else {
throw (new Error("Assert failed: log"));
}

if(cljs.core.truth_(group_end)){
} else {
throw (new Error("Assert failed: group-end"));
}

group_collapsed.apply(console__$1,header);

log.apply(console__$1,details);

return group_end.call(console__$1);
}catch (e43987){var e__$1 = e43987;
return console__$1.error("FATAL: report-internal-error! failed",e__$1);
}}));

(devtools.reporter.report_internal_error_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(devtools.reporter.report_internal_error_BANG_.cljs$lang$applyTo = (function (seq43907){
var G__43908 = cljs.core.first(seq43907);
var seq43907__$1 = cljs.core.next(seq43907);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43908,seq43907__$1);
}));


//# sourceMappingURL=devtools.reporter.js.map
