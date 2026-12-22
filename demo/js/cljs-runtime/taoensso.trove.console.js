import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./taoensso.trove.utils.js";
goog.provide('taoensso.trove.console');
taoensso.trove.console.level__GT_int = (function taoensso$trove$console$level__GT_int(x){
var G__57493 = x;
var G__57493__$1 = (((G__57493 instanceof cljs.core.Keyword))?G__57493.fqn:null);
switch (G__57493__$1) {
case "trace":
return (10);

break;
case "debug":
return (20);

break;
case "info":
return (50);

break;
case "warn":
return (60);

break;
case "error":
return (70);

break;
case "fatal":
return (80);

break;
case "report":
return (90);

break;
default:
return (-1);

}
});
taoensso.trove.console.timestamp = (function taoensso$trove$console$timestamp(){
return (new Date()).toISOString();
});
/**
 * Returns a simple log-fn that:
 *  - Clj:  logs to `*out*` using `println`.
 *  - Cljs: logs to JavaScript console.
 * 
 *   Options:
 * 
 *   `:min-level` ∈ #{nil :trace :debug :info :warn :error :fatal :report}
 *  Log calls with a lower level will noop.
 */
taoensso.trove.console.get_log_fn = (function taoensso$trove$console$get_log_fn(var_args){
var G__57500 = arguments.length;
switch (G__57500) {
case 0:
return taoensso.trove.console.get_log_fn.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return taoensso.trove.console.get_log_fn.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(taoensso.trove.console.get_log_fn.cljs$core$IFn$_invoke$arity$0 = (function (){
return taoensso.trove.console.get_log_fn.cljs$core$IFn$_invoke$arity$1(null);
}));

(taoensso.trove.console.get_log_fn.cljs$core$IFn$_invoke$arity$1 = (function (p__57505){
var map__57506 = p__57505;
var map__57506__$1 = cljs.core.__destructure_map(map__57506);
var min_level = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__57506__$1,new cljs.core.Keyword(null,"min-level","min-level",1634684919),null);
return (function taoensso$trove$console$log_fn_COLON_console(ns,coords,level,id,payload_){
if((typeof console !== 'undefined')){
if(((cljs.core.not(min_level)) || ((taoensso.trove.console.level__GT_int(level) >= taoensso.trove.console.level__GT_int(min_level))))){
var map__57512 = cljs.core.force(payload_);
var map__57512__$1 = cljs.core.__destructure_map(map__57512);
var ctx = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__57512__$1,new cljs.core.Keyword(null,"ctx","ctx",-493610118));
var msg = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__57512__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__57512__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__57512__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var combo_msg = clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.filter.cljs$core$IFn$_invoke$arity$1(cljs.core.some_QMARK_),new cljs.core.PersistentVector(null, 9, 5, cljs.core.PersistentVector.EMPTY_NODE, [taoensso.trove.console.timestamp(),level,ns,coords,(cljs.core.truth_(id)?taoensso.trove.utils.format_id(ns,id):null),msg,((cljs.core.seq(ctx))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\n")+"   ctx: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ctx)):null),((cljs.core.seq(data))?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\n")+"  data: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(data)):null),(cljs.core.truth_(error)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1("\n")+" error: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(error)):null)], null)));
var G__57515 = level;
var G__57515__$1 = (((G__57515 instanceof cljs.core.Keyword))?G__57515.fqn:null);
switch (G__57515__$1) {
case "trace":
return console.debug(combo_msg);

break;
case "debug":
return console.debug(combo_msg);

break;
case "info":
return console.info(combo_msg);

break;
case "warn":
return console.warn(combo_msg);

break;
case "error":
return console.error(combo_msg);

break;
case "fatal":
return console.error(combo_msg);

break;
case "report":
return console.info(combo_msg);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__57515__$1))));

}
} else {
return null;
}
} else {
return null;
}
});
}));

(taoensso.trove.console.get_log_fn.cljs$lang$maxFixedArity = 1);


//# sourceMappingURL=taoensso.trove.console.js.map
