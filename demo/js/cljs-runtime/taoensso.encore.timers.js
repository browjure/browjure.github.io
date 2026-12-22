import "./cljs_env.js";
import "./cljs.core.js";
import "./taoensso.truss.js";
goog.provide('taoensso.encore.timers');

/**
 * @interface
 */
taoensso.encore.timers.ITimers = function(){};

var taoensso$encore$timers$ITimers$timer_pending_QMARK_$dyn_61141 = (function (_,task_id){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.encore.timers.timer_pending_QMARK_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(_,task_id) : m__5520__auto__.call(null,_,task_id));
} else {
var m__5518__auto__ = (taoensso.encore.timers.timer_pending_QMARK_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(_,task_id) : m__5518__auto__.call(null,_,task_id));
} else {
throw cljs.core.missing_protocol("ITimers.timer-pending?",_);
}
}
});
/**
 * Returns true iff there's a task with given id awaiting call
 */
taoensso.encore.timers.timer_pending_QMARK_ = (function taoensso$encore$timers$timer_pending_QMARK_(_,task_id){
if((((!((_ == null)))) && ((!((_.taoensso$encore$timers$ITimers$timer_pending_QMARK_$arity$2 == null)))))){
return _.taoensso$encore$timers$ITimers$timer_pending_QMARK_$arity$2(_,task_id);
} else {
return taoensso$encore$timers$ITimers$timer_pending_QMARK_$dyn_61141(_,task_id);
}
});

var taoensso$encore$timers$ITimers$timer_cancel$dyn_61144 = (function (_,task_id){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.encore.timers.timer_cancel[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(_,task_id) : m__5520__auto__.call(null,_,task_id));
} else {
var m__5518__auto__ = (taoensso.encore.timers.timer_cancel["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(_,task_id) : m__5518__auto__.call(null,_,task_id));
} else {
throw cljs.core.missing_protocol("ITimers.timer-cancel",_);
}
}
});
/**
 * Returns true iff pending task with given id was cancelled
 */
taoensso.encore.timers.timer_cancel = (function taoensso$encore$timers$timer_cancel(_,task_id){
if((((!((_ == null)))) && ((!((_.taoensso$encore$timers$ITimers$timer_cancel$arity$2 == null)))))){
return _.taoensso$encore$timers$ITimers$timer_cancel$arity$2(_,task_id);
} else {
return taoensso$encore$timers$ITimers$timer_cancel$dyn_61144(_,task_id);
}
});

var taoensso$encore$timers$ITimers$timer_call_after$dyn_61146 = (function() {
var G__61147 = null;
var G__61147__3 = (function (_,msecs,task_fn){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.encore.timers.timer_call_after[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(_,msecs,task_fn) : m__5520__auto__.call(null,_,msecs,task_fn));
} else {
var m__5518__auto__ = (taoensso.encore.timers.timer_call_after["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(_,msecs,task_fn) : m__5518__auto__.call(null,_,msecs,task_fn));
} else {
throw cljs.core.missing_protocol("ITimers.timer-call-after",_);
}
}
});
var G__61147__4 = (function (_,task_id,msecs,task_fn){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.encore.timers.timer_call_after[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(_,task_id,msecs,task_fn) : m__5520__auto__.call(null,_,task_id,msecs,task_fn));
} else {
var m__5518__auto__ = (taoensso.encore.timers.timer_call_after["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(_,task_id,msecs,task_fn) : m__5518__auto__.call(null,_,task_id,msecs,task_fn));
} else {
throw cljs.core.missing_protocol("ITimers.timer-call-after",_);
}
}
});
G__61147 = function(_,task_id,msecs,task_fn){
switch(arguments.length){
case 3:
return G__61147__3.call(this,_,task_id,msecs);
case 4:
return G__61147__4.call(this,_,task_id,msecs,task_fn);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__61147.cljs$core$IFn$_invoke$arity$3 = G__61147__3;
G__61147.cljs$core$IFn$_invoke$arity$4 = G__61147__4;
return G__61147;
})()
;
/**
 * Calls (task-fn) after given msecs, no auto binding conveyance!
 * Returns (fn cancel []) which can be used to cancel call.
 * If given `task-id`, first cancels pending task with that id.
 */
taoensso.encore.timers.timer_call_after = (function taoensso$encore$timers$timer_call_after(var_args){
var G__61049 = arguments.length;
switch (G__61049) {
case 4:
return taoensso.encore.timers.timer_call_after.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 3:
return taoensso.encore.timers.timer_call_after.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(taoensso.encore.timers.timer_call_after.cljs$core$IFn$_invoke$arity$4 = (function (_,task_id,msecs,task_fn){
if((((!((_ == null)))) && ((!((_.taoensso$encore$timers$ITimers$timer_call_after$arity$4 == null)))))){
return _.taoensso$encore$timers$ITimers$timer_call_after$arity$4(_,task_id,msecs,task_fn);
} else {
return taoensso$encore$timers$ITimers$timer_call_after$dyn_61146(_,task_id,msecs,task_fn);
}
}));

(taoensso.encore.timers.timer_call_after.cljs$core$IFn$_invoke$arity$3 = (function (_,msecs,task_fn){
if((((!((_ == null)))) && ((!((_.taoensso$encore$timers$ITimers$timer_call_after$arity$3 == null)))))){
return _.taoensso$encore$timers$ITimers$timer_call_after$arity$3(_,msecs,task_fn);
} else {
return taoensso$encore$timers$ITimers$timer_call_after$dyn_61146(_,msecs,task_fn);
}
}));

(taoensso.encore.timers.timer_call_after.cljs$lang$maxFixedArity = 4);



/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {taoensso.encore.timers.ITimers}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
taoensso.encore.timers.t_taoensso$encore$timers61090 = (function (p__61066,map__61067,cancel_mode,eager_cancel_QMARK_,by_id_,meta61091){
this.p__61066 = p__61066;
this.map__61067 = map__61067;
this.cancel_mode = cancel_mode;
this.eager_cancel_QMARK_ = eager_cancel_QMARK_;
this.by_id_ = by_id_;
this.meta61091 = meta61091;
this.cljs$lang$protocol_mask$partition0$ = 393217;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_61092,meta61091__$1){
var self__ = this;
var _61092__$1 = this;
return (new taoensso.encore.timers.t_taoensso$encore$timers61090(self__.p__61066,self__.map__61067,self__.cancel_mode,self__.eager_cancel_QMARK_,self__.by_id_,meta61091__$1));
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_61092){
var self__ = this;
var _61092__$1 = this;
return self__.meta61091;
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.call = (function (unused__23375__auto__){
var self__ = this;
var self__ = this;
var G__61099 = (arguments.length - (1));
switch (G__61099) {
case (2):
return self__.cljs$core$IFn$_invoke$arity$2((arguments[(1)]),(arguments[(2)]));

break;
case (3):
return self__.cljs$core$IFn$_invoke$arity$3((arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.apply = (function (self__,args61094){
var self__ = this;
var self____$1 = this;
var args__23376__auto__ = cljs.core.aclone(args61094);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__23376__auto__.length > (20)))?(function (){var G__61110 = args__23376__auto__.slice((0),(20));
G__61110.push(args__23376__auto__.slice((20)));

return G__61110;
})():args__23376__auto__)));
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.cljs$core$IFn$_invoke$arity$2 = (function (msecs,f){
var self__ = this;
var self = this;
return self.taoensso$encore$timers$ITimers$timer_call_after$arity$4(null,null,msecs,f);
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.cljs$core$IFn$_invoke$arity$3 = (function (id,msecs,f){
var self__ = this;
var self = this;
return self.taoensso$encore$timers$ITimers$timer_call_after$arity$4(null,id,msecs,f);
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.taoensso$encore$timers$ITimers$ = cljs.core.PROTOCOL_SENTINEL);

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.taoensso$encore$timers$ITimers$timer_pending_QMARK_$arity$2 = (function (_,id){
var self__ = this;
var ___$1 = this;
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.by_id_),id);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__61115 = temp__5823__auto__;
var done_QMARK__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__61115,(0),null);
return cljs.core.not(cljs.core.deref(done_QMARK__));
} else {
return false;
}
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.taoensso$encore$timers$ITimers$timer_cancel$arity$2 = (function (_,id){
var self__ = this;
var ___$1 = this;
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.by_id_),id);
if(cljs.core.truth_(temp__5825__auto__)){
var vec__61120 = temp__5825__auto__;
var done_QMARK__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__61120,(0),null);
var timeout_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__61120,(1),null);
if(cljs.core.truth_(cljs.core.deref(done_QMARK__))){
return null;
} else {
cljs.core.vreset_BANG_(done_QMARK__,true);

cljs.core._vreset_BANG_(self__.by_id_,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(self__.by_id_),id));

if(cljs.core.truth_(self__.eager_cancel_QMARK_)){
clearTimeout(timeout_id);
} else {
}

return true;
}
} else {
return null;
}
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.taoensso$encore$timers$ITimers$timer_call_after$arity$3 = (function (self,msecs,f){
var self__ = this;
var self__$1 = this;
return self__$1.taoensso$encore$timers$ITimers$timer_call_after$arity$4(null,null,msecs,f);
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.prototype.taoensso$encore$timers$ITimers$timer_call_after$arity$4 = (function (_,id,msecs,f){
var self__ = this;
var ___$1 = this;
if((msecs > (2147483647))){
throw taoensso.truss.ex_info_STAR_("taoensso.encore.timers",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [232,15], null),"[encore/timers] Delay exceeds `js/setTimeout` max (~24 days)",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"msecs","msecs",1711980553),msecs], null),null);
} else {
}

var done_QMARK__ = cljs.core.volatile_BANG_(false);
var timeout_id = setTimeout((function taoensso$encore$timers$run_task(){
if(cljs.core.truth_(cljs.core.deref(done_QMARK__))){
return null;
} else {
cljs.core.vreset_BANG_(done_QMARK__,true);

if((!((id == null)))){
cljs.core._vreset_BANG_(self__.by_id_,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(self__.by_id_),id));
} else {
}

return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
}
}),msecs);
var entry = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [done_QMARK__,timeout_id], null);
var ___$2 = (((!((id == null))))?(function (){
var temp__5825__auto___61158 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.by_id_),id);
if(cljs.core.truth_(temp__5825__auto___61158)){
var vec__61126_61159 = temp__5825__auto___61158;
var old_done_QMARK___61160 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__61126_61159,(0),null);
var old_timeout_id_61161 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__61126_61159,(1),null);
if(cljs.core.truth_(cljs.core.deref(old_done_QMARK___61160))){
} else {
cljs.core.vreset_BANG_(old_done_QMARK___61160,true);

if(cljs.core.truth_(self__.eager_cancel_QMARK_)){
clearTimeout(old_timeout_id_61161);
} else {
}
}
} else {
}

return cljs.core._vreset_BANG_(self__.by_id_,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core._deref(self__.by_id_),id,entry));
})()
:null);
return (function() {
var taoensso$encore$timers$cancel_task = null;
var taoensso$encore$timers$cancel_task__0 = (function (){
return taoensso$encore$timers$cancel_task.cljs$core$IFn$_invoke$arity$1(self__.eager_cancel_QMARK_);
});
var taoensso$encore$timers$cancel_task__1 = (function (remove_QMARK_){
if(cljs.core.truth_(cljs.core.deref(done_QMARK__))){
return null;
} else {
cljs.core.vreset_BANG_(done_QMARK__,true);

if((!((id == null)))){
cljs.core._vreset_BANG_(self__.by_id_,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._deref(self__.by_id_),id));
} else {
}

if(cljs.core.truth_(remove_QMARK_)){
clearTimeout(timeout_id);
} else {
}

return true;
}
});
taoensso$encore$timers$cancel_task = function(remove_QMARK_){
switch(arguments.length){
case 0:
return taoensso$encore$timers$cancel_task__0.call(this);
case 1:
return taoensso$encore$timers$cancel_task__1.call(this,remove_QMARK_);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
taoensso$encore$timers$cancel_task.cljs$core$IFn$_invoke$arity$0 = taoensso$encore$timers$cancel_task__0;
taoensso$encore$timers$cancel_task.cljs$core$IFn$_invoke$arity$1 = taoensso$encore$timers$cancel_task__1;
return taoensso$encore$timers$cancel_task;
})()
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p__61066","p__61066",1771409140,null),new cljs.core.Symbol(null,"map__61067","map__61067",804028483,null),new cljs.core.Symbol(null,"cancel-mode","cancel-mode",-1204831208,null),new cljs.core.Symbol(null,"eager-cancel?","eager-cancel?",-155238027,null),new cljs.core.Symbol(null,"by-id_","by-id_",-679332332,null),new cljs.core.Symbol(null,"meta61091","meta61091",1495940041,null)], null);
}));

(taoensso.encore.timers.t_taoensso$encore$timers61090.cljs$lang$type = true);

(taoensso.encore.timers.t_taoensso$encore$timers61090.cljs$lang$ctorStr = "taoensso.encore.timers/t_taoensso$encore$timers61090");

(taoensso.encore.timers.t_taoensso$encore$timers61090.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"taoensso.encore.timers/t_taoensso$encore$timers61090");
}));

/**
 * Positional factory function for taoensso.encore.timers/t_taoensso$encore$timers61090.
 */
taoensso.encore.timers.__GT_t_taoensso$encore$timers61090 = (function taoensso$encore$timers$__GT_t_taoensso$encore$timers61090(p__61066,map__61067,cancel_mode,eager_cancel_QMARK_,by_id_,meta61091){
return (new taoensso.encore.timers.t_taoensso$encore$timers61090(p__61066,map__61067,cancel_mode,eager_cancel_QMARK_,by_id_,meta61091));
});


/**
 * Returns a simple timer service based on `js/setTimeout`.
 *   Callbacks execute serially; keep them short to avoid delaying others.
 *   Use `:eager` cancel mode to clear cancelled timeouts immediately.
 */
taoensso.encore.timers.timer_service = (function taoensso$encore$timers$timer_service(var_args){
var G__61064 = arguments.length;
switch (G__61064) {
case 0:
return taoensso.encore.timers.timer_service.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return taoensso.encore.timers.timer_service.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(taoensso.encore.timers.timer_service.cljs$core$IFn$_invoke$arity$0 = (function (){
return taoensso.encore.timers.timer_service.cljs$core$IFn$_invoke$arity$1(null);
}));

(taoensso.encore.timers.timer_service.cljs$core$IFn$_invoke$arity$1 = (function (p__61066){
var map__61067 = p__61066;
var map__61067__$1 = cljs.core.__destructure_map(map__61067);
var cancel_mode = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__61067__$1,new cljs.core.Keyword(null,"cancel-mode","cancel-mode",1449604561),new cljs.core.Keyword(null,"lazy","lazy",-424547181));
var eager_cancel_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"eager","eager",-1427239608),(cljs.core.truth_((function (){var fexpr__61076 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"eager","eager",-1427239608),null,new cljs.core.Keyword(null,"lazy","lazy",-424547181),null], null), null);
return (fexpr__61076.cljs$core$IFn$_invoke$arity$1 ? fexpr__61076.cljs$core$IFn$_invoke$arity$1(cancel_mode) : fexpr__61076.call(null,cancel_mode));
})())?cancel_mode:taoensso.truss.failed_assertion_BANG_("taoensso.encore.timers",212,37,new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"eager","eager",-1427239608),"null",new cljs.core.Keyword(null,"lazy","lazy",-424547181),"null"], null), null),new cljs.core.Symbol(null,"cancel-mode","cancel-mode",-1204831208,null),cancel_mode,null,null)));
var by_id_ = cljs.core.volatile_BANG_(cljs.core.PersistentArrayMap.EMPTY);
return (new taoensso.encore.timers.t_taoensso$encore$timers61090(p__61066,map__61067__$1,cancel_mode,eager_cancel_QMARK_,by_id_,cljs.core.PersistentArrayMap.EMPTY));
}));

(taoensso.encore.timers.timer_service.cljs$lang$maxFixedArity = 1);

taoensso.encore.timers.default_timer_service = taoensso.encore.timers.timer_service.cljs$core$IFn$_invoke$arity$0();
/**
 * Calls (task-fn) after given number of msecs.
 *   No auto binding conveyance, use `bound-fn` to keep dynamic bindings.
 *   Callbacks execute serially; keep them short to avoid delaying others.
 * 
 *   Returns (fn cancel []) which can be used to cancel call.
 * 
 *   If given `task-id`, first auto cancels pending task with that id
 *   (handy for debouncing, time extension, etc.).
 */
taoensso.encore.timers.call_after = (function taoensso$encore$timers$call_after(var_args){
var G__61135 = arguments.length;
switch (G__61135) {
case 2:
return taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2 = (function (msecs,task_fn){
return (taoensso.encore.timers.default_timer_service.cljs$core$IFn$_invoke$arity$3 ? taoensso.encore.timers.default_timer_service.cljs$core$IFn$_invoke$arity$3(null,msecs,task_fn) : taoensso.encore.timers.default_timer_service.call(null,null,msecs,task_fn));
}));

(taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$3 = (function (task_id,msecs,task_fn){
return (taoensso.encore.timers.default_timer_service.cljs$core$IFn$_invoke$arity$3 ? taoensso.encore.timers.default_timer_service.cljs$core$IFn$_invoke$arity$3(task_id,msecs,task_fn) : taoensso.encore.timers.default_timer_service.call(null,task_id,msecs,task_fn));
}));

(taoensso.encore.timers.call_after.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=taoensso.encore.timers.js.map
