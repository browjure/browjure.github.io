import "./cljs_env.js";
import "./cljs.core.js";
import "./clojure.string.js";
import "./cljs.core.async.js";
import "./taoensso.encore.js";
import "./taoensso.encore.timers.js";
import "./taoensso.truss.js";
import "./taoensso.trove.js";
import "./taoensso.sente.interfaces.js";
import "./taoensso.sente.packers.edn.js";
goog.provide('taoensso.sente');
/**
 * Useful for identifying client/server mismatch
 */
taoensso.sente.sente_version = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(23),(0)], null);
taoensso.sente.node_target_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core._STAR_target_STAR_,"nodejs");
taoensso.sente.expected = (function taoensso$sente$expected(expected,x){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"expected","expected",1583670997),expected,new cljs.core.Keyword(null,"actual","actual",107306363),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.type(x),new cljs.core.Keyword(null,"value","value",305978217),x], null)], null);
});
/**
 * Returns nil if given argument is a valid [ev-id ?ev-data] form. Otherwise
 *   returns a map of validation errors like `{:wrong-type {:expected _ :actual _}}`.
 */
taoensso.sente.validate_event = (function taoensso$sente$validate_event(x){
if((!(cljs.core.vector_QMARK_(x)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"wrong-type","wrong-type",929556915),taoensso.sente.expected(new cljs.core.Keyword(null,"vector","vector",1902966158),x)], null);
} else {
if(cljs.core.not((function (){var G__64964 = cljs.core.count(x);
var fexpr__64963 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [(1),null,(2),null], null), null);
return (fexpr__64963.cljs$core$IFn$_invoke$arity$1 ? fexpr__64963.cljs$core$IFn$_invoke$arity$1(G__64964) : fexpr__64963.call(null,G__64964));
})())){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"wrong-length","wrong-length",1367572281),taoensso.sente.expected(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [(1),null,(2),null], null), null),x)], null);
} else {
var vec__64965 = x;
var ev_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__64965,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__64965,(1),null);
if((!((ev_id instanceof cljs.core.Keyword)))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"wrong-id-type","wrong-id-type",-1213601689),taoensso.sente.expected(new cljs.core.Keyword(null,"keyword","keyword",811389747),ev_id)], null);
} else {
if(cljs.core.not(cljs.core.namespace(ev_id))){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"unnamespaced-id","unnamespaced-id",1976189772),taoensso.sente.expected(new cljs.core.Keyword(null,"namespaced-keyword","namespaced-keyword",131372895),ev_id)], null);
} else {
return null;

}
}

}
}
});
/**
 * Returns given argument if it is a valid [ev-id ?ev-data] form. Otherwise
 *   throws a validation exception.
 */
taoensso.sente.assert_event = (function taoensso$sente$assert_event(x){
var temp__5825__auto___66111 = taoensso.sente.validate_event(x);
if(cljs.core.truth_(temp__5825__auto___66111)){
var errs_66112 = temp__5825__auto___66111;
throw taoensso.truss.ex_info_STAR_("taoensso.sente",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [125,5], null),"Invalid event",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"given","given",716253602),x,new cljs.core.Keyword(null,"errors","errors",-908790718),errs_66112], null),null);
} else {
}

return x;
});
/**
 * Valid [ev-id ?ev-data] form?
 */
taoensso.sente.event_QMARK_ = (function taoensso$sente$event_QMARK_(x){
return (taoensso.sente.validate_event(x) == null);
});
taoensso.sente.as_event = (function taoensso$sente$as_event(x){
var temp__5823__auto__ = taoensso.sente.validate_event(x);
if(cljs.core.truth_(temp__5823__auto__)){
var errs = temp__5823__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","bad-event","chsk/bad-event",-565206930),x], null);
} else {
return x;
}
});
taoensso.sente.client_event_msg_QMARK_ = (function taoensso$sente$client_event_msg_QMARK_(x){
var and__5160__auto__ = cljs.core.map_QMARK_(x);
if(and__5160__auto__){
var and__5160__auto____$1 = taoensso.encore.ks_GT__EQ_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861),null,new cljs.core.Keyword(null,"state","state",-1988618099),null,new cljs.core.Keyword(null,"event","event",301435442),null,new cljs.core.Keyword(null,"id","id",-1388402092),null,new cljs.core.Keyword(null,"?data","?data",-9471433),null,new cljs.core.Keyword(null,"send-fn","send-fn",351002041),null], null), null),x);
if(cljs.core.truth_(and__5160__auto____$1)){
var map__64986 = x;
var map__64986__$1 = cljs.core.__destructure_map(map__64986);
var ch_recv = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64986__$1,new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861));
var send_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64986__$1,new cljs.core.Keyword(null,"send-fn","send-fn",351002041));
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64986__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
var event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64986__$1,new cljs.core.Keyword(null,"event","event",301435442));
var and__5160__auto____$2 = taoensso.encore.chan_QMARK_(ch_recv);
if(cljs.core.truth_(and__5160__auto____$2)){
return ((cljs.core.ifn_QMARK_(send_fn)) && (((taoensso.encore.atom_QMARK_(state)) && (taoensso.sente.event_QMARK_(event)))));
} else {
return and__5160__auto____$2;
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
});
taoensso.sente.server_event_msg_QMARK_ = (function taoensso$sente$server_event_msg_QMARK_(x){
var and__5160__auto__ = cljs.core.map_QMARK_(x);
if(and__5160__auto__){
var and__5160__auto____$1 = taoensso.encore.ks_GT__EQ_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 11, [new cljs.core.Keyword(null,"?reply-fn","?reply-fn",-1479510592),null,new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861),null,new cljs.core.Keyword(null,"client-id","client-id",-464622140),null,new cljs.core.Keyword(null,"connected-uids","connected-uids",1454332231),null,new cljs.core.Keyword(null,"uid","uid",-1447769400),null,new cljs.core.Keyword(null,"event","event",301435442),null,new cljs.core.Keyword(null,"id","id",-1388402092),null,new cljs.core.Keyword(null,"send-buffers","send-buffers",-1788003787),null,new cljs.core.Keyword(null,"ring-req","ring-req",-747861961),null,new cljs.core.Keyword(null,"?data","?data",-9471433),null,new cljs.core.Keyword(null,"send-fn","send-fn",351002041),null], null), null),x);
if(cljs.core.truth_(and__5160__auto____$1)){
var map__64992 = x;
var map__64992__$1 = cljs.core.__destructure_map(map__64992);
var ch_recv = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64992__$1,new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861));
var send_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64992__$1,new cljs.core.Keyword(null,"send-fn","send-fn",351002041));
var connected_uids = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64992__$1,new cljs.core.Keyword(null,"connected-uids","connected-uids",1454332231));
var send_buffers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64992__$1,new cljs.core.Keyword(null,"send-buffers","send-buffers",-1788003787));
var ring_req = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64992__$1,new cljs.core.Keyword(null,"ring-req","ring-req",-747861961));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64992__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
var event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64992__$1,new cljs.core.Keyword(null,"event","event",301435442));
var _QMARK_reply_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__64992__$1,new cljs.core.Keyword(null,"?reply-fn","?reply-fn",-1479510592));
var and__5160__auto____$2 = taoensso.encore.chan_QMARK_(ch_recv);
if(cljs.core.truth_(and__5160__auto____$2)){
var and__5160__auto____$3 = cljs.core.ifn_QMARK_(send_fn);
if(and__5160__auto____$3){
var and__5160__auto____$4 = taoensso.encore.atom_QMARK_(connected_uids);
if(and__5160__auto____$4){
var and__5160__auto____$5 = taoensso.encore.atom_QMARK_(send_buffers);
if(and__5160__auto____$5){
var and__5160__auto____$6 = cljs.core.map_QMARK_(ring_req);
if(and__5160__auto____$6){
var and__5160__auto____$7 = taoensso.encore.nblank_str_QMARK_(client_id);
if(cljs.core.truth_(and__5160__auto____$7)){
return ((taoensso.sente.event_QMARK_(event)) && ((((_QMARK_reply_fn == null)) || (cljs.core.ifn_QMARK_(_QMARK_reply_fn)))));
} else {
return and__5160__auto____$7;
}
} else {
return and__5160__auto____$6;
}
} else {
return and__5160__auto____$5;
}
} else {
return and__5160__auto____$4;
}
} else {
return and__5160__auto____$3;
}
} else {
return and__5160__auto____$2;
}
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
});
/**
 * All server `event-msg`s go through this
 */
taoensso.sente.put_server_event_msg_GT_ch_recv_BANG_ = (function taoensso$sente$put_server_event_msg_GT_ch_recv_BANG_(ch_recv,p__65014){
var map__65016 = p__65014;
var map__65016__$1 = cljs.core.__destructure_map(map__65016);
var ev_msg = map__65016__$1;
var event = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65016__$1,new cljs.core.Keyword(null,"event","event",301435442));
var _QMARK_reply_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65016__$1,new cljs.core.Keyword(null,"?reply-fn","?reply-fn",-1479510592));
var vec__65025 = taoensso.sente.as_event(event);
var ev_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65025,(0),null);
var ev__QMARK_data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65025,(1),null);
var valid_event = vec__65025;
var ev_msg_STAR_ = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ev_msg,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"event","event",301435442),valid_event,new cljs.core.Keyword(null,"?reply-fn","?reply-fn",-1479510592),_QMARK_reply_fn,new cljs.core.Keyword(null,"id","id",-1388402092),ev_id,new cljs.core.Keyword(null,"?data","?data",-9471433),ev__QMARK_data], null)], 0));
if(cljs.core.truth_(taoensso.sente.server_event_msg_QMARK_(ev_msg_STAR_))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(ch_recv,ev_msg_STAR_);
} else {
var lfn__65028 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65028)){
var _STAR_ctx_STAR___65029_66113 = taoensso.trove._STAR_ctx_STAR_;
var G__65031_66114 = "taoensso.sente";
var G__65032_66115 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [175,7], null);
var G__65033_66116 = new cljs.core.Keyword(null,"warn","warn",-436710552);
var G__65034_66117 = new cljs.core.Keyword("sente.server","bad-event-msg","sente.server/bad-event-msg",1042963060);
var G__65035_66118 = (function (){var ctx__65030 = _STAR_ctx_STAR___65029_66113;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ev-msg","ev-msg",-2027665960),ev_msg], null)], null);
if(cljs.core.seq(ctx__65030)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65030);
} else {
return payload__14408__auto__;
}
})();
(lfn__65028.cljs$core$IFn$_invoke$arity$5 ? lfn__65028.cljs$core$IFn$_invoke$arity$5(G__65031_66114,G__65032_66115,G__65033_66116,G__65034_66117,G__65035_66118) : lfn__65028.call(null,G__65031_66114,G__65032_66115,G__65033_66116,G__65034_66117,G__65035_66118));
} else {
}

return null;
}
});
taoensso.sente.cb_error_QMARK_ = (function taoensso$sente$cb_error_QMARK_(arb_reply_clj){
var G__65039 = arb_reply_clj;
var G__65039__$1 = (((G__65039 instanceof cljs.core.Keyword))?G__65039.fqn:null);
switch (G__65039__$1) {
case "chsk/closed":
case "chsk/timeout":
case "chsk/error":
return true;

break;
default:
return false;

}
});
taoensso.sente.cb_success_QMARK_ = (function taoensso$sente$cb_success_QMARK_(arb_reply_clj){
var G__65043 = arb_reply_clj;
var G__65043__$1 = (((G__65043 instanceof cljs.core.Keyword))?G__65043.fqn:null);
switch (G__65043__$1) {
case "chsk/closed":
case "chsk/timeout":
case "chsk/error":
return false;

break;
default:
return true;

}
});
taoensso.sente.edn_packer = taoensso.sente.packers.edn.get_packer();
taoensso.sente.coerce_packer = (function taoensso$sente$coerce_packer(x){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(x,new cljs.core.Keyword(null,"edn","edn",1317840885))){
return taoensso.sente.edn_packer;
} else {
var error65049 = (function (){try{if((function (){var arg65044 = x;
if((!((arg65044 == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === arg65044.taoensso$sente$interfaces$IPacker2$)))){
return true;
} else {
if((!arg65044.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(taoensso.sente.interfaces.IPacker2,arg65044);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(taoensso.sente.interfaces.IPacker2,arg65044);
}
})()){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65052){var e = e65052;
return e;
}})();
if(cljs.core.truth_(error65049)){
return taoensso.truss.failed_assertion_BANG_("taoensso.sente",185,56,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"satisfies?","satisfies?",-2073758726),new cljs.core.Symbol("i","IPacker2","i/IPacker2",1734138180,null)], null),new cljs.core.Symbol(null,"x","x",-555367584,null),x,null,error65049);
} else {
return x;
}
}
});
taoensso.sente.make_callback_orderer = (function taoensso$sente$make_callback_orderer(){
var next_id_BANG_ = taoensso.encore.counter.cljs$core$IFn$_invoke$arity$0();
var state_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"next-id","next-id",-224240762),(0),new cljs.core.Keyword(null,"pending","pending",-220036727),cljs.core.PersistentArrayMap.EMPTY], null));
return (function taoensso$sente$make_callback_orderer_$_order_callback(callback){
var id = (next_id_BANG_.cljs$core$IFn$_invoke$arity$0 ? next_id_BANG_.cljs$core$IFn$_invoke$arity$0() : next_id_BANG_.call(null));
var called_QMARK__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
return (function() { 
var G__66121__delegate = function (args){
if(cljs.core.compare_and_set_BANG_(called_QMARK__,false,true)){
var ready = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(state_,cljs.core.PersistentVector.EMPTY,(function (p__65060){
var map__65061 = p__65060;
var map__65061__$1 = cljs.core.__destructure_map(map__65061);
var next_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65061__$1,new cljs.core.Keyword(null,"next-id","next-id",-224240762));
var pending = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65061__$1,new cljs.core.Keyword(null,"pending","pending",-220036727));
var next_id__$1 = next_id;
var pending__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(pending,id,((function (next_id__$1,map__65061,map__65061__$1,next_id,pending,id,called_QMARK__,next_id_BANG_,state_){
return (function (){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(callback,args);
});})(next_id__$1,map__65061,map__65061__$1,next_id,pending,id,called_QMARK__,next_id_BANG_,state_))
);
var ready = cljs.core.PersistentVector.EMPTY;
while(true){
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(pending__$1,next_id__$1);
if(cljs.core.truth_(temp__5823__auto__)){
var task = temp__5823__auto__;
var G__66122 = (next_id__$1 + (1));
var G__66123 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(pending__$1,next_id__$1);
var G__66124 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ready,task);
next_id__$1 = G__66122;
pending__$1 = G__66123;
ready = G__66124;
continue;
} else {
return taoensso.encore.swapped(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"next-id","next-id",-224240762),next_id__$1,new cljs.core.Keyword(null,"pending","pending",-220036727),pending__$1], null),ready);
}
break;
}
}));
var error_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var seq__65064_66125 = cljs.core.seq(ready);
var chunk__65065_66126 = null;
var count__65066_66127 = (0);
var i__65067_66128 = (0);
while(true){
if((i__65067_66128 < count__65066_66127)){
var task_66129 = chunk__65065_66126.cljs$core$IIndexed$_nth$arity$2(null,i__65067_66128);
try{(task_66129.cljs$core$IFn$_invoke$arity$0 ? task_66129.cljs$core$IFn$_invoke$arity$0() : task_66129.call(null));
}catch (e65079){var t_66130 = e65079;
cljs.core.compare_and_set_BANG_(error_,null,t_66130);
}

var G__66131 = seq__65064_66125;
var G__66132 = chunk__65065_66126;
var G__66133 = count__65066_66127;
var G__66134 = (i__65067_66128 + (1));
seq__65064_66125 = G__66131;
chunk__65065_66126 = G__66132;
count__65066_66127 = G__66133;
i__65067_66128 = G__66134;
continue;
} else {
var temp__5825__auto___66135 = cljs.core.seq(seq__65064_66125);
if(temp__5825__auto___66135){
var seq__65064_66136__$1 = temp__5825__auto___66135;
if(cljs.core.chunked_seq_QMARK_(seq__65064_66136__$1)){
var c__5694__auto___66137 = cljs.core.chunk_first(seq__65064_66136__$1);
var G__66138 = cljs.core.chunk_rest(seq__65064_66136__$1);
var G__66139 = c__5694__auto___66137;
var G__66140 = cljs.core.count(c__5694__auto___66137);
var G__66141 = (0);
seq__65064_66125 = G__66138;
chunk__65065_66126 = G__66139;
count__65066_66127 = G__66140;
i__65067_66128 = G__66141;
continue;
} else {
var task_66142 = cljs.core.first(seq__65064_66136__$1);
try{(task_66142.cljs$core$IFn$_invoke$arity$0 ? task_66142.cljs$core$IFn$_invoke$arity$0() : task_66142.call(null));
}catch (e65084){var t_66143 = e65084;
cljs.core.compare_and_set_BANG_(error_,null,t_66143);
}

var G__66144 = cljs.core.next(seq__65064_66136__$1);
var G__66145 = null;
var G__66146 = (0);
var G__66147 = (0);
seq__65064_66125 = G__66144;
chunk__65065_66126 = G__66145;
count__65066_66127 = G__66146;
i__65067_66128 = G__66147;
continue;
}
} else {
}
}
break;
}

var temp__5825__auto__ = cljs.core.deref(error_);
if(cljs.core.truth_(temp__5825__auto__)){
var error = temp__5825__auto__;
throw error;
} else {
return null;
}
} else {
return null;
}
};
var G__66121 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__66148__i = 0, G__66148__a = new Array(arguments.length -  0);
while (G__66148__i < G__66148__a.length) {G__66148__a[G__66148__i] = arguments[G__66148__i + 0]; ++G__66148__i;}
  args = new cljs.core.IndexedSeq(G__66148__a,0,null);
} 
return G__66121__delegate.call(this,args);};
G__66121.cljs$lang$maxFixedArity = 0;
G__66121.cljs$lang$applyTo = (function (arglist__66149){
var args = cljs.core.seq(arglist__66149);
return G__66121__delegate(args);
});
G__66121.cljs$core$IFn$_invoke$arity$variadic = G__66121__delegate;
return G__66121;
})()
;
});
});
taoensso.sente.make_callback_orderer_stripes = (function taoensso$sente$make_callback_orderer_stripes(n){
var orderers = cljs.core.vec(cljs.core.repeatedly.cljs$core$IFn$_invoke$arity$2(n,taoensso.sente.make_callback_orderer));
return (function (key){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(orderers,cljs.core.mod(cljs.core.hash(key),n));
});
});
taoensso.sente.on_packed = (function taoensso$sente$on_packed(order_callback,packer,ws_QMARK_,clj,_QMARK_cb_uuid,error_fn,value_fn){
var error_fn_STAR_ = (function (e){
var lfn__65088_66150 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65088_66150)){
var _STAR_ctx_STAR___65089_66151 = taoensso.trove._STAR_ctx_STAR_;
var G__65091_66152 = "taoensso.sente";
var G__65092_66153 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [223,11], null);
var G__65093_66154 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65094_66155 = new cljs.core.Keyword("sente.packer","pack-failure","sente.packer/pack-failure",1284820180);
var G__65095_66156 = (new cljs.core.Delay((function (){
var ctx__65090 = _STAR_ctx_STAR___65089_66151;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),e,new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws?","ws?",-2097626487),ws_QMARK_,new cljs.core.Keyword(null,"given","given",716253602),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),clj,new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.type(clj)], null)], null)], null);
if(cljs.core.seq(ctx__65090)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65090);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65088_66150.cljs$core$IFn$_invoke$arity$5 ? lfn__65088_66150.cljs$core$IFn$_invoke$arity$5(G__65091_66152,G__65092_66153,G__65093_66154,G__65094_66155,G__65095_66156) : lfn__65088_66150.call(null,G__65091_66152,G__65092_66153,G__65093_66154,G__65094_66155,G__65095_66156));
} else {
}


if(cljs.core.truth_(error_fn)){
return (error_fn.cljs$core$IFn$_invoke$arity$1 ? error_fn.cljs$core$IFn$_invoke$arity$1(e) : error_fn.call(null,e));
} else {
return null;
}
});
var cb_fn = (function (p__65096){
var map__65097 = p__65096;
var map__65097__$1 = cljs.core.__destructure_map(map__65097);
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65097__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65097__$1,new cljs.core.Keyword(null,"value","value",305978217));
try{if(cljs.core.truth_(error)){
return error_fn_STAR_(error);
} else {
return (value_fn.cljs$core$IFn$_invoke$arity$1 ? value_fn.cljs$core$IFn$_invoke$arity$1(value) : value_fn.call(null,value));
}
}catch (e65098){var t = e65098;
throw taoensso.truss.ex_info_STAR_("taoensso.sente",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [233,27], null),"Error after packing",cljs.core.PersistentArrayMap.EMPTY,t);
}});
var cb_fn__$1 = (cljs.core.truth_(order_callback)?(order_callback.cljs$core$IFn$_invoke$arity$1 ? order_callback.cljs$core$IFn$_invoke$arity$1(cb_fn) : order_callback.call(null,cb_fn)):cb_fn);
try{return taoensso.sente.interfaces.pack(packer,ws_QMARK_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [clj,_QMARK_cb_uuid], null),cb_fn__$1);
}catch (e65101){var t = e65101;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.ex_message(t),"Error after packing")){
throw cljs.core.ex_cause(t);
} else {
var G__65102 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),t], null);
return (cb_fn__$1.cljs$core$IFn$_invoke$arity$1 ? cb_fn__$1.cljs$core$IFn$_invoke$arity$1(G__65102) : cb_fn__$1.call(null,G__65102));
}
}});
taoensso.sente.on_unpacked = (function taoensso$sente$on_unpacked(order_callback,packer,ws_QMARK_,packed,error_fn,value_fn){
var error_fn_STAR_ = (function (e){
var lfn__65104_66158 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65104_66158)){
var _STAR_ctx_STAR___65105_66159 = taoensso.trove._STAR_ctx_STAR_;
var G__65107_66160 = "taoensso.sente";
var G__65108_66161 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [248,11], null);
var G__65109_66162 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65110_66163 = new cljs.core.Keyword("sente.packer","unpack-failure","sente.packer/unpack-failure",1920837941);
var G__65111_66164 = (new cljs.core.Delay((function (){
var ctx__65106 = _STAR_ctx_STAR___65105_66159;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),e,new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws?","ws?",-2097626487),ws_QMARK_,new cljs.core.Keyword(null,"given","given",716253602),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),packed,new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.type(packed)], null)], null)], null);
if(cljs.core.seq(ctx__65106)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65106);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65104_66158.cljs$core$IFn$_invoke$arity$5 ? lfn__65104_66158.cljs$core$IFn$_invoke$arity$5(G__65107_66160,G__65108_66161,G__65109_66162,G__65110_66163,G__65111_66164) : lfn__65104_66158.call(null,G__65107_66160,G__65108_66161,G__65109_66162,G__65110_66163,G__65111_66164));
} else {
}


if(cljs.core.truth_(error_fn)){
return (error_fn.cljs$core$IFn$_invoke$arity$1 ? error_fn.cljs$core$IFn$_invoke$arity$1(e) : error_fn.call(null,e));
} else {
return null;
}
});
var cb_fn = (function (p__65115){
var map__65116 = p__65115;
var map__65116__$1 = cljs.core.__destructure_map(map__65116);
var error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65116__$1,new cljs.core.Keyword(null,"error","error",-978969032));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65116__$1,new cljs.core.Keyword(null,"value","value",305978217));
try{if(cljs.core.truth_(error)){
return error_fn_STAR_(error);
} else {
return (value_fn.cljs$core$IFn$_invoke$arity$1 ? value_fn.cljs$core$IFn$_invoke$arity$1(value) : value_fn.call(null,value));
}
}catch (e65117){var t = e65117;
throw taoensso.truss.ex_info_STAR_("taoensso.sente",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [258,27], null),"Error after unpacking",cljs.core.PersistentArrayMap.EMPTY,t);
}});
var cb_fn__$1 = (cljs.core.truth_(order_callback)?(order_callback.cljs$core$IFn$_invoke$arity$1 ? order_callback.cljs$core$IFn$_invoke$arity$1(cb_fn) : order_callback.call(null,cb_fn)):cb_fn);
try{return taoensso.sente.interfaces.unpack(packer,ws_QMARK_,packed,cb_fn__$1);
}catch (e65118){var t = e65118;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.ex_message(t),"Error after unpacking")){
throw cljs.core.ex_cause(t);
} else {
var G__65119 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),t], null);
return (cb_fn__$1.cljs$core$IFn$_invoke$arity$1 ? cb_fn__$1.cljs$core$IFn$_invoke$arity$1(G__65119) : cb_fn__$1.call(null,G__65119));
}
}});
taoensso.sente.next_idx_BANG_ = taoensso.encore.counter.cljs$core$IFn$_invoke$arity$0();

/**
 * Returns true iff given Ring request is allowed by `allowed-origins`.
 *   `allowed-origins` may be `:all` or #{<origin> ...}.
 * 
 *   Checks the browser-set `Origin` header, falling back to `Referer` as per the
 *   OWASP CSRF Prevention Cheat Sheet. Since a same-origin request is by
 *   definition not cross-site, this doubles as an origin-based CSRF defense: it's
 *   what `make-channel-socket-server!`'s `:allowed-origins` uses, and you can also
 *   call it directly from a custom `:reject-fn`.
 */
taoensso.sente.allow_origin_QMARK_ = (function taoensso$sente$allow_origin_QMARK_(allowed_origins,ring_req){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(allowed_origins,new cljs.core.Keyword(null,"all","all",892129742))){
return true;
} else {
var headers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.Keyword(null,"headers","headers",-835030129));
var origin = cljs.core.get.cljs$core$IFn$_invoke$arity$3(headers,"origin",new cljs.core.Keyword(null,"nx","nx",-1996436366));
var have_origin_QMARK_ = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(origin,new cljs.core.Keyword(null,"nx","nx",-1996436366));
if(((have_origin_QMARK_) && (cljs.core.contains_QMARK_(cljs.core.set(allowed_origins),origin)))){
return true;
} else {
var referer = cljs.core.get.cljs$core$IFn$_invoke$arity$3(headers,"referer","");
if(cljs.core.truth_((function (){var and__5160__auto__ = (!(have_origin_QMARK_));
if(and__5160__auto__){
return taoensso.encore.rsome.cljs$core$IFn$_invoke$arity$2((function (p1__65121_SHARP_){
return clojure.string.starts_with_QMARK_(referer,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__65121_SHARP_)+"/"));
}),allowed_origins);
} else {
return and__5160__auto__;
}
})())){
return true;
} else {
return false;
}
}
}
});
taoensso.sente.csrf_ws_protocol_prefix = "sente-csrf-v1.";
taoensso.sente.csrf_token__GT_ws_protocol = (function taoensso$sente$csrf_token__GT_ws_protocol(token){
if(cljs.core.truth_(token)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(taoensso.sente.csrf_ws_protocol_prefix)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.replace(clojure.string.replace(taoensso.encore.url_encode(token),"(","%28"),")","%29")));
} else {
return null;
}
});
taoensso.sente.ring_req__GT_ws_protocols = (function taoensso$sente$ring_req__GT_ws_protocols(ring_req){
var temp__5825__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"headers","headers",-835030129),"sec-websocket-protocol"], null));
if(cljs.core.truth_(temp__5825__auto__)){
var header = temp__5825__auto__;
if(typeof header === 'string'){
return clojure.string.split.cljs$core$IFn$_invoke$arity$2(header,/\s*,\s*/);
} else {
return null;
}
} else {
return null;
}
});
taoensso.sente.ring_req__GT_csrf_ws_protocol = (function taoensso$sente$ring_req__GT_csrf_ws_protocol(ring_req){
return cljs.core.some((function (protocol){
if(clojure.string.starts_with_QMARK_(protocol,taoensso.sente.csrf_ws_protocol_prefix)){
return protocol;
} else {
return null;
}
}),taoensso.sente.ring_req__GT_ws_protocols(ring_req));
});
taoensso.sente.ring_req__GT_csrf_ws_token = (function taoensso$sente$ring_req__GT_csrf_ws_token(ring_req){
var temp__5825__auto__ = taoensso.sente.ring_req__GT_csrf_ws_protocol(ring_req);
if(cljs.core.truth_(temp__5825__auto__)){
var protocol = temp__5825__auto__;
try{return taoensso.encore.url_decode(cljs.core.subs.cljs$core$IFn$_invoke$arity$2(protocol,((taoensso.sente.csrf_ws_protocol_prefix).length)));
}catch (e65133){var _ = e65133;
return null;
}} else {
return null;
}
});
/**
 * Returns true iff given Ring request has valid CSRF token as per `csrf-token-fn`
 *   (see `make-channel-socket-server!` `:csrf-token-fn` option).
 * 
 *   Exposed to help write custom `:reject-fn`.
 *   To reject a request unless it has either a trusted origin or a valid token:
 * 
 *  (fn [ring-req]
 *    (when-not (or (allow-origin?     allowed-origins ring-req)
 *                  (valid-csrf-token? csrf-token-fn   ring-req))
 *      {:status 403}))
 */
taoensso.sente.valid_csrf_token_QMARK_ = (function taoensso$sente$valid_csrf_token_QMARK_(csrf_token_fn,ring_req){
var temp__5823__auto__ = (cljs.core.truth_(csrf_token_fn)?(csrf_token_fn.cljs$core$IFn$_invoke$arity$1 ? csrf_token_fn.cljs$core$IFn$_invoke$arity$1(ring_req) : csrf_token_fn.call(null,ring_req)):null);
if(cljs.core.truth_(temp__5823__auto__)){
var ref_token = temp__5823__auto__;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ref_token,new cljs.core.Keyword("sente","skip-CSRF-check","sente/skip-CSRF-check",-382439492))){
return true;
} else {
var csrf_token_from_client = (function (){var or__5162__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856)], null));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"headers","headers",-835030129),"x-csrf-token"], null));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"headers","headers",-835030129),"x-xsrf-token"], null));
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return taoensso.sente.ring_req__GT_csrf_ws_token(ring_req);
}
}
}
})();
return cljs.core.boolean$(taoensso.encore.const_str_EQ_(ref_token,csrf_token_from_client));
}
} else {
return false;
}
});
taoensso.sente.call_ring_handler = (function taoensso$sente$call_ring_handler(ring_async_resp_fn,ring_async_raise_fn,handler_fn){
if(cljs.core.not(ring_async_resp_fn)){
return (handler_fn.cljs$core$IFn$_invoke$arity$2 ? handler_fn.cljs$core$IFn$_invoke$arity$2(null,null) : handler_fn.call(null,null,null));
} else {
var settled_QMARK__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var settle_BANG_ = (function (f,x){
if(cljs.core.compare_and_set_BANG_(settled_QMARK__,false,true)){
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(x) : f.call(null,x));
} else {
return null;
}
});
var respond_BANG_ = (function (response){
return settle_BANG_(ring_async_resp_fn,response);
});
var raise_BANG_ = (cljs.core.truth_(ring_async_raise_fn)?(function (error){
return settle_BANG_(ring_async_raise_fn,error);
}):(function (error){
throw error;
}));
try{var temp__5829__auto___66166 = (handler_fn.cljs$core$IFn$_invoke$arity$2 ? handler_fn.cljs$core$IFn$_invoke$arity$2(respond_BANG_,raise_BANG_) : handler_fn.call(null,respond_BANG_,raise_BANG_));
if((temp__5829__auto___66166 == null)){
} else {
var response_66167 = temp__5829__auto___66166;
respond_BANG_(response_66167);
}

return null;
}catch (e65141){var t = e65141;
if(cljs.core.truth_(cljs.core.deref(settled_QMARK__))){
throw t;
} else {
raise_BANG_(t);

return null;
}
}}
});
/**
 * Takes a web server adapter[1] and returns a map with keys:
 * 
 *  :ch-recv ; core.async channel to receive `event-msg`s (internal or from clients).
 *  :send-fn                     ; (fn [user-id ev] for server>user push.
 *  :ajax-post-fn                ; Ring handler for CSRF-POST + chsk URL.
 *  :ajax-get-or-ws-handshake-fn ; Ring handler for Ring GET  + chsk URL.
 *  :connected-uids ; Watchable, read-only (atom {:ws #{_} :ajax #{_} :any #{_}}).
 * 
 *   Security options:
 * 
 *  :allowed-origins   ; e.g. #{"http://site.com" ...}, defaults to :all.
 * 
 *  :csrf-token-fn     ; ?(fn [ring-req]) -> CSRF-token for Ajax POSTs and WS handshake.
 *                     ; nil fn or `:sente/skip-CSRF-check` return val => CSRF check will be
 *                     ; SKIPPED (can pose a *CSRF SECURITY RISK* for website use cases, so
 *                     ; please ONLY do this check if you're very sure you understand the
 *                     ; security implications!).
 * 
 *  :authorized?-fn    ; ?(fn [ring-req]) -> When non-nil, (authorized?-fn <ring-req>)
 *                     ; must return truthy, otherwise connection requests will be
 *                     ; rejected with (unauthorized-fn <ring-req>) response.
 *                     ;
 *                     ; May check Authorization HTTP header, etc.
 * 
 *  :reject-fn         ; ?(fn [ring-req]) -> <?rejection-resp>. The general (recommended)
 *                     ; hook for REJECTING connection requests for ANY reason. Runs BEFORE
 *                     ; all the built-in checks: a non-nil return rejects the request with
 *                     ; that Ring response (you choose the status/body/headers), while a
 *                     ; nil return falls through to Sente's built-in CSRF/origin/authorized?
 *                     ; checks.
 *                     ;
 *                     ; Use it for custom CSRF (a signed/stateless token, double-submit
 *                     ; cookie, Fetch Metadata, Origin/Referer, ...) and for reasons Sente
 *                     ; doesn't itself model (rate limiting, IP allow/deny, maintenance, ...).
 *                     ; The public `allow-origin?` and `valid-csrf-token?` helpers are
 *                     ; handy for composing checks here.
 *                     ;
 *                     ; Note this can only ADD rejections; a nil return won't relax a
 *                     ; built-in check. To fully OWN (e.g.) CSRF, also disable the built-in
 *                     ; token check via `:csrf-token-fn` (-> `:sente/skip-CSRF-check`).
 * 
 *  :?unauthorized-fn  ; DEPRECATED, prefer the more general `:reject-fn` above (still
 *                     ; fully supported). An alternative API to the `authorized?-fn` +
 *                     ; `unauthorized-fn` pair: ?(fn [ring-req]) -> <?rejection-resp>,
 *                     ; rejecting the request with any non-nil return value.
 * 
 *   Other common options:
 * 
 *  :user-id-fn         ; (fn [ring-req]) -> unique user-id for server>user push.
 *  :handshake-data-fn  ; (fn [ring-req]) -> arb user data to append to handshake evs.
 *  :lp-timeout-ms      ; Timeout (repoll) long-polling Ajax conns after given msecs.
 *  :send-buf-ms-ajax   ; [2]
 *  :send-buf-ms-ws     ; [2]
 *  :packer             ; :edn (default), or an IPacker implementation.
 * 
 *  :ws-kalive-ms       ; Max msecs to allow WebSocket inactivity before server sends ping to client.
 *  :ws-ping-timeout-ms ; Max msecs to wait for ws-kalive ping response before concluding conn is broken.
 * 
 *  ;; When a connection is closed, Sente waits a little for possible reconnection before
 *  ;; actually marking the connection as closed. This facilitates Ajax long-polling,
 *  ;; server->client buffering, and helps to reduce event noise from spotty connections.
 *  :ms-allow-reconnect-before-close-ws   ; Msecs to wait for WebSocket conns (default: 2500)
 *  :ms-allow-reconnect-before-close-ajax ; Msecs to wait for Ajax      conns (default: 5000)
 * 
 *   [1] e.g. `(taoensso.sente.server-adapters.http-kit/get-sch-adapter)` or
 *         `(taoensso.sente.server-adapters.immutant/get-sch-adapter)`.
 *    You must have the necessary web-server dependency in your project.clj and
 *    the necessary entry in your namespace's `ns` form.
 * 
 *   [2] Optimization to allow transparent batching of rapidly-triggered
 *    server>user pushes. This is esp. important for Ajax clients which use a
 *    (slow) reconnecting poller. Actual event dispatch may occur <= given ms
 *    after send call (larger values => larger batch windows).
 */
taoensso.sente.make_channel_socket_server_BANG_ = (function taoensso$sente$make_channel_socket_server_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___66169 = arguments.length;
var i__5898__auto___66170 = (0);
while(true){
if((i__5898__auto___66170 < len__5897__auto___66169)){
args__5903__auto__.push((arguments[i__5898__auto___66170]));

var G__66171 = (i__5898__auto___66170 + (1));
i__5898__auto___66170 = G__66171;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return taoensso.sente.make_channel_socket_server_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(taoensso.sente.make_channel_socket_server_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (web_server_ch_adapter,p__65197){
var vec__65198 = p__65197;
var map__65201 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65198,(0),null);
var map__65201__$1 = cljs.core.__destructure_map(map__65201);
var ws_ping_timeout_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),taoensso.encore.ms.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"secs","secs",1532330091),(10)));
var ws_kalive_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),taoensso.encore.ms.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"secs","secs",1532330091),(25)));
var _QMARK_unauthorized_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65201__$1,new cljs.core.Keyword(null,"?unauthorized-fn","?unauthorized-fn",-1883475616));
var send_buf_ms_ws = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"send-buf-ms-ws","send-buf-ms-ws",-1149586238),(30));
var allowed_origins = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"allowed-origins","allowed-origins",1477851683),new cljs.core.Keyword(null,"all","all",892129742));
var lp_timeout_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"lp-timeout-ms","lp-timeout-ms",-1451963133),taoensso.encore.ms.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"secs","secs",1532330091),(20)));
var ms_allow_reconnect_before_close_ws = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"ms-allow-reconnect-before-close-ws","ms-allow-reconnect-before-close-ws",-1327905884),(2500));
var reject_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65201__$1,new cljs.core.Keyword(null,"reject-fn","reject-fn",1456870982));
var csrf_token_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"csrf-token-fn","csrf-token-fn",-1846298394),(function (ring_req){
var or__5162__auto__ = new cljs.core.Keyword(null,"anti-forgery-token","anti-forgery-token",806990841).cljs$core$IFn$_invoke$arity$1(ring_req);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"session","session",1008279103),new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856)], null));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"session","session",1008279103),new cljs.core.Keyword("ring.middleware.anti-forgery","anti-forgery-token","ring.middleware.anti-forgery/anti-forgery-token",571563484)], null));
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"session","session",1008279103),"__anti-forgery-token"], null));
}
}
}
}));
var packer = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"packer","packer",66077544),new cljs.core.Keyword(null,"edn","edn",1317840885));
var ms_allow_reconnect_before_close_ajax = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"ms-allow-reconnect-before-close-ajax","ms-allow-reconnect-before-close-ajax",-447786167),(5000));
var unauthorized_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"unauthorized-fn","unauthorized-fn",-2032603957),(function (_ring_req){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),(401),new cljs.core.Keyword(null,"body","body",-2049205669),"Unauthorized request"], null);
}));
var send_buf_ms_ajax = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"send-buf-ms-ajax","send-buf-ms-ajax",1546129037),(100));
var bad_origin_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"bad-origin-fn","bad-origin-fn",1385595727),(function (_ring_req){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),(403),new cljs.core.Keyword(null,"body","body",-2049205669),"Unauthorized origin"], null);
}));
var handshake_data_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"handshake-data-fn","handshake-data-fn",2011983089),(function (ring_req){
return null;
}));
var user_id_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"user-id-fn","user-id-fn",-1532150029),(function (ring_req){
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"session","session",1008279103),new cljs.core.Keyword(null,"uid","uid",-1447769400)], null));
}));
var recv_buf_or_n = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"recv-buf-or-n","recv-buf-or-n",1363950355),cljs.core.async.sliding_buffer((1000)));
var authorized_QMARK__fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65201__$1,new cljs.core.Keyword(null,"authorized?-fn","authorized?-fn",-1334669261));
var bad_csrf_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65201__$1,new cljs.core.Keyword(null,"bad-csrf-fn","bad-csrf-fn",16619032),(function (_ring_req){
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"status","status",-1997798413),(403),new cljs.core.Keyword(null,"body","body",-2049205669),"Bad CSRF token"], null);
}));
var ps65211_66173 = new cljs.core.Symbol("taoensso.encore","pos-int?","taoensso.encore/pos-int?",186070635,null);
var pf65212_66174 = taoensso.encore.pos_int_QMARK_;
var df65213_66175 = null;
var error65215_66176 = (function (){try{if(cljs.core.truth_((pf65212_66174.cljs$core$IFn$_invoke$arity$1 ? pf65212_66174.cljs$core$IFn$_invoke$arity$1(send_buf_ms_ajax) : pf65212_66174.call(null,send_buf_ms_ajax)))){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65217){var e = e65217;
return e;
}})();
if(cljs.core.truth_(error65215_66176)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",534,3,ps65211_66173,new cljs.core.Symbol(null,"send-buf-ms-ajax","send-buf-ms-ajax",-1108306732,null),send_buf_ms_ajax,df65213_66175,error65215_66176);

} else {
}

var error65221_66177 = (function (){try{if(cljs.core.truth_((pf65212_66174.cljs$core$IFn$_invoke$arity$1 ? pf65212_66174.cljs$core$IFn$_invoke$arity$1(send_buf_ms_ws) : pf65212_66174.call(null,send_buf_ms_ws)))){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65224){var e = e65224;
return e;
}})();
if(cljs.core.truth_(error65221_66177)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",534,3,ps65211_66173,new cljs.core.Symbol(null,"send-buf-ms-ws","send-buf-ms-ws",490945289,null),send_buf_ms_ws,df65213_66175,error65221_66177);

} else {
}


var error65229_66178 = (function (){try{if((function (p1__65147_SHARP_){
if((!((p1__65147_SHARP_ == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === p1__65147_SHARP_.taoensso$sente$interfaces$IServerChanAdapter$)))){
return true;
} else {
if((!p1__65147_SHARP_.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(taoensso.sente.interfaces.IServerChanAdapter,p1__65147_SHARP_);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(taoensso.sente.interfaces.IServerChanAdapter,p1__65147_SHARP_);
}
})(web_server_ch_adapter)){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65231){var e = e65231;
return e;
}})();
if(cljs.core.truth_(error65229_66178)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",535,3,cljs.core.list(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p1__65147#","p1__65147#",864348449,null)], null),cljs.core.list(new cljs.core.Symbol(null,"satisfies?","satisfies?",-433227199,null),new cljs.core.Symbol("i","IServerChanAdapter","i/IServerChanAdapter",-1683317465,null),new cljs.core.Symbol(null,"p1__65147#","p1__65147#",864348449,null))),new cljs.core.Symbol(null,"web-server-ch-adapter","web-server-ch-adapter",340117672,null),web_server_ch_adapter,null,error65229_66178);

} else {
}

var max_ms_66186 = taoensso.sente.default_client_side_ajax_timeout_ms;
if(cljs.core.truth_((function (){var and__5160__auto__ = lp_timeout_ms;
if(cljs.core.truth_(and__5160__auto__)){
return (lp_timeout_ms >= max_ms_66186);
} else {
return and__5160__auto__;
}
})())){
throw taoensso.truss.ex_info_STAR_("taoensso.sente",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [539,7], null),(""+":lp-timeout-ms must be < "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(max_ms_66186)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"lp-timeout-ms","lp-timeout-ms",-1451963133),lp_timeout_ms,new cljs.core.Keyword(null,"default-client-side-ajax-timeout-ms","default-client-side-ajax-timeout-ms",1149929762),max_ms_66186], null),null);
} else {
}

var allowed_origins__$1 = (cljs.core.truth_((function (){var arg65238 = allowed_origins;
if(cljs.core.set_QMARK_(arg65238)){
return true;
} else {
var fexpr__65245 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"all","all",892129742),null], null), null);
return (fexpr__65245.cljs$core$IFn$_invoke$arity$1 ? fexpr__65245.cljs$core$IFn$_invoke$arity$1(arg65238) : fexpr__65245.call(null,arg65238));
}
})())?allowed_origins:taoensso.truss.failed_assertion_BANG_("taoensso.sente",544,25,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"or","or",235744169),new cljs.core.Symbol(null,"set?","set?",1636014792,null),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"all","all",892129742),"null"], null), null)], null),new cljs.core.Symbol(null,"allowed-origins","allowed-origins",-1176584086,null),allowed_origins,null,null));
var ws_kalive_ms__$1 = (cljs.core.truth_(ws_kalive_ms)?cljs.core.quot(ws_kalive_ms,(2)):null);
var packer__$1 = taoensso.sente.coerce_packer(packer);
var ch_recv = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(recv_buf_or_n);
var user_id_fn__$1 = (function (ring_req,client_id){
var or__5162__auto__ = (function (){var G__65249 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(ring_req,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id);
return (user_id_fn.cljs$core$IFn$_invoke$arity$1 ? user_id_fn.cljs$core$IFn$_invoke$arity$1(G__65249) : user_id_fn.call(null,G__65249));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword("sente","nil-uid","sente/nil-uid",1458555084);
}
});
var conns_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws","ws",86841443),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"ajax","ajax",814345549),cljs.core.PersistentArrayMap.EMPTY], null));
var send_buffers_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws","ws",86841443),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"ajax","ajax",814345549),cljs.core.PersistentArrayMap.EMPTY], null));
var connected_uids_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ws","ws",86841443),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"ajax","ajax",814345549),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"any","any",1705907423),cljs.core.PersistentHashSet.EMPTY], null));
var push_pack_orderer_for = taoensso.sente.make_callback_orderer_stripes((256));
var ajax_unpack_orderer_for = taoensso.sente.make_callback_orderer_stripes((256));
var connect_uid_BANG__QMARK_ = (function (conn_type,uid){
if((((!((uid == null))))?true:(function (){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",562,36,new cljs.core.Symbol("cljs.core","some?","cljs.core/some?",-440439360,null),new cljs.core.Symbol(null,"uid","uid",192762127,null),uid,null,null);

return true;
})()
)){
} else {
throw (new Error("Assert failed: (truss/have? uid)"));
}

var newly_connected_QMARK_ = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(connected_uids_,cljs.core.PersistentVector.EMPTY,(function (p__65261){
var map__65262 = p__65261;
var map__65262__$1 = cljs.core.__destructure_map(map__65262);
var old_m = map__65262__$1;
var ws = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65262__$1,new cljs.core.Keyword(null,"ws","ws",86841443));
var ajax = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65262__$1,new cljs.core.Keyword(null,"ajax","ajax",814345549));
var any = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65262__$1,new cljs.core.Keyword(null,"any","any",1705907423));
var new_m = (function (){var G__65264 = conn_type;
var G__65264__$1 = (((G__65264 instanceof cljs.core.Keyword))?G__65264.fqn:null);
switch (G__65264__$1) {
case "ws":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ws","ws",86841443),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ws,uid),new cljs.core.Keyword(null,"ajax","ajax",814345549),ajax,new cljs.core.Keyword(null,"any","any",1705907423),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(any,uid)], null);

break;
case "ajax":
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ws","ws",86841443),ws,new cljs.core.Keyword(null,"ajax","ajax",814345549),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ajax,uid),new cljs.core.Keyword(null,"any","any",1705907423),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(any,uid)], null);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65264__$1))));

}
})();
return taoensso.encore.swapped(new_m,(function (){var old_any = new cljs.core.Keyword(null,"any","any",1705907423).cljs$core$IFn$_invoke$arity$1(old_m);
var new_any = new cljs.core.Keyword(null,"any","any",1705907423).cljs$core$IFn$_invoke$arity$1(new_m);
if((((!(cljs.core.contains_QMARK_(old_any,uid)))) && (cljs.core.contains_QMARK_(new_any,uid)))){
return new cljs.core.Keyword(null,"newly-connected","newly-connected",-2029862681);
} else {
return null;
}
})());
}));
return newly_connected_QMARK_;
});
var maybe_disconnect_uid_BANG__QMARK_ = (function (uid){
if((((!((uid == null))))?true:(function (){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",579,26,new cljs.core.Symbol("cljs.core","some?","cljs.core/some?",-440439360,null),new cljs.core.Symbol(null,"uid","uid",192762127,null),uid,null,null);

return true;
})()
)){
} else {
throw (new Error("Assert failed: (truss/have? uid)"));
}

var newly_disconnected_QMARK_ = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(connected_uids_,cljs.core.PersistentVector.EMPTY,(function (p__65273){
var map__65274 = p__65273;
var map__65274__$1 = cljs.core.__destructure_map(map__65274);
var old_m = map__65274__$1;
var ws = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65274__$1,new cljs.core.Keyword(null,"ws","ws",86841443));
var ajax = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65274__$1,new cljs.core.Keyword(null,"ajax","ajax",814345549));
var any = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65274__$1,new cljs.core.Keyword(null,"any","any",1705907423));
var conns_SINGLEQUOTE_ = cljs.core.deref(conns_);
var any_ws_clients_QMARK_ = cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"ws","ws",86841443).cljs$core$IFn$_invoke$arity$1(conns_SINGLEQUOTE_),uid);
var any_ajax_clients_QMARK_ = cljs.core.contains_QMARK_(new cljs.core.Keyword(null,"ajax","ajax",814345549).cljs$core$IFn$_invoke$arity$1(conns_SINGLEQUOTE_),uid);
var any_clients_QMARK_ = ((any_ws_clients_QMARK_) || (any_ajax_clients_QMARK_));
var new_m = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ws","ws",86841443),((any_ws_clients_QMARK_)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ws,uid):cljs.core.disj.cljs$core$IFn$_invoke$arity$2(ws,uid)),new cljs.core.Keyword(null,"ajax","ajax",814345549),((any_ajax_clients_QMARK_)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ajax,uid):cljs.core.disj.cljs$core$IFn$_invoke$arity$2(ajax,uid)),new cljs.core.Keyword(null,"any","any",1705907423),((any_clients_QMARK_)?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(any,uid):cljs.core.disj.cljs$core$IFn$_invoke$arity$2(any,uid))], null);
return taoensso.encore.swapped(new_m,(function (){var old_any = new cljs.core.Keyword(null,"any","any",1705907423).cljs$core$IFn$_invoke$arity$1(old_m);
var new_any = new cljs.core.Keyword(null,"any","any",1705907423).cljs$core$IFn$_invoke$arity$1(new_m);
if(((cljs.core.contains_QMARK_(old_any,uid)) && ((!(cljs.core.contains_QMARK_(new_any,uid)))))){
return new cljs.core.Keyword(null,"newly-disconnected","newly-disconnected",-1586164962);
} else {
return null;
}
})());
}));
return newly_disconnected_QMARK_;
});
var send_fn = (function() { 
var G__66203__delegate = function (user_id,ev,p__65277){
var vec__65278 = p__65277;
var map__65281 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65278,(0),null);
var map__65281__$1 = cljs.core.__destructure_map(map__65281);
var opts = map__65281__$1;
var flush_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65281__$1,new cljs.core.Keyword(null,"flush?","flush?",-108887231));
var uid_66204 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(user_id,new cljs.core.Keyword("sente","all-users-without-uid","sente/all-users-without-uid",-42979578)))?new cljs.core.Keyword("sente","nil-uid","sente/nil-uid",1458555084):user_id);
var __66205 = (function (){var lfn__65282 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65282)){
var _STAR_ctx_STAR___65283_66210 = taoensso.trove._STAR_ctx_STAR_;
var G__65286_66211 = "taoensso.sente";
var G__65287_66212 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [605,21], null);
var G__65288_66213 = new cljs.core.Keyword(null,"trace","trace",-1082747415);
var G__65289_66214 = new cljs.core.Keyword("sente.server","send-to-uid","sente.server/send-to-uid",988051515);
var G__65290_66215 = (function (){var ctx__65284 = _STAR_ctx_STAR___65283_66210;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid_66204,new cljs.core.Keyword(null,"ev","ev",-406827324),ev], null)], null);
if(cljs.core.seq(ctx__65284)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65284);
} else {
return payload__14408__auto__;
}
})();
(lfn__65282.cljs$core$IFn$_invoke$arity$5 ? lfn__65282.cljs$core$IFn$_invoke$arity$5(G__65286_66211,G__65287_66212,G__65288_66213,G__65289_66214,G__65290_66215) : lfn__65282.call(null,G__65286_66211,G__65287_66212,G__65288_66213,G__65289_66214,G__65290_66215));
} else {
}

return null;
})();
var __66206__$1 = (cljs.core.truth_(uid_66204)?null:(function (){throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"Support for sending to `nil` user-ids has been REMOVED. "+"Please send to `:sente/all-users-without-uid` instead."))+"\n"+"uid")))})());
var __66207__$2 = taoensso.sente.assert_event(ev);
var ev_uuid_66208 = taoensso.encore.uuid_str.cljs$core$IFn$_invoke$arity$0();
var flush_buffer_BANG__66209 = (function (conn_type){
var temp__5825__auto__ = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(send_buffers_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type], null),(function (m){
var vec__65292 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(m,uid_66204);
var ___$3 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65292,(0),null);
var ev_uuids = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65292,(1),null);
if(cljs.core.contains_QMARK_(ev_uuids,ev_uuid_66208)){
return taoensso.encore.swapped(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(m,uid_66204),cljs.core.get.cljs$core$IFn$_invoke$arity$2(m,uid_66204));
} else {
return taoensso.encore.swapped(m,null);
}
}));
if(cljs.core.truth_(temp__5825__auto__)){
var pulled = temp__5825__auto__;
var vec__65295 = pulled;
var buffered_evs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65295,(0),null);
var ev_uuids = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65295,(1),null);
if(cljs.core.vector_QMARK_(buffered_evs)){
} else {
taoensso.truss.failed_assertion_BANG_("taoensso.sente",633,23,new cljs.core.Symbol("cljs.core","vector?","cljs.core/vector?",-1550392028,null),new cljs.core.Symbol(null,"buffered-evs","buffered-evs",42083054,null),buffered_evs,null,null);

}

if(cljs.core.set_QMARK_(ev_uuids)){
} else {
taoensso.truss.failed_assertion_BANG_("taoensso.sente",634,23,new cljs.core.Symbol("cljs.core","set?","cljs.core/set?",-1176684971,null),new cljs.core.Symbol(null,"ev-uuids","ev-uuids",1824628525,null),ev_uuids,null,null);

}

return taoensso.sente.on_packed(push_pack_orderer_for(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type,uid_66204], null)),packer__$1,cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_type,new cljs.core.Keyword(null,"ws","ws",86841443)),buffered_evs,null,(function (error){
throw error;
}),(function (packed){
var G__65311 = conn_type;
var G__65312 = conns_;
var G__65313 = uid_66204;
var G__65314 = packed;
var G__65315 = cljs.core.count(buffered_evs);
return (taoensso.sente.send_buffered_server_evs_GT_clients_BANG_.cljs$core$IFn$_invoke$arity$5 ? taoensso.sente.send_buffered_server_evs_GT_clients_BANG_.cljs$core$IFn$_invoke$arity$5(G__65311,G__65312,G__65313,G__65314,G__65315) : taoensso.sente.send_buffered_server_evs_GT_clients_BANG_.call(null,G__65311,G__65312,G__65313,G__65314,G__65315));
}));
} else {
return null;
}
});
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ev,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","close","chsk/close",1840295819)], null))){
var lfn__65316_66219 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65316_66219)){
var _STAR_ctx_STAR___65317_66220 = taoensso.trove._STAR_ctx_STAR_;
var G__65319_66221 = "taoensso.sente";
var G__65320_66222 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [645,17], null);
var G__65321_66223 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65322_66224 = new cljs.core.Keyword("sente.server","close-chsk-ev","sente.server/close-chsk-ev",1205468815);
var G__65323_66225 = (function (){var ctx__65318 = _STAR_ctx_STAR___65317_66220;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid_66204], null)], null);
if(cljs.core.seq(ctx__65318)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65318);
} else {
return payload__14408__auto__;
}
})();
(lfn__65316_66219.cljs$core$IFn$_invoke$arity$5 ? lfn__65316_66219.cljs$core$IFn$_invoke$arity$5(G__65319_66221,G__65320_66222,G__65321_66223,G__65322_66224,G__65323_66225) : lfn__65316_66219.call(null,G__65319_66221,G__65320_66222,G__65321_66223,G__65322_66224,G__65323_66225));
} else {
}


if(cljs.core.truth_(flush_QMARK_)){
flush_buffer_BANG__66209(new cljs.core.Keyword(null,"ws","ws",86841443));

flush_buffer_BANG__66209(new cljs.core.Keyword(null,"ajax","ajax",814345549));
} else {
}

var seq__65324_66228 = cljs.core.seq(cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ws","ws",86841443),uid_66204], null))));
var chunk__65325_66229 = null;
var count__65326_66230 = (0);
var i__65327_66231 = (0);
while(true){
if((i__65327_66231 < count__65326_66230)){
var vec__65335_66232 = chunk__65325_66229.cljs$core$IIndexed$_nth$arity$2(null,i__65327_66231);
var _QMARK_sch_66233 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65335_66232,(0),null);
var _udt_66234 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65335_66232,(1),null);
var temp__5825__auto___66235 = _QMARK_sch_66233;
if(cljs.core.truth_(temp__5825__auto___66235)){
var sch_66236 = temp__5825__auto___66235;
taoensso.sente.interfaces.sch_close_BANG_(sch_66236);
} else {
}


var G__66237 = seq__65324_66228;
var G__66238 = chunk__65325_66229;
var G__66239 = count__65326_66230;
var G__66240 = (i__65327_66231 + (1));
seq__65324_66228 = G__66237;
chunk__65325_66229 = G__66238;
count__65326_66230 = G__66239;
i__65327_66231 = G__66240;
continue;
} else {
var temp__5825__auto___66241 = cljs.core.seq(seq__65324_66228);
if(temp__5825__auto___66241){
var seq__65324_66242__$1 = temp__5825__auto___66241;
if(cljs.core.chunked_seq_QMARK_(seq__65324_66242__$1)){
var c__5694__auto___66243 = cljs.core.chunk_first(seq__65324_66242__$1);
var G__66244 = cljs.core.chunk_rest(seq__65324_66242__$1);
var G__66245 = c__5694__auto___66243;
var G__66246 = cljs.core.count(c__5694__auto___66243);
var G__66247 = (0);
seq__65324_66228 = G__66244;
chunk__65325_66229 = G__66245;
count__65326_66230 = G__66246;
i__65327_66231 = G__66247;
continue;
} else {
var vec__65338_66248 = cljs.core.first(seq__65324_66242__$1);
var _QMARK_sch_66249 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65338_66248,(0),null);
var _udt_66250 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65338_66248,(1),null);
var temp__5825__auto___66251__$1 = _QMARK_sch_66249;
if(cljs.core.truth_(temp__5825__auto___66251__$1)){
var sch_66252 = temp__5825__auto___66251__$1;
taoensso.sente.interfaces.sch_close_BANG_(sch_66252);
} else {
}


var G__66253 = cljs.core.next(seq__65324_66242__$1);
var G__66254 = null;
var G__66255 = (0);
var G__66256 = (0);
seq__65324_66228 = G__66253;
chunk__65325_66229 = G__66254;
count__65326_66230 = G__66255;
i__65327_66231 = G__66256;
continue;
}
} else {
}
}
break;
}

var seq__65341_66257 = cljs.core.seq(cljs.core.vals(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ajax","ajax",814345549),uid_66204], null))));
var chunk__65342_66258 = null;
var count__65343_66259 = (0);
var i__65344_66260 = (0);
while(true){
if((i__65344_66260 < count__65343_66259)){
var vec__65351_66261 = chunk__65342_66258.cljs$core$IIndexed$_nth$arity$2(null,i__65344_66260);
var _QMARK_sch_66262 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65351_66261,(0),null);
var _udt_66263 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65351_66261,(1),null);
var temp__5825__auto___66264 = _QMARK_sch_66262;
if(cljs.core.truth_(temp__5825__auto___66264)){
var sch_66265 = temp__5825__auto___66264;
taoensso.sente.interfaces.sch_close_BANG_(sch_66265);
} else {
}


var G__66266 = seq__65341_66257;
var G__66267 = chunk__65342_66258;
var G__66268 = count__65343_66259;
var G__66269 = (i__65344_66260 + (1));
seq__65341_66257 = G__66266;
chunk__65342_66258 = G__66267;
count__65343_66259 = G__66268;
i__65344_66260 = G__66269;
continue;
} else {
var temp__5825__auto___66270 = cljs.core.seq(seq__65341_66257);
if(temp__5825__auto___66270){
var seq__65341_66272__$1 = temp__5825__auto___66270;
if(cljs.core.chunked_seq_QMARK_(seq__65341_66272__$1)){
var c__5694__auto___66273 = cljs.core.chunk_first(seq__65341_66272__$1);
var G__66274 = cljs.core.chunk_rest(seq__65341_66272__$1);
var G__66275 = c__5694__auto___66273;
var G__66276 = cljs.core.count(c__5694__auto___66273);
var G__66277 = (0);
seq__65341_66257 = G__66274;
chunk__65342_66258 = G__66275;
count__65343_66259 = G__66276;
i__65344_66260 = G__66277;
continue;
} else {
var vec__65354_66278 = cljs.core.first(seq__65341_66272__$1);
var _QMARK_sch_66279 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65354_66278,(0),null);
var _udt_66280 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65354_66278,(1),null);
var temp__5825__auto___66281__$1 = _QMARK_sch_66279;
if(cljs.core.truth_(temp__5825__auto___66281__$1)){
var sch_66283 = temp__5825__auto___66281__$1;
taoensso.sente.interfaces.sch_close_BANG_(sch_66283);
} else {
}


var G__66284 = cljs.core.next(seq__65341_66272__$1);
var G__66285 = null;
var G__66286 = (0);
var G__66287 = (0);
seq__65341_66257 = G__66284;
chunk__65342_66258 = G__66285;
count__65343_66259 = G__66286;
i__65344_66260 = G__66287;
continue;
}
} else {
}
}
break;
}
} else {
var seq__65357_66289 = cljs.core.seq(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ws","ws",86841443),new cljs.core.Keyword(null,"ajax","ajax",814345549)], null));
var chunk__65358_66290 = null;
var count__65359_66291 = (0);
var i__65360_66292 = (0);
while(true){
if((i__65360_66292 < count__65359_66291)){
var conn_type_66293 = chunk__65358_66290.cljs$core$IIndexed$_nth$arity$2(null,i__65360_66292);
taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(send_buffers_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type_66293,uid_66204], null),((function (seq__65357_66289,chunk__65358_66290,count__65359_66291,i__65360_66292,conn_type_66293,uid_66204,__66205,__66206__$1,__66207__$2,ev_uuid_66208,flush_buffer_BANG__66209,vec__65278,map__65281,map__65281__$1,opts,flush_QMARK_,allowed_origins__$1,ws_kalive_ms__$1,packer__$1,ch_recv,user_id_fn__$1,conns_,send_buffers_,connected_uids_,push_pack_orderer_for,ajax_unpack_orderer_for,connect_uid_BANG__QMARK_,maybe_disconnect_uid_BANG__QMARK_,vec__65198,map__65201,map__65201__$1,ws_ping_timeout_ms,ws_kalive_ms,_QMARK_unauthorized_fn,send_buf_ms_ws,allowed_origins,lp_timeout_ms,ms_allow_reconnect_before_close_ws,reject_fn,csrf_token_fn,packer,ms_allow_reconnect_before_close_ajax,unauthorized_fn,send_buf_ms_ajax,bad_origin_fn,handshake_data_fn,user_id_fn,recv_buf_or_n,authorized_QMARK__fn,bad_csrf_fn){
return (function (_QMARK_v){
if(cljs.core.not(_QMARK_v)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ev], null),cljs.core.PersistentHashSet.createAsIfByAssoc([ev_uuid_66208])], null);
} else {
var vec__65367 = _QMARK_v;
var buffered_evs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65367,(0),null);
var ev_uuids = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65367,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.conj.cljs$core$IFn$_invoke$arity$2(buffered_evs,ev),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ev_uuids,ev_uuid_66208)], null);
}
});})(seq__65357_66289,chunk__65358_66290,count__65359_66291,i__65360_66292,conn_type_66293,uid_66204,__66205,__66206__$1,__66207__$2,ev_uuid_66208,flush_buffer_BANG__66209,vec__65278,map__65281,map__65281__$1,opts,flush_QMARK_,allowed_origins__$1,ws_kalive_ms__$1,packer__$1,ch_recv,user_id_fn__$1,conns_,send_buffers_,connected_uids_,push_pack_orderer_for,ajax_unpack_orderer_for,connect_uid_BANG__QMARK_,maybe_disconnect_uid_BANG__QMARK_,vec__65198,map__65201,map__65201__$1,ws_ping_timeout_ms,ws_kalive_ms,_QMARK_unauthorized_fn,send_buf_ms_ws,allowed_origins,lp_timeout_ms,ms_allow_reconnect_before_close_ws,reject_fn,csrf_token_fn,packer,ms_allow_reconnect_before_close_ajax,unauthorized_fn,send_buf_ms_ajax,bad_origin_fn,handshake_data_fn,user_id_fn,recv_buf_or_n,authorized_QMARK__fn,bad_csrf_fn))
);


var G__66295 = seq__65357_66289;
var G__66296 = chunk__65358_66290;
var G__66297 = count__65359_66291;
var G__66298 = (i__65360_66292 + (1));
seq__65357_66289 = G__66295;
chunk__65358_66290 = G__66296;
count__65359_66291 = G__66297;
i__65360_66292 = G__66298;
continue;
} else {
var temp__5825__auto___66299 = cljs.core.seq(seq__65357_66289);
if(temp__5825__auto___66299){
var seq__65357_66300__$1 = temp__5825__auto___66299;
if(cljs.core.chunked_seq_QMARK_(seq__65357_66300__$1)){
var c__5694__auto___66301 = cljs.core.chunk_first(seq__65357_66300__$1);
var G__66302 = cljs.core.chunk_rest(seq__65357_66300__$1);
var G__66303 = c__5694__auto___66301;
var G__66304 = cljs.core.count(c__5694__auto___66301);
var G__66305 = (0);
seq__65357_66289 = G__66302;
chunk__65358_66290 = G__66303;
count__65359_66291 = G__66304;
i__65360_66292 = G__66305;
continue;
} else {
var conn_type_66306 = cljs.core.first(seq__65357_66300__$1);
taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(send_buffers_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type_66306,uid_66204], null),((function (seq__65357_66289,chunk__65358_66290,count__65359_66291,i__65360_66292,conn_type_66306,seq__65357_66300__$1,temp__5825__auto___66299,uid_66204,__66205,__66206__$1,__66207__$2,ev_uuid_66208,flush_buffer_BANG__66209,vec__65278,map__65281,map__65281__$1,opts,flush_QMARK_,allowed_origins__$1,ws_kalive_ms__$1,packer__$1,ch_recv,user_id_fn__$1,conns_,send_buffers_,connected_uids_,push_pack_orderer_for,ajax_unpack_orderer_for,connect_uid_BANG__QMARK_,maybe_disconnect_uid_BANG__QMARK_,vec__65198,map__65201,map__65201__$1,ws_ping_timeout_ms,ws_kalive_ms,_QMARK_unauthorized_fn,send_buf_ms_ws,allowed_origins,lp_timeout_ms,ms_allow_reconnect_before_close_ws,reject_fn,csrf_token_fn,packer,ms_allow_reconnect_before_close_ajax,unauthorized_fn,send_buf_ms_ajax,bad_origin_fn,handshake_data_fn,user_id_fn,recv_buf_or_n,authorized_QMARK__fn,bad_csrf_fn){
return (function (_QMARK_v){
if(cljs.core.not(_QMARK_v)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [ev], null),cljs.core.PersistentHashSet.createAsIfByAssoc([ev_uuid_66208])], null);
} else {
var vec__65370 = _QMARK_v;
var buffered_evs = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65370,(0),null);
var ev_uuids = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65370,(1),null);
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.conj.cljs$core$IFn$_invoke$arity$2(buffered_evs,ev),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ev_uuids,ev_uuid_66208)], null);
}
});})(seq__65357_66289,chunk__65358_66290,count__65359_66291,i__65360_66292,conn_type_66306,seq__65357_66300__$1,temp__5825__auto___66299,uid_66204,__66205,__66206__$1,__66207__$2,ev_uuid_66208,flush_buffer_BANG__66209,vec__65278,map__65281,map__65281__$1,opts,flush_QMARK_,allowed_origins__$1,ws_kalive_ms__$1,packer__$1,ch_recv,user_id_fn__$1,conns_,send_buffers_,connected_uids_,push_pack_orderer_for,ajax_unpack_orderer_for,connect_uid_BANG__QMARK_,maybe_disconnect_uid_BANG__QMARK_,vec__65198,map__65201,map__65201__$1,ws_ping_timeout_ms,ws_kalive_ms,_QMARK_unauthorized_fn,send_buf_ms_ws,allowed_origins,lp_timeout_ms,ms_allow_reconnect_before_close_ws,reject_fn,csrf_token_fn,packer,ms_allow_reconnect_before_close_ajax,unauthorized_fn,send_buf_ms_ajax,bad_origin_fn,handshake_data_fn,user_id_fn,recv_buf_or_n,authorized_QMARK__fn,bad_csrf_fn))
);


var G__66308 = cljs.core.next(seq__65357_66300__$1);
var G__66309 = null;
var G__66310 = (0);
var G__66311 = (0);
seq__65357_66289 = G__66308;
chunk__65358_66290 = G__66309;
count__65359_66291 = G__66310;
i__65360_66292 = G__66311;
continue;
}
} else {
}
}
break;
}

if(cljs.core.truth_(flush_QMARK_)){
flush_buffer_BANG__66209(new cljs.core.Keyword(null,"ws","ws",86841443));

flush_buffer_BANG__66209(new cljs.core.Keyword(null,"ajax","ajax",814345549));
} else {
taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(send_buf_ms_ws,(function (){
return flush_buffer_BANG__66209(new cljs.core.Keyword(null,"ws","ws",86841443));
}));

taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(send_buf_ms_ajax,(function (){
return flush_buffer_BANG__66209(new cljs.core.Keyword(null,"ajax","ajax",814345549));
}));
}
}

return null;
};
var G__66203 = function (user_id,ev,var_args){
var p__65277 = null;
if (arguments.length > 2) {
var G__66312__i = 0, G__66312__a = new Array(arguments.length -  2);
while (G__66312__i < G__66312__a.length) {G__66312__a[G__66312__i] = arguments[G__66312__i + 2]; ++G__66312__i;}
  p__65277 = new cljs.core.IndexedSeq(G__66312__a,0,null);
} 
return G__66203__delegate.call(this,user_id,ev,p__65277);};
G__66203.cljs$lang$maxFixedArity = 2;
G__66203.cljs$lang$applyTo = (function (arglist__66313){
var user_id = cljs.core.first(arglist__66313);
arglist__66313 = cljs.core.next(arglist__66313);
var ev = cljs.core.first(arglist__66313);
var p__65277 = cljs.core.rest(arglist__66313);
return G__66203__delegate(user_id,ev,p__65277);
});
G__66203.cljs$core$IFn$_invoke$arity$variadic = G__66203__delegate;
return G__66203;
})()
;
var bad_csrf_QMARK_ = (function (ring_req){
if((csrf_token_fn == null)){
return false;
} else {
return (!(taoensso.sente.valid_csrf_token_QMARK_(csrf_token_fn,ring_req)));
}
});
var unauthorized_QMARK_ = (function (ring_req){
if((authorized_QMARK__fn == null)){
return false;
} else {
return cljs.core.not((authorized_QMARK__fn.cljs$core$IFn$_invoke$arity$1 ? authorized_QMARK__fn.cljs$core$IFn$_invoke$arity$1(ring_req) : authorized_QMARK__fn.call(null,ring_req)));
}
});
var possible_rejection_resp = (function (ring_req){
var b2__10787__auto__ = (function (){var temp__5825__auto__ = reject_fn;
if(cljs.core.truth_(temp__5825__auto__)){
var rf = temp__5825__auto__;
return (rf.cljs$core$IFn$_invoke$arity$1 ? rf.cljs$core$IFn$_invoke$arity$1(ring_req) : rf.call(null,ring_req));
} else {
return null;
}
})();
if((b2__10787__auto__ == null)){
if(bad_csrf_QMARK_(ring_req)){
return (bad_csrf_fn.cljs$core$IFn$_invoke$arity$1 ? bad_csrf_fn.cljs$core$IFn$_invoke$arity$1(ring_req) : bad_csrf_fn.call(null,ring_req));
} else {
if(taoensso.sente.allow_origin_QMARK_(allowed_origins__$1,ring_req)){
if(unauthorized_QMARK_(ring_req)){
return (unauthorized_fn.cljs$core$IFn$_invoke$arity$1 ? unauthorized_fn.cljs$core$IFn$_invoke$arity$1(ring_req) : unauthorized_fn.call(null,ring_req));
} else {
var b2__10787__auto____$1 = (function (){var temp__5825__auto__ = _QMARK_unauthorized_fn;
if(cljs.core.truth_(temp__5825__auto__)){
var uf = temp__5825__auto__;
return (uf.cljs$core$IFn$_invoke$arity$1 ? uf.cljs$core$IFn$_invoke$arity$1(ring_req) : uf.call(null,ring_req));
} else {
return null;
}
})();
if((b2__10787__auto____$1 == null)){
return null;
} else {
var unauthorized_resp = b2__10787__auto____$1;
return unauthorized_resp;
}
}
} else {
return (bad_origin_fn.cljs$core$IFn$_invoke$arity$1 ? bad_origin_fn.cljs$core$IFn$_invoke$arity$1(ring_req) : bad_origin_fn.call(null,ring_req));
}
}
} else {
var reject_resp = b2__10787__auto__;
return reject_resp;
}
});
var ev_msg_const = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861),ch_recv,new cljs.core.Keyword(null,"send-fn","send-fn",351002041),send_fn,new cljs.core.Keyword(null,"connected-uids","connected-uids",1454332231),connected_uids_,new cljs.core.Keyword(null,"send-buffers","send-buffers",-1788003787),send_buffers_], null);
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861),ch_recv,new cljs.core.Keyword(null,"send-fn","send-fn",351002041),send_fn,new cljs.core.Keyword(null,"connected-uids_","connected-uids_",344311359),connected_uids_,new cljs.core.Keyword(null,"connected-uids","connected-uids",1454332231),connected_uids_,new cljs.core.Keyword(null,"private","private",-558947994),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"conns_","conns_",726827576),conns_,new cljs.core.Keyword(null,"send-buffers_","send-buffers_",1447919847),send_buffers_], null),new cljs.core.Keyword(null,"ajax-post-fn","ajax-post-fn",1830071264),(function() {
var taoensso$sente$ring_handler = null;
var taoensso$sente$ring_handler__1 = (function (ring_req){
return taoensso$sente$ring_handler.cljs$core$IFn$_invoke$arity$3(ring_req,null,null);
});
var taoensso$sente$ring_handler__3 = (function (ring_req,_QMARK_ring_async_resp_fn,_QMARK_ring_async_raise_fn){
return taoensso.sente.call_ring_handler(_QMARK_ring_async_resp_fn,_QMARK_ring_async_raise_fn,(function (_QMARK_ring_async_resp_fn__$1,_QMARK_ring_async_raise_fn__$1){
var b2__10778__auto__ = possible_rejection_resp(ring_req);
if(cljs.core.truth_(b2__10778__auto__)){
var resp = b2__10778__auto__;
return resp;
} else {
return taoensso.sente.interfaces.ring_req__GT_server_ch_resp(web_server_ch_adapter,ring_req,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ring-async-resp-fn","ring-async-resp-fn",-689911654),_QMARK_ring_async_resp_fn__$1,new cljs.core.Keyword(null,"ring-async-raise-fn","ring-async-raise-fn",744112799),_QMARK_ring_async_raise_fn__$1,new cljs.core.Keyword(null,"on-open","on-open",-1391088163),(function (server_ch,websocket_QMARK_){
if(cljs.core.not(websocket_QMARK_)){
} else {
throw (new Error("Assert failed: (not websocket?)"));
}

var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.Keyword(null,"params","params",710516235));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(params,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
var binary_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(params,new cljs.core.Keyword(null,"binary?","binary?",-589404570));
var packed = ((cljs.core.not(binary_QMARK_))?cljs.core.get.cljs$core$IFn$_invoke$arity$2(params,new cljs.core.Keyword(null,"ppstr","ppstr",1557495252)):(function (){var body = cljs.core.get.cljs$core$IFn$_invoke$arity$3(ring_req,new cljs.core.Keyword("taoensso.sente","ajax-body","taoensso.sente/ajax-body",607271631),new cljs.core.Keyword(null,"body","body",-2049205669).cljs$core$IFn$_invoke$arity$1(ring_req));
return body;
})());
taoensso.sente.on_unpacked(ajax_unpack_orderer_for(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [user_id_fn__$1(ring_req,client_id),client_id], null)),packer__$1,websocket_QMARK_,packed,(function (error){
throw error;
}),(function (p__65373){
var vec__65374 = p__65373;
var ev_clj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65374,(0),null);
var has_cb_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65374,(1),null);
var replied_QMARK__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
var reply_fn = (function (arb_reply_clj){
if(cljs.core.compare_and_set_BANG_(replied_QMARK__,false,true)){
var lfn__65377_66323 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65377_66323)){
var _STAR_ctx_STAR___65378_66324 = taoensso.trove._STAR_ctx_STAR_;
var G__65380_66325 = "taoensso.sente";
var G__65381_66326 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [773,36], null);
var G__65382_66327 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65383_66328 = new cljs.core.Keyword("sente.server","send-reply","sente.server/send-reply",-1617015738);
var G__65384_66329 = (new cljs.core.Delay((function (){
var ctx__65379 = _STAR_ctx_STAR___65378_66324;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"uid","uid",-1447769400),user_id_fn__$1(ring_req,client_id),new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),websocket_QMARK_,new cljs.core.Keyword(null,"reply","reply",1144328671),arb_reply_clj], null)], null);
if(cljs.core.seq(ctx__65379)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65379);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65377_66323.cljs$core$IFn$_invoke$arity$5 ? lfn__65377_66323.cljs$core$IFn$_invoke$arity$5(G__65380_66325,G__65381_66326,G__65382_66327,G__65383_66328,G__65384_66329) : lfn__65377_66323.call(null,G__65380_66325,G__65381_66326,G__65382_66327,G__65383_66328,G__65384_66329));
} else {
}


if(cljs.core.truth_(taoensso.sente.interfaces.sch_open_QMARK_(server_ch))){
taoensso.sente.on_packed(null,packer__$1,websocket_QMARK_,arb_reply_clj,null,(function (error){
throw error;
}),(function (packed__$1){
return taoensso.sente.interfaces.sch_send_BANG_(server_ch,websocket_QMARK_,packed__$1);
}));

return true;
} else {
return null;
}
} else {
return null;
}
});
taoensso.sente.put_server_event_msg_GT_ch_recv_BANG_(ch_recv,taoensso.encore.merge.cljs$core$IFn$_invoke$arity$2(ev_msg_const,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"ring-req","ring-req",-747861961),ring_req,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id,new cljs.core.Keyword(null,"event","event",301435442),ev_clj,new cljs.core.Keyword(null,"uid","uid",-1447769400),user_id_fn__$1(ring_req,client_id),new cljs.core.Keyword(null,"?reply-fn","?reply-fn",-1479510592),(cljs.core.truth_(has_cb_QMARK_)?reply_fn:null)], null)));

if(cljs.core.truth_(has_cb_QMARK_)){
var temp__5825__auto__ = lp_timeout_ms;
if(cljs.core.truth_(temp__5825__auto__)){
var ms = temp__5825__auto__;
return taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(ms,(function (){
return reply_fn(new cljs.core.Keyword("chsk","timeout","chsk/timeout",-319776489));
}));
} else {
return null;
}
} else {
return reply_fn(new cljs.core.Keyword("chsk","dummy-cb-200","chsk/dummy-cb-200",-1663130337));
}
}));

return null;
})], null));
}
}));
});
taoensso$sente$ring_handler = function(ring_req,_QMARK_ring_async_resp_fn,_QMARK_ring_async_raise_fn){
switch(arguments.length){
case 1:
return taoensso$sente$ring_handler__1.call(this,ring_req);
case 3:
return taoensso$sente$ring_handler__3.call(this,ring_req,_QMARK_ring_async_resp_fn,_QMARK_ring_async_raise_fn);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
taoensso$sente$ring_handler.cljs$core$IFn$_invoke$arity$1 = taoensso$sente$ring_handler__1;
taoensso$sente$ring_handler.cljs$core$IFn$_invoke$arity$3 = taoensso$sente$ring_handler__3;
return taoensso$sente$ring_handler;
})()
,new cljs.core.Keyword(null,"ajax-get-or-ws-handshake-fn","ajax-get-or-ws-handshake-fn",-1210409233),(function() {
var taoensso$sente$ring_handler = null;
var taoensso$sente$ring_handler__1 = (function (ring_req){
return taoensso$sente$ring_handler.cljs$core$IFn$_invoke$arity$3(ring_req,null,null);
});
var taoensso$sente$ring_handler__3 = (function (ring_req,_QMARK_ring_async_resp_fn,_QMARK_ring_async_raise_fn){
return taoensso.sente.call_ring_handler(_QMARK_ring_async_resp_fn,_QMARK_ring_async_raise_fn,(function (_QMARK_ring_async_resp_fn__$1,_QMARK_ring_async_raise_fn__$1){
var conn_id = taoensso.encore.nanoid.cljs$core$IFn$_invoke$arity$1((10));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ring_req,new cljs.core.Keyword(null,"params","params",710516235));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(params,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
var uid = user_id_fn__$1(ring_req,client_id);
var ws_protocol = cljs.core.first(taoensso.sente.ring_req__GT_ws_protocols(ring_req));
if(clojure.string.blank_QMARK_(client_id)){
var error = taoensso.truss.ex_info_STAR_("taoensso.sente",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [819,19], null),"Client's Ring request doesn't have a client id. Does your server have the necessary keyword Ring middleware (`wrap-params` & `wrap-keyword-params`)?",new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ring-req","ring-req",-747861961),ring_req,new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null),null);
var lfn__65385_66334 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65385_66334)){
var _STAR_ctx_STAR___65386_66335 = taoensso.trove._STAR_ctx_STAR_;
var G__65388_66336 = "taoensso.sente";
var G__65389_66337 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [823,15], null);
var G__65390_66338 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65391_66339 = new cljs.core.Keyword("sente.server","no-client-id","sente.server/no-client-id",946135555);
var G__65392_66340 = (function (){var ctx__65387 = _STAR_ctx_STAR___65386_66335;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),error,new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id], null)], null);
if(cljs.core.seq(ctx__65387)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65387);
} else {
return payload__14408__auto__;
}
})();
(lfn__65385_66334.cljs$core$IFn$_invoke$arity$5 ? lfn__65385_66334.cljs$core$IFn$_invoke$arity$5(G__65388_66336,G__65389_66337,G__65390_66338,G__65391_66339,G__65392_66340) : lfn__65385_66334.call(null,G__65388_66336,G__65389_66337,G__65390_66338,G__65391_66339,G__65392_66340));
} else {
}


throw error;
} else {
var b2__10778__auto__ = possible_rejection_resp(ring_req);
if(cljs.core.truth_(b2__10778__auto__)){
var resp = b2__10778__auto__;
return resp;
} else {
var pack_order_callback = taoensso.sente.make_callback_orderer();
var unpack_order_callback = taoensso.sente.make_callback_orderer();
var own_conn_QMARK_ = (function (server_ch,websocket_QMARK_){
var vec__65393 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(cljs.core.truth_(websocket_QMARK_)?new cljs.core.Keyword(null,"ws","ws",86841443):new cljs.core.Keyword(null,"ajax","ajax",814345549)),uid,client_id], null));
var sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65393,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65393,(1),null);
var conn_id_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65393,(2),null);
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_id,conn_id_STAR_)) && ((sch === server_ch)));
});
var own_handshake_QMARK_ = (function (server_ch,websocket_QMARK_){
if(cljs.core.truth_(websocket_QMARK_)){
return own_conn_QMARK_(server_ch,true);
} else {
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_id,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ajax","ajax",814345549),uid,client_id,(2)], null)));
}
});
var receive_event_msg_BANG_ = (function() {
var taoensso$sente$ring_handler_$_self = null;
var taoensso$sente$ring_handler_$_self__1 = (function (event){
return taoensso$sente$ring_handler_$_self.cljs$core$IFn$_invoke$arity$2(event,null);
});
var taoensso$sente$ring_handler_$_self__2 = (function (event,_QMARK_reply_fn){
return taoensso.sente.put_server_event_msg_GT_ch_recv_BANG_(ch_recv,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([ev_msg_const,new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id,new cljs.core.Keyword(null,"ring-req","ring-req",-747861961),ring_req,new cljs.core.Keyword(null,"event","event",301435442),event,new cljs.core.Keyword(null,"?reply-fn","?reply-fn",-1479510592),_QMARK_reply_fn,new cljs.core.Keyword(null,"uid","uid",-1447769400),uid], null)], 0)));
});
taoensso$sente$ring_handler_$_self = function(event,_QMARK_reply_fn){
switch(arguments.length){
case 1:
return taoensso$sente$ring_handler_$_self__1.call(this,event);
case 2:
return taoensso$sente$ring_handler_$_self__2.call(this,event,_QMARK_reply_fn);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
taoensso$sente$ring_handler_$_self.cljs$core$IFn$_invoke$arity$1 = taoensso$sente$ring_handler_$_self__1;
taoensso$sente$ring_handler_$_self.cljs$core$IFn$_invoke$arity$2 = taoensso$sente$ring_handler_$_self__2;
return taoensso$sente$ring_handler_$_self;
})()
;
var send_handshake_BANG_ = (function (server_ch,websocket_QMARK_){
var lfn__65396_66341 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65396_66341)){
var _STAR_ctx_STAR___65397_66342 = taoensso.trove._STAR_ctx_STAR_;
var G__65399_66343 = "taoensso.sente";
var G__65400_66344 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [864,21], null);
var G__65401_66345 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65402_66346 = new cljs.core.Keyword("sente.server","send-handshake","sente.server/send-handshake",2081111167);
var G__65403_66347 = (function (){var ctx__65398 = _STAR_ctx_STAR___65397_66342;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),websocket_QMARK_], null)], null);
if(cljs.core.seq(ctx__65398)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65398);
} else {
return payload__14408__auto__;
}
})();
(lfn__65396_66341.cljs$core$IFn$_invoke$arity$5 ? lfn__65396_66341.cljs$core$IFn$_invoke$arity$5(G__65399_66343,G__65400_66344,G__65401_66345,G__65402_66346,G__65403_66347) : lfn__65396_66341.call(null,G__65399_66343,G__65400_66344,G__65401_66345,G__65402_66346,G__65403_66347));
} else {
}


return taoensso.sente.on_packed(pack_order_callback,packer__$1,websocket_QMARK_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","handshake","chsk/handshake",64910686),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [uid,null,(handshake_data_fn.cljs$core$IFn$_invoke$arity$1 ? handshake_data_fn.cljs$core$IFn$_invoke$arity$1(ring_req) : handshake_data_fn.call(null,ring_req))], null)], null),null,(function (error){
throw error;
}),(function (packed){
if(own_handshake_QMARK_(server_ch,websocket_QMARK_)){
return taoensso.sente.interfaces.sch_send_BANG_(server_ch,websocket_QMARK_,packed);
} else {
return null;
}
}));
});
var on_error = (function (server_ch,websocket_QMARK_,error){
var lfn__65404 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65404)){
var _STAR_ctx_STAR___65405_66348 = taoensso.trove._STAR_ctx_STAR_;
var G__65407_66349 = "taoensso.sente";
var G__65408_66350 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [877,21], null);
var G__65409_66351 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65410_66352 = new cljs.core.Keyword("sente.server","error","sente.server/error",636805532);
var G__65411_66353 = (function (){var ctx__65406 = _STAR_ctx_STAR___65405_66348;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),error,new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),websocket_QMARK_], null)], null);
if(cljs.core.seq(ctx__65406)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65406);
} else {
return payload__14408__auto__;
}
})();
(lfn__65404.cljs$core$IFn$_invoke$arity$5 ? lfn__65404.cljs$core$IFn$_invoke$arity$5(G__65407_66349,G__65408_66350,G__65409_66351,G__65410_66352,G__65411_66353) : lfn__65404.call(null,G__65407_66349,G__65408_66350,G__65409_66351,G__65410_66352,G__65411_66353));
} else {
}

return null;
});
var on_msg = (function (server_ch,websocket_QMARK_,packed){
if(cljs.core.truth_(websocket_QMARK_)){
} else {
throw (new Error("Assert failed: websocket?"));
}

if(own_conn_QMARK_(server_ch,true)){
taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(conns_,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ws","ws",86841443),uid,client_id], null),(function (p__65412){
var vec__65413 = p__65412;
var _QMARK_sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65413,(0),null);
var _udt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65413,(1),null);
var conn_id_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65413,(2),null);
var entry = vec__65413;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_id,conn_id_STAR_)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [_QMARK_sch,taoensso.encore.now_udt(),conn_id_STAR_], null);
} else {
return entry;
}
}));

return taoensso.sente.on_unpacked(unpack_order_callback,packer__$1,websocket_QMARK_,packed,(function (error){
if(own_conn_QMARK_(server_ch,true)){
throw error;
} else {
return null;
}
}),(function (p__65416){
var vec__65417 = p__65416;
var ev_clj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65417,(0),null);
var _QMARK_cb_uuid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65417,(1),null);
if(own_conn_QMARK_(server_ch,true)){
var G__65420 = ev_clj;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","ws-pong","chsk/ws-pong",-86402347)], null),G__65420)){
return receive_event_msg_BANG_(ev_clj,null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","ws-ping","chsk/ws-ping",191675304)], null),G__65420)){
var temp__5825__auto___66355 = _QMARK_cb_uuid;
if(cljs.core.truth_(temp__5825__auto___66355)){
var cb_uuid_66356 = temp__5825__auto___66355;
var lfn__65421_66357 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65421_66357)){
var _STAR_ctx_STAR___65422_66358 = taoensso.trove._STAR_ctx_STAR_;
var G__65424_66359 = "taoensso.sente";
var G__65425_66360 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [902,35], null);
var G__65426_66361 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65427_66362 = new cljs.core.Keyword("sente.server","send-ws-pong","sente.server/send-ws-pong",545297178);
var G__65428_66363 = (function (){var ctx__65423 = _STAR_ctx_STAR___65422_66358;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null)], null);
if(cljs.core.seq(ctx__65423)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65423);
} else {
return payload__14408__auto__;
}
})();
(lfn__65421_66357.cljs$core$IFn$_invoke$arity$5 ? lfn__65421_66357.cljs$core$IFn$_invoke$arity$5(G__65424_66359,G__65425_66360,G__65426_66361,G__65427_66362,G__65428_66363) : lfn__65421_66357.call(null,G__65424_66359,G__65425_66360,G__65426_66361,G__65427_66362,G__65428_66363));
} else {
}


taoensso.sente.on_packed(pack_order_callback,packer__$1,websocket_QMARK_,"pong",cb_uuid_66356,(function (error){
throw error;
}),(function (packed__$1){
if(own_conn_QMARK_(server_ch,true)){
return taoensso.sente.interfaces.sch_send_BANG_(server_ch,websocket_QMARK_,packed__$1);
} else {
return null;
}
}));
} else {
}

return receive_event_msg_BANG_(ev_clj,null);
} else {
return receive_event_msg_BANG_(ev_clj,(function (){var temp__5825__auto__ = _QMARK_cb_uuid;
if(cljs.core.truth_(temp__5825__auto__)){
var cb_uuid = temp__5825__auto__;
return (function taoensso$sente$ring_handler_$_reply_fn(arb_reply_clj){
if(cljs.core.truth_((function (){var and__5160__auto__ = own_conn_QMARK_(server_ch,true);
if(and__5160__auto__){
return taoensso.sente.interfaces.sch_open_QMARK_(server_ch);
} else {
return and__5160__auto__;
}
})())){
var lfn__65429_66366 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65429_66366)){
var _STAR_ctx_STAR___65430_66367 = taoensso.trove._STAR_ctx_STAR_;
var G__65432_66368 = "taoensso.sente";
var G__65433_66369 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [919,39], null);
var G__65434_66370 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65435_66371 = new cljs.core.Keyword("sente.server","send-reply","sente.server/send-reply",-1617015738);
var G__65436_66372 = (function (){var ctx__65431 = _STAR_ctx_STAR___65430_66367;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),websocket_QMARK_,new cljs.core.Keyword(null,"reply","reply",1144328671),arb_reply_clj], null)], null);
if(cljs.core.seq(ctx__65431)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65431);
} else {
return payload__14408__auto__;
}
})();
(lfn__65429_66366.cljs$core$IFn$_invoke$arity$5 ? lfn__65429_66366.cljs$core$IFn$_invoke$arity$5(G__65432_66368,G__65433_66369,G__65434_66370,G__65435_66371,G__65436_66372) : lfn__65429_66366.call(null,G__65432_66368,G__65433_66369,G__65434_66370,G__65435_66371,G__65436_66372));
} else {
}


taoensso.sente.on_packed(pack_order_callback,packer__$1,websocket_QMARK_,arb_reply_clj,cb_uuid,(function (error){
throw error;
}),(function (packed__$1){
if(own_conn_QMARK_(server_ch,true)){
return taoensso.sente.interfaces.sch_send_BANG_(server_ch,websocket_QMARK_,packed__$1);
} else {
return null;
}
}));

return true;
} else {
return null;
}
});
} else {
return null;
}
})());

}
}
} else {
return null;
}
}));
} else {
return null;
}
});
var on_close = (function (server_ch,websocket_QMARK_,_status){
var conn_type = (cljs.core.truth_(websocket_QMARK_)?new cljs.core.Keyword(null,"ws","ws",86841443):new cljs.core.Keyword(null,"ajax","ajax",814345549));
var active_conn_closed_QMARK_ = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(conns_,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type,uid,client_id], null),(function (p__65437){
var vec__65438 = p__65437;
var _QMARK_sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65438,(0),null);
var _udt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65438,(1),null);
var conn_id_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65438,(2),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_id,conn_id_STAR_)){
return taoensso.encore.swapped(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,taoensso.encore.now_udt(),conn_id], null),true);
} else {
return taoensso.encore.swapped(new cljs.core.Keyword("swap","abort","swap/abort",508048993),false);
}
}));
var lfn__65441_66375 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65441_66375)){
var _STAR_ctx_STAR___65442_66376 = taoensso.trove._STAR_ctx_STAR_;
var G__65444_66377 = "taoensso.sente";
var G__65445_66378 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [945,23], null);
var G__65446_66379 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65447_66380 = new cljs.core.Keyword("sente.server","close","sente.server/close",-1370334574);
var G__65448_66381 = (function (){var ctx__65443 = _STAR_ctx_STAR___65442_66376;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),websocket_QMARK_,new cljs.core.Keyword(null,"was-active?","was-active?",-166530663),active_conn_closed_QMARK_], null)], null);
if(cljs.core.seq(ctx__65443)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65443);
} else {
return payload__14408__auto__;
}
})();
(lfn__65441_66375.cljs$core$IFn$_invoke$arity$5 ? lfn__65441_66375.cljs$core$IFn$_invoke$arity$5(G__65444_66377,G__65445_66378,G__65446_66379,G__65447_66380,G__65448_66381) : lfn__65441_66375.call(null,G__65444_66377,G__65445_66378,G__65446_66379,G__65447_66380,G__65448_66381));
} else {
}


if(cljs.core.truth_(active_conn_closed_QMARK_)){
var ms_timeout = (cljs.core.truth_(websocket_QMARK_)?ms_allow_reconnect_before_close_ws:ms_allow_reconnect_before_close_ajax);
return taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(ms_timeout,(function (){
var vec__65449 = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(conns_,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type,uid,client_id], null),(function (p__65452){
var vec__65453 = p__65452;
var __QMARK_sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65453,(0),null);
var _udt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65453,(1),null);
var conn_id_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65453,(2),null);
var _QMARK_conn_entry = vec__65453;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_id,conn_id_STAR_)){
return taoensso.encore.swapped(new cljs.core.Keyword("swap","dissoc","swap/dissoc",-605373782),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [true,_QMARK_conn_entry], null));
} else {
return taoensso.encore.swapped(new cljs.core.Keyword("swap","abort","swap/abort",508048993),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [false,_QMARK_conn_entry], null));
}
}));
var active_conn_disconnected_QMARK_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65449,(0),null);
var _QMARK_conn_entry = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65449,(1),null);
var lfn__65456_66390 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65456_66390)){
var _STAR_ctx_STAR___65457_66400 = taoensso.trove._STAR_ctx_STAR_;
var G__65459_66401 = "taoensso.sente";
var G__65460_66402 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [967,33], null);
var G__65461_66403 = (cljs.core.truth_(websocket_QMARK_)?new cljs.core.Keyword(null,"debug","debug",-1608172596):new cljs.core.Keyword(null,"trace","trace",-1082747415));
var G__65462_66404 = new cljs.core.Keyword("sente.server","close-timeout","sente.server/close-timeout",-2086435288);
var G__65463_66405 = (new cljs.core.Delay((function (){
var ctx__65458 = _STAR_ctx_STAR___65457_66400;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),websocket_QMARK_], null),(cljs.core.truth_(active_conn_disconnected_QMARK_)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"disconnected?","disconnected?",-1423051714),true], null):new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"disconnected?","disconnected?",-1423051714),false,new cljs.core.Keyword(null,"?conn-entry","?conn-entry",-1522399252),_QMARK_conn_entry], null)))], null);
if(cljs.core.seq(ctx__65458)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65458);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65456_66390.cljs$core$IFn$_invoke$arity$5 ? lfn__65456_66390.cljs$core$IFn$_invoke$arity$5(G__65459_66401,G__65460_66402,G__65461_66403,G__65462_66404,G__65463_66405) : lfn__65456_66390.call(null,G__65459_66401,G__65460_66402,G__65461_66403,G__65462_66404,G__65463_66405));
} else {
}


if(cljs.core.truth_(active_conn_disconnected_QMARK_)){
taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(conns_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type,uid], null),(function (m_clients){
if(cljs.core.empty_QMARK_(m_clients)){
return new cljs.core.Keyword("swap","dissoc","swap/dissoc",-605373782);
} else {
return new cljs.core.Keyword("swap","abort","swap/abort",508048993);
}
}));

if(cljs.core.truth_(maybe_disconnect_uid_BANG__QMARK_(uid))){
var lfn__65464_66406 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65464_66406)){
var _STAR_ctx_STAR___65465_66407 = taoensso.trove._STAR_ctx_STAR_;
var G__65467_66408 = "taoensso.sente";
var G__65468_66409 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [987,37], null);
var G__65469_66410 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65470_66411 = new cljs.core.Keyword("sente.server","uidport-close","sente.server/uidport-close",319506285);
var G__65471_66412 = (function (){var ctx__65466 = _STAR_ctx_STAR___65465_66407;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),websocket_QMARK_], null)], null);
if(cljs.core.seq(ctx__65466)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65466);
} else {
return payload__14408__auto__;
}
})();
(lfn__65464_66406.cljs$core$IFn$_invoke$arity$5 ? lfn__65464_66406.cljs$core$IFn$_invoke$arity$5(G__65467_66408,G__65468_66409,G__65469_66410,G__65470_66411,G__65471_66412) : lfn__65464_66406.call(null,G__65467_66408,G__65468_66409,G__65469_66410,G__65470_66411,G__65471_66412));
} else {
}


return receive_event_msg_BANG_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","uidport-close","chsk/uidport-close",901058678),uid], null));
} else {
return null;
}
} else {
return null;
}
}));
} else {
return null;
}
});
var on_open = (function (server_ch,websocket_QMARK_){
if(cljs.core.truth_(websocket_QMARK_)){
var lfn__65472_66413 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65472_66413)){
var _STAR_ctx_STAR___65473_66414 = taoensso.trove._STAR_ctx_STAR_;
var G__65475_66415 = "taoensso.sente";
var G__65476_66416 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [999,25], null);
var G__65477_66417 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65478_66418 = new cljs.core.Keyword("sente.server","ws-open","sente.server/ws-open",1677974421);
var G__65479_66419 = (function (){var ctx__65474 = _STAR_ctx_STAR___65473_66414;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null)], null);
if(cljs.core.seq(ctx__65474)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65474);
} else {
return payload__14408__auto__;
}
})();
(lfn__65472_66413.cljs$core$IFn$_invoke$arity$5 ? lfn__65472_66413.cljs$core$IFn$_invoke$arity$5(G__65475_66415,G__65476_66416,G__65477_66417,G__65478_66418,G__65479_66419) : lfn__65472_66413.call(null,G__65475_66415,G__65476_66416,G__65477_66417,G__65478_66418,G__65479_66419));
} else {
}


var vec__65480 = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(conns_,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ws","ws",86841443),uid,client_id], null),(function (_){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [server_ch,taoensso.encore.now_udt(),conn_id], null);
}));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65480,(0),null);
var udt_open = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65480,(1),null);
send_handshake_BANG_(server_ch,websocket_QMARK_);

if(cljs.core.truth_(ws_kalive_ms__$1)){
var loop_fn_66420 = (function taoensso$sente$ring_handler_$_loop_fn(udt_t0,ms_timeout,expecting_pong_QMARK_){
return taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(ms_timeout,(function (){
var _QMARK_conn_entry = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ws","ws",86841443),uid,client_id], null));
var vec__65483 = _QMARK_conn_entry;
var _QMARK_sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65483,(0),null);
var udt_t1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65483,(1),null);
var conn_id_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65483,(2),null);
var map__65486 = (((_QMARK_conn_entry == null))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"recur?","recur?",774198931),false], null):((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(conn_id,conn_id_STAR_))?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"recur?","recur?",774198931),false], null):(cljs.core.truth_((function (){var temp__5825__auto__ = _QMARK_sch;
if(cljs.core.truth_(temp__5825__auto__)){
var sch = temp__5825__auto__;
return cljs.core.not(taoensso.sente.interfaces.sch_open_QMARK_(sch));
} else {
return null;
}
})())?new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"recur?","recur?",774198931),false,new cljs.core.Keyword(null,"force-close?","force-close?",-1108906453),true], null):((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(udt_t0,udt_t1))?new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"recur?","recur?",774198931),true,new cljs.core.Keyword(null,"udt","udt",2011712751),udt_t1,new cljs.core.Keyword(null,"ms-timeout","ms-timeout",738937116),ws_kalive_ms__$1,new cljs.core.Keyword(null,"expecting-pong?","expecting-pong?",-1330866481),false], null):(function (){
var lfn__65487_66421 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65487_66421)){
var _STAR_ctx_STAR___65488_66422 = taoensso.trove._STAR_ctx_STAR_;
var G__65490_66423 = "taoensso.sente";
var G__65491_66424 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1026,53], null);
var G__65492_66425 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65493_66426 = new cljs.core.Keyword("sente.server","ws-inactive","sente.server/ws-inactive",1495937523);
var G__65494_66427 = (function (){var ctx__65489 = _STAR_ctx_STAR___65488_66422;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null)], null);
if(cljs.core.seq(ctx__65489)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65489);
} else {
return payload__14408__auto__;
}
})();
(lfn__65487_66421.cljs$core$IFn$_invoke$arity$5 ? lfn__65487_66421.cljs$core$IFn$_invoke$arity$5(G__65490_66423,G__65491_66424,G__65492_66425,G__65493_66426,G__65494_66427) : lfn__65487_66421.call(null,G__65490_66423,G__65491_66424,G__65492_66425,G__65493_66426,G__65494_66427));
} else {
}


if(cljs.core.truth_(expecting_pong_QMARK_)){
taoensso.sente.interfaces.sch_close_BANG_(server_ch);

return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"recur?","recur?",774198931),false], null);
} else {
if(cljs.core.truth_(taoensso.sente.interfaces.sch_open_QMARK_(server_ch))){
taoensso.sente.on_packed(pack_order_callback,packer__$1,websocket_QMARK_,new cljs.core.Keyword("chsk","ws-ping","chsk/ws-ping",191675304),null,(function (error){
throw error;
}),(function (packed){
if(own_conn_QMARK_(server_ch,true)){
return taoensso.sente.interfaces.sch_send_BANG_(server_ch,websocket_QMARK_,packed);
} else {
return null;
}
}));

if(cljs.core.truth_(ws_ping_timeout_ms)){
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"recur?","recur?",774198931),true,new cljs.core.Keyword(null,"udt","udt",2011712751),udt_t1,new cljs.core.Keyword(null,"ms-timeout","ms-timeout",738937116),ws_ping_timeout_ms,new cljs.core.Keyword(null,"expecting-pong?","expecting-pong?",-1330866481),true], null);
} else {
return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"recur?","recur?",774198931),true,new cljs.core.Keyword(null,"udt","udt",2011712751),udt_t1,new cljs.core.Keyword(null,"ms-timeout","ms-timeout",738937116),ws_kalive_ms__$1,new cljs.core.Keyword(null,"expecting-pong?","expecting-pong?",-1330866481),false], null);
}
} else {
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"recur?","recur?",774198931),false,new cljs.core.Keyword(null,"force-close?","force-close?",-1108906453),true], null);
}
}
})()
))));
var map__65486__$1 = cljs.core.__destructure_map(map__65486);
var recur_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65486__$1,new cljs.core.Keyword(null,"recur?","recur?",774198931));
var udt = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65486__$1,new cljs.core.Keyword(null,"udt","udt",2011712751));
var ms_timeout__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65486__$1,new cljs.core.Keyword(null,"ms-timeout","ms-timeout",738937116));
var expecting_pong_QMARK___$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65486__$1,new cljs.core.Keyword(null,"expecting-pong?","expecting-pong?",-1330866481));
var force_close_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65486__$1,new cljs.core.Keyword(null,"force-close?","force-close?",-1108906453));
if(cljs.core.truth_(recur_QMARK_)){
return taoensso$sente$ring_handler_$_loop_fn(udt,ms_timeout__$1,expecting_pong_QMARK___$1);
} else {
var lfn__65495_66428 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65495_66428)){
var _STAR_ctx_STAR___65496_66429 = taoensso.trove._STAR_ctx_STAR_;
var G__65498_66430 = "taoensso.sente";
var G__65499_66431 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1054,47], null);
var G__65500_66432 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65501_66433 = new cljs.core.Keyword("sente.server","stop-ws-kalive","sente.server/stop-ws-kalive",1528800886);
var G__65502_66434 = (function (){var ctx__65497 = _STAR_ctx_STAR___65496_66429;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null)], null);
if(cljs.core.seq(ctx__65497)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65497);
} else {
return payload__14408__auto__;
}
})();
(lfn__65495_66428.cljs$core$IFn$_invoke$arity$5 ? lfn__65495_66428.cljs$core$IFn$_invoke$arity$5(G__65498_66430,G__65499_66431,G__65500_66432,G__65501_66433,G__65502_66434) : lfn__65495_66428.call(null,G__65498_66430,G__65499_66431,G__65500_66432,G__65501_66433,G__65502_66434));
} else {
}


if(cljs.core.truth_(force_close_QMARK_)){
var lfn__65503_66435 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65503_66435)){
var _STAR_ctx_STAR___65504_66436 = taoensso.trove._STAR_ctx_STAR_;
var G__65506_66437 = "taoensso.sente";
var G__65507_66438 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1058,49], null);
var G__65508_66439 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65509_66440 = new cljs.core.Keyword("sente.server","force-close-ws","sente.server/force-close-ws",354402187);
var G__65510_66441 = (function (){var ctx__65505 = _STAR_ctx_STAR___65504_66436;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null)], null);
if(cljs.core.seq(ctx__65505)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65505);
} else {
return payload__14408__auto__;
}
})();
(lfn__65503_66435.cljs$core$IFn$_invoke$arity$5 ? lfn__65503_66435.cljs$core$IFn$_invoke$arity$5(G__65506_66437,G__65507_66438,G__65508_66439,G__65509_66440,G__65510_66441) : lfn__65503_66435.call(null,G__65506_66437,G__65507_66438,G__65508_66439,G__65509_66440,G__65510_66441));
} else {
}


return on_close(server_ch,websocket_QMARK_,null);
} else {
return null;
}
}
}));
});
loop_fn_66420(udt_open,ws_kalive_ms__$1,false);
} else {
}

var temp__5825__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ws","ws",86841443),uid,client_id], null));
if(cljs.core.truth_(temp__5825__auto__)){
var vec__65511 = temp__5825__auto__;
var sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65511,(0),null);
if(cljs.core.truth_((function (){var and__5160__auto__ = own_conn_QMARK_(server_ch,true);
if(and__5160__auto__){
return taoensso.sente.interfaces.sch_open_QMARK_(sch);
} else {
return and__5160__auto__;
}
})())){
if(cljs.core.truth_(connect_uid_BANG__QMARK_(new cljs.core.Keyword(null,"ws","ws",86841443),uid))){
var lfn__65514_66442 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65514_66442)){
var _STAR_ctx_STAR___65515_66443 = taoensso.trove._STAR_ctx_STAR_;
var G__65517_66444 = "taoensso.sente";
var G__65518_66445 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1070,33], null);
var G__65519_66446 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65520_66447 = new cljs.core.Keyword("sente.server","uidport-open","sente.server/uidport-open",1655873);
var G__65521_66448 = (function (){var ctx__65516 = _STAR_ctx_STAR___65515_66443;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null)], null);
if(cljs.core.seq(ctx__65516)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65516);
} else {
return payload__14408__auto__;
}
})();
(lfn__65514_66442.cljs$core$IFn$_invoke$arity$5 ? lfn__65514_66442.cljs$core$IFn$_invoke$arity$5(G__65517_66444,G__65518_66445,G__65519_66446,G__65520_66447,G__65521_66448) : lfn__65514_66442.call(null,G__65517_66444,G__65518_66445,G__65519_66446,G__65520_66447,G__65521_66448));
} else {
}


return receive_event_msg_BANG_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","uidport-open","chsk/uidport-open",1685786954),uid], null));
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
} else {
var send_handshake_QMARK_ = (function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(params,new cljs.core.Keyword(null,"handshake?","handshake?",-423743093));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ajax","ajax",814345549),uid,client_id], null)) == null);
}
})();
var lfn__65522_66449 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65522_66449)){
var _STAR_ctx_STAR___65523_66450 = taoensso.trove._STAR_ctx_STAR_;
var G__65525_66451 = "taoensso.sente";
var G__65526_66452 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1079,25], null);
var G__65527_66453 = (cljs.core.truth_(send_handshake_QMARK_)?new cljs.core.Keyword(null,"debug","debug",-1608172596):new cljs.core.Keyword(null,"trace","trace",-1082747415));
var G__65528_66454 = (cljs.core.truth_(send_handshake_QMARK_)?new cljs.core.Keyword("sente.server","send-handshake","sente.server/send-handshake",2081111167):new cljs.core.Keyword("sente.server","ajax-poll","sente.server/ajax-poll",1684552255));
var G__65529_66455 = (function (){var ctx__65524 = _STAR_ctx_STAR___65523_66450;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null)], null);
if(cljs.core.seq(ctx__65524)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65524);
} else {
return payload__14408__auto__;
}
})();
(lfn__65522_66449.cljs$core$IFn$_invoke$arity$5 ? lfn__65522_66449.cljs$core$IFn$_invoke$arity$5(G__65525_66451,G__65526_66452,G__65527_66453,G__65528_66454,G__65529_66455) : lfn__65522_66449.call(null,G__65525_66451,G__65526_66452,G__65527_66453,G__65528_66454,G__65529_66455));
} else {
}


if(cljs.core.truth_(send_handshake_QMARK_)){
taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(conns_,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ajax","ajax",814345549),uid,client_id], null),(function (_){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,taoensso.encore.now_udt(),conn_id], null);
}));

return send_handshake_BANG_(server_ch,websocket_QMARK_);
} else {
var vec__65530 = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(conns_,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ajax","ajax",814345549),uid,client_id], null),(function (_){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [server_ch,taoensso.encore.now_udt(),conn_id], null);
}));
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65530,(0),null);
var udt_open = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65530,(1),null);
var temp__5825__auto___66456 = lp_timeout_ms;
if(cljs.core.truth_(temp__5825__auto___66456)){
var ms_66457 = temp__5825__auto___66456;
taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(ms_66457,(function (){
var temp__5825__auto____$1 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ajax","ajax",814345549),uid,client_id], null));
if(cljs.core.truth_(temp__5825__auto____$1)){
var vec__65533 = temp__5825__auto____$1;
var __QMARK_sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65533,(0),null);
var _udt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65533,(1),null);
var conn_id_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65533,(2),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_id,conn_id_STAR_)){
var lfn__65536_66458 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65536_66458)){
var _STAR_ctx_STAR___65537_66459 = taoensso.trove._STAR_ctx_STAR_;
var G__65539_66460 = "taoensso.sente";
var G__65540_66461 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1100,39], null);
var G__65541_66462 = new cljs.core.Keyword(null,"trace","trace",-1082747415);
var G__65542_66463 = new cljs.core.Keyword("sente.server","ajax-poll-timeout","sente.server/ajax-poll-timeout",-709445241);
var G__65543_66464 = (function (){var ctx__65538 = _STAR_ctx_STAR___65537_66459;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id], null)], null);
if(cljs.core.seq(ctx__65538)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65538);
} else {
return payload__14408__auto__;
}
})();
(lfn__65536_66458.cljs$core$IFn$_invoke$arity$5 ? lfn__65536_66458.cljs$core$IFn$_invoke$arity$5(G__65539_66460,G__65540_66461,G__65541_66462,G__65542_66463,G__65543_66464) : lfn__65536_66458.call(null,G__65539_66460,G__65540_66461,G__65541_66462,G__65542_66463,G__65543_66464));
} else {
}


return taoensso.sente.on_packed(pack_order_callback,packer__$1,websocket_QMARK_,new cljs.core.Keyword("chsk","timeout","chsk/timeout",-319776489),null,(function (error){
throw error;
}),(function (packed){
if(own_conn_QMARK_(server_ch,false)){
return taoensso.sente.interfaces.sch_send_BANG_(server_ch,websocket_QMARK_,packed);
} else {
return null;
}
}));
} else {
return null;
}
} else {
return null;
}
}));
} else {
}

if(cljs.core.truth_(connect_uid_BANG__QMARK_(new cljs.core.Keyword(null,"ajax","ajax",814345549),uid))){
var lfn__65544_66469 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65544_66469)){
var _STAR_ctx_STAR___65545_66470 = taoensso.trove._STAR_ctx_STAR_;
var G__65547_66471 = "taoensso.sente";
var G__65548_66472 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1108,31], null);
var G__65549_66473 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65550_66474 = new cljs.core.Keyword("sente.server","uidport-open","sente.server/uidport-open",1655873);
var G__65551_66475 = (function (){var ctx__65546 = _STAR_ctx_STAR___65545_66470;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"cid","cid",-1940591320),client_id,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),websocket_QMARK_], null)], null);
if(cljs.core.seq(ctx__65546)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65546);
} else {
return payload__14408__auto__;
}
})();
(lfn__65544_66469.cljs$core$IFn$_invoke$arity$5 ? lfn__65544_66469.cljs$core$IFn$_invoke$arity$5(G__65547_66471,G__65548_66472,G__65549_66473,G__65550_66474,G__65551_66475) : lfn__65544_66469.call(null,G__65547_66471,G__65548_66472,G__65549_66473,G__65550_66474,G__65551_66475));
} else {
}


return receive_event_msg_BANG_(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","uidport-open","chsk/uidport-open",1685786954),uid], null));
} else {
return null;
}
}
}
});
return taoensso.sente.interfaces.ring_req__GT_server_ch_resp(web_server_ch_adapter,ring_req,new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"ring-async-resp-fn","ring-async-resp-fn",-689911654),_QMARK_ring_async_resp_fn__$1,new cljs.core.Keyword(null,"ring-async-raise-fn","ring-async-raise-fn",744112799),_QMARK_ring_async_raise_fn__$1,new cljs.core.Keyword(null,"on-open","on-open",-1391088163),on_open,new cljs.core.Keyword(null,"on-msg","on-msg",-2021925279),on_msg,new cljs.core.Keyword(null,"on-close","on-close",-761178394),on_close,new cljs.core.Keyword(null,"on-error","on-error",1728533530),on_error,new cljs.core.Keyword(null,"ws-protocol","ws-protocol",573801407),ws_protocol], null));
}
}
}));
});
taoensso$sente$ring_handler = function(ring_req,_QMARK_ring_async_resp_fn,_QMARK_ring_async_raise_fn){
switch(arguments.length){
case 1:
return taoensso$sente$ring_handler__1.call(this,ring_req);
case 3:
return taoensso$sente$ring_handler__3.call(this,ring_req,_QMARK_ring_async_resp_fn,_QMARK_ring_async_raise_fn);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
taoensso$sente$ring_handler.cljs$core$IFn$_invoke$arity$1 = taoensso$sente$ring_handler__1;
taoensso$sente$ring_handler.cljs$core$IFn$_invoke$arity$3 = taoensso$sente$ring_handler__3;
return taoensso$sente$ring_handler;
})()
], null);
}));

(taoensso.sente.make_channel_socket_server_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(taoensso.sente.make_channel_socket_server_BANG_.cljs$lang$applyTo = (function (seq65180){
var G__65182 = cljs.core.first(seq65180);
var seq65180__$1 = cljs.core.next(seq65180);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__65182,seq65180__$1);
}));

/**
 * Debugging tool. Proportion ∈ℝ[0,1] of connection activities to sabotage.
 */
taoensso.sente._STAR_simulated_bad_conn_rate_STAR_ = null;
taoensso.sente.simulated_bad_conn_QMARK_ = (function taoensso$sente$simulated_bad_conn_QMARK_(){
var temp__5825__auto__ = taoensso.sente._STAR_simulated_bad_conn_rate_STAR_;
if(cljs.core.truth_(temp__5825__auto__)){
var sbcr = temp__5825__auto__;
return taoensso.encore.chance(sbcr);
} else {
return null;
}
});
/**
 * Actually pushes buffered events (as packed-str) to all uid's conns.
 *   Allows some time for possible reconnects.
 */
taoensso.sente.send_buffered_server_evs_GT_clients_BANG_ = (function taoensso$sente$send_buffered_server_evs_GT_clients_BANG_(conn_type,conns_,uid,packed_buffered_evs,n_buffered_evs){
var error65557_66479 = (function (){try{if((function (){var arg65552 = conn_type;
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws","ws",86841443),null,new cljs.core.Keyword(null,"ajax","ajax",814345549),null], null), null),arg65552);
})()){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65559){var e = e65559;
return e;
}})();
if(cljs.core.truth_(error65557_66479)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",1134,3,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"el","el",-1618201118),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws","ws",86841443),"null",new cljs.core.Keyword(null,"ajax","ajax",814345549),"null"], null), null)], null),new cljs.core.Symbol(null,"conn-type","conn-type",1610962884,null),conn_type,null,error65557_66479);

} else {
}

var ms_backoffs = new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [(90),(180),(360),(720),(720),(720)], null);
var websocket_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_type,new cljs.core.Keyword(null,"ws","ws",86841443));
var udt_t0 = taoensso.encore.now_udt();
var b2__10778__auto__ = cljs.core.keys(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type,uid], null)));
if(cljs.core.truth_(b2__10778__auto__)){
var client_ids = b2__10778__auto__;
var loop_fn = (function taoensso$sente$send_buffered_server_evs_GT_clients_BANG__$_loop_fn(idx,pending){
var pending__$1 = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (pending__$1,client_id){
var temp__5823__auto__ = (function (){var temp__5825__auto__ = (function (){var temp__5825__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(conns_),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type,uid,client_id], null));
if(cljs.core.truth_(temp__5825__auto__)){
var vec__65560 = temp__5825__auto__;
var _QMARK_sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65560,(0),null);
var _udt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65560,(1),null);
var conn_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65560,(2),null);
var temp__5825__auto____$1 = _QMARK_sch;
if(cljs.core.truth_(temp__5825__auto____$1)){
var sch = temp__5825__auto____$1;
if(cljs.core.truth_(taoensso.sente.simulated_bad_conn_QMARK_())){
return null;
} else {
if(cljs.core.truth_(taoensso.sente.interfaces.sch_send_BANG_(sch,websocket_QMARK_,packed_buffered_evs))){
return conn_id;
} else {
return null;
}
}
} else {
return null;
}
} else {
return null;
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var conn_id = temp__5825__auto__;
taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(conns_,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [conn_type,uid,client_id], null),(function (p__65563){
var vec__65564 = p__65563;
var _QMARK_sch = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65564,(0),null);
var udt = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65564,(1),null);
var conn_id_STAR_ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65564,(2),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_id,conn_id_STAR_)){
if(websocket_QMARK_){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [_QMARK_sch,taoensso.encore.now_udt(),conn_id], null);
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [null,udt,conn_id], null);
}
} else {
return new cljs.core.Keyword("swap","abort","swap/abort",508048993);
}
}));

return true;
} else {
return null;
}
})();
if(cljs.core.truth_(temp__5823__auto__)){
var sent_QMARK_ = temp__5823__auto__;
return cljs.core.disj.cljs$core$IFn$_invoke$arity$2(pending__$1,client_id);
} else {
return pending__$1;
}
}),pending,pending);
var temp__5823__auto__ = ((cljs.core.empty_QMARK_(pending__$1)) || ((idx > (4))));
if(temp__5823__auto__){
var done_QMARK_ = temp__5823__auto__;
var n_desired = cljs.core.count(client_ids);
var n_success = (n_desired - cljs.core.count(pending__$1));
var lfn__65567 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65567)){
var _STAR_ctx_STAR___65568_66480 = taoensso.trove._STAR_ctx_STAR_;
var G__65570_66481 = "taoensso.sente";
var G__65571_66482 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1176,14], null);
var G__65572_66483 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65573_66484 = new cljs.core.Keyword("sente.server","send-buffered-evs-to-clients","sente.server/send-buffered-evs-to-clients",-1466104623);
var G__65574_66485 = (new cljs.core.Delay((function (){
var ctx__65569 = _STAR_ctx_STAR___65568_66480;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"uid","uid",-1447769400),uid,new cljs.core.Keyword(null,"ws?","ws?",-2097626487),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(conn_type,new cljs.core.Keyword(null,"ws","ws",86841443)),new cljs.core.Keyword(null,"num-evs","num-evs",831779912),n_buffered_evs,new cljs.core.Keyword(null,"clients","clients",1436018090),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n_success,n_desired], null),new cljs.core.Keyword(null,"attempts","attempts",1024246729),(idx + (1)),new cljs.core.Keyword(null,"msecs","msecs",1711980553),(taoensso.encore.now_udt() - udt_t0)], null)], null);
if(cljs.core.seq(ctx__65569)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65569);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65567.cljs$core$IFn$_invoke$arity$5 ? lfn__65567.cljs$core$IFn$_invoke$arity$5(G__65570_66481,G__65571_66482,G__65572_66483,G__65573_66484,G__65574_66485) : lfn__65567.call(null,G__65570_66481,G__65571_66482,G__65572_66483,G__65573_66484,G__65574_66485));
} else {
}

return null;
} else {
var ms_timeout = (function (){var ms_backoff = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ms_backoffs,idx);
return (ms_backoff + cljs.core.rand_int(ms_backoff));
})();
return taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(ms_timeout,(function (){
return taoensso$sente$send_buffered_server_evs_GT_clients_BANG__$_loop_fn((idx + (1)),pending__$1);
}));
}
});
return loop_fn((0),cljs.core.set(client_ids));
} else {
return null;
}
});
/**
 * Alias of `taoensso.encore/ajax-call`
 */
taoensso.sente.ajax_call = taoensso.encore.ajax_call;

/**
 * @interface
 */
taoensso.sente.IChSocket = function(){};

var taoensso$sente$IChSocket$_chsk_connect_BANG_$dyn_66487 = (function (chsk){
var x__5519__auto__ = (((chsk == null))?null:chsk);
var m__5520__auto__ = (taoensso.sente._chsk_connect_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(chsk) : m__5520__auto__.call(null,chsk));
} else {
var m__5518__auto__ = (taoensso.sente._chsk_connect_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(chsk) : m__5518__auto__.call(null,chsk));
} else {
throw cljs.core.missing_protocol("IChSocket.-chsk-connect!",chsk);
}
}
});
taoensso.sente._chsk_connect_BANG_ = (function taoensso$sente$_chsk_connect_BANG_(chsk){
if((((!((chsk == null)))) && ((!((chsk.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1 == null)))))){
return chsk.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1(chsk);
} else {
return taoensso$sente$IChSocket$_chsk_connect_BANG_$dyn_66487(chsk);
}
});

var taoensso$sente$IChSocket$_chsk_disconnect_BANG_$dyn_66489 = (function (chsk,reason){
var x__5519__auto__ = (((chsk == null))?null:chsk);
var m__5520__auto__ = (taoensso.sente._chsk_disconnect_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(chsk,reason) : m__5520__auto__.call(null,chsk,reason));
} else {
var m__5518__auto__ = (taoensso.sente._chsk_disconnect_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(chsk,reason) : m__5518__auto__.call(null,chsk,reason));
} else {
throw cljs.core.missing_protocol("IChSocket.-chsk-disconnect!",chsk);
}
}
});
taoensso.sente._chsk_disconnect_BANG_ = (function taoensso$sente$_chsk_disconnect_BANG_(chsk,reason){
if((((!((chsk == null)))) && ((!((chsk.taoensso$sente$IChSocket$_chsk_disconnect_BANG_$arity$2 == null)))))){
return chsk.taoensso$sente$IChSocket$_chsk_disconnect_BANG_$arity$2(chsk,reason);
} else {
return taoensso$sente$IChSocket$_chsk_disconnect_BANG_$dyn_66489(chsk,reason);
}
});

var taoensso$sente$IChSocket$_chsk_reconnect_BANG_$dyn_66491 = (function (chsk,reason){
var x__5519__auto__ = (((chsk == null))?null:chsk);
var m__5520__auto__ = (taoensso.sente._chsk_reconnect_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(chsk,reason) : m__5520__auto__.call(null,chsk,reason));
} else {
var m__5518__auto__ = (taoensso.sente._chsk_reconnect_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(chsk,reason) : m__5518__auto__.call(null,chsk,reason));
} else {
throw cljs.core.missing_protocol("IChSocket.-chsk-reconnect!",chsk);
}
}
});
taoensso.sente._chsk_reconnect_BANG_ = (function taoensso$sente$_chsk_reconnect_BANG_(chsk,reason){
if((((!((chsk == null)))) && ((!((chsk.taoensso$sente$IChSocket$_chsk_reconnect_BANG_$arity$2 == null)))))){
return chsk.taoensso$sente$IChSocket$_chsk_reconnect_BANG_$arity$2(chsk,reason);
} else {
return taoensso$sente$IChSocket$_chsk_reconnect_BANG_$dyn_66491(chsk,reason);
}
});

var taoensso$sente$IChSocket$_chsk_break_connection_BANG_$dyn_66493 = (function (chsk,opts){
var x__5519__auto__ = (((chsk == null))?null:chsk);
var m__5520__auto__ = (taoensso.sente._chsk_break_connection_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(chsk,opts) : m__5520__auto__.call(null,chsk,opts));
} else {
var m__5518__auto__ = (taoensso.sente._chsk_break_connection_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(chsk,opts) : m__5518__auto__.call(null,chsk,opts));
} else {
throw cljs.core.missing_protocol("IChSocket.-chsk-break-connection!",chsk);
}
}
});
taoensso.sente._chsk_break_connection_BANG_ = (function taoensso$sente$_chsk_break_connection_BANG_(chsk,opts){
if((((!((chsk == null)))) && ((!((chsk.taoensso$sente$IChSocket$_chsk_break_connection_BANG_$arity$2 == null)))))){
return chsk.taoensso$sente$IChSocket$_chsk_break_connection_BANG_$arity$2(chsk,opts);
} else {
return taoensso$sente$IChSocket$_chsk_break_connection_BANG_$dyn_66493(chsk,opts);
}
});

var taoensso$sente$IChSocket$_chsk_send_BANG_$dyn_66494 = (function (chsk,ev,opts){
var x__5519__auto__ = (((chsk == null))?null:chsk);
var m__5520__auto__ = (taoensso.sente._chsk_send_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(chsk,ev,opts) : m__5520__auto__.call(null,chsk,ev,opts));
} else {
var m__5518__auto__ = (taoensso.sente._chsk_send_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(chsk,ev,opts) : m__5518__auto__.call(null,chsk,ev,opts));
} else {
throw cljs.core.missing_protocol("IChSocket.-chsk-send!",chsk);
}
}
});
taoensso.sente._chsk_send_BANG_ = (function taoensso$sente$_chsk_send_BANG_(chsk,ev,opts){
if((((!((chsk == null)))) && ((!((chsk.taoensso$sente$IChSocket$_chsk_send_BANG_$arity$3 == null)))))){
return chsk.taoensso$sente$IChSocket$_chsk_send_BANG_$arity$3(chsk,ev,opts);
} else {
return taoensso$sente$IChSocket$_chsk_send_BANG_$dyn_66494(chsk,ev,opts);
}
});

taoensso.sente.chsk_connect_BANG_ = (function taoensso$sente$chsk_connect_BANG_(chsk){
return taoensso.sente._chsk_connect_BANG_(chsk);
});
taoensso.sente.chsk_disconnect_BANG_ = (function taoensso$sente$chsk_disconnect_BANG_(chsk){
return taoensso.sente._chsk_disconnect_BANG_(chsk,new cljs.core.Keyword(null,"requested-disconnect","requested-disconnect",1037120641));
});
/**
 * Cycles connection, useful for reauthenticating after login/logout, etc.
 */
taoensso.sente.chsk_reconnect_BANG_ = (function taoensso$sente$chsk_reconnect_BANG_(chsk){
return taoensso.sente._chsk_reconnect_BANG_(chsk,new cljs.core.Keyword(null,"requested-reconnect","requested-reconnect",2008347707));
});
/**
 * Breaks channel socket's underlying connection without doing a clean
 *   disconnect as in `chsk-disconnect!`. Useful for simulating broken
 *   connections in testing, etc.
 * 
 *   Options:
 * 
 *     `:close-ws?` - (Default: true)
 *       Allow WebSocket's `on-close` event to fire?
 *       Set to falsey to ~simulate a broken socket that doesn't realise
 *       it's broken.
 */
taoensso.sente.chsk_break_connection_BANG_ = (function taoensso$sente$chsk_break_connection_BANG_(var_args){
var G__65576 = arguments.length;
switch (G__65576) {
case 1:
return taoensso.sente.chsk_break_connection_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return taoensso.sente.chsk_break_connection_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(taoensso.sente.chsk_break_connection_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (chsk){
return taoensso.sente._chsk_break_connection_BANG_(chsk,null);
}));

(taoensso.sente.chsk_break_connection_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (chsk,p__65577){
var map__65578 = p__65577;
var map__65578__$1 = cljs.core.__destructure_map(map__65578);
var opts = map__65578__$1;
var close_ws_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65578__$1,new cljs.core.Keyword(null,"close-ws?","close-ws?",-1488665553),true);
return taoensso.sente._chsk_break_connection_BANG_(chsk,opts);
}));

(taoensso.sente.chsk_break_connection_BANG_.cljs$lang$maxFixedArity = 2);

/**
 * Sends `[ev-id ev-?data :as event]`, returns true on apparent success.
 */
taoensso.sente.chsk_send_BANG_ = (function taoensso$sente$chsk_send_BANG_(var_args){
var G__65580 = arguments.length;
switch (G__65580) {
case 2:
return taoensso.sente.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return taoensso.sente.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 3:
return taoensso.sente.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(taoensso.sente.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (chsk,ev){
return taoensso.sente.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$3(chsk,ev,cljs.core.PersistentArrayMap.EMPTY);
}));

(taoensso.sente.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (chsk,ev,_QMARK_timeout_ms,_QMARK_cb){
return taoensso.sente.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$3(chsk,ev,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406),_QMARK_timeout_ms,new cljs.core.Keyword(null,"cb","cb",589947841),_QMARK_cb], null));
}));

(taoensso.sente.chsk_send_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (chsk,ev,opts){
var lfn__65581_66497 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65581_66497)){
var _STAR_ctx_STAR___65582_66498 = taoensso.trove._STAR_ctx_STAR_;
var G__65584_66499 = "taoensso.sente";
var G__65585_66500 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1234,7], null);
var G__65586_66501 = new cljs.core.Keyword(null,"trace","trace",-1082747415);
var G__65587_66502 = new cljs.core.Keyword("sente.client","send-to-server","sente.client/send-to-server",1490552192);
var G__65588_66503 = (new cljs.core.Delay((function (){
var ctx__65583 = _STAR_ctx_STAR___65582_66498;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"opts","opts",155075701),cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"cb","cb",589947841),cljs.core.boolean$(new cljs.core.Keyword(null,"cb","cb",589947841).cljs$core$IFn$_invoke$arity$1(opts))),new cljs.core.Keyword(null,"ev","ev",-406827324),ev], null)], null);
if(cljs.core.seq(ctx__65583)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65583);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65581_66497.cljs$core$IFn$_invoke$arity$5 ? lfn__65581_66497.cljs$core$IFn$_invoke$arity$5(G__65584_66499,G__65585_66500,G__65586_66501,G__65587_66502,G__65588_66503) : lfn__65581_66497.call(null,G__65584_66499,G__65585_66500,G__65586_66501,G__65587_66502,G__65588_66503));
} else {
}


return taoensso.sente._chsk_send_BANG_(chsk,ev,opts);
}));

(taoensso.sente.chsk_send_BANG_.cljs$lang$maxFixedArity = 4);

taoensso.sente.chsk_send__GT_closed_BANG_ = (function taoensso$sente$chsk_send__GT_closed_BANG_(_QMARK_cb_fn){
var lfn__65589_66511 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65589_66511)){
var _STAR_ctx_STAR___65590_66512 = taoensso.trove._STAR_ctx_STAR_;
var G__65592_66513 = "taoensso.sente";
var G__65593_66514 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1238,6], null);
var G__65594_66515 = new cljs.core.Keyword(null,"warn","warn",-436710552);
var G__65595_66516 = new cljs.core.Keyword("sente.client","send-with-closed-chsk","sente.client/send-with-closed-chsk",-1236238358);
var G__65596_66517 = (new cljs.core.Delay((function (){
var ctx__65591 = _STAR_ctx_STAR___65590_66512;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cb?","cb?",1370758422),cljs.core.boolean$(_QMARK_cb_fn)], null)], null);
if(cljs.core.seq(ctx__65591)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65591);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65589_66511.cljs$core$IFn$_invoke$arity$5 ? lfn__65589_66511.cljs$core$IFn$_invoke$arity$5(G__65592_66513,G__65593_66514,G__65594_66515,G__65595_66516,G__65596_66517) : lfn__65589_66511.call(null,G__65592_66513,G__65593_66514,G__65594_66515,G__65595_66516,G__65596_66517));
} else {
}


if(cljs.core.truth_(_QMARK_cb_fn)){
(_QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1 ? _QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("chsk","closed","chsk/closed",-922855264)) : _QMARK_cb_fn.call(null,new cljs.core.Keyword("chsk","closed","chsk/closed",-922855264)));
} else {
}

return false;
});
taoensso.sente.assert_send_args = (function taoensso$sente$assert_send_args(x,_QMARK_timeout_ms,_QMARK_cb){
taoensso.sente.assert_event(x);

if(cljs.core.truth_((function (){var or__5162__auto__ = (((_QMARK_timeout_ms == null)) && ((_QMARK_cb == null)));
if(or__5162__auto__){
return or__5162__auto__;
} else {
return taoensso.encore.nat_int_QMARK_(_QMARK_timeout_ms);
}
})())){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"cb requires a timeout; timeout-ms should be a +ive integer: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(_QMARK_timeout_ms)))+"\n"+"(or (and (nil? ?timeout-ms) (nil? ?cb)) (and (enc/nat-int? ?timeout-ms)))")));
}

if((((_QMARK_cb == null)) || (cljs.core.ifn_QMARK_(_QMARK_cb)))){
return null;
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"cb should be an ?ifn"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.type(_QMARK_cb))))+"\n"+"(or (nil? ?cb) (ifn? ?cb))")));
}
});
taoensso.sente.pull_unused_cb_fn_BANG_ = (function taoensso$sente$pull_unused_cb_fn_BANG_(cbs_waiting_,_QMARK_cb_uuid){
var temp__5825__auto__ = _QMARK_cb_uuid;
if(cljs.core.truth_(temp__5825__auto__)){
var cb_uuid = temp__5825__auto__;
return taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$3(cbs_waiting_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cb_uuid], null),(function (_QMARK_f){
return taoensso.encore.swapped(new cljs.core.Keyword("swap","dissoc","swap/dissoc",-605373782),_QMARK_f);
}));
} else {
return null;
}
});
/**
 * Atomically swaps the value of chk's :state_ atom.
 */
taoensso.sente.swap_chsk_state_BANG_ = (function taoensso$sente$swap_chsk_state_BANG_(chsk,f){
var vec__65597 = taoensso.encore.swap_in_BANG_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state_","state_",957667102).cljs$core$IFn$_invoke$arity$1(chsk),(function (old_state){
var new_state = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(old_state) : f.call(null,old_state));
return taoensso.encore.swapped(new_state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [old_state,new_state], null));
}));
var old_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65597,(0),null);
var new_state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65597,(1),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old_state,new_state)){
var old_open_QMARK_ = cljs.core.boolean$(new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(old_state));
var new_open_QMARK_ = cljs.core.boolean$(new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(new_state));
var open_changed_QMARK_ = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new_open_QMARK_,old_open_QMARK_);
var opened_QMARK_ = ((new_open_QMARK_) && ((!(old_open_QMARK_))));
var closed_QMARK_ = (((!(new_open_QMARK_))) && (old_open_QMARK_));
var first_open_QMARK_ = ((opened_QMARK_) && (cljs.core.not(new cljs.core.Keyword(null,"ever-opened?","ever-opened?",1128459732).cljs$core$IFn$_invoke$arity$1(old_state))));
var new_state__$1 = (((!(open_changed_QMARK_)))?new_state:taoensso.encore.assoc_when.cljs$core$IFn$_invoke$arity$variadic(new_state,new cljs.core.Keyword(null,"open-changed?","open-changed?",-3609790),true,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"opened?","opened?",1096959669),opened_QMARK_,new cljs.core.Keyword(null,"closed?","closed?",-1408769040),closed_QMARK_,new cljs.core.Keyword(null,"first-open?","first-open?",396686530),first_open_QMARK_], 0)));
if(opened_QMARK_){
var lfn__65600_66522 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65600_66522)){
var _STAR_ctx_STAR___65601_66523 = taoensso.trove._STAR_ctx_STAR_;
var G__65603_66524 = "taoensso.sente";
var G__65604_66525 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1282,22], null);
var G__65605_66526 = new cljs.core.Keyword(null,"info","info",-317069002);
var G__65606_66527 = new cljs.core.Keyword("sente.client","chsk-opened","sente.client/chsk-opened",-1695610203);
var G__65607_66528 = (function (){var ctx__65602 = _STAR_ctx_STAR___65601_66523;
if(cljs.core.seq(ctx__65602)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65602], null);
} else {
return null;
}
})();
(lfn__65600_66522.cljs$core$IFn$_invoke$arity$5 ? lfn__65600_66522.cljs$core$IFn$_invoke$arity$5(G__65603_66524,G__65604_66525,G__65605_66526,G__65606_66527,G__65607_66528) : lfn__65600_66522.call(null,G__65603_66524,G__65604_66525,G__65605_66526,G__65606_66527,G__65607_66528));
} else {
}

} else {
if(closed_QMARK_){
var lfn__65608_66532 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65608_66532)){
var _STAR_ctx_STAR___65609_66537 = taoensso.trove._STAR_ctx_STAR_;
var G__65611_66538 = "taoensso.sente";
var G__65612_66539 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1283,22], null);
var G__65613_66540 = new cljs.core.Keyword(null,"warn","warn",-436710552);
var G__65614_66541 = new cljs.core.Keyword("sente.client","chsk-closed","sente.client/chsk-closed",1175392640);
var G__65615_66542 = (new cljs.core.Delay((function (){
var ctx__65610 = _STAR_ctx_STAR___65609_66537;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"reason","reason",-2070751759),cljs.core.get_in.cljs$core$IFn$_invoke$arity$3(new_state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"last-close","last-close",-2054255782),new cljs.core.Keyword(null,"reason","reason",-2070751759)], null),"unknown")], null)], null);
if(cljs.core.seq(ctx__65610)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65610);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65608_66532.cljs$core$IFn$_invoke$arity$5 ? lfn__65608_66532.cljs$core$IFn$_invoke$arity$5(G__65611_66538,G__65612_66539,G__65613_66540,G__65614_66541,G__65615_66542) : lfn__65608_66532.call(null,G__65611_66538,G__65612_66539,G__65613_66540,G__65614_66541,G__65615_66542));
} else {
}

} else {
}
}

var output = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [old_state,new_state__$1,open_changed_QMARK_], null);
cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(chsk,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"chs","chs",376886120),new cljs.core.Keyword(null,"state","state",-1988618099)], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","state","chsk/state",-1991397620),output], null));

return open_changed_QMARK_;
} else {
return null;
}
});
taoensso.sente.chsk_state__GT_closed = (function taoensso$sente$chsk_state__GT_closed(state,reason){
if(cljs.core.map_QMARK_(state)){
} else {
taoensso.truss.failed_assertion_BANG_("taoensso.sente",1290,6,new cljs.core.Symbol("cljs.core","map?","cljs.core/map?",-1390345523,null),new cljs.core.Symbol(null,"state","state",-348086572,null),state,null,null);

}

var error65627_66564 = (function (){try{if((function (){var arg65622 = reason;
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"requested-disconnect","requested-disconnect",1037120641),null,new cljs.core.Keyword(null,"ws-error","ws-error",263286885),null,new cljs.core.Keyword(null,"ws-ping-timeout","ws-ping-timeout",788047274),null,new cljs.core.Keyword(null,"downgrading-ws-to-ajax","downgrading-ws-to-ajax",402136720),null,new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424),null,new cljs.core.Keyword(null,"requested-reconnect","requested-reconnect",2008347707),null,new cljs.core.Keyword(null,"clean","clean",41534079),null], null), null),arg65622);
})()){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65629){var e = e65629;
return e;
}})();
if(cljs.core.truth_(error65627_66564)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",1291,6,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"el","el",-1618201118),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"requested-disconnect","requested-disconnect",1037120641),"null",new cljs.core.Keyword(null,"ws-error","ws-error",263286885),"null",new cljs.core.Keyword(null,"ws-ping-timeout","ws-ping-timeout",788047274),"null",new cljs.core.Keyword(null,"downgrading-ws-to-ajax","downgrading-ws-to-ajax",402136720),"null",new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424),"null",new cljs.core.Keyword(null,"requested-reconnect","requested-reconnect",2008347707),"null",new cljs.core.Keyword(null,"clean","clean",41534079),"null"], null), null)], null),new cljs.core.Symbol(null,"reason","reason",-430220232,null),reason,null,error65627_66564);

} else {
}

var closing_QMARK_ = new cljs.core.Keyword(null,"open?","open?",1238443125).cljs$core$IFn$_invoke$arity$1(state);
var m = state;
var m__$1 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(m,new cljs.core.Keyword(null,"udt-next-reconnect","udt-next-reconnect",-1990375733));
var m__$2 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m__$1,new cljs.core.Keyword(null,"open?","open?",1238443125),false);
if(cljs.core.truth_(closing_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(m__$2,new cljs.core.Keyword(null,"last-close","last-close",-2054255782),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"udt","udt",2011712751),taoensso.encore.now_udt(),new cljs.core.Keyword(null,"reason","reason",-2070751759),reason], null));
} else {
return m__$2;
}
});
taoensso.sente.receive_buffered_evs_BANG_ = (function taoensso$sente$receive_buffered_evs_BANG_(chs,clj){
var buffered_evs = ((cljs.core.vector_QMARK_(clj))?clj:taoensso.truss.failed_assertion_BANG_("taoensso.sente",1309,25,new cljs.core.Symbol("cljs.core","vector?","cljs.core/vector?",-1550392028,null),new cljs.core.Symbol(null,"clj","clj",980036099,null),clj,null,null));
var lfn__65636_66566 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65636_66566)){
var _STAR_ctx_STAR___65637_66567 = taoensso.trove._STAR_ctx_STAR_;
var G__65639_66568 = "taoensso.sente";
var G__65640_66569 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1311,8], null);
var G__65641_66570 = new cljs.core.Keyword(null,"trace","trace",-1082747415);
var G__65642_66571 = new cljs.core.Keyword("sente.client","receive-buffered-evs","sente.client/receive-buffered-evs",726051764);
var G__65643_66572 = (new cljs.core.Delay((function (){
var ctx__65638 = _STAR_ctx_STAR___65637_66567;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"num-evs","num-evs",831779912),cljs.core.count(buffered_evs),new cljs.core.Keyword(null,"clj","clj",-660495428),clj], null)], null);
if(cljs.core.seq(ctx__65638)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65638);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65636_66566.cljs$core$IFn$_invoke$arity$5 ? lfn__65636_66566.cljs$core$IFn$_invoke$arity$5(G__65639_66568,G__65640_66569,G__65641_66570,G__65642_66571,G__65643_66572) : lfn__65636_66566.call(null,G__65639_66568,G__65640_66569,G__65641_66570,G__65642_66571,G__65643_66572));
} else {
}


var seq__65644 = cljs.core.seq(buffered_evs);
var chunk__65645 = null;
var count__65646 = (0);
var i__65647 = (0);
while(true){
if((i__65647 < count__65646)){
var ev = chunk__65645.cljs$core$IIndexed$_nth$arity$2(null,i__65647);
taoensso.sente.assert_event(ev);

var vec__65654_66574 = ev;
var id_66575 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65654_66574,(0),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(id_66575),"chsk")){
} else {
throw (new Error("Assert failed: (not= (namespace id) \"chsk\")"));
}

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"<server","<server",-2135373537).cljs$core$IFn$_invoke$arity$1(chs),ev);


var G__66576 = seq__65644;
var G__66577 = chunk__65645;
var G__66578 = count__65646;
var G__66579 = (i__65647 + (1));
seq__65644 = G__66576;
chunk__65645 = G__66577;
count__65646 = G__66578;
i__65647 = G__66579;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__65644);
if(temp__5825__auto__){
var seq__65644__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__65644__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__65644__$1);
var G__66580 = cljs.core.chunk_rest(seq__65644__$1);
var G__66581 = c__5694__auto__;
var G__66582 = cljs.core.count(c__5694__auto__);
var G__66583 = (0);
seq__65644 = G__66580;
chunk__65645 = G__66581;
count__65646 = G__66582;
i__65647 = G__66583;
continue;
} else {
var ev = cljs.core.first(seq__65644__$1);
taoensso.sente.assert_event(ev);

var vec__65657_66584 = ev;
var id_66585 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65657_66584,(0),null);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.namespace(id_66585),"chsk")){
} else {
throw (new Error("Assert failed: (not= (namespace id) \"chsk\")"));
}

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"<server","<server",-2135373537).cljs$core$IFn$_invoke$arity$1(chs),ev);


var G__66586 = cljs.core.next(seq__65644__$1);
var G__66587 = null;
var G__66588 = (0);
var G__66589 = (0);
seq__65644 = G__66586;
chunk__65645 = G__66587;
count__65646 = G__66588;
i__65647 = G__66589;
continue;
}
} else {
return null;
}
}
break;
}
});
taoensso.sente.handshake_QMARK_ = (function taoensso$sente$handshake_QMARK_(x){
var and__5160__auto__ = cljs.core.vector_QMARK_(x);
if(and__5160__auto__){
var vec__65660 = x;
var x1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65660,(0),null);
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(x1,new cljs.core.Keyword("chsk","handshake","chsk/handshake",64910686));
} else {
return and__5160__auto__;
}
});
taoensso.sente.receive_handshake_BANG_ = (function taoensso$sente$receive_handshake_BANG_(chsk_type,chsk,clj){
var error65668_66590 = (function (){try{if((function (){var arg65663 = chsk_type;
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws","ws",86841443),null,new cljs.core.Keyword(null,"ajax","ajax",814345549),null], null), null),arg65663);
})()){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65670){var e = e65670;
return e;
}})();
if(cljs.core.truth_(error65668_66590)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",1326,6,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"el","el",-1618201118),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws","ws",86841443),"null",new cljs.core.Keyword(null,"ajax","ajax",814345549),"null"], null), null)], null),new cljs.core.Symbol(null,"chsk-type","chsk-type",40874615,null),chsk_type,null,error65668_66590);

} else {
}

var error65675_66591 = (function (){try{if(taoensso.sente.handshake_QMARK_(clj)){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65677){var e = e65677;
return e;
}})();
if(cljs.core.truth_(error65675_66591)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",1327,6,new cljs.core.Symbol("taoensso.sente","handshake?","taoensso.sente/handshake?",389425041,null),new cljs.core.Symbol(null,"clj","clj",980036099,null),clj,null,error65675_66591);

} else {
}

var vec__65678 = clj;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65678,(0),null);
var vec__65681 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65678,(1),null);
var _QMARK_uid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65681,(0),null);
var ___$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65681,(1),null);
var _QMARK_handshake_data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65681,(2),null);
var map__65684 = chsk;
var map__65684__$1 = cljs.core.__destructure_map(map__65684);
var chs = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65684__$1,new cljs.core.Keyword(null,"chs","chs",376886120));
var ever_opened_QMARK__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65684__$1,new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913));
var first_handshake_QMARK_ = cljs.core.compare_and_set_BANG_(ever_opened_QMARK__,false,true);
var new_state = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"type","type",1174270348),chsk_type,new cljs.core.Keyword(null,"open?","open?",1238443125),true,new cljs.core.Keyword(null,"ever-opened?","ever-opened?",1128459732),true,new cljs.core.Keyword(null,"uid","uid",-1447769400),_QMARK_uid,new cljs.core.Keyword(null,"handshake-data","handshake-data",-278378864),_QMARK_handshake_data], null);
var handshake_ev = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","handshake","chsk/handshake",64910686),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [_QMARK_uid,null,_QMARK_handshake_data,first_handshake_QMARK_], null)], null);
var lfn__65685_66593 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65685_66593)){
var _STAR_ctx_STAR___65686_66594 = taoensso.trove._STAR_ctx_STAR_;
var G__65688_66595 = "taoensso.sente";
var G__65689_66596 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1343,8], null);
var G__65690_66597 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65691_66598 = new cljs.core.Keyword("sente.client","receive-handshake","sente.client/receive-handshake",347777831);
var G__65692_66599 = (new cljs.core.Delay((function (){
var ctx__65687 = _STAR_ctx_STAR___65686_66594;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ws?","ws?",-2097626487),cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(chsk_type,new cljs.core.Keyword(null,"ws","ws",86841443)),new cljs.core.Keyword(null,"first?","first?",-977927688),first_handshake_QMARK_,new cljs.core.Keyword(null,"ev","ev",-406827324),clj], null)], null);
if(cljs.core.seq(ctx__65687)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65687);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65685_66593.cljs$core$IFn$_invoke$arity$5 ? lfn__65685_66593.cljs$core$IFn$_invoke$arity$5(G__65688_66595,G__65689_66596,G__65690_66597,G__65691_66598,G__65692_66599) : lfn__65685_66593.call(null,G__65688_66595,G__65689_66596,G__65690_66597,G__65691_66598,G__65692_66599));
} else {
}


taoensso.sente.assert_event(handshake_ev);

taoensso.sente.swap_chsk_state_BANG_(chsk,(function (m){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(m,new cljs.core.Keyword(null,"udt-next-reconnect","udt-next-reconnect",-1990375733)),new_state], 0));
}));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"internal","internal",-854870097).cljs$core$IFn$_invoke$arity$1(chs),handshake_ev);

return new cljs.core.Keyword(null,"handled","handled",1889700151);
});
/**
 * nnil iff the websocket npm library[1] is available.
 *   Easiest way to install:
 *     1. Add the lein-npm[2] plugin to your `project.clj`,
 *     2. Add: `:npm {:dependencies [[websocket "1.0.23"]]}`
 * 
 *   [1] Ref. <https://www.npmjs.com/package/websocket>
 *   [2] Ref. <https://github.com/RyanMcG/lein-npm>
 */
taoensso.sente._QMARK_node_npm_websocket_ = (function (){var make_package_name = (function (prefix){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(prefix)+"socket");
});
var require_fn = (((typeof require !== 'undefined'))?require:cljs.core.constantly(new cljs.core.Keyword(null,"no-op","no-op",-93046065)));
return (new cljs.core.Delay((function (){
if(((taoensso.sente.node_target_QMARK_) && ((typeof require !== 'undefined')))){
try{var G__65702 = make_package_name("web");
return (require_fn.cljs$core$IFn$_invoke$arity$1 ? require_fn.cljs$core$IFn$_invoke$arity$1(G__65702) : require_fn.call(null,G__65702));
}catch (e65693){var e = e65693;
var lfn__65694 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65694)){
var _STAR_ctx_STAR___65695_66600 = taoensso.trove._STAR_ctx_STAR_;
var G__65697_66601 = "taoensso.sente";
var G__65698_66602 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1385,18], null);
var G__65699_66603 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65700_66604 = new cljs.core.Keyword("sente.client","no-npm-websockets","sente.client/no-npm-websockets",-532965466);
var G__65701_66605 = (function (){var ctx__65696 = _STAR_ctx_STAR___65695_66600;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),e], null);
if(cljs.core.seq(ctx__65696)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65696);
} else {
return payload__14408__auto__;
}
})();
(lfn__65694.cljs$core$IFn$_invoke$arity$5 ? lfn__65694.cljs$core$IFn$_invoke$arity$5(G__65697_66601,G__65698_66602,G__65699_66603,G__65700_66604,G__65701_66605) : lfn__65694.call(null,G__65697_66601,G__65698_66602,G__65699_66603,G__65700_66604,G__65701_66605));
} else {
}

return null;
}} else {
return null;
}
}),null));
})();

/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
 * @implements {taoensso.sente.interfaces.IClientWebSocket}
*/
taoensso.sente.t_taoensso$sente65706 = (function (on_error,WebSocket,on_message,binary_type,uri_str,on_close,temp__5825__auto__,socket,protocols,map__65704,p__65703,opts,meta65707){
this.on_error = on_error;
this.WebSocket = WebSocket;
this.on_message = on_message;
this.binary_type = binary_type;
this.uri_str = uri_str;
this.on_close = on_close;
this.temp__5825__auto__ = temp__5825__auto__;
this.socket = socket;
this.protocols = protocols;
this.map__65704 = map__65704;
this.p__65703 = p__65703;
this.opts = opts;
this.meta65707 = meta65707;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(taoensso.sente.t_taoensso$sente65706.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_65708,meta65707__$1){
var self__ = this;
var _65708__$1 = this;
return (new taoensso.sente.t_taoensso$sente65706(self__.on_error,self__.WebSocket,self__.on_message,self__.binary_type,self__.uri_str,self__.on_close,self__.temp__5825__auto__,self__.socket,self__.protocols,self__.map__65704,self__.p__65703,self__.opts,meta65707__$1));
}));

(taoensso.sente.t_taoensso$sente65706.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_65708){
var self__ = this;
var _65708__$1 = this;
return self__.meta65707;
}));

(taoensso.sente.t_taoensso$sente65706.prototype.taoensso$sente$interfaces$IClientWebSocket$ = cljs.core.PROTOCOL_SENTINEL);

(taoensso.sente.t_taoensso$sente65706.prototype.taoensso$sente$interfaces$IClientWebSocket$cws_raw$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.socket;
}));

(taoensso.sente.t_taoensso$sente65706.prototype.taoensso$sente$interfaces$IClientWebSocket$cws_send$arity$2 = (function (_,data){
var self__ = this;
var ___$1 = this;
return self__.socket.send(data);
}));

(taoensso.sente.t_taoensso$sente65706.prototype.taoensso$sente$interfaces$IClientWebSocket$cws_close$arity$4 = (function (_,code,reason,clean_QMARK_){
var self__ = this;
var ___$1 = this;
return self__.socket.close(code,reason);
}));

(taoensso.sente.t_taoensso$sente65706.getBasis = (function (){
return new cljs.core.PersistentVector(null, 13, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"on-error","on-error",-925902239,null),new cljs.core.Symbol(null,"WebSocket","WebSocket",-1735647517,null),new cljs.core.Symbol(null,"on-message","on-message",-991447961,null),new cljs.core.Symbol(null,"binary-type","binary-type",-1557495160,null),new cljs.core.Symbol(null,"uri-str","uri-str",1944660202,null),new cljs.core.Symbol(null,"on-close","on-close",879353133,null),new cljs.core.Symbol(null,"temp__5825__auto__","temp__5825__auto__",-550349458,null),new cljs.core.Symbol(null,"socket","socket",1699668590,null),new cljs.core.Symbol(null,"protocols","protocols",1634915631,null),new cljs.core.Symbol(null,"map__65704","map__65704",262552821,null),new cljs.core.Symbol(null,"p__65703","p__65703",1792329754,null),new cljs.core.Symbol(null,"opts","opts",1795607228,null),new cljs.core.Symbol(null,"meta65707","meta65707",270173754,null)], null);
}));

(taoensso.sente.t_taoensso$sente65706.cljs$lang$type = true);

(taoensso.sente.t_taoensso$sente65706.cljs$lang$ctorStr = "taoensso.sente/t_taoensso$sente65706");

(taoensso.sente.t_taoensso$sente65706.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"taoensso.sente/t_taoensso$sente65706");
}));

/**
 * Positional factory function for taoensso.sente/t_taoensso$sente65706.
 */
taoensso.sente.__GT_t_taoensso$sente65706 = (function taoensso$sente$__GT_t_taoensso$sente65706(on_error,WebSocket,on_message,binary_type,uri_str,on_close,temp__5825__auto__,socket,protocols,map__65704,p__65703,opts,meta65707){
return (new taoensso.sente.t_taoensso$sente65706(on_error,WebSocket,on_message,binary_type,uri_str,on_close,temp__5825__auto__,socket,protocols,map__65704,p__65703,opts,meta65707));
});


/**
 * Returns nil or a delay that can be dereffed to get a connected JS
 *   `ClientWebSocket`.
 */
taoensso.sente.make_client_ws = (function taoensso$sente$make_client_ws(p__65703){
var map__65704 = p__65703;
var map__65704__$1 = cljs.core.__destructure_map(map__65704);
var opts = map__65704__$1;
var uri_str = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65704__$1,new cljs.core.Keyword(null,"uri-str","uri-str",304128675));
var protocols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65704__$1,new cljs.core.Keyword(null,"protocols","protocols",-5615896));
var on_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65704__$1,new cljs.core.Keyword(null,"on-error","on-error",1728533530));
var on_message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65704__$1,new cljs.core.Keyword(null,"on-message","on-message",1662987808));
var on_close = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65704__$1,new cljs.core.Keyword(null,"on-close","on-close",-761178394));
var binary_type = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65704__$1,new cljs.core.Keyword(null,"binary-type","binary-type",1096940609),"arraybuffer");
var temp__5825__auto__ = (function (){var or__5162__auto__ = taoensso.encore.oget.cljs$core$IFn$_invoke$arity$2(goog.global,"WebSocket");
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = taoensso.encore.oget.cljs$core$IFn$_invoke$arity$2(goog.global,"MozWebSocket");
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return taoensso.encore.oget.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(taoensso.sente._QMARK_node_npm_websocket_),"w3cwebsocket");
}
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var WebSocket = temp__5825__auto__;
return (new cljs.core.Delay((function (){
var socket = (cljs.core.truth_((function (){var and__5160__auto__ = new cljs.core.Keyword("taoensso.sente","use-ws-protocols?","taoensso.sente/use-ws-protocols?",-741708454).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.seq(protocols);
} else {
return and__5160__auto__;
}
})())?(new WebSocket(uri_str,cljs.core.clj__GT_js(protocols))):(new WebSocket(uri_str)));
var G__65705_66610 = socket;
(G__65705_66610["binaryType"] = binary_type);

(G__65705_66610["onerror"] = on_error);

(G__65705_66610["onmessage"] = on_message);

(G__65705_66610["onclose"] = on_close);


return (new taoensso.sente.t_taoensso$sente65706(on_error,WebSocket,on_message,binary_type,uri_str,on_close,temp__5825__auto__,socket,protocols,map__65704__$1,p__65703,opts,cljs.core.PersistentArrayMap.EMPTY));
}),null));
} else {
return null;
}
});
/**
 * Returns non-blank client CSRF token ?string from given token string
 *   or (fn [])->?string.
 */
taoensso.sente.get_client_csrf_token_str = (function taoensso$sente$get_client_csrf_token_str(warn_QMARK_,token_or_fn){
if(cljs.core.truth_(token_or_fn)){
var dynamic_QMARK_ = cljs.core.fn_QMARK_(token_or_fn);
var temp__5823__auto__ = taoensso.encore.as__QMARK_nblank(((dynamic_QMARK_)?(token_or_fn.cljs$core$IFn$_invoke$arity$0 ? token_or_fn.cljs$core$IFn$_invoke$arity$0() : token_or_fn.call(null)):token_or_fn));
if(cljs.core.truth_(temp__5823__auto__)){
var token = temp__5823__auto__;
return token;
} else {
var temp__5825__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(warn_QMARK_,new cljs.core.Keyword(null,"dynamic","dynamic",704819571)))?dynamic_QMARK_:warn_QMARK_);
if(cljs.core.truth_(temp__5825__auto__)){
var warn_QMARK___$1 = temp__5825__auto__;
var lfn__65709 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65709)){
var _STAR_ctx_STAR___65710_66619 = taoensso.trove._STAR_ctx_STAR_;
var G__65712_66620 = "taoensso.sente";
var G__65713_66621 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1426,11], null);
var G__65714_66622 = new cljs.core.Keyword(null,"warn","warn",-436710552);
var G__65715_66623 = new cljs.core.Keyword("sente.client","no-csrf-token","sente.client/no-csrf-token",-406728133);
var G__65716_66624 = (function (){var ctx__65711 = _STAR_ctx_STAR___65710_66619;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"msg","msg",-1386103444),"WARNING: no client CSRF token provided. Connections will FAIL if server-side CSRF check is enabled (as it is by default)."], null);
if(cljs.core.seq(ctx__65711)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65711);
} else {
return payload__14408__auto__;
}
})();
(lfn__65709.cljs$core$IFn$_invoke$arity$5 ? lfn__65709.cljs$core$IFn$_invoke$arity$5(G__65712_66620,G__65713_66621,G__65714_66622,G__65715_66623,G__65716_66624) : lfn__65709.call(null,G__65712_66620,G__65713_66621,G__65714_66622,G__65715_66623,G__65716_66624));
} else {
}

return null;
} else {
return null;
}
}
} else {
return null;
}
});
taoensso.sente.client_unloading_QMARK__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
try{goog.global.addEventListener("beforeunload",(function (event){
cljs.core.reset_BANG_(taoensso.sente.client_unloading_QMARK__,true);

return null;
}));
}catch (e65717){var __66625 = e65717;
}taoensso.sente.retry_connect_chsk_BANG_ = (function taoensso$sente$retry_connect_chsk_BANG_(chsk,backoff_ms_fn,connect_fn,retry_count){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(retry_count,(1))){
var lfn__65719_66626 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65719_66626)){
var _STAR_ctx_STAR___65720_66627 = taoensso.trove._STAR_ctx_STAR_;
var G__65722_66628 = "taoensso.sente";
var G__65723_66629 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1442,7], null);
var G__65724_66630 = new cljs.core.Keyword(null,"info","info",-317069002);
var G__65725_66631 = new cljs.core.Keyword("sente.client","try-reconnect","sente.client/try-reconnect",1410861061);
var G__65726_66632 = (function (){var ctx__65721 = _STAR_ctx_STAR___65720_66627;
if(cljs.core.seq(ctx__65721)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65721], null);
} else {
return null;
}
})();
(lfn__65719_66626.cljs$core$IFn$_invoke$arity$5 ? lfn__65719_66626.cljs$core$IFn$_invoke$arity$5(G__65722_66628,G__65723_66629,G__65724_66630,G__65725_66631,G__65726_66632) : lfn__65719_66626.call(null,G__65722_66628,G__65723_66629,G__65724_66630,G__65725_66631,G__65726_66632));
} else {
}


return (connect_fn.cljs$core$IFn$_invoke$arity$0 ? connect_fn.cljs$core$IFn$_invoke$arity$0() : connect_fn.call(null));
} else {
var backoff_ms = (backoff_ms_fn.cljs$core$IFn$_invoke$arity$1 ? backoff_ms_fn.cljs$core$IFn$_invoke$arity$1(retry_count) : backoff_ms_fn.call(null,retry_count));
var udt_next_reconnect = (taoensso.encore.now_udt() + backoff_ms);
var lfn__65727_66633 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65727_66633)){
var _STAR_ctx_STAR___65728_66634 = taoensso.trove._STAR_ctx_STAR_;
var G__65730_66635 = "taoensso.sente";
var G__65731_66636 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1448,7], null);
var G__65732_66637 = new cljs.core.Keyword(null,"info","info",-317069002);
var G__65733_66638 = new cljs.core.Keyword("sente.client","try-reconnect","sente.client/try-reconnect",1410861061);
var G__65734_66639 = (function (){var ctx__65729 = _STAR_ctx_STAR___65728_66634;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"attempt","attempt",1611761308),retry_count,new cljs.core.Keyword(null,"wait-msecs","wait-msecs",875314847),backoff_ms], null)], null);
if(cljs.core.seq(ctx__65729)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65729);
} else {
return payload__14408__auto__;
}
})();
(lfn__65727_66633.cljs$core$IFn$_invoke$arity$5 ? lfn__65727_66633.cljs$core$IFn$_invoke$arity$5(G__65730_66635,G__65731_66636,G__65732_66637,G__65733_66638,G__65734_66639) : lfn__65727_66633.call(null,G__65730_66635,G__65731_66636,G__65732_66637,G__65733_66638,G__65734_66639));
} else {
}


taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(backoff_ms,(function (){
var lfn__65735_66640 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65735_66640)){
var _STAR_ctx_STAR___65736_66641 = taoensso.trove._STAR_ctx_STAR_;
var G__65738_66642 = "taoensso.sente";
var G__65739_66643 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1452,11], null);
var G__65740_66644 = new cljs.core.Keyword(null,"info","info",-317069002);
var G__65741_66645 = new cljs.core.Keyword("sente.client","try-reconnect","sente.client/try-reconnect",1410861061);
var G__65742_66646 = (function (){var ctx__65737 = _STAR_ctx_STAR___65736_66641;
if(cljs.core.seq(ctx__65737)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65737], null);
} else {
return null;
}
})();
(lfn__65735_66640.cljs$core$IFn$_invoke$arity$5 ? lfn__65735_66640.cljs$core$IFn$_invoke$arity$5(G__65738_66642,G__65739_66643,G__65740_66644,G__65741_66645,G__65742_66646) : lfn__65735_66640.call(null,G__65738_66642,G__65739_66643,G__65740_66644,G__65741_66645,G__65742_66646));
} else {
}


return (connect_fn.cljs$core$IFn$_invoke$arity$0 ? connect_fn.cljs$core$IFn$_invoke$arity$0() : connect_fn.call(null));
}));

return taoensso.sente.swap_chsk_state_BANG_(chsk,(function (p1__65718_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__65718_SHARP_,new cljs.core.Keyword(null,"udt-next-reconnect","udt-next-reconnect",-1990375733),udt_next_reconnect);
}));
}
});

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
 * @implements {taoensso.sente.IChSocket}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
taoensso.sente.ChWebSocket = (function (client_id,chs,params,headers,packer,url,state_,conn_id_,retry_count_,ever_opened_QMARK__,ws_kalive_ms,ws_ping_timeout_ms,ws_opts,backoff_ms_fn,cbs_waiting_,socket_,udt_last_comms_,pack_order_callback,ws_constructor,legacy_ws_csrf_token_in_url_QMARK_,__meta,__extmap,__hash){
this.client_id = client_id;
this.chs = chs;
this.params = params;
this.headers = headers;
this.packer = packer;
this.url = url;
this.state_ = state_;
this.conn_id_ = conn_id_;
this.retry_count_ = retry_count_;
this.ever_opened_QMARK__ = ever_opened_QMARK__;
this.ws_kalive_ms = ws_kalive_ms;
this.ws_ping_timeout_ms = ws_ping_timeout_ms;
this.ws_opts = ws_opts;
this.backoff_ms_fn = backoff_ms_fn;
this.cbs_waiting_ = cbs_waiting_;
this.socket_ = socket_;
this.udt_last_comms_ = udt_last_comms_;
this.pack_order_callback = pack_order_callback;
this.ws_constructor = ws_constructor;
this.legacy_ws_csrf_token_in_url_QMARK_ = legacy_ws_csrf_token_in_url_QMARK_;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(taoensso.sente.ChWebSocket.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k65748,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__65752 = k65748;
var G__65752__$1 = (((G__65752 instanceof cljs.core.Keyword))?G__65752.fqn:null);
switch (G__65752__$1) {
case "client-id":
return self__.client_id;

break;
case "chs":
return self__.chs;

break;
case "params":
return self__.params;

break;
case "headers":
return self__.headers;

break;
case "packer":
return self__.packer;

break;
case "url":
return self__.url;

break;
case "state_":
return self__.state_;

break;
case "conn-id_":
return self__.conn_id_;

break;
case "retry-count_":
return self__.retry_count_;

break;
case "ever-opened?_":
return self__.ever_opened_QMARK__;

break;
case "ws-kalive-ms":
return self__.ws_kalive_ms;

break;
case "ws-ping-timeout-ms":
return self__.ws_ping_timeout_ms;

break;
case "ws-opts":
return self__.ws_opts;

break;
case "backoff-ms-fn":
return self__.backoff_ms_fn;

break;
case "cbs-waiting_":
return self__.cbs_waiting_;

break;
case "socket_":
return self__.socket_;

break;
case "udt-last-comms_":
return self__.udt_last_comms_;

break;
case "pack-order-callback":
return self__.pack_order_callback;

break;
case "ws-constructor":
return self__.ws_constructor;

break;
case "legacy-ws-csrf-token-in-url?":
return self__.legacy_ws_csrf_token_in_url_QMARK_;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k65748,else__5472__auto__);

}
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__65753){
var vec__65754 = p__65753;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65754,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65754,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#taoensso.sente.ChWebSocket{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 20, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"client-id","client-id",-464622140),self__.client_id],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"chs","chs",376886120),self__.chs],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"params","params",710516235),self__.params],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"headers","headers",-835030129),self__.headers],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"packer","packer",66077544),self__.packer],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"url","url",276297046),self__.url],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"state_","state_",957667102),self__.state_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),self__.conn_id_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093),self__.retry_count_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),self__.ever_opened_QMARK__],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),self__.ws_kalive_ms],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),self__.ws_ping_timeout_ms],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643),self__.ws_opts],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),self__.backoff_ms_fn],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061),self__.cbs_waiting_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"socket_","socket_",-361048908),self__.socket_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639),self__.udt_last_comms_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),self__.pack_order_callback],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),self__.ws_constructor],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328),self__.legacy_ws_csrf_token_in_url_QMARK_],null))], null),self__.__extmap));
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__65747){
var self__ = this;
var G__65747__$1 = this;
return (new cljs.core.RecordIter((0),G__65747__$1,20,new cljs.core.PersistentVector(null, 20, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"client-id","client-id",-464622140),new cljs.core.Keyword(null,"chs","chs",376886120),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"headers","headers",-835030129),new cljs.core.Keyword(null,"packer","packer",66077544),new cljs.core.Keyword(null,"url","url",276297046),new cljs.core.Keyword(null,"state_","state_",957667102),new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093),new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643),new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061),new cljs.core.Keyword(null,"socket_","socket_",-361048908),new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639),new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,self__.__hash));
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (20 + cljs.core.count(self__.__extmap));
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (1998688700 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this65749,other65750){
var self__ = this;
var this65749__$1 = this;
return (((!((other65750 == null)))) && ((((this65749__$1.constructor === other65750.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.client_id,other65750.client_id)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.chs,other65750.chs)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.params,other65750.params)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.headers,other65750.headers)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.packer,other65750.packer)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.url,other65750.url)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.state_,other65750.state_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.conn_id_,other65750.conn_id_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.retry_count_,other65750.retry_count_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.ever_opened_QMARK__,other65750.ever_opened_QMARK__)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.ws_kalive_ms,other65750.ws_kalive_ms)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.ws_ping_timeout_ms,other65750.ws_ping_timeout_ms)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.ws_opts,other65750.ws_opts)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.backoff_ms_fn,other65750.backoff_ms_fn)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.cbs_waiting_,other65750.cbs_waiting_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.socket_,other65750.socket_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.udt_last_comms_,other65750.udt_last_comms_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.pack_order_callback,other65750.pack_order_callback)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.ws_constructor,other65750.ws_constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.legacy_ws_csrf_token_in_url_QMARK_,other65750.legacy_ws_csrf_token_in_url_QMARK_)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65749__$1.__extmap,other65750.__extmap)))))))))))))))))))))))))))))))))))))))))))));
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 20, [new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),null,new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),null,new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),null,new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),null,new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),null,new cljs.core.Keyword(null,"client-id","client-id",-464622140),null,new cljs.core.Keyword(null,"packer","packer",66077544),null,new cljs.core.Keyword(null,"chs","chs",376886120),null,new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639),null,new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643),null,new cljs.core.Keyword(null,"params","params",710516235),null,new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093),null,new cljs.core.Keyword(null,"headers","headers",-835030129),null,new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),null,new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),null,new cljs.core.Keyword(null,"socket_","socket_",-361048908),null,new cljs.core.Keyword(null,"url","url",276297046),null,new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328),null,new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061),null,new cljs.core.Keyword(null,"state_","state_",957667102),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k65748){
var self__ = this;
var this__5476__auto____$1 = this;
var G__65757 = k65748;
var G__65757__$1 = (((G__65757 instanceof cljs.core.Keyword))?G__65757.fqn:null);
switch (G__65757__$1) {
case "client-id":
case "chs":
case "params":
case "headers":
case "packer":
case "url":
case "state_":
case "conn-id_":
case "retry-count_":
case "ever-opened?_":
case "ws-kalive-ms":
case "ws-ping-timeout-ms":
case "ws-opts":
case "backoff-ms-fn":
case "cbs-waiting_":
case "socket_":
case "udt-last-comms_":
case "pack-order-callback":
case "ws-constructor":
case "legacy-ws-csrf-token-in-url?":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k65748);

}
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__65747){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__65758 = cljs.core.keyword_identical_QMARK_;
var expr__65759 = k__5478__auto__;
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-id","client-id",-464622140),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"client-id","client-id",-464622140),expr__65759)))){
return (new taoensso.sente.ChWebSocket(G__65747,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"chs","chs",376886120),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"chs","chs",376886120),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,G__65747,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"params","params",710516235),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,G__65747,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"headers","headers",-835030129),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"headers","headers",-835030129),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,G__65747,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"packer","packer",66077544),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"packer","packer",66077544),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,G__65747,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"url","url",276297046),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"url","url",276297046),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,G__65747,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state_","state_",957667102),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"state_","state_",957667102),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,G__65747,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,G__65747,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,G__65747,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,G__65747,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,G__65747,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,G__65747,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,G__65747,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,G__65747,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,G__65747,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"socket_","socket_",-361048908),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"socket_","socket_",-361048908),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,G__65747,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,G__65747,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,G__65747,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,G__65747,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65758.cljs$core$IFn$_invoke$arity$2 ? pred__65758.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328),expr__65759) : pred__65758.call(null,new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328),expr__65759)))){
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,G__65747,self__.__meta,self__.__extmap,null));
} else {
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__65747),null));
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 20, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"client-id","client-id",-464622140),self__.client_id,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"chs","chs",376886120),self__.chs,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"params","params",710516235),self__.params,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"headers","headers",-835030129),self__.headers,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"packer","packer",66077544),self__.packer,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"url","url",276297046),self__.url,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"state_","state_",957667102),self__.state_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),self__.conn_id_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093),self__.retry_count_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),self__.ever_opened_QMARK__,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),self__.ws_kalive_ms,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),self__.ws_ping_timeout_ms,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643),self__.ws_opts,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),self__.backoff_ms_fn,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061),self__.cbs_waiting_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"socket_","socket_",-361048908),self__.socket_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639),self__.udt_last_comms_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),self__.pack_order_callback,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),self__.ws_constructor,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328),self__.legacy_ws_csrf_token_in_url_QMARK_,null))], null),self__.__extmap));
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__65747){
var self__ = this;
var this__5468__auto____$1 = this;
return (new taoensso.sente.ChWebSocket(self__.client_id,self__.chs,self__.params,self__.headers,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.retry_count_,self__.ever_opened_QMARK__,self__.ws_kalive_ms,self__.ws_ping_timeout_ms,self__.ws_opts,self__.backoff_ms_fn,self__.cbs_waiting_,self__.socket_,self__.udt_last_comms_,self__.pack_order_callback,self__.ws_constructor,self__.legacy_ws_csrf_token_in_url_QMARK_,G__65747,self__.__extmap,self__.__hash));
}));

(taoensso.sente.ChWebSocket.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(taoensso.sente.ChWebSocket.prototype.taoensso$sente$IChSocket$ = cljs.core.PROTOCOL_SENTINEL);

(taoensso.sente.ChWebSocket.prototype.taoensso$sente$IChSocket$_chsk_disconnect_BANG_$arity$2 = (function (chsk,reason){
var self__ = this;
var chsk__$1 = this;
cljs.core.reset_BANG_(self__.conn_id_,null);

var closed_QMARK_ = taoensso.sente.swap_chsk_state_BANG_(chsk__$1,(function (p1__65743_SHARP_){
return taoensso.sente.chsk_state__GT_closed(p1__65743_SHARP_,reason);
}));
var temp__5825__auto___66790 = cljs.core.deref(self__.socket_);
if(cljs.core.truth_(temp__5825__auto___66790)){
var vec__65761_66791 = temp__5825__auto___66790;
var s_66792 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65761_66791,(0),null);
var _sid_66793 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65761_66791,(1),null);
taoensso.sente.interfaces.cws_close(s_66792,(1000),"CLOSE_NORMAL",true);
} else {
}

return closed_QMARK_;
}));

(taoensso.sente.ChWebSocket.prototype.taoensso$sente$IChSocket$_chsk_reconnect_BANG_$arity$2 = (function (chsk,reason){
var self__ = this;
var chsk__$1 = this;
chsk__$1.taoensso$sente$IChSocket$_chsk_disconnect_BANG_$arity$2(null,reason);

return chsk__$1.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1(null);
}));

(taoensso.sente.ChWebSocket.prototype.taoensso$sente$IChSocket$_chsk_break_connection_BANG_$arity$2 = (function (chsk,opts){
var self__ = this;
var chsk__$1 = this;
var map__65764 = opts;
var map__65764__$1 = cljs.core.__destructure_map(map__65764);
var close_ws_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65764__$1,new cljs.core.Keyword(null,"close-ws?","close-ws?",-1488665553));
var ws_code = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65764__$1,new cljs.core.Keyword(null,"ws-code","ws-code",1136081606),(3000));
var temp__5825__auto___66794 = ((cljs.core.not(close_ws_QMARK_))?taoensso.encore.reset_in_BANG_.cljs$core$IFn$_invoke$arity$2(self__.socket_,null):cljs.core.deref(self__.socket_));
if(cljs.core.truth_(temp__5825__auto___66794)){
var vec__65765_66795 = temp__5825__auto___66794;
var s_66796 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65765_66795,(0),null);
var _sid_66797 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65765_66795,(1),null);
taoensso.sente.interfaces.cws_close(s_66796,ws_code,"CLOSE_ABNORMAL",false);
} else {
}

return null;
}));

(taoensso.sente.ChWebSocket.prototype.taoensso$sente$IChSocket$_chsk_send_BANG_$arity$3 = (function (chsk,ev,opts){
var self__ = this;
var chsk__$1 = this;
var map__65768 = opts;
var map__65768__$1 = cljs.core.__destructure_map(map__65768);
var _QMARK_cb_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65768__$1,new cljs.core.Keyword(null,"cb","cb",589947841));
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.state_),new cljs.core.Keyword(null,"open?","open?",1238443125)))){
var map__65769 = opts;
var map__65769__$1 = cljs.core.__destructure_map(map__65769);
var _QMARK_timeout_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65769__$1,new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406));
var flush_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65769__$1,new cljs.core.Keyword(null,"flush?","flush?",-108887231));
var _QMARK_cb_uuid = (cljs.core.truth_(_QMARK_cb_fn)?taoensso.encore.nanoid.cljs$core$IFn$_invoke$arity$1((10)):null);
var this_conn_id = cljs.core.deref(self__.conn_id_);
var this_socket_id = cljs.core.second(cljs.core.deref(self__.socket_));
var own_socket_QMARK_ = (function (){
var and__5160__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.state_),new cljs.core.Keyword(null,"open?","open?",1238443125));
if(cljs.core.truth_(and__5160__auto__)){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.conn_id_),this_conn_id)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.second(cljs.core.deref(self__.socket_)),this_socket_id)));
} else {
return and__5160__auto__;
}
});
var closed_cb_BANG_ = (function (){
if(cljs.core.truth_(_QMARK_cb_fn)){
return (_QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1 ? _QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("chsk","closed","chsk/closed",-922855264)) : _QMARK_cb_fn.call(null,new cljs.core.Keyword("chsk","closed","chsk/closed",-922855264)));
} else {
return null;
}
});
taoensso.sente.assert_send_args(ev,_QMARK_timeout_ms,_QMARK_cb_fn);

taoensso.sente.on_packed(self__.pack_order_callback,self__.packer,true,ev,_QMARK_cb_uuid,(function (error){
if(cljs.core.truth_(own_socket_QMARK_())){
throw error;
} else {
return closed_cb_BANG_();
}
}),(function (packed){
if(cljs.core.not(own_socket_QMARK_())){
return closed_cb_BANG_();
} else {
var temp__5825__auto___66799 = _QMARK_cb_uuid;
if(cljs.core.truth_(temp__5825__auto___66799)){
var cb_uuid_66800 = temp__5825__auto___66799;
taoensso.encore.reset_in_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cbs_waiting_,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cb_uuid_66800], null),(((!((_QMARK_cb_fn == null))))?_QMARK_cb_fn:taoensso.truss.failed_assertion_BANG_("taoensso.sente",1525,51,new cljs.core.Symbol("cljs.core","some?","cljs.core/some?",-440439360,null),new cljs.core.Symbol(null,"?cb-fn","?cb-fn",-1734331361,null),_QMARK_cb_fn,null,null)));

var temp__5825__auto___66801__$1 = _QMARK_timeout_ms;
if(cljs.core.truth_(temp__5825__auto___66801__$1)){
var ms_66802 = temp__5825__auto___66801__$1;
taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(ms_66802,(function (){
var temp__5825__auto____$2 = taoensso.sente.pull_unused_cb_fn_BANG_(self__.cbs_waiting_,_QMARK_cb_uuid);
if(cljs.core.truth_(temp__5825__auto____$2)){
var cb_fn_STAR_ = temp__5825__auto____$2;
return (cb_fn_STAR_.cljs$core$IFn$_invoke$arity$1 ? cb_fn_STAR_.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("chsk","timeout","chsk/timeout",-319776489)) : cb_fn_STAR_.call(null,new cljs.core.Keyword("chsk","timeout","chsk/timeout",-319776489)));
} else {
return null;
}
}));
} else {
}
} else {
}

var or__5162__auto__ = (function (){var temp__5825__auto__ = cljs.core.deref(self__.socket_);
if(cljs.core.truth_(temp__5825__auto__)){
var vec__65776 = temp__5825__auto__;
var s = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65776,(0),null);
var _sid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65776,(1),null);
try{taoensso.sente.interfaces.cws_send(s,packed);

cljs.core.reset_BANG_(self__.udt_last_comms_,taoensso.encore.now_udt());

return true;
}catch (e65779){var t = e65779;
var lfn__65780 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65780)){
var _STAR_ctx_STAR___65781_66805 = taoensso.trove._STAR_ctx_STAR_;
var G__65783_66806 = "taoensso.sente";
var G__65784_66807 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1539,23], null);
var G__65785_66808 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65786_66809 = new cljs.core.Keyword("sente.client","send-error","sente.client/send-error",850168402);
var G__65787_66810 = (function (){var ctx__65782 = _STAR_ctx_STAR___65781_66805;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),t], null);
if(cljs.core.seq(ctx__65782)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65782);
} else {
return payload__14408__auto__;
}
})();
(lfn__65780.cljs$core$IFn$_invoke$arity$5 ? lfn__65780.cljs$core$IFn$_invoke$arity$5(G__65783_66806,G__65784_66807,G__65785_66808,G__65786_66809,G__65787_66810) : lfn__65780.call(null,G__65783_66806,G__65784_66807,G__65785_66808,G__65786_66809,G__65787_66810));
} else {
}

return null;
}} else {
return null;
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var temp__5825__auto___66816 = _QMARK_cb_uuid;
if(cljs.core.truth_(temp__5825__auto___66816)){
var cb_uuid_66817 = temp__5825__auto___66816;
var cb_fn_STAR__66818 = (function (){var or__5162__auto____$1 = taoensso.sente.pull_unused_cb_fn_BANG_(self__.cbs_waiting_,cb_uuid_66817);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
if((!((_QMARK_cb_fn == null)))){
return _QMARK_cb_fn;
} else {
return taoensso.truss.failed_assertion_BANG_("taoensso.sente",1544,41,new cljs.core.Symbol("cljs.core","some?","cljs.core/some?",-440439360,null),new cljs.core.Symbol(null,"?cb-fn","?cb-fn",-1734331361,null),_QMARK_cb_fn,null,null);
}
}
})();
(cb_fn_STAR__66818.cljs$core$IFn$_invoke$arity$1 ? cb_fn_STAR__66818.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("chsk","error","chsk/error",-984175439)) : cb_fn_STAR__66818.call(null,new cljs.core.Keyword("chsk","error","chsk/error",-984175439)));
} else {
}

return chsk__$1.taoensso$sente$IChSocket$_chsk_reconnect_BANG_$arity$2(null,new cljs.core.Keyword(null,"ws-error","ws-error",263286885));
}
}
}));

return true;
} else {
return taoensso.sente.chsk_send__GT_closed_BANG_(_QMARK_cb_fn);
}
}));

(taoensso.sente.ChWebSocket.prototype.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1 = (function (chsk){
var self__ = this;
var chsk__$1 = this;
var this_conn_id = cljs.core.reset_BANG_(self__.conn_id_,taoensso.encore.uuid_str.cljs$core$IFn$_invoke$arity$0());
var own_conn_QMARK_ = (function (){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.conn_id_),this_conn_id);
});
var connect_fn = (function taoensso$sente$connect_fn(){
if(own_conn_QMARK_()){
var this_socket_id = taoensso.encore.uuid_str.cljs$core$IFn$_invoke$arity$0();
var unpack_order_callback = taoensso.sente.make_callback_orderer();
var own_socket_QMARK_ = (function (){
var temp__5825__auto__ = cljs.core.deref(self__.socket_);
if(cljs.core.truth_(temp__5825__auto__)){
var vec__65794 = temp__5825__auto__;
var _s = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65794,(0),null);
var sid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65794,(1),null);
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(sid,this_socket_id);
} else {
return null;
}
});
var retry_fn = (function (){
if(((own_conn_QMARK_()) && (cljs.core.not(cljs.core.deref(taoensso.sente.client_unloading_QMARK__))))){
return taoensso.sente.retry_connect_chsk_BANG_(chsk__$1,self__.backoff_ms_fn,taoensso$sente$connect_fn,cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(self__.retry_count_,cljs.core.inc));
} else {
return null;
}
});
var on_error = (function (ws_ev){
if(cljs.core.truth_(own_socket_QMARK_())){
var lfn__65797_66820 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65797_66820)){
var _STAR_ctx_STAR___65798_66821 = taoensso.trove._STAR_ctx_STAR_;
var G__65800_66822 = "taoensso.sente";
var G__65801_66823 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1577,28], null);
var G__65802_66824 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65803_66825 = new cljs.core.Keyword("sente.client","ws-error","sente.client/ws-error",-1722782359);
var G__65804_66826 = (function (){var ctx__65799 = _STAR_ctx_STAR___65798_66821;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ev","ev",-406827324),ws_ev], null)], null);
if(cljs.core.seq(ctx__65799)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65799);
} else {
return payload__14408__auto__;
}
})();
(lfn__65797_66820.cljs$core$IFn$_invoke$arity$5 ? lfn__65797_66820.cljs$core$IFn$_invoke$arity$5(G__65800_66822,G__65801_66823,G__65802_66824,G__65803_66825,G__65804_66826) : lfn__65797_66820.call(null,G__65800_66822,G__65801_66823,G__65802_66824,G__65803_66825,G__65804_66826));
} else {
}


return taoensso.sente.swap_chsk_state_BANG_(chsk__$1,(function (p1__65744_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__65744_SHARP_,new cljs.core.Keyword(null,"last-ws-error","last-ws-error",-820288502),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"udt","udt",2011712751),taoensso.encore.now_udt(),new cljs.core.Keyword(null,"ev","ev",-406827324),ws_ev], null));
}));
} else {
return null;
}
});
var on_message = (function (ws_ev){
if(cljs.core.truth_(own_socket_QMARK_())){
cljs.core.reset_BANG_(self__.udt_last_comms_,taoensso.encore.now_udt());

return taoensso.sente.on_unpacked(unpack_order_callback,self__.packer,true,taoensso.encore.oget.cljs$core$IFn$_invoke$arity$2(ws_ev,"data"),(function (error){
if(cljs.core.truth_(own_socket_QMARK_())){
throw error;
} else {
return null;
}
}),(function (p__65805){
var vec__65806 = p__65805;
var arb_msg_clj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65806,(0),null);
var _QMARK_cb_uuid = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65806,(1),null);
if(cljs.core.truth_(own_socket_QMARK_())){
var or__5162__auto__ = ((taoensso.sente.handshake_QMARK_(arb_msg_clj))?(function (){
taoensso.sente.receive_handshake_BANG_(new cljs.core.Keyword(null,"ws","ws",86841443),chsk__$1,arb_msg_clj);

cljs.core.reset_BANG_(self__.retry_count_,(0));

return new cljs.core.Keyword("done","did-handshake","done/did-handshake",-204235862);
})()
:null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(arb_msg_clj,new cljs.core.Keyword("chsk","ws-ping","chsk/ws-ping",191675304)))?(function (){
chsk__$1.taoensso$sente$IChSocket$_chsk_send_BANG_$arity$3(null,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","ws-pong","chsk/ws-pong",-86402347)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"flush?","flush?",-108887231),true], null));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.chs,new cljs.core.Keyword(null,"<server","<server",-2135373537)),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","ws-ping","chsk/ws-ping",191675304)], null));

return new cljs.core.Keyword("done","sent-pong","done/sent-pong",-723256459);
})()
:null);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var temp__5823__auto__ = _QMARK_cb_uuid;
if(cljs.core.truth_(temp__5823__auto__)){
var cb_uuid = temp__5823__auto__;
var temp__5823__auto____$1 = taoensso.sente.pull_unused_cb_fn_BANG_(self__.cbs_waiting_,cb_uuid);
if(cljs.core.truth_(temp__5823__auto____$1)){
var cb_fn = temp__5823__auto____$1;
return (cb_fn.cljs$core$IFn$_invoke$arity$1 ? cb_fn.cljs$core$IFn$_invoke$arity$1(arb_msg_clj) : cb_fn.call(null,arb_msg_clj));
} else {
var lfn__65809 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65809)){
var _STAR_ctx_STAR___65810_66828 = taoensso.trove._STAR_ctx_STAR_;
var G__65812_66829 = "taoensso.sente";
var G__65813_66830 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1618,37], null);
var G__65814_66831 = new cljs.core.Keyword(null,"warn","warn",-436710552);
var G__65815_66832 = new cljs.core.Keyword("sente.client","reply-without-cb","sente.client/reply-without-cb",-557036555);
var G__65816_66833 = (function (){var ctx__65811 = _STAR_ctx_STAR___65810_66828;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"reply","reply",1144328671),arb_msg_clj], null)], null);
if(cljs.core.seq(ctx__65811)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65811);
} else {
return payload__14408__auto__;
}
})();
(lfn__65809.cljs$core$IFn$_invoke$arity$5 ? lfn__65809.cljs$core$IFn$_invoke$arity$5(G__65812_66829,G__65813_66830,G__65814_66831,G__65815_66832,G__65816_66833) : lfn__65809.call(null,G__65812_66829,G__65813_66830,G__65814_66831,G__65815_66832,G__65816_66833));
} else {
}

return null;
}
} else {
return taoensso.sente.receive_buffered_evs_BANG_(self__.chs,arb_msg_clj);
}
}
}
} else {
return null;
}
}));
} else {
return null;
}
});
var on_close = (function (ws_ev){
if(cljs.core.truth_(own_socket_QMARK_())){
var last_ws_close = new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"udt","udt",2011712751),taoensso.encore.now_udt(),new cljs.core.Keyword(null,"code","code",1586293142),taoensso.encore.oget.cljs$core$IFn$_invoke$arity$2(ws_ev,"code"),new cljs.core.Keyword(null,"reason","reason",-2070751759),taoensso.encore.oget.cljs$core$IFn$_invoke$arity$2(ws_ev,"reason"),new cljs.core.Keyword(null,"clean?","clean?",-1675631009),cljs.core.boolean$(taoensso.encore.oget.cljs$core$IFn$_invoke$arity$2(ws_ev,"wasClean")),new cljs.core.Keyword(null,"ev","ev",-406827324),ws_ev], null);
var reason_STAR_ = (cljs.core.truth_(new cljs.core.Keyword(null,"clean?","clean?",-1675631009).cljs$core$IFn$_invoke$arity$1(last_ws_close))?new cljs.core.Keyword(null,"clean","clean",41534079):new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424));
taoensso.sente.swap_chsk_state_BANG_(chsk__$1,(function (p1__65746_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(taoensso.sente.chsk_state__GT_closed(p1__65746_SHARP_,reason_STAR_),new cljs.core.Keyword(null,"last-ws-close","last-ws-close",-798104932),last_ws_close);
}));

return retry_fn();
} else {
return null;
}
});
var csrf_token = taoensso.sente.get_client_csrf_token_str(new cljs.core.Keyword(null,"dynamic","dynamic",704819571),new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(self__.state_)));
var csrf_ws_protocol = (cljs.core.truth_(self__.legacy_ws_csrf_token_in_url_QMARK_)?null:taoensso.sente.csrf_token__GT_ws_protocol(csrf_token));
var ws_headers = (function (){var G__65817 = self__.headers;
if(cljs.core.truth_((function (){var and__5160__auto__ = csrf_token;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not(self__.legacy_ws_csrf_token_in_url_QMARK_);
} else {
return and__5160__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__65817,"X-CSRF-Token",csrf_token);
} else {
return G__65817;
}
})();
var ws_protocols = (cljs.core.truth_(self__.legacy_ws_csrf_token_in_url_QMARK_)?null:(function (){var configured = new cljs.core.Keyword(null,"protocols","protocols",-5615896).cljs$core$IFn$_invoke$arity$1(self__.ws_opts);
var configured__$1 = ((typeof configured === 'string')?new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [configured], null):((cljs.core.sequential_QMARK_(configured))?configured:null
));
return cljs.core.vec(cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var G__65818 = cljs.core.vec(configured__$1);
if(cljs.core.truth_(csrf_ws_protocol)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__65818,csrf_ws_protocol);
} else {
return G__65818;
}
})()));
})());
var _QMARK_new_socket_ = (cljs.core.truth_(self__.ws_constructor)?(function (){try{var G__65828 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([self__.ws_opts,(cljs.core.truth_(self__.legacy_ws_csrf_token_in_url_QMARK_)?null:new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"protocols","protocols",-5615896),ws_protocols,new cljs.core.Keyword("taoensso.sente","use-ws-protocols?","taoensso.sente/use-ws-protocols?",-741708454),true], null)),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"on-error","on-error",1728533530),on_error,new cljs.core.Keyword(null,"on-message","on-message",1662987808),on_message,new cljs.core.Keyword(null,"on-close","on-close",-761178394),on_close,new cljs.core.Keyword(null,"headers","headers",-835030129),ws_headers,new cljs.core.Keyword(null,"uri-str","uri-str",304128675),taoensso.encore.merge_url_with_query_string(self__.url,cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([self__.params,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"client-id","client-id",-464622140),self__.client_id], null),(cljs.core.truth_(self__.legacy_ws_csrf_token_in_url_QMARK_)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856),csrf_token], null):null)], 0)))], null)], 0));
return (self__.ws_constructor.cljs$core$IFn$_invoke$arity$1 ? self__.ws_constructor.cljs$core$IFn$_invoke$arity$1(G__65828) : self__.ws_constructor.call(null,G__65828));
}catch (e65819){var t = e65819;
var lfn__65820 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65820)){
var _STAR_ctx_STAR___65821_66835 = taoensso.trove._STAR_ctx_STAR_;
var G__65823_66836 = "taoensso.sente";
var G__65824_66837 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1694,27], null);
var G__65825_66838 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65826_66839 = new cljs.core.Keyword("sente.client","ws-constructor-error","sente.client/ws-constructor-error",-461548896);
var G__65827_66840 = (function (){var ctx__65822 = _STAR_ctx_STAR___65821_66835;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),t], null);
if(cljs.core.seq(ctx__65822)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65822);
} else {
return payload__14408__auto__;
}
})();
(lfn__65820.cljs$core$IFn$_invoke$arity$5 ? lfn__65820.cljs$core$IFn$_invoke$arity$5(G__65823_66836,G__65824_66837,G__65825_66838,G__65826_66839,G__65827_66840) : lfn__65820.call(null,G__65823_66836,G__65824_66837,G__65825_66838,G__65826_66839,G__65827_66840));
} else {
}

return null;
}})():null);
var temp__5825__auto__ = _QMARK_new_socket_;
if(cljs.core.truth_(temp__5825__auto__)){
var new_socket_ = temp__5825__auto__;
var temp__5823__auto__ = (function (){try{return cljs.core.force(new_socket_);
}catch (e65829){var t = e65829;
var lfn__65830 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65830)){
var _STAR_ctx_STAR___65831_66841 = taoensso.trove._STAR_ctx_STAR_;
var G__65833_66843 = "taoensso.sente";
var G__65834_66844 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1701,32], null);
var G__65835_66845 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__65836_66846 = new cljs.core.Keyword("sente.client","ws-constructor-error","sente.client/ws-constructor-error",-461548896);
var G__65837_66847 = (function (){var ctx__65832 = _STAR_ctx_STAR___65831_66841;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"error","error",-978969032),t], null);
if(cljs.core.seq(ctx__65832)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65832);
} else {
return payload__14408__auto__;
}
})();
(lfn__65830.cljs$core$IFn$_invoke$arity$5 ? lfn__65830.cljs$core$IFn$_invoke$arity$5(G__65833_66843,G__65834_66844,G__65835_66845,G__65836_66846,G__65837_66847) : lfn__65830.call(null,G__65833_66843,G__65834_66844,G__65835_66845,G__65836_66846,G__65837_66847));
} else {
}

return null;
}})();
if(cljs.core.truth_(temp__5823__auto__)){
var new_socket = temp__5823__auto__;
var temp__5825__auto___66848__$1 = taoensso.encore.reset_in_BANG_.cljs$core$IFn$_invoke$arity$2(self__.socket_,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new_socket,this_socket_id], null));
if(cljs.core.truth_(temp__5825__auto___66848__$1)){
var vec__65838_66849 = temp__5825__auto___66848__$1;
var old_s_66850 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65838_66849,(0),null);
var _old_sid_66851 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65838_66849,(1),null);
var lfn__65841_66852 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65841_66852)){
var _STAR_ctx_STAR___65842_66853 = taoensso.trove._STAR_ctx_STAR_;
var G__65844_66854 = "taoensso.sente";
var G__65845_66855 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1705,25], null);
var G__65846_66856 = new cljs.core.Keyword(null,"trace","trace",-1082747415);
var G__65847_66857 = new cljs.core.Keyword("sente.client","close-old-websocket","sente.client/close-old-websocket",461580536);
var G__65848_66858 = (function (){var ctx__65843 = _STAR_ctx_STAR___65842_66853;
if(cljs.core.seq(ctx__65843)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65843], null);
} else {
return null;
}
})();
(lfn__65841_66852.cljs$core$IFn$_invoke$arity$5 ? lfn__65841_66852.cljs$core$IFn$_invoke$arity$5(G__65844_66854,G__65845_66855,G__65846_66856,G__65847_66857,G__65848_66858) : lfn__65841_66852.call(null,G__65844_66854,G__65845_66855,G__65846_66856,G__65847_66857,G__65848_66858));
} else {
}


taoensso.sente.interfaces.cws_close(old_s_66850,(1000),"CLOSE_NORMAL",true);
} else {
}

return new_socket;
} else {
return retry_fn();
}
} else {
return null;
}
} else {
return null;
}
});
cljs.core.reset_BANG_(self__.retry_count_,(0));

if(cljs.core.truth_(connect_fn())){
var temp__5825__auto___66863 = self__.ws_kalive_ms;
if(cljs.core.truth_(temp__5825__auto___66863)){
var ms_66864 = temp__5825__auto___66863;
var loop_fn_66865 = (function taoensso$sente$loop_fn(udt_t0){
return taoensso.encore.timers.call_after.cljs$core$IFn$_invoke$arity$2(ms_66864,(function (){
if(own_conn_QMARK_()){
var udt_t1_66866 = cljs.core.deref(self__.udt_last_comms_);
var temp__5825__auto___66867__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(udt_t0,udt_t1_66866);
if(temp__5825__auto___66867__$1){
var no_activity_QMARK__66868 = temp__5825__auto___66867__$1;
var lfn__65849_66869 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65849_66869)){
var _STAR_ctx_STAR___65850_66870 = taoensso.trove._STAR_ctx_STAR_;
var G__65852_66871 = "taoensso.sente";
var G__65853_66872 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1725,29], null);
var G__65854_66873 = new cljs.core.Keyword(null,"trace","trace",-1082747415);
var G__65855_66874 = new cljs.core.Keyword("sente.client","send-ping","sente.client/send-ping",-1805567554);
var G__65856_66875 = (new cljs.core.Delay((function (){
var ctx__65851 = _STAR_ctx_STAR___65850_66870;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ms-since-last-activity","ms-since-last-activity",-1991165547),(taoensso.encore.now_udt() - udt_t1_66866),new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406),self__.ws_ping_timeout_ms], null)], null);
if(cljs.core.seq(ctx__65851)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65851);
} else {
return payload__14408__auto__;
}
}),null));
(lfn__65849_66869.cljs$core$IFn$_invoke$arity$5 ? lfn__65849_66869.cljs$core$IFn$_invoke$arity$5(G__65852_66871,G__65853_66872,G__65854_66873,G__65855_66874,G__65856_66875) : lfn__65849_66869.call(null,G__65852_66871,G__65853_66872,G__65854_66873,G__65855_66874,G__65856_66875));
} else {
}


chsk__$1.taoensso$sente$IChSocket$_chsk_send_BANG_$arity$3(null,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","ws-ping","chsk/ws-ping",191675304)], null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"flush?","flush?",-108887231),true,new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406),self__.ws_ping_timeout_ms,new cljs.core.Keyword(null,"cb","cb",589947841),(function (reply){
if(((own_conn_QMARK_()) && (cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(reply,"pong")))){
var lfn__65857_66876 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65857_66876)){
var _STAR_ctx_STAR___65858_66877 = taoensso.trove._STAR_ctx_STAR_;
var G__65860_66878 = "taoensso.sente";
var G__65861_66879 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1737,36], null);
var G__65862_66880 = new cljs.core.Keyword(null,"debug","debug",-1608172596);
var G__65863_66881 = new cljs.core.Keyword("sente.client","ping-timeout","sente.client/ping-timeout",-496371531);
var G__65864_66882 = (function (){var ctx__65859 = _STAR_ctx_STAR___65858_66877;
if(cljs.core.seq(ctx__65859)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65859], null);
} else {
return null;
}
})();
(lfn__65857_66876.cljs$core$IFn$_invoke$arity$5 ? lfn__65857_66876.cljs$core$IFn$_invoke$arity$5(G__65860_66878,G__65861_66879,G__65862_66880,G__65863_66881,G__65864_66882) : lfn__65857_66876.call(null,G__65860_66878,G__65861_66879,G__65862_66880,G__65863_66881,G__65864_66882));
} else {
}


return chsk__$1.taoensso$sente$IChSocket$_chsk_reconnect_BANG_$arity$2(null,new cljs.core.Keyword(null,"ws-ping-timeout","ws-ping-timeout",788047274));
} else {
return null;
}
})], null));
} else {
}

return taoensso$sente$loop_fn(cljs.core.deref(self__.udt_last_comms_));
} else {
return null;
}
}));
});
loop_fn_66865(cljs.core.deref(self__.udt_last_comms_));
} else {
}

return chsk__$1;
} else {
return null;
}
}));

(taoensso.sente.ChWebSocket.getBasis = (function (){
return new cljs.core.PersistentVector(null, 20, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"client-id","client-id",1175909387,null),new cljs.core.Symbol(null,"chs","chs",2017417647,null),new cljs.core.Symbol(null,"params","params",-1943919534,null),new cljs.core.Symbol(null,"headers","headers",805501398,null),new cljs.core.Symbol(null,"packer","packer",1706609071,null),new cljs.core.Symbol(null,"url","url",1916828573,null),new cljs.core.Symbol(null,"state_","state_",-1696768667,null),new cljs.core.Symbol(null,"conn-id_","conn-id_",-599629337,null),new cljs.core.Symbol(null,"retry-count_","retry-count_",1660769620,null),new cljs.core.Symbol(null,"ever-opened?_","ever-opened?_",-1013096856,null),new cljs.core.Symbol(null,"ws-kalive-ms","ws-kalive-ms",-1212255801,null),new cljs.core.Symbol(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",-1983111801,null),new cljs.core.Symbol(null,"ws-opts","ws-opts",-1166634126,null),new cljs.core.Symbol(null,"backoff-ms-fn","backoff-ms-fn",-1881539814,null),new cljs.core.Symbol(null,"cbs-waiting_","cbs-waiting_",121502466,null),new cljs.core.Symbol(null,"socket_","socket_",1279482619,null),new cljs.core.Symbol(null,"udt-last-comms_","udt-last-comms_",1494731888,null),new cljs.core.Symbol(null,"pack-order-callback","pack-order-callback",22440311,null),new cljs.core.Symbol(null,"ws-constructor","ws-constructor",-1270420152,null),new cljs.core.Symbol(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",-728525441,null)], null);
}));

(taoensso.sente.ChWebSocket.cljs$lang$type = true);

(taoensso.sente.ChWebSocket.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"taoensso.sente/ChWebSocket",null,(1),null));
}));

(taoensso.sente.ChWebSocket.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"taoensso.sente/ChWebSocket");
}));

/**
 * Positional factory function for taoensso.sente/ChWebSocket.
 */
taoensso.sente.__GT_ChWebSocket = (function taoensso$sente$__GT_ChWebSocket(client_id,chs,params,headers,packer,url,state_,conn_id_,retry_count_,ever_opened_QMARK__,ws_kalive_ms,ws_ping_timeout_ms,ws_opts,backoff_ms_fn,cbs_waiting_,socket_,udt_last_comms_,pack_order_callback,ws_constructor,legacy_ws_csrf_token_in_url_QMARK_){
return (new taoensso.sente.ChWebSocket(client_id,chs,params,headers,packer,url,state_,conn_id_,retry_count_,ever_opened_QMARK__,ws_kalive_ms,ws_ping_timeout_ms,ws_opts,backoff_ms_fn,cbs_waiting_,socket_,udt_last_comms_,pack_order_callback,ws_constructor,legacy_ws_csrf_token_in_url_QMARK_,null,null,null));
});

/**
 * Factory function for taoensso.sente/ChWebSocket, taking a map of keywords to field values.
 */
taoensso.sente.map__GT_ChWebSocket = (function taoensso$sente$map__GT_ChWebSocket(G__65751){
var extmap__5511__auto__ = (function (){var G__65865 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__65751,new cljs.core.Keyword(null,"client-id","client-id",-464622140),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"chs","chs",376886120),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"headers","headers",-835030129),new cljs.core.Keyword(null,"packer","packer",66077544),new cljs.core.Keyword(null,"url","url",276297046),new cljs.core.Keyword(null,"state_","state_",957667102),new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093),new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643),new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061),new cljs.core.Keyword(null,"socket_","socket_",-361048908),new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639),new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328)], 0));
if(cljs.core.record_QMARK_(G__65751)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__65865);
} else {
return G__65865;
}
})();
return (new taoensso.sente.ChWebSocket(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"chs","chs",376886120).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"headers","headers",-835030129).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"packer","packer",66077544).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"state_","state_",957667102).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"socket_","socket_",-361048908).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617).cljs$core$IFn$_invoke$arity$1(G__65751),new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328).cljs$core$IFn$_invoke$arity$1(G__65751),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

taoensso.sente.new_ChWebSocket = (function taoensso$sente$new_ChWebSocket(opts,csrf_token){
return taoensso.sente.map__GT_ChWebSocket(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"state_","state_",957667102),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ws","ws",86841443),new cljs.core.Keyword(null,"open?","open?",1238443125),false,new cljs.core.Keyword(null,"ever-opened?","ever-opened?",1128459732),false,new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856),csrf_token], null)),new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null),new cljs.core.Keyword(null,"retry-count_","retry-count_",20238093),cljs.core.atom.cljs$core$IFn$_invoke$arity$1((0)),new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false),new cljs.core.Keyword(null,"cbs-waiting_","cbs-waiting_",-1519029061),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY),new cljs.core.Keyword(null,"socket_","socket_",-361048908),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null),new cljs.core.Keyword(null,"udt-last-comms_","udt-last-comms_",-145799639),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null),new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),taoensso.sente.make_callback_orderer()], null),opts], 0)));
});
/**
 * We must set *some* client-side timeout otherwise an unpredictable (and
 *   probably too short) browser default will be used. Must be > server's
 *   :lp-timeout-ms.
 */
taoensso.sente.default_client_side_ajax_timeout_ms = taoensso.encore.ms.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"secs","secs",1532330091),(60));
/**
 * Returns value ∈ #{nil ArrayBuffer Blob}.
 */
taoensso.sente.binary_val = (function taoensso$sente$binary_val(x){
var or__5162__auto__ = (((x instanceof ArrayBuffer))?x:null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (((x instanceof Uint8Array))?x.buffer:null);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
if((x instanceof Blob)){
return x;
} else {
return null;
}
}
}
});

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
 * @implements {taoensso.sente.IChSocket}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
taoensso.sente.ChAjaxSocket = (function (client_id,chs,params,packer,url,state_,conn_id_,ever_opened_QMARK__,backoff_ms_fn,ajax_opts,curr_xhr_,pack_order_callback,unpack_order_callback,__meta,__extmap,__hash){
this.client_id = client_id;
this.chs = chs;
this.params = params;
this.packer = packer;
this.url = url;
this.state_ = state_;
this.conn_id_ = conn_id_;
this.ever_opened_QMARK__ = ever_opened_QMARK__;
this.backoff_ms_fn = backoff_ms_fn;
this.ajax_opts = ajax_opts;
this.curr_xhr_ = curr_xhr_;
this.pack_order_callback = pack_order_callback;
this.unpack_order_callback = unpack_order_callback;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(taoensso.sente.ChAjaxSocket.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k65872,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__65876 = k65872;
var G__65876__$1 = (((G__65876 instanceof cljs.core.Keyword))?G__65876.fqn:null);
switch (G__65876__$1) {
case "client-id":
return self__.client_id;

break;
case "chs":
return self__.chs;

break;
case "params":
return self__.params;

break;
case "packer":
return self__.packer;

break;
case "url":
return self__.url;

break;
case "state_":
return self__.state_;

break;
case "conn-id_":
return self__.conn_id_;

break;
case "ever-opened?_":
return self__.ever_opened_QMARK__;

break;
case "backoff-ms-fn":
return self__.backoff_ms_fn;

break;
case "ajax-opts":
return self__.ajax_opts;

break;
case "curr-xhr_":
return self__.curr_xhr_;

break;
case "pack-order-callback":
return self__.pack_order_callback;

break;
case "unpack-order-callback":
return self__.unpack_order_callback;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k65872,else__5472__auto__);

}
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__65877){
var vec__65878 = p__65877;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65878,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65878,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#taoensso.sente.ChAjaxSocket{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 13, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"client-id","client-id",-464622140),self__.client_id],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"chs","chs",376886120),self__.chs],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"params","params",710516235),self__.params],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"packer","packer",66077544),self__.packer],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"url","url",276297046),self__.url],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"state_","state_",957667102),self__.state_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),self__.conn_id_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),self__.ever_opened_QMARK__],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),self__.backoff_ms_fn],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109),self__.ajax_opts],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696),self__.curr_xhr_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),self__.pack_order_callback],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310),self__.unpack_order_callback],null))], null),self__.__extmap));
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__65871){
var self__ = this;
var G__65871__$1 = this;
return (new cljs.core.RecordIter((0),G__65871__$1,13,new cljs.core.PersistentVector(null, 13, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"client-id","client-id",-464622140),new cljs.core.Keyword(null,"chs","chs",376886120),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"packer","packer",66077544),new cljs.core.Keyword(null,"url","url",276297046),new cljs.core.Keyword(null,"state_","state_",957667102),new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109),new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696),new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,self__.__hash));
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (13 + cljs.core.count(self__.__extmap));
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (-266770752 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this65873,other65874){
var self__ = this;
var this65873__$1 = this;
return (((!((other65874 == null)))) && ((((this65873__$1.constructor === other65874.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.client_id,other65874.client_id)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.chs,other65874.chs)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.params,other65874.params)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.packer,other65874.packer)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.url,other65874.url)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.state_,other65874.state_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.conn_id_,other65874.conn_id_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.ever_opened_QMARK__,other65874.ever_opened_QMARK__)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.backoff_ms_fn,other65874.backoff_ms_fn)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.ajax_opts,other65874.ajax_opts)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.curr_xhr_,other65874.curr_xhr_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.pack_order_callback,other65874.pack_order_callback)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.unpack_order_callback,other65874.unpack_order_callback)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65873__$1.__extmap,other65874.__extmap)))))))))))))))))))))))))))))));
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 13, [new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696),null,new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),null,new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),null,new cljs.core.Keyword(null,"client-id","client-id",-464622140),null,new cljs.core.Keyword(null,"packer","packer",66077544),null,new cljs.core.Keyword(null,"chs","chs",376886120),null,new cljs.core.Keyword(null,"params","params",710516235),null,new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),null,new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310),null,new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),null,new cljs.core.Keyword(null,"url","url",276297046),null,new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109),null,new cljs.core.Keyword(null,"state_","state_",957667102),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k65872){
var self__ = this;
var this__5476__auto____$1 = this;
var G__65881 = k65872;
var G__65881__$1 = (((G__65881 instanceof cljs.core.Keyword))?G__65881.fqn:null);
switch (G__65881__$1) {
case "client-id":
case "chs":
case "params":
case "packer":
case "url":
case "state_":
case "conn-id_":
case "ever-opened?_":
case "backoff-ms-fn":
case "ajax-opts":
case "curr-xhr_":
case "pack-order-callback":
case "unpack-order-callback":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k65872);

}
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__65871){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__65882 = cljs.core.keyword_identical_QMARK_;
var expr__65883 = k__5478__auto__;
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-id","client-id",-464622140),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"client-id","client-id",-464622140),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(G__65871,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"chs","chs",376886120),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"chs","chs",376886120),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,G__65871,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"params","params",710516235),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"params","params",710516235),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,G__65871,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"packer","packer",66077544),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"packer","packer",66077544),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,G__65871,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"url","url",276297046),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"url","url",276297046),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,G__65871,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state_","state_",957667102),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"state_","state_",957667102),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,G__65871,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,G__65871,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,G__65871,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,G__65871,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,G__65871,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,G__65871,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,G__65871,self__.unpack_order_callback,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65882.cljs$core$IFn$_invoke$arity$2 ? pred__65882.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310),expr__65883) : pred__65882.call(null,new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310),expr__65883)))){
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,G__65871,self__.__meta,self__.__extmap,null));
} else {
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__65871),null));
}
}
}
}
}
}
}
}
}
}
}
}
}
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 13, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"client-id","client-id",-464622140),self__.client_id,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"chs","chs",376886120),self__.chs,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"params","params",710516235),self__.params,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"packer","packer",66077544),self__.packer,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"url","url",276297046),self__.url,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"state_","state_",957667102),self__.state_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),self__.conn_id_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),self__.ever_opened_QMARK__,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),self__.backoff_ms_fn,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109),self__.ajax_opts,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696),self__.curr_xhr_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),self__.pack_order_callback,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310),self__.unpack_order_callback,null))], null),self__.__extmap));
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__65871){
var self__ = this;
var this__5468__auto____$1 = this;
return (new taoensso.sente.ChAjaxSocket(self__.client_id,self__.chs,self__.params,self__.packer,self__.url,self__.state_,self__.conn_id_,self__.ever_opened_QMARK__,self__.backoff_ms_fn,self__.ajax_opts,self__.curr_xhr_,self__.pack_order_callback,self__.unpack_order_callback,G__65871,self__.__extmap,self__.__hash));
}));

(taoensso.sente.ChAjaxSocket.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(taoensso.sente.ChAjaxSocket.prototype.taoensso$sente$IChSocket$ = cljs.core.PROTOCOL_SENTINEL);

(taoensso.sente.ChAjaxSocket.prototype.taoensso$sente$IChSocket$_chsk_disconnect_BANG_$arity$2 = (function (chsk,reason){
var self__ = this;
var chsk__$1 = this;
cljs.core.reset_BANG_(self__.conn_id_,null);

var closed_QMARK_ = taoensso.sente.swap_chsk_state_BANG_(chsk__$1,(function (p1__65866_SHARP_){
return taoensso.sente.chsk_state__GT_closed(p1__65866_SHARP_,reason);
}));
var temp__5825__auto___66897 = cljs.core.deref(self__.curr_xhr_);
if(cljs.core.truth_(temp__5825__auto___66897)){
var x_66898 = temp__5825__auto___66897;
x_66898.abort();
} else {
}

return closed_QMARK_;
}));

(taoensso.sente.ChAjaxSocket.prototype.taoensso$sente$IChSocket$_chsk_reconnect_BANG_$arity$2 = (function (chsk,reason){
var self__ = this;
var chsk__$1 = this;
chsk__$1.taoensso$sente$IChSocket$_chsk_disconnect_BANG_$arity$2(null,reason);

return chsk__$1.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1(null);
}));

(taoensso.sente.ChAjaxSocket.prototype.taoensso$sente$IChSocket$_chsk_break_connection_BANG_$arity$2 = (function (chsk,_opts){
var self__ = this;
var chsk__$1 = this;
var temp__5825__auto___66900 = cljs.core.deref(self__.curr_xhr_);
if(cljs.core.truth_(temp__5825__auto___66900)){
var x_66902 = temp__5825__auto___66900;
x_66902.abort();
} else {
}

return null;
}));

(taoensso.sente.ChAjaxSocket.prototype.taoensso$sente$IChSocket$_chsk_send_BANG_$arity$3 = (function (chsk,ev,opts){
var self__ = this;
var chsk__$1 = this;
var map__65885 = opts;
var map__65885__$1 = cljs.core.__destructure_map(map__65885);
var _QMARK_cb_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65885__$1,new cljs.core.Keyword(null,"cb","cb",589947841));
if(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.state_),new cljs.core.Keyword(null,"open?","open?",1238443125)))){
var map__65886 = opts;
var map__65886__$1 = cljs.core.__destructure_map(map__65886);
var _QMARK_timeout_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65886__$1,new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406));
var flush_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65886__$1,new cljs.core.Keyword(null,"flush?","flush?",-108887231));
var _QMARK_cb_uuid = (cljs.core.truth_(_QMARK_cb_fn)?new cljs.core.Keyword(null,"ajax","ajax",814345549):null);
var this_conn_id = cljs.core.deref(self__.conn_id_);
var own_conn_QMARK_ = (function (){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.conn_id_),this_conn_id);
});
var closed_cb_BANG_ = (function (){
if(cljs.core.truth_(_QMARK_cb_fn)){
return (_QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1 ? _QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("chsk","closed","chsk/closed",-922855264)) : _QMARK_cb_fn.call(null,new cljs.core.Keyword("chsk","closed","chsk/closed",-922855264)));
} else {
return null;
}
});
var csrf_token = taoensso.sente.get_client_csrf_token_str(new cljs.core.Keyword(null,"dynamic","dynamic",704819571),cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.state_),new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856)));
taoensso.sente.assert_send_args(ev,_QMARK_timeout_ms,_QMARK_cb_fn);

taoensso.sente.on_packed(self__.pack_order_callback,self__.packer,false,ev,_QMARK_cb_uuid,(function (error){
if(own_conn_QMARK_()){
throw error;
} else {
return closed_cb_BANG_();
}
}),(function (packed){
if((!(own_conn_QMARK_()))){
return closed_cb_BANG_();
} else {
var packed_bin = taoensso.sente.binary_val(packed);
var G__65887 = self__.url;
var G__65888 = taoensso.encore.merge.cljs$core$IFn$_invoke$arity$2(self__.ajax_opts,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"post","post",269697687),new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406),(function (){var or__5162__auto__ = _QMARK_timeout_ms;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.ajax_opts,new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406));
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return taoensso.sente.default_client_side_ajax_timeout_ms;
}
}
})(),new cljs.core.Keyword(null,"resp-type","resp-type",1050675962),(cljs.core.truth_(packed_bin)?new cljs.core.Keyword("bin","array-buffer","bin/array-buffer",519107969):new cljs.core.Keyword(null,"text","text",-1790561697)),new cljs.core.Keyword(null,"body","body",-2049205669),packed_bin,new cljs.core.Keyword(null,"params","params",710516235),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"udt","udt",2011712751),taoensso.encore.now_udt(),new cljs.core.Keyword(null,"client-id","client-id",-464622140),self__.client_id], null),(cljs.core.truth_(packed_bin)?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"binary?","binary?",-589404570),true], null):new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ppstr","ppstr",1557495252),packed], null))),new cljs.core.Keyword(null,"headers","headers",-835030129),taoensso.encore.assoc_some.cljs$core$IFn$_invoke$arity$2(cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.ajax_opts,new cljs.core.Keyword(null,"headers","headers",-835030129)),new cljs.core.PersistentArrayMap(null, 2, ["X-CSRF-Token",csrf_token,"Content-Type",(cljs.core.truth_(packed_bin)?"application/octet-stream":null)], null))], null));
var G__65889 = (function taoensso$sente$ajax_cb(p__65890){
var map__65891 = p__65890;
var map__65891__$1 = cljs.core.__destructure_map(map__65891);
var _QMARK_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65891__$1,new cljs.core.Keyword(null,"?error","?error",1070752222));
var _QMARK_content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65891__$1,new cljs.core.Keyword(null,"?content","?content",1697782054));
if((!(own_conn_QMARK_()))){
return closed_cb_BANG_();
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(_QMARK_error,new cljs.core.Keyword(null,"timeout","timeout",-318625318))){
if(cljs.core.truth_(_QMARK_cb_fn)){
return (_QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1 ? _QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("chsk","timeout","chsk/timeout",-319776489)) : _QMARK_cb_fn.call(null,new cljs.core.Keyword("chsk","timeout","chsk/timeout",-319776489)));
} else {
return null;
}
} else {
if(cljs.core.truth_(_QMARK_error)){
taoensso.sente.swap_chsk_state_BANG_(chsk__$1,(function (p1__65867_SHARP_){
return taoensso.sente.chsk_state__GT_closed(p1__65867_SHARP_,new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424));
}));

if(cljs.core.truth_(_QMARK_cb_fn)){
return (_QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1 ? _QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("chsk","error","chsk/error",-984175439)) : _QMARK_cb_fn.call(null,new cljs.core.Keyword("chsk","error","chsk/error",-984175439)));
} else {
return null;
}
} else {
var b2__10778__auto__ = (cljs.core.truth_(packed_bin)?cljs.core.not(taoensso.sente.binary_val(_QMARK_content)):cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("",_QMARK_content));
if(b2__10778__auto__){
var bad_resp_type_QMARK_ = b2__10778__auto__;
if(cljs.core.truth_(_QMARK_cb_fn)){
return (_QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1 ? _QMARK_cb_fn.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword("chsk","error","chsk/error",-984175439)) : _QMARK_cb_fn.call(null,new cljs.core.Keyword("chsk","error","chsk/error",-984175439)));
} else {
return null;
}
} else {
taoensso.sente.on_unpacked(self__.unpack_order_callback,self__.packer,false,_QMARK_content,(function (error){
if(own_conn_QMARK_()){
throw error;
} else {
return closed_cb_BANG_();
}
}),(function (p__65892){
var vec__65893 = p__65892;
var arb_reply_clj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65893,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65893,(1),null);
if((!(own_conn_QMARK_()))){
return closed_cb_BANG_();
} else {
var temp__5823__auto__ = _QMARK_cb_fn;
if(cljs.core.truth_(temp__5823__auto__)){
var cb_fn = temp__5823__auto__;
return (cb_fn.cljs$core$IFn$_invoke$arity$1 ? cb_fn.cljs$core$IFn$_invoke$arity$1(arb_reply_clj) : cb_fn.call(null,arb_reply_clj));
} else {
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(arb_reply_clj,new cljs.core.Keyword("chsk","dummy-cb-200","chsk/dummy-cb-200",-1663130337))){
var lfn__65896 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65896)){
var _STAR_ctx_STAR___65897_66914 = taoensso.trove._STAR_ctx_STAR_;
var G__65899_66915 = "taoensso.sente";
var G__65900_66916 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1860,36], null);
var G__65901_66917 = new cljs.core.Keyword(null,"warn","warn",-436710552);
var G__65902_66918 = new cljs.core.Keyword("sente.client","reply-without-cb","sente.client/reply-without-cb",-557036555);
var G__65903_66919 = (function (){var ctx__65898 = _STAR_ctx_STAR___65897_66914;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"reply","reply",1144328671),arb_reply_clj], null)], null);
if(cljs.core.seq(ctx__65898)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65898);
} else {
return payload__14408__auto__;
}
})();
(lfn__65896.cljs$core$IFn$_invoke$arity$5 ? lfn__65896.cljs$core$IFn$_invoke$arity$5(G__65899_66915,G__65900_66916,G__65901_66917,G__65902_66918,G__65903_66919) : lfn__65896.call(null,G__65899_66915,G__65900_66916,G__65901_66917,G__65902_66918,G__65903_66919));
} else {
}

return null;
} else {
return null;
}
}
}
}));

if(own_conn_QMARK_()){
taoensso.sente.swap_chsk_state_BANG_(chsk__$1,(function (p1__65868_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__65868_SHARP_,new cljs.core.Keyword(null,"open?","open?",1238443125),true);
}));
} else {
}

return null;
}
}
}
}
});
return (taoensso.sente.ajax_call.cljs$core$IFn$_invoke$arity$3 ? taoensso.sente.ajax_call.cljs$core$IFn$_invoke$arity$3(G__65887,G__65888,G__65889) : taoensso.sente.ajax_call.call(null,G__65887,G__65888,G__65889));
}
}));

return true;
} else {
return taoensso.sente.chsk_send__GT_closed_BANG_(_QMARK_cb_fn);
}
}));

(taoensso.sente.ChAjaxSocket.prototype.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1 = (function (chsk){
var self__ = this;
var chsk__$1 = this;
var this_conn_id = cljs.core.reset_BANG_(self__.conn_id_,taoensso.encore.uuid_str.cljs$core$IFn$_invoke$arity$0());
var own_conn_QMARK_ = (function (){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.conn_id_),this_conn_id);
});
var poll_fn = (function taoensso$sente$poll_fn(retry_count){
if(own_conn_QMARK_()){
var retry_fn = (function (){
if(((own_conn_QMARK_()) && (cljs.core.not(cljs.core.deref(taoensso.sente.client_unloading_QMARK__))))){
taoensso.sente.swap_chsk_state_BANG_(chsk__$1,(function (p1__65869_SHARP_){
return taoensso.sente.chsk_state__GT_closed(p1__65869_SHARP_,new cljs.core.Keyword(null,"unexpected","unexpected",-1137752424));
}));

var retry_count_STAR_ = (retry_count + (1));
return taoensso.sente.retry_connect_chsk_BANG_(chsk__$1,self__.backoff_ms_fn,(function taoensso$sente$poll_fn_$_connect_fn(){
return taoensso$sente$poll_fn(retry_count_STAR_);
}),retry_count_STAR_);
} else {
return null;
}
});
return taoensso.sente.on_packed(null,self__.packer,false,new cljs.core.Keyword("chsk","dummy-packer-test","chsk/dummy-packer-test",2139442223),null,(function (error){
return retry_fn();
}),(function (packed){
if(own_conn_QMARK_()){
var lfn__65904_66922 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65904_66922)){
var _STAR_ctx_STAR___65905_66923 = taoensso.trove._STAR_ctx_STAR_;
var G__65907_66924 = "taoensso.sente";
var G__65908_66925 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1888,26], null);
var G__65909_66926 = new cljs.core.Keyword(null,"trace","trace",-1082747415);
var G__65910_66927 = new cljs.core.Keyword("sente.client","ajax-poll","sente.client/ajax-poll",1094387143);
var G__65911_66928 = (function (){var ctx__65906 = _STAR_ctx_STAR___65905_66923;
if(cljs.core.seq(ctx__65906)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65906], null);
} else {
return null;
}
})();
(lfn__65904_66922.cljs$core$IFn$_invoke$arity$5 ? lfn__65904_66922.cljs$core$IFn$_invoke$arity$5(G__65907_66924,G__65908_66925,G__65909_66926,G__65910_66927,G__65911_66928) : lfn__65904_66922.call(null,G__65907_66924,G__65908_66925,G__65909_66926,G__65910_66927,G__65911_66928));
} else {
}


var xhr = (function (){var G__65912 = self__.url;
var G__65913 = taoensso.encore.merge.cljs$core$IFn$_invoke$arity$2(self__.ajax_opts,new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"method","method",55703592),new cljs.core.Keyword(null,"get","get",1683182755),new cljs.core.Keyword(null,"xhr-cb-fn","xhr-cb-fn",1569050954),(function (xhr){
if(own_conn_QMARK_()){
return cljs.core.reset_BANG_(self__.curr_xhr_,xhr);
} else {
return null;
}
}),new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406),(function (){var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.ajax_opts,new cljs.core.Keyword(null,"timeout-ms","timeout-ms",754221406));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return taoensso.sente.default_client_side_ajax_timeout_ms;
}
})(),new cljs.core.Keyword(null,"resp-type","resp-type",1050675962),(cljs.core.truth_(taoensso.sente.binary_val(packed))?new cljs.core.Keyword("bin","array-buffer","bin/array-buffer",519107969):new cljs.core.Keyword(null,"text","text",-1790561697)),new cljs.core.Keyword(null,"headers","headers",-835030129),(function (){var csrf_token = taoensso.sente.get_client_csrf_token_str(new cljs.core.Keyword(null,"dynamic","dynamic",704819571),cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.state_),new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856)));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.ajax_opts,new cljs.core.Keyword(null,"headers","headers",-835030129)),"X-CSRF-Token",csrf_token);
})(),new cljs.core.Keyword(null,"params","params",710516235),taoensso.encore.assoc_when.cljs$core$IFn$_invoke$arity$2(self__.params,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"udt","udt",2011712751),taoensso.encore.now_udt(),new cljs.core.Keyword(null,"client-id","client-id",-464622140),self__.client_id,new cljs.core.Keyword(null,"handshake?","handshake?",-423743093),(cljs.core.truth_(cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.state_),new cljs.core.Keyword(null,"open?","open?",1238443125)))?null:(1))], null))], null));
var G__65914 = (function taoensso$sente$poll_fn_$_ajax_cb(p__65915){
var map__65916 = p__65915;
var map__65916__$1 = cljs.core.__destructure_map(map__65916);
var _QMARK_error = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65916__$1,new cljs.core.Keyword(null,"?error","?error",1070752222));
var _QMARK_content = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65916__$1,new cljs.core.Keyword(null,"?content","?content",1697782054));
if(own_conn_QMARK_()){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(_QMARK_error,new cljs.core.Keyword(null,"timeout","timeout",-318625318))){
return taoensso$sente$poll_fn((0));
} else {
if(cljs.core.truth_(_QMARK_error)){
return retry_fn();
} else {
taoensso.sente.on_unpacked(self__.unpack_order_callback,self__.packer,false,_QMARK_content,(function (error){
return retry_fn();
}),(function (p__65917){
var vec__65918 = p__65917;
var ev_clj = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65918,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65918,(1),null);
if(own_conn_QMARK_()){
var handshake_QMARK_ = taoensso.sente.handshake_QMARK_(ev_clj);
if(handshake_QMARK_){
taoensso.sente.receive_handshake_BANG_(new cljs.core.Keyword(null,"ajax","ajax",814345549),chsk__$1,ev_clj);
} else {
}

taoensso.sente.swap_chsk_state_BANG_(chsk__$1,(function (p1__65870_SHARP_){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__65870_SHARP_,new cljs.core.Keyword(null,"open?","open?",1238443125),true);
}));

taoensso$sente$poll_fn((0));

if(((handshake_QMARK_) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(ev_clj,new cljs.core.Keyword("chsk","timeout","chsk/timeout",-319776489))))){
return null;
} else {
return taoensso.sente.receive_buffered_evs_BANG_(self__.chs,ev_clj);
}
} else {
return null;
}
}));

return null;
}
}
} else {
return null;
}
});
return (taoensso.sente.ajax_call.cljs$core$IFn$_invoke$arity$3 ? taoensso.sente.ajax_call.cljs$core$IFn$_invoke$arity$3(G__65912,G__65913,G__65914) : taoensso.sente.ajax_call.call(null,G__65912,G__65913,G__65914));
})();
if(own_conn_QMARK_()){
return cljs.core.reset_BANG_(self__.curr_xhr_,xhr);
} else {
return null;
}
} else {
return null;
}
}));
} else {
return null;
}
});
poll_fn((0));

return chsk__$1;
}));

(taoensso.sente.ChAjaxSocket.getBasis = (function (){
return new cljs.core.PersistentVector(null, 13, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"client-id","client-id",1175909387,null),new cljs.core.Symbol(null,"chs","chs",2017417647,null),new cljs.core.Symbol(null,"params","params",-1943919534,null),new cljs.core.Symbol(null,"packer","packer",1706609071,null),new cljs.core.Symbol(null,"url","url",1916828573,null),new cljs.core.Symbol(null,"state_","state_",-1696768667,null),new cljs.core.Symbol(null,"conn-id_","conn-id_",-599629337,null),new cljs.core.Symbol(null,"ever-opened?_","ever-opened?_",-1013096856,null),new cljs.core.Symbol(null,"backoff-ms-fn","backoff-ms-fn",-1881539814,null),new cljs.core.Symbol(null,"ajax-opts","ajax-opts",1122292418,null),new cljs.core.Symbol(null,"curr-xhr_","curr-xhr_",321757831,null),new cljs.core.Symbol(null,"pack-order-callback","pack-order-callback",22440311,null),new cljs.core.Symbol(null,"unpack-order-callback","unpack-order-callback",-240803783,null)], null);
}));

(taoensso.sente.ChAjaxSocket.cljs$lang$type = true);

(taoensso.sente.ChAjaxSocket.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"taoensso.sente/ChAjaxSocket",null,(1),null));
}));

(taoensso.sente.ChAjaxSocket.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"taoensso.sente/ChAjaxSocket");
}));

/**
 * Positional factory function for taoensso.sente/ChAjaxSocket.
 */
taoensso.sente.__GT_ChAjaxSocket = (function taoensso$sente$__GT_ChAjaxSocket(client_id,chs,params,packer,url,state_,conn_id_,ever_opened_QMARK__,backoff_ms_fn,ajax_opts,curr_xhr_,pack_order_callback,unpack_order_callback){
return (new taoensso.sente.ChAjaxSocket(client_id,chs,params,packer,url,state_,conn_id_,ever_opened_QMARK__,backoff_ms_fn,ajax_opts,curr_xhr_,pack_order_callback,unpack_order_callback,null,null,null));
});

/**
 * Factory function for taoensso.sente/ChAjaxSocket, taking a map of keywords to field values.
 */
taoensso.sente.map__GT_ChAjaxSocket = (function taoensso$sente$map__GT_ChAjaxSocket(G__65875){
var extmap__5511__auto__ = (function (){var G__65921 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__65875,new cljs.core.Keyword(null,"client-id","client-id",-464622140),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"chs","chs",376886120),new cljs.core.Keyword(null,"params","params",710516235),new cljs.core.Keyword(null,"packer","packer",66077544),new cljs.core.Keyword(null,"url","url",276297046),new cljs.core.Keyword(null,"state_","state_",957667102),new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109),new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696),new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310)], 0));
if(cljs.core.record_QMARK_(G__65875)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__65921);
} else {
return G__65921;
}
})();
return (new taoensso.sente.ChAjaxSocket(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"chs","chs",376886120).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"params","params",710516235).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"packer","packer",66077544).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"state_","state_",957667102).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216).cljs$core$IFn$_invoke$arity$1(G__65875),new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310).cljs$core$IFn$_invoke$arity$1(G__65875),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

taoensso.sente.new_ChAjaxSocket = (function taoensso$sente$new_ChAjaxSocket(opts,csrf_token){
return taoensso.sente.map__GT_ChAjaxSocket(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"state_","state_",957667102),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"ajax","ajax",814345549),new cljs.core.Keyword(null,"open?","open?",1238443125),false,new cljs.core.Keyword(null,"ever-opened?","ever-opened?",1128459732),false,new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856),csrf_token], null)),new cljs.core.Keyword(null,"conn-id_","conn-id_",2054806432),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null),new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false),new cljs.core.Keyword(null,"curr-xhr_","curr-xhr_",-1318773696),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null),new cljs.core.Keyword(null,"pack-order-callback","pack-order-callback",-1618091216),taoensso.sente.make_callback_orderer(),new cljs.core.Keyword(null,"unpack-order-callback","unpack-order-callback",-1881335310),taoensso.sente.make_callback_orderer()], null),opts], 0)));
});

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
 * @implements {taoensso.sente.IChSocket}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
taoensso.sente.ChAutoSocket = (function (ws_chsk_opts,ajax_chsk_opts,state_,impl_,__meta,__extmap,__hash){
this.ws_chsk_opts = ws_chsk_opts;
this.ajax_chsk_opts = ajax_chsk_opts;
this.state_ = state_;
this.impl_ = impl_;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(taoensso.sente.ChAutoSocket.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k65923,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__65927 = k65923;
var G__65927__$1 = (((G__65927 instanceof cljs.core.Keyword))?G__65927.fqn:null);
switch (G__65927__$1) {
case "ws-chsk-opts":
return self__.ws_chsk_opts;

break;
case "ajax-chsk-opts":
return self__.ajax_chsk_opts;

break;
case "state_":
return self__.state_;

break;
case "impl_":
return self__.impl_;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k65923,else__5472__auto__);

}
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__65928){
var vec__65929 = p__65928;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65929,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65929,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#taoensso.sente.ChAutoSocket{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104),self__.ws_chsk_opts],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327),self__.ajax_chsk_opts],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"state_","state_",957667102),self__.state_],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"impl_","impl_",1218818179),self__.impl_],null))], null),self__.__extmap));
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__65922){
var self__ = this;
var G__65922__$1 = this;
return (new cljs.core.RecordIter((0),G__65922__$1,4,new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104),new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327),new cljs.core.Keyword(null,"state_","state_",957667102),new cljs.core.Keyword(null,"impl_","impl_",1218818179)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new taoensso.sente.ChAutoSocket(self__.ws_chsk_opts,self__.ajax_chsk_opts,self__.state_,self__.impl_,self__.__meta,self__.__extmap,self__.__hash));
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (4 + cljs.core.count(self__.__extmap));
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (-1193508708 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this65924,other65925){
var self__ = this;
var this65924__$1 = this;
return (((!((other65925 == null)))) && ((((this65924__$1.constructor === other65925.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65924__$1.ws_chsk_opts,other65925.ws_chsk_opts)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65924__$1.ajax_chsk_opts,other65925.ajax_chsk_opts)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65924__$1.state_,other65925.state_)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65924__$1.impl_,other65925.impl_)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this65924__$1.__extmap,other65925.__extmap)))))))))))));
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"impl_","impl_",1218818179),null,new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104),null,new cljs.core.Keyword(null,"state_","state_",957667102),null,new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new taoensso.sente.ChAutoSocket(self__.ws_chsk_opts,self__.ajax_chsk_opts,self__.state_,self__.impl_,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k65923){
var self__ = this;
var this__5476__auto____$1 = this;
var G__65932 = k65923;
var G__65932__$1 = (((G__65932 instanceof cljs.core.Keyword))?G__65932.fqn:null);
switch (G__65932__$1) {
case "ws-chsk-opts":
case "ajax-chsk-opts":
case "state_":
case "impl_":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k65923);

}
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__65922){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__65933 = cljs.core.keyword_identical_QMARK_;
var expr__65934 = k__5478__auto__;
if(cljs.core.truth_((pred__65933.cljs$core$IFn$_invoke$arity$2 ? pred__65933.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104),expr__65934) : pred__65933.call(null,new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104),expr__65934)))){
return (new taoensso.sente.ChAutoSocket(G__65922,self__.ajax_chsk_opts,self__.state_,self__.impl_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65933.cljs$core$IFn$_invoke$arity$2 ? pred__65933.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327),expr__65934) : pred__65933.call(null,new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327),expr__65934)))){
return (new taoensso.sente.ChAutoSocket(self__.ws_chsk_opts,G__65922,self__.state_,self__.impl_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65933.cljs$core$IFn$_invoke$arity$2 ? pred__65933.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state_","state_",957667102),expr__65934) : pred__65933.call(null,new cljs.core.Keyword(null,"state_","state_",957667102),expr__65934)))){
return (new taoensso.sente.ChAutoSocket(self__.ws_chsk_opts,self__.ajax_chsk_opts,G__65922,self__.impl_,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__65933.cljs$core$IFn$_invoke$arity$2 ? pred__65933.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"impl_","impl_",1218818179),expr__65934) : pred__65933.call(null,new cljs.core.Keyword(null,"impl_","impl_",1218818179),expr__65934)))){
return (new taoensso.sente.ChAutoSocket(self__.ws_chsk_opts,self__.ajax_chsk_opts,self__.state_,G__65922,self__.__meta,self__.__extmap,null));
} else {
return (new taoensso.sente.ChAutoSocket(self__.ws_chsk_opts,self__.ajax_chsk_opts,self__.state_,self__.impl_,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__65922),null));
}
}
}
}
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104),self__.ws_chsk_opts,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327),self__.ajax_chsk_opts,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"state_","state_",957667102),self__.state_,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"impl_","impl_",1218818179),self__.impl_,null))], null),self__.__extmap));
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__65922){
var self__ = this;
var this__5468__auto____$1 = this;
return (new taoensso.sente.ChAutoSocket(self__.ws_chsk_opts,self__.ajax_chsk_opts,self__.state_,self__.impl_,G__65922,self__.__extmap,self__.__hash));
}));

(taoensso.sente.ChAutoSocket.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(taoensso.sente.ChAutoSocket.prototype.taoensso$sente$IChSocket$ = cljs.core.PROTOCOL_SENTINEL);

(taoensso.sente.ChAutoSocket.prototype.taoensso$sente$IChSocket$_chsk_break_connection_BANG_$arity$2 = (function (chsk,opts){
var self__ = this;
var chsk__$1 = this;
var temp__5825__auto__ = cljs.core.deref(self__.impl_);
if(cljs.core.truth_(temp__5825__auto__)){
var impl = temp__5825__auto__;
return taoensso.sente._chsk_break_connection_BANG_(impl,opts);
} else {
return null;
}
}));

(taoensso.sente.ChAutoSocket.prototype.taoensso$sente$IChSocket$_chsk_disconnect_BANG_$arity$2 = (function (chsk,reason){
var self__ = this;
var chsk__$1 = this;
var temp__5825__auto__ = cljs.core.deref(self__.impl_);
if(cljs.core.truth_(temp__5825__auto__)){
var impl = temp__5825__auto__;
return taoensso.sente._chsk_disconnect_BANG_(impl,reason);
} else {
return null;
}
}));

(taoensso.sente.ChAutoSocket.prototype.taoensso$sente$IChSocket$_chsk_reconnect_BANG_$arity$2 = (function (chsk,reason){
var self__ = this;
var chsk__$1 = this;
chsk__$1.taoensso$sente$IChSocket$_chsk_disconnect_BANG_$arity$2(null,reason);

return chsk__$1.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1(null);
}));

(taoensso.sente.ChAutoSocket.prototype.taoensso$sente$IChSocket$_chsk_send_BANG_$arity$3 = (function (chsk,ev,opts){
var self__ = this;
var chsk__$1 = this;
var temp__5823__auto__ = cljs.core.deref(self__.impl_);
if(cljs.core.truth_(temp__5823__auto__)){
var impl = temp__5823__auto__;
return taoensso.sente._chsk_send_BANG_(impl,ev,opts);
} else {
var map__65936 = opts;
var map__65936__$1 = cljs.core.__destructure_map(map__65936);
var _QMARK_cb_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65936__$1,new cljs.core.Keyword(null,"cb","cb",589947841));
return taoensso.sente.chsk_send__GT_closed_BANG_(_QMARK_cb_fn);
}
}));

(taoensso.sente.ChAutoSocket.prototype.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1 = (function (chsk){
var self__ = this;
var chsk__$1 = this;
var ajax_chsk_opts__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.ajax_chsk_opts,new cljs.core.Keyword(null,"state_","state_",957667102),self__.state_);
var ws_chsk_opts__$1 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.ws_chsk_opts,new cljs.core.Keyword(null,"state_","state_",957667102),self__.state_);
var ajax_chsk_BANG_ = (function (){
var ajax_chsk = taoensso.sente.new_ChAjaxSocket(ajax_chsk_opts__$1,new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(self__.state_)));
cljs.core.remove_watch(self__.state_,new cljs.core.Keyword("chsk","auto-ajax-downgrade","chsk/auto-ajax-downgrade",-831528080));

return ajax_chsk.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1(null);
});
var ws_chsk_BANG_ = (function (){
var ws_chsk = taoensso.sente.new_ChWebSocket(ws_chsk_opts__$1,new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(self__.state_)));
var downgraded_QMARK__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
cljs.core.add_watch(self__.state_,new cljs.core.Keyword("chsk","auto-ajax-downgrade","chsk/auto-ajax-downgrade",-831528080),(function (_,___$1,old_state,new_state){
var b2__10778__auto__ = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(old_state,new_state);
if(b2__10778__auto__){
var state_changed_QMARK_ = b2__10778__auto__;
var b2__10778__auto____$1 = cljs.core.deref(self__.impl_);
if(cljs.core.truth_(b2__10778__auto____$1)){
var impl = b2__10778__auto____$1;
var b2__10778__auto____$2 = new cljs.core.Keyword(null,"ever-opened?_","ever-opened?_",1641338913).cljs$core$IFn$_invoke$arity$1(impl);
if(cljs.core.truth_(b2__10778__auto____$2)){
var ever_opened_QMARK__ = b2__10778__auto____$2;
var b2__10778__auto____$3 = cljs.core.not(cljs.core.deref(ever_opened_QMARK__));
if(b2__10778__auto____$3){
var never_opened_QMARK_ = b2__10778__auto____$3;
var b2__10778__auto____$4 = new cljs.core.Keyword(null,"last-ws-error","last-ws-error",-820288502).cljs$core$IFn$_invoke$arity$1(new_state);
if(cljs.core.truth_(b2__10778__auto____$4)){
var ws_error = b2__10778__auto____$4;
if(cljs.core.compare_and_set_BANG_(downgraded_QMARK__,false,true)){
var lfn__65937_66932 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65937_66932)){
var _STAR_ctx_STAR___65938_66933 = taoensso.trove._STAR_ctx_STAR_;
var G__65940_66934 = "taoensso.sente";
var G__65941_66935 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [1992,26], null);
var G__65942_66936 = new cljs.core.Keyword(null,"warn","warn",-436710552);
var G__65943_66937 = new cljs.core.Keyword("sente.client","downgrade-to-ajax","sente.client/downgrade-to-ajax",-1551100845);
var G__65944_66938 = (function (){var ctx__65939 = _STAR_ctx_STAR___65938_66933;
if(cljs.core.seq(ctx__65939)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65939], null);
} else {
return null;
}
})();
(lfn__65937_66932.cljs$core$IFn$_invoke$arity$5 ? lfn__65937_66932.cljs$core$IFn$_invoke$arity$5(G__65940_66934,G__65941_66935,G__65942_66936,G__65943_66937,G__65944_66938) : lfn__65937_66932.call(null,G__65940_66934,G__65941_66935,G__65942_66936,G__65943_66937,G__65944_66938));
} else {
}


taoensso.sente._chsk_disconnect_BANG_(impl,new cljs.core.Keyword(null,"downgrading-ws-to-ajax","downgrading-ws-to-ajax",402136720));

return cljs.core.reset_BANG_(self__.impl_,ajax_chsk_BANG_());
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
} else {
return null;
}
}));

return ws_chsk.taoensso$sente$IChSocket$_chsk_connect_BANG_$arity$1(null);
});
cljs.core.reset_BANG_(self__.impl_,(function (){var or__5162__auto__ = ws_chsk_BANG_();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return ajax_chsk_BANG_();
}
})());

return chsk__$1;
}));

(taoensso.sente.ChAutoSocket.getBasis = (function (){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ws-chsk-opts","ws-chsk-opts",-349638577,null),new cljs.core.Symbol(null,"ajax-chsk-opts","ajax-chsk-opts",-1051844442,null),new cljs.core.Symbol(null,"state_","state_",-1696768667,null),new cljs.core.Symbol(null,"impl_","impl_",-1435617590,null)], null);
}));

(taoensso.sente.ChAutoSocket.cljs$lang$type = true);

(taoensso.sente.ChAutoSocket.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"taoensso.sente/ChAutoSocket",null,(1),null));
}));

(taoensso.sente.ChAutoSocket.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"taoensso.sente/ChAutoSocket");
}));

/**
 * Positional factory function for taoensso.sente/ChAutoSocket.
 */
taoensso.sente.__GT_ChAutoSocket = (function taoensso$sente$__GT_ChAutoSocket(ws_chsk_opts,ajax_chsk_opts,state_,impl_){
return (new taoensso.sente.ChAutoSocket(ws_chsk_opts,ajax_chsk_opts,state_,impl_,null,null,null));
});

/**
 * Factory function for taoensso.sente/ChAutoSocket, taking a map of keywords to field values.
 */
taoensso.sente.map__GT_ChAutoSocket = (function taoensso$sente$map__GT_ChAutoSocket(G__65926){
var extmap__5511__auto__ = (function (){var G__65945 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__65926,new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327),new cljs.core.Keyword(null,"state_","state_",957667102),new cljs.core.Keyword(null,"impl_","impl_",1218818179)], 0));
if(cljs.core.record_QMARK_(G__65926)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__65945);
} else {
return G__65945;
}
})();
return (new taoensso.sente.ChAutoSocket(new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104).cljs$core$IFn$_invoke$arity$1(G__65926),new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327).cljs$core$IFn$_invoke$arity$1(G__65926),new cljs.core.Keyword(null,"state_","state_",957667102).cljs$core$IFn$_invoke$arity$1(G__65926),new cljs.core.Keyword(null,"impl_","impl_",1218818179).cljs$core$IFn$_invoke$arity$1(G__65926),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

taoensso.sente.new_ChAutoSocket = (function taoensso$sente$new_ChAutoSocket(opts,csrf_token){
return taoensso.sente.map__GT_ChAutoSocket(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"state_","state_",957667102),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"auto","auto",-566279492),new cljs.core.Keyword(null,"open?","open?",1238443125),false,new cljs.core.Keyword(null,"ever-opened?","ever-opened?",1128459732),false,new cljs.core.Keyword(null,"csrf-token","csrf-token",-1872302856),csrf_token], null)),new cljs.core.Keyword(null,"impl_","impl_",1218818179),cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null)], null),opts], 0)));
});
taoensso.sente.get_chsk_url = (function taoensso$sente$get_chsk_url(protocol,host,path,type){
var protocol__$1 = (function (){var G__65946 = protocol;
var G__65946__$1 = (((G__65946 instanceof cljs.core.Keyword))?G__65946.fqn:null);
switch (G__65946__$1) {
case "http":
return "http:";

break;
case "https":
return "https:";

break;
default:
return protocol;

}
})();
var protocol__$2 = (function (){var error65952 = (function (){try{if((function (){var arg65947 = protocol__$1;
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["https:",null,"http:",null], null), null),arg65947);
})()){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65954){var e = e65954;
return e;
}})();
if(cljs.core.truth_(error65952)){
return taoensso.truss.failed_assertion_BANG_("taoensso.sente",2011,21,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"el","el",-1618201118),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["https:","null","http:","null"], null), null)], null),new cljs.core.Symbol(null,"protocol","protocol",-2001965651,null),protocol__$1,null,error65952);
} else {
return protocol__$1;
}
})();
var protocol__$3 = (function (){var G__65955 = type;
var G__65955__$1 = (((G__65955 instanceof cljs.core.Keyword))?G__65955.fqn:null);
switch (G__65955__$1) {
case "ajax":
return protocol__$2;

break;
case "ws":
var G__65956 = protocol__$2;
switch (G__65956) {
case "https:":
return "wss:";

break;
case "http:":
return "ws:";

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65956))));

}

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65955__$1))));

}
})();
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(protocol__$3)+"//"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(taoensso.encore.path.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([host,path], 0))));
});
/**
 * Returns nil on failure, or a map with keys:
 *     :ch-recv ; core.async channel to receive `event-msg`s (internal or from
 *              ; clients). May `put!` (inject) arbitrary `event`s to this channel.
 *     :send-fn ; (fn [event & [?timeout-ms ?cb-fn]]) for client>server send.
 *     :state   ; Watchable, read-only (atom {:type _ :open? _ :uid _ :csrf-token _}).
 *     :chsk    ; IChSocket implementer. You can usu. ignore this.
 * 
 *   Required arguments:
 *     path              ; Channel socket server route/path (typically `/chsk`)
 *     ?csrf-token-or-fn ; CSRF string or (fn [])->string to match token expected by server.
 *                       ; nil => server not expecting any CSRF token.
 * 
 *   Common options:
 *     :type           ; e/o #{:auto :ws :ajax}. You'll usually want the default (:auto).
 *     :protocol       ; Server protocol, e/o #{:http :https}.
 *     :host           ; Server host (defaults to current page's host).
 *     :port           ; Server port (defaults to current page's port).
 *     :params         ; Map of any params to incl. in chsk Ring requests (handy
 *                     ; for application-level auth, etc.).
 *     :headers        ; Map of additional headers to include in the initiating request
 *                     ; (currently only for Java clients).
 *     :packer         ; :edn (default), or an IPacker implementation.
 *     :ajax-opts      ; Base opts map provided to `taoensso.encore/ajax-call`, see
 *                     ; relevant docstring for more info.
 *     :wrap-recv-evs? ; Should events from server be wrapped in [:chsk/recv _]?
 * 
 *     :ws-kalive-ms       ; Max msecs to allow WebSocket inactivity before client sends ping to server.
 *     :ws-ping-timeout-ms ; Max msecs to wait for ws-kalive ping response before concluding conn is broken.
 * 
 *     :legacy-ws-csrf-token-in-url? ; Send WebSocket CSRF token in URL? (default true).
 *                                   ; Set false only when server adapters select
 *                                   ; `:ws-protocol` and custom browser constructors
 *                                   ; pass `:protocols`. WARNING: true exposes the
 *                                   ; token in request URLs.
 * 
 *     :ws-constructor ; Advanced, (fn [{:keys [uri-str headers protocols on-message on-error on-close]}]
 *                     ; => nil or delay that can be dereffed to get a connected `ClientWebSocket`.
 */
taoensso.sente.make_channel_socket_client_BANG_ = (function taoensso$sente$make_channel_socket_client_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___66942 = arguments.length;
var i__5898__auto___66943 = (0);
while(true){
if((i__5898__auto___66943 < len__5897__auto___66942)){
args__5903__auto__.push((arguments[i__5898__auto___66943]));

var G__66944 = (i__5898__auto___66943 + (1));
i__5898__auto___66943 = G__66944;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return taoensso.sente.make_channel_socket_client_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(taoensso.sente.make_channel_socket_client_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (path,_QMARK_csrf_token_or_fn,p__65960){
var vec__65961 = p__65960;
var map__65964 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65961,(0),null);
var map__65964__$1 = cljs.core.__destructure_map(map__65964);
var opts = map__65964__$1;
var ajax_opts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65964__$1,new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109));
var ws_ping_timeout_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),(5000));
var ws_kalive_ms = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),(20000));
var ws_constructor = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),taoensso.sente.make_client_ws);
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65964__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
var protocol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65964__$1,new cljs.core.Keyword(null,"protocol","protocol",652470118));
var packer = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"packer","packer",66077544),new cljs.core.Keyword(null,"edn","edn",1317840885));
var params = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65964__$1,new cljs.core.Keyword(null,"params","params",710516235));
var ws_opts = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65964__$1,new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643));
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"auto","auto",-566279492));
var port = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65964__$1,new cljs.core.Keyword(null,"port","port",1534937262));
var headers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65964__$1,new cljs.core.Keyword(null,"headers","headers",-835030129));
var host = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__65964__$1,new cljs.core.Keyword(null,"host","host",-1558485167));
var recv_buf_or_n = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"recv-buf-or-n","recv-buf-or-n",1363950355),cljs.core.async.sliding_buffer((2048)));
var backoff_ms_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),taoensso.encore.exp_backoff);
var wrap_recv_evs_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"wrap-recv-evs?","wrap-recv-evs?",-1996694153),false);
var legacy_ws_csrf_token_in_url_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__65964__$1,new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328),true);
var error65970_66945 = (function (){try{if((function (){var arg65965 = type;
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ws","ws",86841443),null,new cljs.core.Keyword(null,"ajax","ajax",814345549),null,new cljs.core.Keyword(null,"auto","auto",-566279492),null], null), null),arg65965);
})()){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65972){var e = e65972;
return e;
}})();
if(cljs.core.truth_(error65970_66945)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente",2074,6,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"in","in",-1531184865),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ws","ws",86841443),"null",new cljs.core.Keyword(null,"ajax","ajax",814345549),"null",new cljs.core.Keyword(null,"auto","auto",-566279492),"null"], null), null)], null),new cljs.core.Symbol(null,"type","type",-1480165421,null),type,null,error65970_66945);

} else {
}

var client_id__$1 = (function (){var arg_val65981 = (function (){try{if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"client-id","client-id",-464622140))){
return client_id;
} else {
var or__5162__auto__ = new cljs.core.Keyword(null,"client-uuid","client-uuid",-1717531965).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return taoensso.encore.uuid_str.cljs$core$IFn$_invoke$arity$0();
}
}
}catch (e65982){var e = e65982;
return (new taoensso.truss.impl.ArgEvalError(e));
}})();
var error65980 = (((arg_val65981 instanceof taoensso.truss.impl.ArgEvalError))?arg_val65981:(function (){try{if(cljs.core.truth_(taoensso.encore.nblank_str_QMARK_(arg_val65981))){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e65983){var e = e65983;
return e;
}})());
if(cljs.core.truth_(error65980)){
return taoensso.truss.failed_assertion_BANG_("taoensso.sente",2077,12,new cljs.core.Symbol("taoensso.encore","nblank-str?","taoensso.encore/nblank-str?",-1104962258,null),cljs.core.list(new cljs.core.Symbol(null,"if","if",1181717262,null),cljs.core.list(new cljs.core.Symbol(null,"contains?","contains?",-1676812576,null),new cljs.core.Symbol(null,"opts","opts",1795607228,null),new cljs.core.Keyword(null,"client-id","client-id",-464622140)),new cljs.core.Symbol(null,"client-id","client-id",1175909387,null),cljs.core.list(new cljs.core.Symbol(null,"or","or",1876275696,null),cljs.core.list(new cljs.core.Keyword(null,"client-uuid","client-uuid",-1717531965),new cljs.core.Symbol(null,"opts","opts",1795607228,null)),cljs.core.list(new cljs.core.Symbol("enc","uuid-str","enc/uuid-str",2002435423,null)))),arg_val65981,null,error65980);
} else {
return arg_val65981;
}
})();
var _ = taoensso.sente.get_client_csrf_token_str(true,_QMARK_csrf_token_or_fn);
var ws_kalive_ms__$1 = (cljs.core.truth_(ws_kalive_ms)?cljs.core.quot(ws_kalive_ms,(2)):null);
var packer__$1 = taoensso.sente.coerce_packer(packer);
var vec__65973 = (function (){var win_loc = taoensso.encore.get_win_loc();
var path__$1 = (function (){var arg_val65989 = (function (){try{var or__5162__auto__ = path;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"pathname","pathname",-1420497528).cljs$core$IFn$_invoke$arity$1(win_loc);
}
}catch (e65990){var e = e65990;
return (new taoensso.truss.impl.ArgEvalError(e));
}})();
var error65988 = (((arg_val65989 instanceof taoensso.truss.impl.ArgEvalError))?arg_val65989:(((!((arg_val65989 == null))))?null:taoensso.truss.impl.FalsePredError));
if(cljs.core.truth_(error65988)){
return taoensso.truss.failed_assertion_BANG_("taoensso.sente",2092,27,new cljs.core.Symbol("cljs.core","some?","cljs.core/some?",-440439360,null),cljs.core.list(new cljs.core.Symbol(null,"or","or",1876275696,null),new cljs.core.Symbol(null,"path","path",1452340359,null),cljs.core.list(new cljs.core.Keyword(null,"pathname","pathname",-1420497528),new cljs.core.Symbol(null,"win-loc","win-loc",-1022715728,null))),arg_val65989,null,error65988);
} else {
return arg_val65989;
}
})();
var temp__5823__auto__ = new cljs.core.Keyword(null,"chsk-url-fn","chsk-url-fn",1968894294).cljs$core$IFn$_invoke$arity$1(opts);
if(cljs.core.truth_(temp__5823__auto__)){
var f = temp__5823__auto__;
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(path__$1,win_loc,new cljs.core.Keyword(null,"ws","ws",86841443)) : f.call(null,path__$1,win_loc,new cljs.core.Keyword(null,"ws","ws",86841443))),(f.cljs$core$IFn$_invoke$arity$3 ? f.cljs$core$IFn$_invoke$arity$3(path__$1,win_loc,new cljs.core.Keyword(null,"ajax","ajax",814345549)) : f.call(null,path__$1,win_loc,new cljs.core.Keyword(null,"ajax","ajax",814345549)))], null);
} else {
var protocol__$1 = (function (){var or__5162__auto__ = protocol;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(win_loc);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return new cljs.core.Keyword(null,"http","http",382524695);
}
}
})();
var host__$1 = (cljs.core.truth_(host)?(cljs.core.truth_(port)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(host)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(port)):host):(cljs.core.truth_(port)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"hostname","hostname",2105669933).cljs$core$IFn$_invoke$arity$1(win_loc))+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(port)):new cljs.core.Keyword(null,"host","host",-1558485167).cljs$core$IFn$_invoke$arity$1(win_loc)));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [taoensso.sente.get_chsk_url(protocol__$1,host__$1,path__$1,new cljs.core.Keyword(null,"ws","ws",86841443)),taoensso.sente.get_chsk_url(protocol__$1,host__$1,path__$1,new cljs.core.Keyword(null,"ajax","ajax",814345549))], null);
}
})();
var ws_url = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65973,(0),null);
var ajax_url = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65973,(1),null);
var private_chs = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"internal","internal",-854870097),cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((128))),new cljs.core.Keyword(null,"state","state",-1988618099),cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((10))),new cljs.core.Keyword(null,"<server","<server",-2135373537),(function (){var buf = cljs.core.async.sliding_buffer((512));
if(cljs.core.truth_(wrap_recv_evs_QMARK_)){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2(buf,cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (ev){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword("chsk","recv","chsk/recv",561097091),ev], null);
})));
} else {
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf);
}
})()], null);
var ws_ping_timeout_ms__$1 = ((cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968)))?cljs.core.get.cljs$core$IFn$_invoke$arity$2(opts,new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968)):((cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"ws-kalive-ping-timeout-ms","ws-kalive-ping-timeout-ms",255808958)))?cljs.core.get.cljs$core$IFn$_invoke$arity$2(opts,new cljs.core.Keyword(null,"ws-kalive-ping-timeout-ms","ws-kalive-ping-timeout-ms",255808958)):ws_ping_timeout_ms
));
var common_chsk_opts = new cljs.core.PersistentArrayMap(null, 8, [new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id__$1,new cljs.core.Keyword(null,"chs","chs",376886120),private_chs,new cljs.core.Keyword(null,"params","params",710516235),params,new cljs.core.Keyword(null,"headers","headers",-835030129),headers,new cljs.core.Keyword(null,"packer","packer",66077544),packer__$1,new cljs.core.Keyword(null,"ws-kalive-ms","ws-kalive-ms",1442179968),ws_kalive_ms__$1,new cljs.core.Keyword(null,"ws-ping-timeout-ms","ws-ping-timeout-ms",671323968),ws_ping_timeout_ms__$1,new cljs.core.Keyword(null,"ws-constructor","ws-constructor",1384015617),ws_constructor], null);
var ws_chsk_opts = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([common_chsk_opts,new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"url","url",276297046),ws_url,new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),backoff_ms_fn,new cljs.core.Keyword(null,"ws-opts","ws-opts",1487801643),ws_opts,new cljs.core.Keyword(null,"legacy-ws-csrf-token-in-url?","legacy-ws-csrf-token-in-url?",1925910328),legacy_ws_csrf_token_in_url_QMARK_], null)], 0));
var ajax_chsk_opts = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([common_chsk_opts,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"url","url",276297046),ajax_url,new cljs.core.Keyword(null,"ajax-opts","ajax-opts",-518239109),ajax_opts,new cljs.core.Keyword(null,"backoff-ms-fn","backoff-ms-fn",772895955),backoff_ms_fn], null)], 0));
var auto_chsk_opts = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"ws-chsk-opts","ws-chsk-opts",-1990170104),ws_chsk_opts,new cljs.core.Keyword(null,"ajax-chsk-opts","ajax-chsk-opts",1602591327),ajax_chsk_opts], null);
var _QMARK_chsk = taoensso.sente._chsk_connect_BANG_((function (){var G__65991 = type;
var G__65991__$1 = (((G__65991 instanceof cljs.core.Keyword))?G__65991.fqn:null);
switch (G__65991__$1) {
case "ws":
return taoensso.sente.new_ChWebSocket(ws_chsk_opts,_QMARK_csrf_token_or_fn);

break;
case "ajax":
return taoensso.sente.new_ChAjaxSocket(ajax_chsk_opts,_QMARK_csrf_token_or_fn);

break;
case "auto":
return taoensso.sente.new_ChAutoSocket(auto_chsk_opts,_QMARK_csrf_token_or_fn);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__65991__$1))));

}
})());
var temp__5823__auto__ = _QMARK_chsk;
if(cljs.core.truth_(temp__5823__auto__)){
var chsk = temp__5823__auto__;
var chsk_state_ = new cljs.core.Keyword(null,"state_","state_",957667102).cljs$core$IFn$_invoke$arity$1(chsk);
var internal_ch = new cljs.core.Keyword(null,"internal","internal",-854870097).cljs$core$IFn$_invoke$arity$1(private_chs);
var send_fn = cljs.core.partial.cljs$core$IFn$_invoke$arity$2(taoensso.sente.chsk_send_BANG_,chsk);
var ev_ch = cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"internal","internal",-854870097).cljs$core$IFn$_invoke$arity$1(private_chs),new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(private_chs),new cljs.core.Keyword(null,"<server","<server",-2135373537).cljs$core$IFn$_invoke$arity$1(private_chs)], null),recv_buf_or_n);
var ev_msg_ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((1),cljs.core.map.cljs$core$IFn$_invoke$arity$1((function (ev){
var vec__65992 = taoensso.sente.as_event(ev);
var ev_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65992,(0),null);
var ev__QMARK_data = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__65992,(1),null);
var ev__$1 = vec__65992;
return new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861),internal_ch,new cljs.core.Keyword(null,"send-fn","send-fn",351002041),send_fn,new cljs.core.Keyword(null,"state","state",-1988618099),chsk_state_,new cljs.core.Keyword(null,"event","event",301435442),ev__$1,new cljs.core.Keyword(null,"id","id",-1388402092),ev_id,new cljs.core.Keyword(null,"?data","?data",-9471433),ev__QMARK_data], null);
})));
cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2(ev_ch,ev_msg_ch);

return new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"chsk","chsk",-863703081),chsk,new cljs.core.Keyword(null,"ch-recv","ch-recv",-990916861),ev_msg_ch,new cljs.core.Keyword(null,"send-fn","send-fn",351002041),send_fn,new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"state_","state_",957667102).cljs$core$IFn$_invoke$arity$1(chsk)], null);
} else {
var lfn__65995 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__65995)){
var _STAR_ctx_STAR___65996_66966 = taoensso.trove._STAR_ctx_STAR_;
var G__65998_66967 = "taoensso.sente";
var G__65999_66968 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [2198,10], null);
var G__66000_66969 = new cljs.core.Keyword(null,"warn","warn",-436710552);
var G__66001_66970 = new cljs.core.Keyword("sente.client","error-creating-chsk","sente.client/error-creating-chsk",-1753229912);
var G__66002_66971 = (function (){var ctx__65997 = _STAR_ctx_STAR___65996_66966;
if(cljs.core.seq(ctx__65997)){
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__65997], null);
} else {
return null;
}
})();
(lfn__65995.cljs$core$IFn$_invoke$arity$5 ? lfn__65995.cljs$core$IFn$_invoke$arity$5(G__65998_66967,G__65999_66968,G__66000_66969,G__66001_66970,G__66002_66971) : lfn__65995.call(null,G__65998_66967,G__65999_66968,G__66000_66969,G__66001_66970,G__66002_66971));
} else {
}

return null;
}
}));

(taoensso.sente.make_channel_socket_client_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(taoensso.sente.make_channel_socket_client_BANG_.cljs$lang$applyTo = (function (seq65957){
var G__65958 = cljs.core.first(seq65957);
var seq65957__$1 = cljs.core.next(seq65957);
var G__65959 = cljs.core.first(seq65957__$1);
var seq65957__$2 = cljs.core.next(seq65957__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__65958,G__65959,seq65957__$2);
}));

taoensso.sente._start_chsk_router_BANG_ = (function taoensso$sente$_start_chsk_router_BANG_(server_QMARK_,ch_recv,event_msg_handler,opts){
var map__66003 = opts;
var map__66003__$1 = cljs.core.__destructure_map(map__66003);
var trace_evs_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66003__$1,new cljs.core.Keyword(null,"trace-evs?","trace-evs?",1502453512));
var error_handler = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66003__$1,new cljs.core.Keyword(null,"error-handler","error-handler",-484945776));
var simple_auto_threading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66003__$1,new cljs.core.Keyword(null,"simple-auto-threading?","simple-auto-threading?",1950754184));
var ch_ctrl = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();
var execute1 = (function (f){
return (f.cljs$core$IFn$_invoke$arity$0 ? f.cljs$core$IFn$_invoke$arity$0() : f.call(null));
});
var c__57434__auto___66972 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_66034){
var state_val_66035 = (state_66034[(1)]);
if((state_val_66035 === (7))){
var inst_66020 = (state_66034[(7)]);
var inst_66020__$1 = (state_66034[(2)]);
var state_66034__$1 = (function (){var statearr_66036 = state_66034;
(statearr_66036[(7)] = inst_66020__$1);

return statearr_66036;
})();
if(cljs.core.truth_(inst_66020__$1)){
var statearr_66037_66973 = state_66034__$1;
(statearr_66037_66973[(1)] = (8));

} else {
var statearr_66038_66974 = state_66034__$1;
(statearr_66038_66974[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_66035 === (1))){
var state_66034__$1 = state_66034;
var statearr_66039_66975 = state_66034__$1;
(statearr_66039_66975[(2)] = null);

(statearr_66039_66975[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_66035 === (4))){
var inst_66012 = (state_66034[(8)]);
var inst_66014 = (state_66034[(9)]);
var inst_66015 = (state_66034[(10)]);
var inst_66012__$1 = (state_66034[(2)]);
var inst_66013 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_66012__$1,(0),null);
var inst_66014__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_66012__$1,(1),null);
var inst_66015__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_66014__$1,ch_ctrl);
var state_66034__$1 = (function (){var statearr_66040 = state_66034;
(statearr_66040[(8)] = inst_66012__$1);

(statearr_66040[(11)] = inst_66013);

(statearr_66040[(9)] = inst_66014__$1);

(statearr_66040[(10)] = inst_66015__$1);

return statearr_66040;
})();
if(inst_66015__$1){
var statearr_66041_66976 = state_66034__$1;
(statearr_66041_66976[(1)] = (5));

} else {
var statearr_66042_66978 = state_66034__$1;
(statearr_66042_66978[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_66035 === (6))){
var inst_66013 = (state_66034[(11)]);
var inst_66018 = (inst_66013 == null);
var state_66034__$1 = state_66034;
var statearr_66043_66979 = state_66034__$1;
(statearr_66043_66979[(2)] = inst_66018);

(statearr_66043_66979[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_66035 === (3))){
var inst_66032 = (state_66034[(2)]);
var state_66034__$1 = state_66034;
return cljs.core.async.impl.ioc_helpers.return_chan(state_66034__$1,inst_66032);
} else {
if((state_val_66035 === (2))){
var inst_66008 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_66009 = [ch_recv,ch_ctrl];
var inst_66010 = (new cljs.core.PersistentVector(null,2,(5),inst_66008,inst_66009,null));
var state_66034__$1 = state_66034;
return cljs.core.async.ioc_alts_BANG_(state_66034__$1,(4),inst_66010);
} else {
if((state_val_66035 === (9))){
var inst_66013 = (state_66034[(11)]);
var inst_66012 = (state_66034[(8)]);
var inst_66014 = (state_66034[(9)]);
var inst_66020 = (state_66034[(7)]);
var inst_66024 = cljs.core.__destructure_map(inst_66013);
var inst_66025 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_66024,new cljs.core.Keyword(null,"event","event",301435442));
var inst_66026 = (function (){var vec__66005 = inst_66012;
var v = inst_66013;
var p = inst_66014;
var stop_QMARK_ = inst_66020;
var map__66023 = inst_66024;
var event_msg = inst_66024;
var event = inst_66025;
return (function (){
try{if(cljs.core.truth_(trace_evs_QMARK_)){
var lfn__66062_66980 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__66062_66980)){
var _STAR_ctx_STAR___66063_66981 = taoensso.trove._STAR_ctx_STAR_;
var G__66065_66982 = "taoensso.sente";
var G__66066_66983 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [2224,36], null);
var G__66067_66984 = new cljs.core.Keyword(null,"trace","trace",-1082747415);
var G__66068_66985 = new cljs.core.Keyword("sente.router","event","sente.router/event",1909596848);
var G__66069_66986 = (function (){var ctx__66064 = _STAR_ctx_STAR___66063_66981;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"event","event",301435442),event], null)], null);
if(cljs.core.seq(ctx__66064)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__66064);
} else {
return payload__14408__auto__;
}
})();
(lfn__66062_66980.cljs$core$IFn$_invoke$arity$5 ? lfn__66062_66980.cljs$core$IFn$_invoke$arity$5(G__66065_66982,G__66066_66983,G__66067_66984,G__66068_66985,G__66069_66986) : lfn__66062_66980.call(null,G__66065_66982,G__66066_66983,G__66067_66984,G__66068_66985,G__66069_66986));
} else {
}

} else {
}

var G__66070 = (cljs.core.truth_(server_QMARK_)?(function (){var error66075 = (function (){try{if(cljs.core.truth_(taoensso.sente.server_event_msg_QMARK_(event_msg))){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e66077){var e = e66077;
return e;
}})();
if(cljs.core.truth_(error66075)){
return taoensso.truss.failed_assertion_BANG_("taoensso.sente",2227,23,new cljs.core.Symbol("taoensso.sente","server-event-msg?","taoensso.sente/server-event-msg?",-340879612,null),new cljs.core.Symbol(null,"event-msg","event-msg",-509558413,null),event_msg,null,error66075);
} else {
return event_msg;
}
})():(function (){var error66082 = (function (){try{if(cljs.core.truth_(taoensso.sente.client_event_msg_QMARK_(event_msg))){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e66084){var e = e66084;
return e;
}})();
if(cljs.core.truth_(error66082)){
return taoensso.truss.failed_assertion_BANG_("taoensso.sente",2228,23,new cljs.core.Symbol("taoensso.sente","client-event-msg?","taoensso.sente/client-event-msg?",1349037434,null),new cljs.core.Symbol(null,"event-msg","event-msg",-509558413,null),event_msg,null,error66082);
} else {
return event_msg;
}
})());
return (event_msg_handler.cljs$core$IFn$_invoke$arity$1 ? event_msg_handler.cljs$core$IFn$_invoke$arity$1(G__66070) : event_msg_handler.call(null,G__66070));
}catch (e66044){var t1 = e66044;
try{var temp__5823__auto__ = error_handler;
if(cljs.core.truth_(temp__5823__auto__)){
var eh = temp__5823__auto__;
return (eh.cljs$core$IFn$_invoke$arity$2 ? eh.cljs$core$IFn$_invoke$arity$2(t1,event_msg) : eh.call(null,t1,event_msg));
} else {
var lfn__66054 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__66054)){
var _STAR_ctx_STAR___66055_66987 = taoensso.trove._STAR_ctx_STAR_;
var G__66057_66988 = "taoensso.sente";
var G__66058_66989 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [2234,25], null);
var G__66059_66990 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__66060_66991 = new cljs.core.Keyword("sente.router","ev-msg-handler-error","sente.router/ev-msg-handler-error",-726499527);
var G__66061_66992 = (function (){var ctx__66056 = _STAR_ctx_STAR___66055_66987;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),t1,new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"event","event",301435442),event], null)], null);
if(cljs.core.seq(ctx__66056)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__66056);
} else {
return payload__14408__auto__;
}
})();
(lfn__66054.cljs$core$IFn$_invoke$arity$5 ? lfn__66054.cljs$core$IFn$_invoke$arity$5(G__66057_66988,G__66058_66989,G__66059_66990,G__66060_66991,G__66061_66992) : lfn__66054.call(null,G__66057_66988,G__66058_66989,G__66059_66990,G__66060_66991,G__66061_66992));
} else {
}

return null;
}
}catch (e66045){var t2 = e66045;
var lfn__66046 = taoensso.trove._STAR_log_fn_STAR_;
if(cljs.core.truth_(lfn__66046)){
var _STAR_ctx_STAR___66047_66993 = taoensso.trove._STAR_ctx_STAR_;
var G__66049_66994 = "taoensso.sente";
var G__66050_66995 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [2236,25], null);
var G__66051_66996 = new cljs.core.Keyword(null,"error","error",-978969032);
var G__66052_66997 = new cljs.core.Keyword("sente.router","error-handler-error","sente.router/error-handler-error",1717720158);
var G__66053_66998 = (function (){var ctx__66048 = _STAR_ctx_STAR___66047_66993;
var payload__14408__auto__ = new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"error","error",-978969032),t2,new cljs.core.Keyword(null,"data","data",-232669377),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"event","event",301435442),event], null)], null);
if(cljs.core.seq(ctx__66048)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(payload__14408__auto__,new cljs.core.Keyword(null,"ctx","ctx",-493610118),ctx__66048);
} else {
return payload__14408__auto__;
}
})();
(lfn__66046.cljs$core$IFn$_invoke$arity$5 ? lfn__66046.cljs$core$IFn$_invoke$arity$5(G__66049_66994,G__66050_66995,G__66051_66996,G__66052_66997,G__66053_66998) : lfn__66046.call(null,G__66049_66994,G__66050_66995,G__66051_66996,G__66052_66997,G__66053_66998));
} else {
}

return null;
}}});
})();
var inst_66027 = execute1(inst_66026);
var state_66034__$1 = (function (){var statearr_66085 = state_66034;
(statearr_66085[(12)] = inst_66027);

return statearr_66085;
})();
var statearr_66086_66999 = state_66034__$1;
(statearr_66086_66999[(2)] = null);

(statearr_66086_66999[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_66035 === (5))){
var inst_66015 = (state_66034[(10)]);
var state_66034__$1 = state_66034;
var statearr_66087_67000 = state_66034__$1;
(statearr_66087_67000[(2)] = inst_66015);

(statearr_66087_67000[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_66035 === (10))){
var inst_66030 = (state_66034[(2)]);
var state_66034__$1 = state_66034;
var statearr_66088_67001 = state_66034__$1;
(statearr_66088_67001[(2)] = inst_66030);

(statearr_66088_67001[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_66035 === (8))){
var state_66034__$1 = state_66034;
var statearr_66089_67002 = state_66034__$1;
(statearr_66089_67002[(2)] = null);

(statearr_66089_67002[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto__ = null;
var taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto____0 = (function (){
var statearr_66090 = [null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_66090[(0)] = taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto__);

(statearr_66090[(1)] = (1));

return statearr_66090;
});
var taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto____1 = (function (state_66034){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_66034);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e66091){var ex__56919__auto__ = e66091;
var statearr_66092_67003 = state_66034;
(statearr_66092_67003[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_66034[(4)]))){
var statearr_66093_67004 = state_66034;
(statearr_66093_67004[(1)] = cljs.core.first((state_66034[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__67005 = state_66034;
state_66034 = G__67005;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto__ = function(state_66034){
switch(arguments.length){
case 0:
return taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto____0.call(this);
case 1:
return taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto____1.call(this,state_66034);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto____0;
taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto____1;
return taoensso$sente$_start_chsk_router_BANG__$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_66094 = f__57435__auto__();
(statearr_66094[(6)] = c__57434__auto___66972);

return statearr_66094;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return (function taoensso$sente$_start_chsk_router_BANG__$_stop_BANG_(){
return cljs.core.async.close_BANG_(ch_ctrl);
});
});
/**
 * Creates a simple go-loop to call `(event-msg-handler <server-event-msg>)`
 *   and log any errors. Returns a `(fn stop! [])`. Note that advanced users may
 *   prefer to just write their own loop against `ch-recv`.
 * 
 *   Nb performance note: since your `event-msg-handler` fn will be executed
 *   within a simple go block, you'll want this fn to be ~non-blocking
 *   (you'll especially want to avoid blocking IO) to avoid starving the
 *   core.async thread pool under load. To avoid blocking, you can use futures,
 *   agents, core.async, etc. as appropriate.
 * 
 *   Or for simple automatic future-based threading of every request, enable
 *   the `:simple-auto-threading?` opt (disabled by default).
 */
taoensso.sente.start_server_chsk_router_BANG_ = (function taoensso$sente$start_server_chsk_router_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___67006 = arguments.length;
var i__5898__auto___67007 = (0);
while(true){
if((i__5898__auto___67007 < len__5897__auto___67006)){
args__5903__auto__.push((arguments[i__5898__auto___67007]));

var G__67008 = (i__5898__auto___67007 + (1));
i__5898__auto___67007 = G__67008;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return taoensso.sente.start_server_chsk_router_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(taoensso.sente.start_server_chsk_router_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ch_recv,event_msg_handler,p__66098){
var vec__66099 = p__66098;
var map__66102 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66099,(0),null);
var map__66102__$1 = cljs.core.__destructure_map(map__66102);
var opts = map__66102__$1;
var trace_evs_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66102__$1,new cljs.core.Keyword(null,"trace-evs?","trace-evs?",1502453512));
var error_handler = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66102__$1,new cljs.core.Keyword(null,"error-handler","error-handler",-484945776));
var simple_auto_threading_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66102__$1,new cljs.core.Keyword(null,"simple-auto-threading?","simple-auto-threading?",1950754184));
return taoensso.sente._start_chsk_router_BANG_(new cljs.core.Keyword(null,"server","server",1499190120),ch_recv,event_msg_handler,opts);
}));

(taoensso.sente.start_server_chsk_router_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(taoensso.sente.start_server_chsk_router_BANG_.cljs$lang$applyTo = (function (seq66095){
var G__66096 = cljs.core.first(seq66095);
var seq66095__$1 = cljs.core.next(seq66095);
var G__66097 = cljs.core.first(seq66095__$1);
var seq66095__$2 = cljs.core.next(seq66095__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__66096,G__66097,seq66095__$2);
}));

/**
 * Creates a simple go-loop to call `(event-msg-handler <server-event-msg>)`
 *   and log any errors. Returns a `(fn stop! [])`. Note that advanced users may
 *   prefer to just write their own loop against `ch-recv`.
 * 
 *   Nb performance note: since your `event-msg-handler` fn will be executed
 *   within a simple go block, you'll want this fn to be ~non-blocking
 *   (you'll especially want to avoid blocking IO) to avoid starving the
 *   core.async thread pool under load. To avoid blocking, you can use futures,
 *   agents, core.async, etc. as appropriate.
 */
taoensso.sente.start_client_chsk_router_BANG_ = (function taoensso$sente$start_client_chsk_router_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___67011 = arguments.length;
var i__5898__auto___67012 = (0);
while(true){
if((i__5898__auto___67012 < len__5897__auto___67011)){
args__5903__auto__.push((arguments[i__5898__auto___67012]));

var G__67014 = (i__5898__auto___67012 + (1));
i__5898__auto___67012 = G__67014;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return taoensso.sente.start_client_chsk_router_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(taoensso.sente.start_client_chsk_router_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ch_recv,event_msg_handler,p__66106){
var vec__66107 = p__66106;
var map__66110 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__66107,(0),null);
var map__66110__$1 = cljs.core.__destructure_map(map__66110);
var opts = map__66110__$1;
var trace_evs_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66110__$1,new cljs.core.Keyword(null,"trace-evs?","trace-evs?",1502453512));
var error_handler = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__66110__$1,new cljs.core.Keyword(null,"error-handler","error-handler",-484945776));
return taoensso.sente._start_chsk_router_BANG_(cljs.core.not(new cljs.core.Keyword(null,"server","server",1499190120)),ch_recv,event_msg_handler,opts);
}));

(taoensso.sente.start_client_chsk_router_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(taoensso.sente.start_client_chsk_router_BANG_.cljs$lang$applyTo = (function (seq66103){
var G__66104 = cljs.core.first(seq66103);
var seq66103__$1 = cljs.core.next(seq66103);
var G__66105 = cljs.core.first(seq66103__$1);
var seq66103__$2 = cljs.core.next(seq66103__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__66104,G__66105,seq66103__$2);
}));

/**
 * Alias for:
 *   Cljs: `client-event-msg?`.
 *   Clj:  `server-event-msg?`.
 * 
 *   If you're using a Clj client or Cljs server, use the above utils
 *   directly instead.
 */
taoensso.sente.event_msg_QMARK_ = taoensso.sente.client_event_msg_QMARK_;
/**
 * Alias for:
 *   Cljs: `make-channel-socket-client!`.
 *   Clj:  `make-channel-socket-server!`.
 * 
 *   If you're using a Clj client or Cljs server, use the above utils
 *   directly instead. See above docstrings for details.
 */
taoensso.sente.make_channel_socket_BANG_ = taoensso.sente.make_channel_socket_client_BANG_;
/**
 * Alias for:
 *   Cljs: `start-client-chsk-router!`.
 *   Clj:  `start-server-chsk-router!`.
 * 
 *   If you're using a Clj client or Cljs server, use the above utils
 *   directly instead. See above docstrings for details.
 */
taoensso.sente.start_chsk_router_BANG_ = taoensso.sente.start_client_chsk_router_BANG_;

//# sourceMappingURL=taoensso.sente.js.map
