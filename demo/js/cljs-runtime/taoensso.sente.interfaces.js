import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('taoensso.sente.interfaces');

/**
 * For Sente to support a web server, an "adapter" for that server
 *   must be provided that implements this protocol.
 * @interface
 */
taoensso.sente.interfaces.IServerChanAdapter = function(){};

var taoensso$sente$interfaces$IServerChanAdapter$ring_req__GT_server_ch_resp$dyn_57417 = (function (sch_adapter,ring_req,callbacks_map){
var x__5519__auto__ = (((sch_adapter == null))?null:sch_adapter);
var m__5520__auto__ = (taoensso.sente.interfaces.ring_req__GT_server_ch_resp[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(sch_adapter,ring_req,callbacks_map) : m__5520__auto__.call(null,sch_adapter,ring_req,callbacks_map));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.ring_req__GT_server_ch_resp["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(sch_adapter,ring_req,callbacks_map) : m__5518__auto__.call(null,sch_adapter,ring_req,callbacks_map));
} else {
throw cljs.core.missing_protocol("IServerChanAdapter.ring-req->server-ch-resp",sch_adapter);
}
}
});
/**
 * Given a Ring request (WebSocket GET handshake or Ajax GET/POST),
 *  returns a Ring response map appropriate for the underlying web server.
 * 
 *  `callbacks-map` contains the following functions that MUST be called as described:
 * 
 *    `:on-open` - (fn [sch websocket?])
 *      Call exactly once after `sch` is available for sending.
 * 
 *    `:on-close` - (fn [sch websocket? status])
 *      Call exactly once after `sch` is closed for any cause, incl. an
 *      explicit call to `sch-close!`. `status` arg type is currently undefined.
 * 
 *    `:on-msg` - (fn [sch websocket? msg])
 *      Call for each `String` or byte[] message received from client.
 * 
 *    `:on-error` - (fn [sch websocket? error])
 *      Currently unused.
 * 
 *    `:ws-protocol` - first client-requested WebSocket subprotocol, or nil.
 *      WebSocket adapters must select a non-nil value in the upgrade
 *      response.
 * 
 *     Note: all `sch` ("server channel") args provided above MUST implement
 *     the `IServerChan` protocol.
 * 
 *  `callbacks-map` contains the following functions IFF server is configured to
 *  use 3-arity (async) Ring v1.6+ handlers:
 * 
 *    `:ring-async-resp-fn`  - ?(fn [ring-response])
 *    `:ring-async-raise-fn` - ?(fn [throwable])
 */
taoensso.sente.interfaces.ring_req__GT_server_ch_resp = (function taoensso$sente$interfaces$ring_req__GT_server_ch_resp(sch_adapter,ring_req,callbacks_map){
if((((!((sch_adapter == null)))) && ((!((sch_adapter.taoensso$sente$interfaces$IServerChanAdapter$ring_req__GT_server_ch_resp$arity$3 == null)))))){
return sch_adapter.taoensso$sente$interfaces$IServerChanAdapter$ring_req__GT_server_ch_resp$arity$3(sch_adapter,ring_req,callbacks_map);
} else {
return taoensso$sente$interfaces$IServerChanAdapter$ring_req__GT_server_ch_resp$dyn_57417(sch_adapter,ring_req,callbacks_map);
}
});


/**
 * This protocol must be implemented by the "server channel" arguments
 *   provided to callback functions via `ring-req->server-ch-resp`.
 * @interface
 */
taoensso.sente.interfaces.IServerChan = function(){};

var taoensso$sente$interfaces$IServerChan$sch_open_QMARK_$dyn_57418 = (function (sch){
var x__5519__auto__ = (((sch == null))?null:sch);
var m__5520__auto__ = (taoensso.sente.interfaces.sch_open_QMARK_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(sch) : m__5520__auto__.call(null,sch));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.sch_open_QMARK_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(sch) : m__5518__auto__.call(null,sch));
} else {
throw cljs.core.missing_protocol("IServerChan.sch-open?",sch);
}
}
});
/**
 * Returns true iff the channel is currently open.
 */
taoensso.sente.interfaces.sch_open_QMARK_ = (function taoensso$sente$interfaces$sch_open_QMARK_(sch){
if((((!((sch == null)))) && ((!((sch.taoensso$sente$interfaces$IServerChan$sch_open_QMARK_$arity$1 == null)))))){
return sch.taoensso$sente$interfaces$IServerChan$sch_open_QMARK_$arity$1(sch);
} else {
return taoensso$sente$interfaces$IServerChan$sch_open_QMARK_$dyn_57418(sch);
}
});

var taoensso$sente$interfaces$IServerChan$sch_close_BANG_$dyn_57419 = (function (sch){
var x__5519__auto__ = (((sch == null))?null:sch);
var m__5520__auto__ = (taoensso.sente.interfaces.sch_close_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(sch) : m__5520__auto__.call(null,sch));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.sch_close_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(sch) : m__5518__auto__.call(null,sch));
} else {
throw cljs.core.missing_protocol("IServerChan.sch-close!",sch);
}
}
});
/**
 * If the channel is open when called: closes the channel and returns true.
 *  Otherwise noops and returns falsey.
 */
taoensso.sente.interfaces.sch_close_BANG_ = (function taoensso$sente$interfaces$sch_close_BANG_(sch){
if((((!((sch == null)))) && ((!((sch.taoensso$sente$interfaces$IServerChan$sch_close_BANG_$arity$1 == null)))))){
return sch.taoensso$sente$interfaces$IServerChan$sch_close_BANG_$arity$1(sch);
} else {
return taoensso$sente$interfaces$IServerChan$sch_close_BANG_$dyn_57419(sch);
}
});

var taoensso$sente$interfaces$IServerChan$sch_send_BANG_$dyn_57420 = (function (sch,websocket_QMARK_,msg){
var x__5519__auto__ = (((sch == null))?null:sch);
var m__5520__auto__ = (taoensso.sente.interfaces.sch_send_BANG_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(sch,websocket_QMARK_,msg) : m__5520__auto__.call(null,sch,websocket_QMARK_,msg));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.sch_send_BANG_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(sch,websocket_QMARK_,msg) : m__5518__auto__.call(null,sch,websocket_QMARK_,msg));
} else {
throw cljs.core.missing_protocol("IServerChan.sch-send!",sch);
}
}
});
/**
 * If the channel is open when called: sends a message over channel and
 *  returns true. Otherwise noops and returns falsey.
 */
taoensso.sente.interfaces.sch_send_BANG_ = (function taoensso$sente$interfaces$sch_send_BANG_(sch,websocket_QMARK_,msg){
if((((!((sch == null)))) && ((!((sch.taoensso$sente$interfaces$IServerChan$sch_send_BANG_$arity$3 == null)))))){
return sch.taoensso$sente$interfaces$IServerChan$sch_send_BANG_$arity$3(sch,websocket_QMARK_,msg);
} else {
return taoensso$sente$interfaces$IServerChan$sch_send_BANG_$dyn_57420(sch,websocket_QMARK_,msg);
}
});


/**
 * Experimental/private, don't use this yet.
 *   Protocol for client WebSockets.
 * @interface
 */
taoensso.sente.interfaces.IClientWebSocket = function(){};

var taoensso$sente$interfaces$IClientWebSocket$cws_raw$dyn_57421 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.sente.interfaces.cws_raw[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.cws_raw["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("IClientWebSocket.cws-raw",_);
}
}
});
/**
 * Returns the underlying WebSocket object
 */
taoensso.sente.interfaces.cws_raw = (function taoensso$sente$interfaces$cws_raw(_){
if((((!((_ == null)))) && ((!((_.taoensso$sente$interfaces$IClientWebSocket$cws_raw$arity$1 == null)))))){
return _.taoensso$sente$interfaces$IClientWebSocket$cws_raw$arity$1(_);
} else {
return taoensso$sente$interfaces$IClientWebSocket$cws_raw$dyn_57421(_);
}
});

var taoensso$sente$interfaces$IClientWebSocket$cws_send$dyn_57422 = (function (_,data){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.sente.interfaces.cws_send[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(_,data) : m__5520__auto__.call(null,_,data));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.cws_send["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(_,data) : m__5518__auto__.call(null,_,data));
} else {
throw cljs.core.missing_protocol("IClientWebSocket.cws-send",_);
}
}
});
/**
 * Sends given data over client WebSocket
 */
taoensso.sente.interfaces.cws_send = (function taoensso$sente$interfaces$cws_send(_,data){
if((((!((_ == null)))) && ((!((_.taoensso$sente$interfaces$IClientWebSocket$cws_send$arity$2 == null)))))){
return _.taoensso$sente$interfaces$IClientWebSocket$cws_send$arity$2(_,data);
} else {
return taoensso$sente$interfaces$IClientWebSocket$cws_send$dyn_57422(_,data);
}
});

var taoensso$sente$interfaces$IClientWebSocket$cws_close$dyn_57425 = (function (_,code,reason,clean_QMARK_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.sente.interfaces.cws_close[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(_,code,reason,clean_QMARK_) : m__5520__auto__.call(null,_,code,reason,clean_QMARK_));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.cws_close["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(_,code,reason,clean_QMARK_) : m__5518__auto__.call(null,_,code,reason,clean_QMARK_));
} else {
throw cljs.core.missing_protocol("IClientWebSocket.cws-close",_);
}
}
});
/**
 * Closes given client WebSocket
 */
taoensso.sente.interfaces.cws_close = (function taoensso$sente$interfaces$cws_close(_,code,reason,clean_QMARK_){
if((((!((_ == null)))) && ((!((_.taoensso$sente$interfaces$IClientWebSocket$cws_close$arity$4 == null)))))){
return _.taoensso$sente$interfaces$IClientWebSocket$cws_close$arity$4(_,code,reason,clean_QMARK_);
} else {
return taoensso$sente$interfaces$IClientWebSocket$cws_close$dyn_57425(_,code,reason,clean_QMARK_);
}
});


/**
 * Sente uses "packers" to control how values are encoded during
 *   client<->server transit.
 * 
 *   Both text and binary encoding is supported, allowing for a wide
 *   range of serialization and compression possibilities.
 * 
 *   Packers must implement this protocol and call given `cb-fn` exactly
 *   once with either `{:value _}` or `{:error _}`:
 * 
 *  `pack`
 *         Input: arbitrary Clojure/Script value
 *    On success: call (cb-fn {:value ∈ #{<platform-string> <platform-bytes>}})
 *      On error: call (cb-fn {:error <platform-error>})
 * 
 *  `unpack`:
 *          Input: packed value ∈ #{<platform-string> <platform-bytes>}
 *     On success: (cb-fn {:value <arb-clojure-value>})
 *       On error: (cb-fn {:error <platform-error>})
 * 
 *   Clj  bytes: generally byte[]
 *   Cljs bytes: generally `js/ArrayBuffer`
 * @interface
 */
taoensso.sente.interfaces.IPacker2 = function(){};

var taoensso$sente$interfaces$IPacker2$pack$dyn_57427 = (function (_,websocket_QMARK_,clj_val,cb_fn){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.sente.interfaces.pack[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(_,websocket_QMARK_,clj_val,cb_fn) : m__5520__auto__.call(null,_,websocket_QMARK_,clj_val,cb_fn));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.pack["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(_,websocket_QMARK_,clj_val,cb_fn) : m__5518__auto__.call(null,_,websocket_QMARK_,clj_val,cb_fn));
} else {
throw cljs.core.missing_protocol("IPacker2.pack",_);
}
}
});
taoensso.sente.interfaces.pack = (function taoensso$sente$interfaces$pack(_,websocket_QMARK_,clj_val,cb_fn){
if((((!((_ == null)))) && ((!((_.taoensso$sente$interfaces$IPacker2$pack$arity$4 == null)))))){
return _.taoensso$sente$interfaces$IPacker2$pack$arity$4(_,websocket_QMARK_,clj_val,cb_fn);
} else {
return taoensso$sente$interfaces$IPacker2$pack$dyn_57427(_,websocket_QMARK_,clj_val,cb_fn);
}
});

var taoensso$sente$interfaces$IPacker2$unpack$dyn_57429 = (function (_,websocket_QMARK_,packed_val,cb_fn){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (taoensso.sente.interfaces.unpack[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(_,websocket_QMARK_,packed_val,cb_fn) : m__5520__auto__.call(null,_,websocket_QMARK_,packed_val,cb_fn));
} else {
var m__5518__auto__ = (taoensso.sente.interfaces.unpack["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(_,websocket_QMARK_,packed_val,cb_fn) : m__5518__auto__.call(null,_,websocket_QMARK_,packed_val,cb_fn));
} else {
throw cljs.core.missing_protocol("IPacker2.unpack",_);
}
}
});
taoensso.sente.interfaces.unpack = (function taoensso$sente$interfaces$unpack(_,websocket_QMARK_,packed_val,cb_fn){
if((((!((_ == null)))) && ((!((_.taoensso$sente$interfaces$IPacker2$unpack$arity$4 == null)))))){
return _.taoensso$sente$interfaces$IPacker2$unpack$arity$4(_,websocket_QMARK_,packed_val,cb_fn);
} else {
return taoensso$sente$interfaces$IPacker2$unpack$dyn_57429(_,websocket_QMARK_,packed_val,cb_fn);
}
});


//# sourceMappingURL=taoensso.sente.interfaces.js.map
