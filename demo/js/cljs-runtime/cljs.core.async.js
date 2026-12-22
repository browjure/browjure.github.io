import "./cljs_env.js";
import "./cljs.core.js";
import "./cljs.core.async.impl.protocols.js";
import "./cljs.core.async.impl.channels.js";
import "./cljs.core.async.impl.buffers.js";
import "./cljs.core.async.impl.timers.js";
import "./cljs.core.async.impl.dispatch.js";
import "./cljs.core.async.impl.ioc_helpers.js";
import "./goog.array.array.js";
goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async57494 = (function (f,blockable,meta57495){
this.f = f;
this.blockable = blockable;
this.meta57495 = meta57495;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async57494.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_57496,meta57495__$1){
var self__ = this;
var _57496__$1 = this;
return (new cljs.core.async.t_cljs$core$async57494(self__.f,self__.blockable,meta57495__$1));
}));

(cljs.core.async.t_cljs$core$async57494.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_57496){
var self__ = this;
var _57496__$1 = this;
return self__.meta57495;
}));

(cljs.core.async.t_cljs$core$async57494.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async57494.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async57494.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async57494.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async57494.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta57495","meta57495",1416592603,null)], null);
}));

(cljs.core.async.t_cljs$core$async57494.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async57494.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async57494");

(cljs.core.async.t_cljs$core$async57494.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async57494");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async57494.
 */
cljs.core.async.__GT_t_cljs$core$async57494 = (function cljs$core$async$__GT_t_cljs$core$async57494(f,blockable,meta57495){
return (new cljs.core.async.t_cljs$core$async57494(f,blockable,meta57495));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__57492 = arguments.length;
switch (G__57492) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async57494(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__57524 = arguments.length;
switch (G__57524) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error((""+"Assert failed: "+"buffer must be supplied when transducer is"+"\n"+"buf-or-n")));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed, then return the value (or nil) forever. See chan for the
 *   semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__57534 = arguments.length;
switch (G__57534) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__57539 = arguments.length;
switch (G__57539) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_59733 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_59733) : fn1.call(null,val_59733));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_59733) : fn1.call(null,val_59733));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__57550 = arguments.length;
switch (G__57550) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5823__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5823__auto__)){
var ret = temp__5823__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5823__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5823__auto__)){
var retb = temp__5823__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5762__auto___59741 = n;
var x_59742 = (0);
while(true){
if((x_59742 < n__5762__auto___59741)){
(a[x_59742] = x_59742);

var G__59743 = (x_59742 + (1));
x_59742 = G__59743;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async57561 = (function (flag,meta57562){
this.flag = flag;
this.meta57562 = meta57562;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async57561.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_57563,meta57562__$1){
var self__ = this;
var _57563__$1 = this;
return (new cljs.core.async.t_cljs$core$async57561(self__.flag,meta57562__$1));
}));

(cljs.core.async.t_cljs$core$async57561.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_57563){
var self__ = this;
var _57563__$1 = this;
return self__.meta57562;
}));

(cljs.core.async.t_cljs$core$async57561.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async57561.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async57561.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async57561.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async57561.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta57562","meta57562",-960638974,null)], null);
}));

(cljs.core.async.t_cljs$core$async57561.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async57561.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async57561");

(cljs.core.async.t_cljs$core$async57561.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async57561");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async57561.
 */
cljs.core.async.__GT_t_cljs$core$async57561 = (function cljs$core$async$__GT_t_cljs$core$async57561(flag,meta57562){
return (new cljs.core.async.t_cljs$core$async57561(flag,meta57562));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async57561(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async57575 = (function (flag,cb,meta57576){
this.flag = flag;
this.cb = cb;
this.meta57576 = meta57576;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async57575.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_57577,meta57576__$1){
var self__ = this;
var _57577__$1 = this;
return (new cljs.core.async.t_cljs$core$async57575(self__.flag,self__.cb,meta57576__$1));
}));

(cljs.core.async.t_cljs$core$async57575.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_57577){
var self__ = this;
var _57577__$1 = this;
return self__.meta57576;
}));

(cljs.core.async.t_cljs$core$async57575.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async57575.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async57575.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async57575.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async57575.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta57576","meta57576",1423036516,null)], null);
}));

(cljs.core.async.t_cljs$core$async57575.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async57575.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async57575");

(cljs.core.async.t_cljs$core$async57575.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async57575");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async57575.
 */
cljs.core.async.__GT_t_cljs$core$async57575 = (function cljs$core$async$__GT_t_cljs$core$async57575(flag,cb,meta57576){
return (new cljs.core.async.t_cljs$core$async57575(flag,cb,meta57576));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async57575(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error((""+"Assert failed: "+"alts must have at least one channel operation"+"\n"+"(pos? (count ports))")));
}

var flag = cljs.core.async.alt_flag();
var ports__$1 = cljs.core.vec(ports);
var n = cljs.core.count(ports__$1);
var _ = (function (){var i = (0);
while(true){
if((i < n)){
var port_59753 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_59753)){
if((!(((port_59753.cljs$core$IFn$_invoke$arity$1 ? port_59753.cljs$core$IFn$_invoke$arity$1((1)) : port_59753.call(null,(1))) == null)))){
} else {
throw (new Error((""+"Assert failed: "+"can't put nil on channel"+"\n"+"(some? (port 1))")));
}
} else {
}

var G__59754 = (i + (1));
i = G__59754;
continue;
} else {
return null;
}
break;
}
})();
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__57585_SHARP_){
var G__57596 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__57585_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__57596) : fret.call(null,G__57596));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__57587_SHARP_){
var G__57599 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__57587_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__57599) : fret.call(null,G__57599));
});})(i,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5162__auto__ = wport;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return port;
}
})()], null));
} else {
var G__59759 = (i + (1));
i = G__59759;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5162__auto__ = ret;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5825__auto__ = (function (){var and__5160__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5160__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var got = temp__5825__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___59760 = arguments.length;
var i__5898__auto___59761 = (0);
while(true){
if((i__5898__auto___59761 < len__5897__auto___59760)){
args__5903__auto__.push((arguments[i__5898__auto___59761]));

var G__59763 = (i__5898__auto___59761 + (1));
i__5898__auto___59761 = G__59763;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__57602){
var map__57603 = p__57602;
var map__57603__$1 = cljs.core.__destructure_map(map__57603);
var opts = map__57603__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq57600){
var G__57601 = cljs.core.first(seq57600);
var seq57600__$1 = cljs.core.next(seq57600);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__57601,seq57600__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__57611 = arguments.length;
switch (G__57611) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__57434__auto___59767 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_57672){
var state_val_57673 = (state_57672[(1)]);
if((state_val_57673 === (7))){
var inst_57667 = (state_57672[(2)]);
var state_57672__$1 = state_57672;
var statearr_57691_59768 = state_57672__$1;
(statearr_57691_59768[(2)] = inst_57667);

(statearr_57691_59768[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (1))){
var state_57672__$1 = state_57672;
var statearr_57692_59769 = state_57672__$1;
(statearr_57692_59769[(2)] = null);

(statearr_57692_59769[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (4))){
var inst_57638 = (state_57672[(7)]);
var inst_57638__$1 = (state_57672[(2)]);
var inst_57639 = (inst_57638__$1 == null);
var state_57672__$1 = (function (){var statearr_57693 = state_57672;
(statearr_57693[(7)] = inst_57638__$1);

return statearr_57693;
})();
if(cljs.core.truth_(inst_57639)){
var statearr_57694_59770 = state_57672__$1;
(statearr_57694_59770[(1)] = (5));

} else {
var statearr_57695_59771 = state_57672__$1;
(statearr_57695_59771[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (13))){
var state_57672__$1 = state_57672;
var statearr_57696_59772 = state_57672__$1;
(statearr_57696_59772[(2)] = null);

(statearr_57696_59772[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (6))){
var inst_57638 = (state_57672[(7)]);
var state_57672__$1 = state_57672;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_57672__$1,(11),to,inst_57638);
} else {
if((state_val_57673 === (3))){
var inst_57669 = (state_57672[(2)]);
var state_57672__$1 = state_57672;
return cljs.core.async.impl.ioc_helpers.return_chan(state_57672__$1,inst_57669);
} else {
if((state_val_57673 === (12))){
var state_57672__$1 = state_57672;
var statearr_57697_59776 = state_57672__$1;
(statearr_57697_59776[(2)] = null);

(statearr_57697_59776[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (2))){
var state_57672__$1 = state_57672;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_57672__$1,(4),from);
} else {
if((state_val_57673 === (11))){
var inst_57660 = (state_57672[(2)]);
var state_57672__$1 = state_57672;
if(cljs.core.truth_(inst_57660)){
var statearr_57698_59777 = state_57672__$1;
(statearr_57698_59777[(1)] = (12));

} else {
var statearr_57699_59778 = state_57672__$1;
(statearr_57699_59778[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (9))){
var state_57672__$1 = state_57672;
var statearr_57700_59779 = state_57672__$1;
(statearr_57700_59779[(2)] = null);

(statearr_57700_59779[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (5))){
var state_57672__$1 = state_57672;
if(cljs.core.truth_(close_QMARK_)){
var statearr_57701_59780 = state_57672__$1;
(statearr_57701_59780[(1)] = (8));

} else {
var statearr_57702_59782 = state_57672__$1;
(statearr_57702_59782[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (14))){
var inst_57665 = (state_57672[(2)]);
var state_57672__$1 = state_57672;
var statearr_57703_59784 = state_57672__$1;
(statearr_57703_59784[(2)] = inst_57665);

(statearr_57703_59784[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (10))){
var inst_57657 = (state_57672[(2)]);
var state_57672__$1 = state_57672;
var statearr_57704_59785 = state_57672__$1;
(statearr_57704_59785[(2)] = inst_57657);

(statearr_57704_59785[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57673 === (8))){
var inst_57654 = cljs.core.async.close_BANG_(to);
var state_57672__$1 = state_57672;
var statearr_57705_59787 = state_57672__$1;
(statearr_57705_59787[(2)] = inst_57654);

(statearr_57705_59787[(1)] = (10));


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
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_57706 = [null,null,null,null,null,null,null,null];
(statearr_57706[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_57706[(1)] = (1));

return statearr_57706;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_57672){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_57672);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e57707){var ex__56919__auto__ = e57707;
var statearr_57708_59791 = state_57672;
(statearr_57708_59791[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_57672[(4)]))){
var statearr_57709_59792 = state_57672;
(statearr_57709_59792[(1)] = cljs.core.first((state_57672[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59793 = state_57672;
state_57672 = G__59793;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_57672){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_57672);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_57710 = f__57435__auto__();
(statearr_57710[(6)] = c__57434__auto___59767);

return statearr_57710;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__57711){
var vec__57712 = p__57711;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__57712,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__57712,(1),null);
var job = vec__57712;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__57434__auto___59794 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_57719){
var state_val_57720 = (state_57719[(1)]);
if((state_val_57720 === (1))){
var state_57719__$1 = state_57719;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_57719__$1,(2),res,v);
} else {
if((state_val_57720 === (2))){
var inst_57716 = (state_57719[(2)]);
var inst_57717 = cljs.core.async.close_BANG_(res);
var state_57719__$1 = (function (){var statearr_57723 = state_57719;
(statearr_57723[(7)] = inst_57716);

return statearr_57723;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_57719__$1,inst_57717);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0 = (function (){
var statearr_57724 = [null,null,null,null,null,null,null,null];
(statearr_57724[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__);

(statearr_57724[(1)] = (1));

return statearr_57724;
});
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1 = (function (state_57719){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_57719);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e57725){var ex__56919__auto__ = e57725;
var statearr_57726_59795 = state_57719;
(statearr_57726_59795[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_57719[(4)]))){
var statearr_57727_59796 = state_57719;
(statearr_57727_59796[(1)] = cljs.core.first((state_57719[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59797 = state_57719;
state_57719 = G__59797;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = function(state_57719){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1.call(this,state_57719);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_57728 = f__57435__auto__();
(statearr_57728[(6)] = c__57434__auto___59794);

return statearr_57728;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__57729){
var vec__57730 = p__57729;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__57730,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__57730,(1),null);
var job = vec__57730;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5762__auto___59800 = n;
var __59801 = (0);
while(true){
if((__59801 < n__5762__auto___59800)){
var G__57734_59802 = type;
var G__57734_59803__$1 = (((G__57734_59802 instanceof cljs.core.Keyword))?G__57734_59802.fqn:null);
switch (G__57734_59803__$1) {
case "compute":
var c__57434__auto___59805 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__59801,c__57434__auto___59805,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async){
return (function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = ((function (__59801,c__57434__auto___59805,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async){
return (function (state_57748){
var state_val_57749 = (state_57748[(1)]);
if((state_val_57749 === (1))){
var state_57748__$1 = state_57748;
var statearr_57750_59808 = state_57748__$1;
(statearr_57750_59808[(2)] = null);

(statearr_57750_59808[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57749 === (2))){
var state_57748__$1 = state_57748;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_57748__$1,(4),jobs);
} else {
if((state_val_57749 === (3))){
var inst_57746 = (state_57748[(2)]);
var state_57748__$1 = state_57748;
return cljs.core.async.impl.ioc_helpers.return_chan(state_57748__$1,inst_57746);
} else {
if((state_val_57749 === (4))){
var inst_57738 = (state_57748[(2)]);
var inst_57739 = process__$1(inst_57738);
var state_57748__$1 = state_57748;
if(cljs.core.truth_(inst_57739)){
var statearr_57752_59809 = state_57748__$1;
(statearr_57752_59809[(1)] = (5));

} else {
var statearr_57753_59811 = state_57748__$1;
(statearr_57753_59811[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57749 === (5))){
var state_57748__$1 = state_57748;
var statearr_57755_59813 = state_57748__$1;
(statearr_57755_59813[(2)] = null);

(statearr_57755_59813[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57749 === (6))){
var state_57748__$1 = state_57748;
var statearr_57756_59814 = state_57748__$1;
(statearr_57756_59814[(2)] = null);

(statearr_57756_59814[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57749 === (7))){
var inst_57744 = (state_57748[(2)]);
var state_57748__$1 = state_57748;
var statearr_57757_59816 = state_57748__$1;
(statearr_57757_59816[(2)] = inst_57744);

(statearr_57757_59816[(1)] = (3));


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
});})(__59801,c__57434__auto___59805,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async))
;
return ((function (__59801,switch__56915__auto__,c__57434__auto___59805,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0 = (function (){
var statearr_57758 = [null,null,null,null,null,null,null];
(statearr_57758[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__);

(statearr_57758[(1)] = (1));

return statearr_57758;
});
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1 = (function (state_57748){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_57748);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e57759){var ex__56919__auto__ = e57759;
var statearr_57760_59818 = state_57748;
(statearr_57760_59818[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_57748[(4)]))){
var statearr_57761_59819 = state_57748;
(statearr_57761_59819[(1)] = cljs.core.first((state_57748[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59820 = state_57748;
state_57748 = G__59820;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = function(state_57748){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1.call(this,state_57748);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__;
})()
;})(__59801,switch__56915__auto__,c__57434__auto___59805,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async))
})();
var state__57436__auto__ = (function (){var statearr_57762 = f__57435__auto__();
(statearr_57762[(6)] = c__57434__auto___59805);

return statearr_57762;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
});})(__59801,c__57434__auto___59805,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async))
);


break;
case "async":
var c__57434__auto___59821 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__59801,c__57434__auto___59821,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async){
return (function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = ((function (__59801,c__57434__auto___59821,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async){
return (function (state_57775){
var state_val_57776 = (state_57775[(1)]);
if((state_val_57776 === (1))){
var state_57775__$1 = state_57775;
var statearr_57777_59822 = state_57775__$1;
(statearr_57777_59822[(2)] = null);

(statearr_57777_59822[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57776 === (2))){
var state_57775__$1 = state_57775;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_57775__$1,(4),jobs);
} else {
if((state_val_57776 === (3))){
var inst_57773 = (state_57775[(2)]);
var state_57775__$1 = state_57775;
return cljs.core.async.impl.ioc_helpers.return_chan(state_57775__$1,inst_57773);
} else {
if((state_val_57776 === (4))){
var inst_57765 = (state_57775[(2)]);
var inst_57766 = async(inst_57765);
var state_57775__$1 = state_57775;
if(cljs.core.truth_(inst_57766)){
var statearr_57778_59823 = state_57775__$1;
(statearr_57778_59823[(1)] = (5));

} else {
var statearr_57779_59824 = state_57775__$1;
(statearr_57779_59824[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57776 === (5))){
var state_57775__$1 = state_57775;
var statearr_57780_59825 = state_57775__$1;
(statearr_57780_59825[(2)] = null);

(statearr_57780_59825[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57776 === (6))){
var state_57775__$1 = state_57775;
var statearr_57781_59826 = state_57775__$1;
(statearr_57781_59826[(2)] = null);

(statearr_57781_59826[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57776 === (7))){
var inst_57771 = (state_57775[(2)]);
var state_57775__$1 = state_57775;
var statearr_57782_59828 = state_57775__$1;
(statearr_57782_59828[(2)] = inst_57771);

(statearr_57782_59828[(1)] = (3));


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
});})(__59801,c__57434__auto___59821,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async))
;
return ((function (__59801,switch__56915__auto__,c__57434__auto___59821,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0 = (function (){
var statearr_57783 = [null,null,null,null,null,null,null];
(statearr_57783[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__);

(statearr_57783[(1)] = (1));

return statearr_57783;
});
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1 = (function (state_57775){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_57775);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e57784){var ex__56919__auto__ = e57784;
var statearr_57785_59831 = state_57775;
(statearr_57785_59831[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_57775[(4)]))){
var statearr_57786_59832 = state_57775;
(statearr_57786_59832[(1)] = cljs.core.first((state_57775[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59834 = state_57775;
state_57775 = G__59834;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = function(state_57775){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1.call(this,state_57775);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__;
})()
;})(__59801,switch__56915__auto__,c__57434__auto___59821,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async))
})();
var state__57436__auto__ = (function (){var statearr_57788 = f__57435__auto__();
(statearr_57788[(6)] = c__57434__auto___59821);

return statearr_57788;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
});})(__59801,c__57434__auto___59821,G__57734_59802,G__57734_59803__$1,n__5762__auto___59800,jobs,results,process__$1,async))
);


break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__57734_59803__$1))));

}

var G__59835 = (__59801 + (1));
__59801 = G__59835;
continue;
} else {
}
break;
}

var c__57434__auto___59836 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_57815){
var state_val_57816 = (state_57815[(1)]);
if((state_val_57816 === (7))){
var inst_57810 = (state_57815[(2)]);
var state_57815__$1 = state_57815;
var statearr_57817_59837 = state_57815__$1;
(statearr_57817_59837[(2)] = inst_57810);

(statearr_57817_59837[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57816 === (1))){
var state_57815__$1 = state_57815;
var statearr_57822_59838 = state_57815__$1;
(statearr_57822_59838[(2)] = null);

(statearr_57822_59838[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57816 === (4))){
var inst_57792 = (state_57815[(7)]);
var inst_57792__$1 = (state_57815[(2)]);
var inst_57793 = (inst_57792__$1 == null);
var state_57815__$1 = (function (){var statearr_57825 = state_57815;
(statearr_57825[(7)] = inst_57792__$1);

return statearr_57825;
})();
if(cljs.core.truth_(inst_57793)){
var statearr_57829_59839 = state_57815__$1;
(statearr_57829_59839[(1)] = (5));

} else {
var statearr_57831_59840 = state_57815__$1;
(statearr_57831_59840[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57816 === (6))){
var inst_57792 = (state_57815[(7)]);
var inst_57797 = (state_57815[(8)]);
var inst_57797__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_57799 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_57800 = [inst_57792,inst_57797__$1];
var inst_57802 = (new cljs.core.PersistentVector(null,2,(5),inst_57799,inst_57800,null));
var state_57815__$1 = (function (){var statearr_57833 = state_57815;
(statearr_57833[(8)] = inst_57797__$1);

return statearr_57833;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_57815__$1,(8),jobs,inst_57802);
} else {
if((state_val_57816 === (3))){
var inst_57812 = (state_57815[(2)]);
var state_57815__$1 = state_57815;
return cljs.core.async.impl.ioc_helpers.return_chan(state_57815__$1,inst_57812);
} else {
if((state_val_57816 === (2))){
var state_57815__$1 = state_57815;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_57815__$1,(4),from);
} else {
if((state_val_57816 === (9))){
var inst_57807 = (state_57815[(2)]);
var state_57815__$1 = (function (){var statearr_57835 = state_57815;
(statearr_57835[(9)] = inst_57807);

return statearr_57835;
})();
var statearr_57836_59842 = state_57815__$1;
(statearr_57836_59842[(2)] = null);

(statearr_57836_59842[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57816 === (5))){
var inst_57795 = cljs.core.async.close_BANG_(jobs);
var state_57815__$1 = state_57815;
var statearr_57837_59843 = state_57815__$1;
(statearr_57837_59843[(2)] = inst_57795);

(statearr_57837_59843[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57816 === (8))){
var inst_57797 = (state_57815[(8)]);
var inst_57804 = (state_57815[(2)]);
var state_57815__$1 = (function (){var statearr_57838 = state_57815;
(statearr_57838[(10)] = inst_57804);

return statearr_57838;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_57815__$1,(9),results,inst_57797);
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
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0 = (function (){
var statearr_57839 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_57839[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__);

(statearr_57839[(1)] = (1));

return statearr_57839;
});
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1 = (function (state_57815){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_57815);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e57840){var ex__56919__auto__ = e57840;
var statearr_57841_59844 = state_57815;
(statearr_57841_59844[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_57815[(4)]))){
var statearr_57842_59845 = state_57815;
(statearr_57842_59845[(1)] = cljs.core.first((state_57815[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59846 = state_57815;
state_57815 = G__59846;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = function(state_57815){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1.call(this,state_57815);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_57843 = f__57435__auto__();
(statearr_57843[(6)] = c__57434__auto___59836);

return statearr_57843;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


var c__57434__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_57884){
var state_val_57885 = (state_57884[(1)]);
if((state_val_57885 === (7))){
var inst_57879 = (state_57884[(2)]);
var state_57884__$1 = state_57884;
var statearr_57886_59848 = state_57884__$1;
(statearr_57886_59848[(2)] = inst_57879);

(statearr_57886_59848[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (20))){
var state_57884__$1 = state_57884;
var statearr_57887_59849 = state_57884__$1;
(statearr_57887_59849[(2)] = null);

(statearr_57887_59849[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (1))){
var state_57884__$1 = state_57884;
var statearr_57888_59851 = state_57884__$1;
(statearr_57888_59851[(2)] = null);

(statearr_57888_59851[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (4))){
var inst_57846 = (state_57884[(7)]);
var inst_57846__$1 = (state_57884[(2)]);
var inst_57847 = (inst_57846__$1 == null);
var state_57884__$1 = (function (){var statearr_57889 = state_57884;
(statearr_57889[(7)] = inst_57846__$1);

return statearr_57889;
})();
if(cljs.core.truth_(inst_57847)){
var statearr_57890_59853 = state_57884__$1;
(statearr_57890_59853[(1)] = (5));

} else {
var statearr_57891_59854 = state_57884__$1;
(statearr_57891_59854[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (15))){
var inst_57860 = (state_57884[(8)]);
var state_57884__$1 = state_57884;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_57884__$1,(18),to,inst_57860);
} else {
if((state_val_57885 === (21))){
var inst_57874 = (state_57884[(2)]);
var state_57884__$1 = state_57884;
var statearr_57892_59856 = state_57884__$1;
(statearr_57892_59856[(2)] = inst_57874);

(statearr_57892_59856[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (13))){
var inst_57876 = (state_57884[(2)]);
var state_57884__$1 = (function (){var statearr_57893 = state_57884;
(statearr_57893[(9)] = inst_57876);

return statearr_57893;
})();
var statearr_57894_59857 = state_57884__$1;
(statearr_57894_59857[(2)] = null);

(statearr_57894_59857[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (6))){
var inst_57846 = (state_57884[(7)]);
var state_57884__$1 = state_57884;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_57884__$1,(11),inst_57846);
} else {
if((state_val_57885 === (17))){
var inst_57869 = (state_57884[(2)]);
var state_57884__$1 = state_57884;
if(cljs.core.truth_(inst_57869)){
var statearr_57895_59859 = state_57884__$1;
(statearr_57895_59859[(1)] = (19));

} else {
var statearr_57896_59860 = state_57884__$1;
(statearr_57896_59860[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (3))){
var inst_57882 = (state_57884[(2)]);
var state_57884__$1 = state_57884;
return cljs.core.async.impl.ioc_helpers.return_chan(state_57884__$1,inst_57882);
} else {
if((state_val_57885 === (12))){
var inst_57856 = (state_57884[(10)]);
var state_57884__$1 = state_57884;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_57884__$1,(14),inst_57856);
} else {
if((state_val_57885 === (2))){
var state_57884__$1 = state_57884;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_57884__$1,(4),results);
} else {
if((state_val_57885 === (19))){
var state_57884__$1 = state_57884;
var statearr_57897_59861 = state_57884__$1;
(statearr_57897_59861[(2)] = null);

(statearr_57897_59861[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (11))){
var inst_57856 = (state_57884[(2)]);
var state_57884__$1 = (function (){var statearr_57898 = state_57884;
(statearr_57898[(10)] = inst_57856);

return statearr_57898;
})();
var statearr_57899_59862 = state_57884__$1;
(statearr_57899_59862[(2)] = null);

(statearr_57899_59862[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (9))){
var state_57884__$1 = state_57884;
var statearr_57900_59863 = state_57884__$1;
(statearr_57900_59863[(2)] = null);

(statearr_57900_59863[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (5))){
var state_57884__$1 = state_57884;
if(cljs.core.truth_(close_QMARK_)){
var statearr_57901_59864 = state_57884__$1;
(statearr_57901_59864[(1)] = (8));

} else {
var statearr_57902_59865 = state_57884__$1;
(statearr_57902_59865[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (14))){
var inst_57860 = (state_57884[(8)]);
var inst_57862 = (state_57884[(11)]);
var inst_57860__$1 = (state_57884[(2)]);
var inst_57861 = (inst_57860__$1 == null);
var inst_57862__$1 = cljs.core.not(inst_57861);
var state_57884__$1 = (function (){var statearr_57903 = state_57884;
(statearr_57903[(8)] = inst_57860__$1);

(statearr_57903[(11)] = inst_57862__$1);

return statearr_57903;
})();
if(inst_57862__$1){
var statearr_57904_59867 = state_57884__$1;
(statearr_57904_59867[(1)] = (15));

} else {
var statearr_57905_59869 = state_57884__$1;
(statearr_57905_59869[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (16))){
var inst_57862 = (state_57884[(11)]);
var state_57884__$1 = state_57884;
var statearr_57907_59870 = state_57884__$1;
(statearr_57907_59870[(2)] = inst_57862);

(statearr_57907_59870[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (10))){
var inst_57853 = (state_57884[(2)]);
var state_57884__$1 = state_57884;
var statearr_57909_59871 = state_57884__$1;
(statearr_57909_59871[(2)] = inst_57853);

(statearr_57909_59871[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (18))){
var inst_57865 = (state_57884[(2)]);
var state_57884__$1 = state_57884;
var statearr_57910_59872 = state_57884__$1;
(statearr_57910_59872[(2)] = inst_57865);

(statearr_57910_59872[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57885 === (8))){
var inst_57850 = cljs.core.async.close_BANG_(to);
var state_57884__$1 = state_57884;
var statearr_57911_59873 = state_57884__$1;
(statearr_57911_59873[(2)] = inst_57850);

(statearr_57911_59873[(1)] = (10));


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
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0 = (function (){
var statearr_57914 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_57914[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__);

(statearr_57914[(1)] = (1));

return statearr_57914;
});
var cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1 = (function (state_57884){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_57884);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e57915){var ex__56919__auto__ = e57915;
var statearr_57916_59874 = state_57884;
(statearr_57916_59874[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_57884[(4)]))){
var statearr_57917_59875 = state_57884;
(statearr_57917_59875[(1)] = cljs.core.first((state_57884[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59876 = state_57884;
state_57884 = G__59876;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__ = function(state_57884){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1.call(this,state_57884);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__56916__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_57920 = f__57435__auto__();
(statearr_57920[(6)] = c__57434__auto__);

return statearr_57920;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));

return c__57434__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__57924 = arguments.length;
switch (G__57924) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__57926 = arguments.length;
switch (G__57926) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__57930 = arguments.length;
switch (G__57930) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__57434__auto___59882 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_57961){
var state_val_57962 = (state_57961[(1)]);
if((state_val_57962 === (7))){
var inst_57956 = (state_57961[(2)]);
var state_57961__$1 = state_57961;
var statearr_57964_59883 = state_57961__$1;
(statearr_57964_59883[(2)] = inst_57956);

(statearr_57964_59883[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (1))){
var state_57961__$1 = state_57961;
var statearr_57965_59884 = state_57961__$1;
(statearr_57965_59884[(2)] = null);

(statearr_57965_59884[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (4))){
var inst_57935 = (state_57961[(7)]);
var inst_57935__$1 = (state_57961[(2)]);
var inst_57936 = (inst_57935__$1 == null);
var state_57961__$1 = (function (){var statearr_57966 = state_57961;
(statearr_57966[(7)] = inst_57935__$1);

return statearr_57966;
})();
if(cljs.core.truth_(inst_57936)){
var statearr_57967_59887 = state_57961__$1;
(statearr_57967_59887[(1)] = (5));

} else {
var statearr_57968_59888 = state_57961__$1;
(statearr_57968_59888[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (13))){
var state_57961__$1 = state_57961;
var statearr_57969_59889 = state_57961__$1;
(statearr_57969_59889[(2)] = null);

(statearr_57969_59889[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (6))){
var inst_57935 = (state_57961[(7)]);
var inst_57943 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_57935) : p.call(null,inst_57935));
var state_57961__$1 = state_57961;
if(cljs.core.truth_(inst_57943)){
var statearr_57970_59891 = state_57961__$1;
(statearr_57970_59891[(1)] = (9));

} else {
var statearr_57971_59893 = state_57961__$1;
(statearr_57971_59893[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (3))){
var inst_57959 = (state_57961[(2)]);
var state_57961__$1 = state_57961;
return cljs.core.async.impl.ioc_helpers.return_chan(state_57961__$1,inst_57959);
} else {
if((state_val_57962 === (12))){
var state_57961__$1 = state_57961;
var statearr_57972_59894 = state_57961__$1;
(statearr_57972_59894[(2)] = null);

(statearr_57972_59894[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (2))){
var state_57961__$1 = state_57961;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_57961__$1,(4),ch);
} else {
if((state_val_57962 === (11))){
var inst_57935 = (state_57961[(7)]);
var inst_57947 = (state_57961[(2)]);
var state_57961__$1 = state_57961;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_57961__$1,(8),inst_57947,inst_57935);
} else {
if((state_val_57962 === (9))){
var state_57961__$1 = state_57961;
var statearr_57973_59897 = state_57961__$1;
(statearr_57973_59897[(2)] = tc);

(statearr_57973_59897[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (5))){
var inst_57938 = cljs.core.async.close_BANG_(tc);
var inst_57940 = cljs.core.async.close_BANG_(fc);
var state_57961__$1 = (function (){var statearr_57974 = state_57961;
(statearr_57974[(8)] = inst_57938);

return statearr_57974;
})();
var statearr_57975_59899 = state_57961__$1;
(statearr_57975_59899[(2)] = inst_57940);

(statearr_57975_59899[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (14))){
var inst_57954 = (state_57961[(2)]);
var state_57961__$1 = state_57961;
var statearr_57976_59901 = state_57961__$1;
(statearr_57976_59901[(2)] = inst_57954);

(statearr_57976_59901[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (10))){
var state_57961__$1 = state_57961;
var statearr_57977_59902 = state_57961__$1;
(statearr_57977_59902[(2)] = fc);

(statearr_57977_59902[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_57962 === (8))){
var inst_57949 = (state_57961[(2)]);
var state_57961__$1 = state_57961;
if(cljs.core.truth_(inst_57949)){
var statearr_57978_59903 = state_57961__$1;
(statearr_57978_59903[(1)] = (12));

} else {
var statearr_57979_59904 = state_57961__$1;
(statearr_57979_59904[(1)] = (13));

}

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
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_57982 = [null,null,null,null,null,null,null,null,null];
(statearr_57982[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_57982[(1)] = (1));

return statearr_57982;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_57961){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_57961);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e57983){var ex__56919__auto__ = e57983;
var statearr_57984_59905 = state_57961;
(statearr_57984_59905[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_57961[(4)]))){
var statearr_57986_59906 = state_57961;
(statearr_57986_59906[(1)] = cljs.core.first((state_57961[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59907 = state_57961;
state_57961 = G__59907;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_57961){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_57961);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_57989 = f__57435__auto__();
(statearr_57989[(6)] = c__57434__auto___59882);

return statearr_57989;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__57434__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_58014){
var state_val_58015 = (state_58014[(1)]);
if((state_val_58015 === (7))){
var inst_58010 = (state_58014[(2)]);
var state_58014__$1 = state_58014;
var statearr_58016_59911 = state_58014__$1;
(statearr_58016_59911[(2)] = inst_58010);

(statearr_58016_59911[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58015 === (1))){
var inst_57993 = init;
var inst_57994 = inst_57993;
var state_58014__$1 = (function (){var statearr_58017 = state_58014;
(statearr_58017[(7)] = inst_57994);

return statearr_58017;
})();
var statearr_58018_59913 = state_58014__$1;
(statearr_58018_59913[(2)] = null);

(statearr_58018_59913[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58015 === (4))){
var inst_57997 = (state_58014[(8)]);
var inst_57997__$1 = (state_58014[(2)]);
var inst_57998 = (inst_57997__$1 == null);
var state_58014__$1 = (function (){var statearr_58020 = state_58014;
(statearr_58020[(8)] = inst_57997__$1);

return statearr_58020;
})();
if(cljs.core.truth_(inst_57998)){
var statearr_58021_59914 = state_58014__$1;
(statearr_58021_59914[(1)] = (5));

} else {
var statearr_58022_59915 = state_58014__$1;
(statearr_58022_59915[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58015 === (6))){
var inst_57994 = (state_58014[(7)]);
var inst_57997 = (state_58014[(8)]);
var inst_58001 = (state_58014[(9)]);
var inst_58001__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_57994,inst_57997) : f.call(null,inst_57994,inst_57997));
var inst_58002 = cljs.core.reduced_QMARK_(inst_58001__$1);
var state_58014__$1 = (function (){var statearr_58025 = state_58014;
(statearr_58025[(9)] = inst_58001__$1);

return statearr_58025;
})();
if(inst_58002){
var statearr_58026_59917 = state_58014__$1;
(statearr_58026_59917[(1)] = (8));

} else {
var statearr_58027_59918 = state_58014__$1;
(statearr_58027_59918[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58015 === (3))){
var inst_58012 = (state_58014[(2)]);
var state_58014__$1 = state_58014;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58014__$1,inst_58012);
} else {
if((state_val_58015 === (2))){
var state_58014__$1 = state_58014;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58014__$1,(4),ch);
} else {
if((state_val_58015 === (9))){
var inst_58001 = (state_58014[(9)]);
var inst_57994 = inst_58001;
var state_58014__$1 = (function (){var statearr_58029 = state_58014;
(statearr_58029[(7)] = inst_57994);

return statearr_58029;
})();
var statearr_58030_59920 = state_58014__$1;
(statearr_58030_59920[(2)] = null);

(statearr_58030_59920[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58015 === (5))){
var inst_57994 = (state_58014[(7)]);
var state_58014__$1 = state_58014;
var statearr_58031_59923 = state_58014__$1;
(statearr_58031_59923[(2)] = inst_57994);

(statearr_58031_59923[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58015 === (10))){
var inst_58008 = (state_58014[(2)]);
var state_58014__$1 = state_58014;
var statearr_58032_59924 = state_58014__$1;
(statearr_58032_59924[(2)] = inst_58008);

(statearr_58032_59924[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58015 === (8))){
var inst_58001 = (state_58014[(9)]);
var inst_58004 = cljs.core.deref(inst_58001);
var state_58014__$1 = state_58014;
var statearr_58034_59930 = state_58014__$1;
(statearr_58034_59930[(2)] = inst_58004);

(statearr_58034_59930[(1)] = (10));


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
var cljs$core$async$reduce_$_state_machine__56916__auto__ = null;
var cljs$core$async$reduce_$_state_machine__56916__auto____0 = (function (){
var statearr_58036 = [null,null,null,null,null,null,null,null,null,null];
(statearr_58036[(0)] = cljs$core$async$reduce_$_state_machine__56916__auto__);

(statearr_58036[(1)] = (1));

return statearr_58036;
});
var cljs$core$async$reduce_$_state_machine__56916__auto____1 = (function (state_58014){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_58014);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e58037){var ex__56919__auto__ = e58037;
var statearr_58038_59934 = state_58014;
(statearr_58038_59934[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_58014[(4)]))){
var statearr_58039_59938 = state_58014;
(statearr_58039_59938[(1)] = cljs.core.first((state_58014[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59940 = state_58014;
state_58014 = G__59940;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__56916__auto__ = function(state_58014){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__56916__auto____1.call(this,state_58014);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__56916__auto____0;
cljs$core$async$reduce_$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__56916__auto____1;
return cljs$core$async$reduce_$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_58041 = f__57435__auto__();
(statearr_58041[(6)] = c__57434__auto__);

return statearr_58041;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));

return c__57434__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__57434__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_58049){
var state_val_58050 = (state_58049[(1)]);
if((state_val_58050 === (1))){
var inst_58042 = cljs.core.async.reduce(f__$1,init,ch);
var state_58049__$1 = state_58049;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58049__$1,(2),inst_58042);
} else {
if((state_val_58050 === (2))){
var inst_58045 = (state_58049[(2)]);
var inst_58047 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_58045) : f__$1.call(null,inst_58045));
var state_58049__$1 = state_58049;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58049__$1,inst_58047);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__56916__auto__ = null;
var cljs$core$async$transduce_$_state_machine__56916__auto____0 = (function (){
var statearr_58052 = [null,null,null,null,null,null,null];
(statearr_58052[(0)] = cljs$core$async$transduce_$_state_machine__56916__auto__);

(statearr_58052[(1)] = (1));

return statearr_58052;
});
var cljs$core$async$transduce_$_state_machine__56916__auto____1 = (function (state_58049){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_58049);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e58053){var ex__56919__auto__ = e58053;
var statearr_58054_59942 = state_58049;
(statearr_58054_59942[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_58049[(4)]))){
var statearr_58056_59943 = state_58049;
(statearr_58056_59943[(1)] = cljs.core.first((state_58049[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59944 = state_58049;
state_58049 = G__59944;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__56916__auto__ = function(state_58049){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__56916__auto____1.call(this,state_58049);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__56916__auto____0;
cljs$core$async$transduce_$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__56916__auto____1;
return cljs$core$async$transduce_$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_58059 = f__57435__auto__();
(statearr_58059[(6)] = c__57434__auto__);

return statearr_58059;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));

return c__57434__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__58063 = arguments.length;
switch (G__58063) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__57434__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_58089){
var state_val_58090 = (state_58089[(1)]);
if((state_val_58090 === (7))){
var inst_58071 = (state_58089[(2)]);
var state_58089__$1 = state_58089;
var statearr_58091_59950 = state_58089__$1;
(statearr_58091_59950[(2)] = inst_58071);

(statearr_58091_59950[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (1))){
var inst_58065 = cljs.core.seq(coll);
var inst_58066 = inst_58065;
var state_58089__$1 = (function (){var statearr_58093 = state_58089;
(statearr_58093[(7)] = inst_58066);

return statearr_58093;
})();
var statearr_58094_59951 = state_58089__$1;
(statearr_58094_59951[(2)] = null);

(statearr_58094_59951[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (4))){
var inst_58066 = (state_58089[(7)]);
var inst_58069 = cljs.core.first(inst_58066);
var state_58089__$1 = state_58089;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58089__$1,(7),ch,inst_58069);
} else {
if((state_val_58090 === (13))){
var inst_58083 = (state_58089[(2)]);
var state_58089__$1 = state_58089;
var statearr_58095_59952 = state_58089__$1;
(statearr_58095_59952[(2)] = inst_58083);

(statearr_58095_59952[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (6))){
var inst_58074 = (state_58089[(2)]);
var state_58089__$1 = state_58089;
if(cljs.core.truth_(inst_58074)){
var statearr_58096_59953 = state_58089__$1;
(statearr_58096_59953[(1)] = (8));

} else {
var statearr_58097_59954 = state_58089__$1;
(statearr_58097_59954[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (3))){
var inst_58087 = (state_58089[(2)]);
var state_58089__$1 = state_58089;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58089__$1,inst_58087);
} else {
if((state_val_58090 === (12))){
var state_58089__$1 = state_58089;
var statearr_58098_59957 = state_58089__$1;
(statearr_58098_59957[(2)] = null);

(statearr_58098_59957[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (2))){
var inst_58066 = (state_58089[(7)]);
var state_58089__$1 = state_58089;
if(cljs.core.truth_(inst_58066)){
var statearr_58099_59960 = state_58089__$1;
(statearr_58099_59960[(1)] = (4));

} else {
var statearr_58100_59961 = state_58089__$1;
(statearr_58100_59961[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (11))){
var inst_58080 = cljs.core.async.close_BANG_(ch);
var state_58089__$1 = state_58089;
var statearr_58101_59962 = state_58089__$1;
(statearr_58101_59962[(2)] = inst_58080);

(statearr_58101_59962[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (9))){
var state_58089__$1 = state_58089;
if(cljs.core.truth_(close_QMARK_)){
var statearr_58102_59963 = state_58089__$1;
(statearr_58102_59963[(1)] = (11));

} else {
var statearr_58103_59964 = state_58089__$1;
(statearr_58103_59964[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (5))){
var inst_58066 = (state_58089[(7)]);
var state_58089__$1 = state_58089;
var statearr_58104_59966 = state_58089__$1;
(statearr_58104_59966[(2)] = inst_58066);

(statearr_58104_59966[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (10))){
var inst_58085 = (state_58089[(2)]);
var state_58089__$1 = state_58089;
var statearr_58105_59968 = state_58089__$1;
(statearr_58105_59968[(2)] = inst_58085);

(statearr_58105_59968[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58090 === (8))){
var inst_58066 = (state_58089[(7)]);
var inst_58076 = cljs.core.next(inst_58066);
var inst_58066__$1 = inst_58076;
var state_58089__$1 = (function (){var statearr_58106 = state_58089;
(statearr_58106[(7)] = inst_58066__$1);

return statearr_58106;
})();
var statearr_58107_59969 = state_58089__$1;
(statearr_58107_59969[(2)] = null);

(statearr_58107_59969[(1)] = (2));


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
}
}
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_58109 = [null,null,null,null,null,null,null,null];
(statearr_58109[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_58109[(1)] = (1));

return statearr_58109;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_58089){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_58089);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e58110){var ex__56919__auto__ = e58110;
var statearr_58111_59970 = state_58089;
(statearr_58111_59970[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_58089[(4)]))){
var statearr_58112_59971 = state_58089;
(statearr_58112_59971[(1)] = cljs.core.first((state_58089[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__59975 = state_58089;
state_58089 = G__59975;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_58089){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_58089);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_58113 = f__57435__auto__();
(statearr_58113[(6)] = c__57434__auto__);

return statearr_58113;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));

return c__57434__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__58122 = arguments.length;
switch (G__58122) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_59979 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_59979(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_59981 = (function (m,ch,close_QMARK_){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5520__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5518__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5518__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_59981(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_59983 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_59983(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_59985 = (function (m){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5520__auto__.call(null,m));
} else {
var m__5518__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5518__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_59985(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58123 = (function (ch,cs,meta58124){
this.ch = ch;
this.cs = cs;
this.meta58124 = meta58124;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58123.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58125,meta58124__$1){
var self__ = this;
var _58125__$1 = this;
return (new cljs.core.async.t_cljs$core$async58123(self__.ch,self__.cs,meta58124__$1));
}));

(cljs.core.async.t_cljs$core$async58123.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58125){
var self__ = this;
var _58125__$1 = this;
return self__.meta58124;
}));

(cljs.core.async.t_cljs$core$async58123.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58123.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async58123.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58123.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async58123.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async58123.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async58123.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta58124","meta58124",2129217209,null)], null);
}));

(cljs.core.async.t_cljs$core$async58123.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58123.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58123");

(cljs.core.async.t_cljs$core$async58123.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58123");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58123.
 */
cljs.core.async.__GT_t_cljs$core$async58123 = (function cljs$core$async$__GT_t_cljs$core$async58123(ch,cs,meta58124){
return (new cljs.core.async.t_cljs$core$async58123(ch,cs,meta58124));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async58123(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__57434__auto___59989 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_58265){
var state_val_58267 = (state_58265[(1)]);
if((state_val_58267 === (7))){
var inst_58255 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58273_59990 = state_58265__$1;
(statearr_58273_59990[(2)] = inst_58255);

(statearr_58273_59990[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (20))){
var inst_58159 = (state_58265[(7)]);
var inst_58171 = cljs.core.first(inst_58159);
var inst_58172 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58171,(0),null);
var inst_58173 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58171,(1),null);
var state_58265__$1 = (function (){var statearr_58276 = state_58265;
(statearr_58276[(8)] = inst_58172);

return statearr_58276;
})();
if(cljs.core.truth_(inst_58173)){
var statearr_58277_59992 = state_58265__$1;
(statearr_58277_59992[(1)] = (22));

} else {
var statearr_58278_59993 = state_58265__$1;
(statearr_58278_59993[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (27))){
var inst_58201 = (state_58265[(9)]);
var inst_58203 = (state_58265[(10)]);
var inst_58208 = (state_58265[(11)]);
var inst_58128 = (state_58265[(12)]);
var inst_58208__$1 = cljs.core._nth(inst_58201,inst_58203);
var inst_58209 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_58208__$1,inst_58128,done);
var state_58265__$1 = (function (){var statearr_58285 = state_58265;
(statearr_58285[(11)] = inst_58208__$1);

return statearr_58285;
})();
if(cljs.core.truth_(inst_58209)){
var statearr_58287_59994 = state_58265__$1;
(statearr_58287_59994[(1)] = (30));

} else {
var statearr_58289_59995 = state_58265__$1;
(statearr_58289_59995[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (1))){
var state_58265__$1 = state_58265;
var statearr_58290_59996 = state_58265__$1;
(statearr_58290_59996[(2)] = null);

(statearr_58290_59996[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (24))){
var inst_58159 = (state_58265[(7)]);
var inst_58178 = (state_58265[(2)]);
var inst_58179 = cljs.core.next(inst_58159);
var inst_58137 = inst_58179;
var inst_58138 = null;
var inst_58139 = (0);
var inst_58140 = (0);
var state_58265__$1 = (function (){var statearr_58291 = state_58265;
(statearr_58291[(13)] = inst_58178);

(statearr_58291[(14)] = inst_58137);

(statearr_58291[(15)] = inst_58138);

(statearr_58291[(16)] = inst_58139);

(statearr_58291[(17)] = inst_58140);

return statearr_58291;
})();
var statearr_58292_59997 = state_58265__$1;
(statearr_58292_59997[(2)] = null);

(statearr_58292_59997[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (39))){
var state_58265__$1 = state_58265;
var statearr_58297_59998 = state_58265__$1;
(statearr_58297_59998[(2)] = null);

(statearr_58297_59998[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (4))){
var inst_58128 = (state_58265[(12)]);
var inst_58128__$1 = (state_58265[(2)]);
var inst_58129 = (inst_58128__$1 == null);
var state_58265__$1 = (function (){var statearr_58298 = state_58265;
(statearr_58298[(12)] = inst_58128__$1);

return statearr_58298;
})();
if(cljs.core.truth_(inst_58129)){
var statearr_58299_59999 = state_58265__$1;
(statearr_58299_59999[(1)] = (5));

} else {
var statearr_58300_60000 = state_58265__$1;
(statearr_58300_60000[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (15))){
var inst_58140 = (state_58265[(17)]);
var inst_58137 = (state_58265[(14)]);
var inst_58138 = (state_58265[(15)]);
var inst_58139 = (state_58265[(16)]);
var inst_58155 = (state_58265[(2)]);
var inst_58156 = (inst_58140 + (1));
var tmp58294 = inst_58139;
var tmp58295 = inst_58138;
var tmp58296 = inst_58137;
var inst_58137__$1 = tmp58296;
var inst_58138__$1 = tmp58295;
var inst_58139__$1 = tmp58294;
var inst_58140__$1 = inst_58156;
var state_58265__$1 = (function (){var statearr_58303 = state_58265;
(statearr_58303[(18)] = inst_58155);

(statearr_58303[(14)] = inst_58137__$1);

(statearr_58303[(15)] = inst_58138__$1);

(statearr_58303[(16)] = inst_58139__$1);

(statearr_58303[(17)] = inst_58140__$1);

return statearr_58303;
})();
var statearr_58304_60002 = state_58265__$1;
(statearr_58304_60002[(2)] = null);

(statearr_58304_60002[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (21))){
var inst_58182 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58309_60003 = state_58265__$1;
(statearr_58309_60003[(2)] = inst_58182);

(statearr_58309_60003[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (31))){
var inst_58208 = (state_58265[(11)]);
var inst_58212 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_58208);
var state_58265__$1 = state_58265;
var statearr_58311_60004 = state_58265__$1;
(statearr_58311_60004[(2)] = inst_58212);

(statearr_58311_60004[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (32))){
var inst_58203 = (state_58265[(10)]);
var inst_58200 = (state_58265[(19)]);
var inst_58201 = (state_58265[(9)]);
var inst_58202 = (state_58265[(20)]);
var inst_58214 = (state_58265[(2)]);
var inst_58215 = (inst_58203 + (1));
var tmp58306 = inst_58201;
var tmp58307 = inst_58202;
var tmp58308 = inst_58200;
var inst_58200__$1 = tmp58308;
var inst_58201__$1 = tmp58306;
var inst_58202__$1 = tmp58307;
var inst_58203__$1 = inst_58215;
var state_58265__$1 = (function (){var statearr_58314 = state_58265;
(statearr_58314[(21)] = inst_58214);

(statearr_58314[(19)] = inst_58200__$1);

(statearr_58314[(9)] = inst_58201__$1);

(statearr_58314[(20)] = inst_58202__$1);

(statearr_58314[(10)] = inst_58203__$1);

return statearr_58314;
})();
var statearr_58316_60006 = state_58265__$1;
(statearr_58316_60006[(2)] = null);

(statearr_58316_60006[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (40))){
var inst_58227 = (state_58265[(22)]);
var inst_58231 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_58227);
var state_58265__$1 = state_58265;
var statearr_58317_60007 = state_58265__$1;
(statearr_58317_60007[(2)] = inst_58231);

(statearr_58317_60007[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (33))){
var inst_58218 = (state_58265[(23)]);
var inst_58220 = cljs.core.chunked_seq_QMARK_(inst_58218);
var state_58265__$1 = state_58265;
if(inst_58220){
var statearr_58319_60009 = state_58265__$1;
(statearr_58319_60009[(1)] = (36));

} else {
var statearr_58320_60010 = state_58265__$1;
(statearr_58320_60010[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (13))){
var inst_58149 = (state_58265[(24)]);
var inst_58152 = cljs.core.async.close_BANG_(inst_58149);
var state_58265__$1 = state_58265;
var statearr_58321_60011 = state_58265__$1;
(statearr_58321_60011[(2)] = inst_58152);

(statearr_58321_60011[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (22))){
var inst_58172 = (state_58265[(8)]);
var inst_58175 = cljs.core.async.close_BANG_(inst_58172);
var state_58265__$1 = state_58265;
var statearr_58325_60012 = state_58265__$1;
(statearr_58325_60012[(2)] = inst_58175);

(statearr_58325_60012[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (36))){
var inst_58218 = (state_58265[(23)]);
var inst_58222 = cljs.core.chunk_first(inst_58218);
var inst_58223 = cljs.core.chunk_rest(inst_58218);
var inst_58224 = cljs.core.count(inst_58222);
var inst_58200 = inst_58223;
var inst_58201 = inst_58222;
var inst_58202 = inst_58224;
var inst_58203 = (0);
var state_58265__$1 = (function (){var statearr_58327 = state_58265;
(statearr_58327[(19)] = inst_58200);

(statearr_58327[(9)] = inst_58201);

(statearr_58327[(20)] = inst_58202);

(statearr_58327[(10)] = inst_58203);

return statearr_58327;
})();
var statearr_58328_60015 = state_58265__$1;
(statearr_58328_60015[(2)] = null);

(statearr_58328_60015[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (41))){
var inst_58218 = (state_58265[(23)]);
var inst_58233 = (state_58265[(2)]);
var inst_58234 = cljs.core.next(inst_58218);
var inst_58200 = inst_58234;
var inst_58201 = null;
var inst_58202 = (0);
var inst_58203 = (0);
var state_58265__$1 = (function (){var statearr_58329 = state_58265;
(statearr_58329[(25)] = inst_58233);

(statearr_58329[(19)] = inst_58200);

(statearr_58329[(9)] = inst_58201);

(statearr_58329[(20)] = inst_58202);

(statearr_58329[(10)] = inst_58203);

return statearr_58329;
})();
var statearr_58330_60017 = state_58265__$1;
(statearr_58330_60017[(2)] = null);

(statearr_58330_60017[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (43))){
var state_58265__$1 = state_58265;
var statearr_58334_60018 = state_58265__$1;
(statearr_58334_60018[(2)] = null);

(statearr_58334_60018[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (29))){
var inst_58242 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58335_60019 = state_58265__$1;
(statearr_58335_60019[(2)] = inst_58242);

(statearr_58335_60019[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (44))){
var inst_58252 = (state_58265[(2)]);
var state_58265__$1 = (function (){var statearr_58336 = state_58265;
(statearr_58336[(26)] = inst_58252);

return statearr_58336;
})();
var statearr_58338_60021 = state_58265__$1;
(statearr_58338_60021[(2)] = null);

(statearr_58338_60021[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (6))){
var inst_58192 = (state_58265[(27)]);
var inst_58191 = cljs.core.deref(cs);
var inst_58192__$1 = cljs.core.keys(inst_58191);
var inst_58193 = cljs.core.count(inst_58192__$1);
var inst_58194 = cljs.core.reset_BANG_(dctr,inst_58193);
var inst_58199 = cljs.core.seq(inst_58192__$1);
var inst_58200 = inst_58199;
var inst_58201 = null;
var inst_58202 = (0);
var inst_58203 = (0);
var state_58265__$1 = (function (){var statearr_58339 = state_58265;
(statearr_58339[(27)] = inst_58192__$1);

(statearr_58339[(28)] = inst_58194);

(statearr_58339[(19)] = inst_58200);

(statearr_58339[(9)] = inst_58201);

(statearr_58339[(20)] = inst_58202);

(statearr_58339[(10)] = inst_58203);

return statearr_58339;
})();
var statearr_58342_60022 = state_58265__$1;
(statearr_58342_60022[(2)] = null);

(statearr_58342_60022[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (28))){
var inst_58200 = (state_58265[(19)]);
var inst_58218 = (state_58265[(23)]);
var inst_58218__$1 = cljs.core.seq(inst_58200);
var state_58265__$1 = (function (){var statearr_58344 = state_58265;
(statearr_58344[(23)] = inst_58218__$1);

return statearr_58344;
})();
if(inst_58218__$1){
var statearr_58345_60023 = state_58265__$1;
(statearr_58345_60023[(1)] = (33));

} else {
var statearr_58346_60024 = state_58265__$1;
(statearr_58346_60024[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (25))){
var inst_58203 = (state_58265[(10)]);
var inst_58202 = (state_58265[(20)]);
var inst_58205 = (inst_58203 < inst_58202);
var inst_58206 = inst_58205;
var state_58265__$1 = state_58265;
if(cljs.core.truth_(inst_58206)){
var statearr_58348_60027 = state_58265__$1;
(statearr_58348_60027[(1)] = (27));

} else {
var statearr_58349_60031 = state_58265__$1;
(statearr_58349_60031[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (34))){
var state_58265__$1 = state_58265;
var statearr_58352_60032 = state_58265__$1;
(statearr_58352_60032[(2)] = null);

(statearr_58352_60032[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (17))){
var state_58265__$1 = state_58265;
var statearr_58354_60033 = state_58265__$1;
(statearr_58354_60033[(2)] = null);

(statearr_58354_60033[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (3))){
var inst_58257 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58265__$1,inst_58257);
} else {
if((state_val_58267 === (12))){
var inst_58187 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58356_60035 = state_58265__$1;
(statearr_58356_60035[(2)] = inst_58187);

(statearr_58356_60035[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (2))){
var state_58265__$1 = state_58265;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58265__$1,(4),ch);
} else {
if((state_val_58267 === (23))){
var state_58265__$1 = state_58265;
var statearr_58358_60036 = state_58265__$1;
(statearr_58358_60036[(2)] = null);

(statearr_58358_60036[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (35))){
var inst_58240 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58360_60037 = state_58265__$1;
(statearr_58360_60037[(2)] = inst_58240);

(statearr_58360_60037[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (19))){
var inst_58159 = (state_58265[(7)]);
var inst_58163 = cljs.core.chunk_first(inst_58159);
var inst_58164 = cljs.core.chunk_rest(inst_58159);
var inst_58165 = cljs.core.count(inst_58163);
var inst_58137 = inst_58164;
var inst_58138 = inst_58163;
var inst_58139 = inst_58165;
var inst_58140 = (0);
var state_58265__$1 = (function (){var statearr_58361 = state_58265;
(statearr_58361[(14)] = inst_58137);

(statearr_58361[(15)] = inst_58138);

(statearr_58361[(16)] = inst_58139);

(statearr_58361[(17)] = inst_58140);

return statearr_58361;
})();
var statearr_58362_60039 = state_58265__$1;
(statearr_58362_60039[(2)] = null);

(statearr_58362_60039[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (11))){
var inst_58137 = (state_58265[(14)]);
var inst_58159 = (state_58265[(7)]);
var inst_58159__$1 = cljs.core.seq(inst_58137);
var state_58265__$1 = (function (){var statearr_58363 = state_58265;
(statearr_58363[(7)] = inst_58159__$1);

return statearr_58363;
})();
if(inst_58159__$1){
var statearr_58364_60040 = state_58265__$1;
(statearr_58364_60040[(1)] = (16));

} else {
var statearr_58367_60041 = state_58265__$1;
(statearr_58367_60041[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (9))){
var inst_58189 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58370_60042 = state_58265__$1;
(statearr_58370_60042[(2)] = inst_58189);

(statearr_58370_60042[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (5))){
var inst_58135 = cljs.core.deref(cs);
var inst_58136 = cljs.core.seq(inst_58135);
var inst_58137 = inst_58136;
var inst_58138 = null;
var inst_58139 = (0);
var inst_58140 = (0);
var state_58265__$1 = (function (){var statearr_58372 = state_58265;
(statearr_58372[(14)] = inst_58137);

(statearr_58372[(15)] = inst_58138);

(statearr_58372[(16)] = inst_58139);

(statearr_58372[(17)] = inst_58140);

return statearr_58372;
})();
var statearr_58374_60043 = state_58265__$1;
(statearr_58374_60043[(2)] = null);

(statearr_58374_60043[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (14))){
var state_58265__$1 = state_58265;
var statearr_58376_60044 = state_58265__$1;
(statearr_58376_60044[(2)] = null);

(statearr_58376_60044[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (45))){
var inst_58249 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58378_60045 = state_58265__$1;
(statearr_58378_60045[(2)] = inst_58249);

(statearr_58378_60045[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (26))){
var inst_58192 = (state_58265[(27)]);
var inst_58244 = (state_58265[(2)]);
var inst_58245 = cljs.core.seq(inst_58192);
var state_58265__$1 = (function (){var statearr_58379 = state_58265;
(statearr_58379[(29)] = inst_58244);

return statearr_58379;
})();
if(inst_58245){
var statearr_58380_60046 = state_58265__$1;
(statearr_58380_60046[(1)] = (42));

} else {
var statearr_58381_60047 = state_58265__$1;
(statearr_58381_60047[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (16))){
var inst_58159 = (state_58265[(7)]);
var inst_58161 = cljs.core.chunked_seq_QMARK_(inst_58159);
var state_58265__$1 = state_58265;
if(inst_58161){
var statearr_58382_60048 = state_58265__$1;
(statearr_58382_60048[(1)] = (19));

} else {
var statearr_58383_60049 = state_58265__$1;
(statearr_58383_60049[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (38))){
var inst_58237 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58384_60050 = state_58265__$1;
(statearr_58384_60050[(2)] = inst_58237);

(statearr_58384_60050[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (30))){
var state_58265__$1 = state_58265;
var statearr_58385_60051 = state_58265__$1;
(statearr_58385_60051[(2)] = null);

(statearr_58385_60051[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (10))){
var inst_58138 = (state_58265[(15)]);
var inst_58140 = (state_58265[(17)]);
var inst_58148 = cljs.core._nth(inst_58138,inst_58140);
var inst_58149 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58148,(0),null);
var inst_58150 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58148,(1),null);
var state_58265__$1 = (function (){var statearr_58390 = state_58265;
(statearr_58390[(24)] = inst_58149);

return statearr_58390;
})();
if(cljs.core.truth_(inst_58150)){
var statearr_58391_60054 = state_58265__$1;
(statearr_58391_60054[(1)] = (13));

} else {
var statearr_58392_60058 = state_58265__$1;
(statearr_58392_60058[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (18))){
var inst_58185 = (state_58265[(2)]);
var state_58265__$1 = state_58265;
var statearr_58393_60060 = state_58265__$1;
(statearr_58393_60060[(2)] = inst_58185);

(statearr_58393_60060[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (42))){
var state_58265__$1 = state_58265;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58265__$1,(45),dchan);
} else {
if((state_val_58267 === (37))){
var inst_58218 = (state_58265[(23)]);
var inst_58227 = (state_58265[(22)]);
var inst_58128 = (state_58265[(12)]);
var inst_58227__$1 = cljs.core.first(inst_58218);
var inst_58228 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_58227__$1,inst_58128,done);
var state_58265__$1 = (function (){var statearr_58398 = state_58265;
(statearr_58398[(22)] = inst_58227__$1);

return statearr_58398;
})();
if(cljs.core.truth_(inst_58228)){
var statearr_58399_60062 = state_58265__$1;
(statearr_58399_60062[(1)] = (39));

} else {
var statearr_58401_60063 = state_58265__$1;
(statearr_58401_60063[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58267 === (8))){
var inst_58140 = (state_58265[(17)]);
var inst_58139 = (state_58265[(16)]);
var inst_58142 = (inst_58140 < inst_58139);
var inst_58143 = inst_58142;
var state_58265__$1 = state_58265;
if(cljs.core.truth_(inst_58143)){
var statearr_58402_60064 = state_58265__$1;
(statearr_58402_60064[(1)] = (10));

} else {
var statearr_58403_60065 = state_58265__$1;
(statearr_58403_60065[(1)] = (11));

}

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
});
return (function() {
var cljs$core$async$mult_$_state_machine__56916__auto__ = null;
var cljs$core$async$mult_$_state_machine__56916__auto____0 = (function (){
var statearr_58404 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58404[(0)] = cljs$core$async$mult_$_state_machine__56916__auto__);

(statearr_58404[(1)] = (1));

return statearr_58404;
});
var cljs$core$async$mult_$_state_machine__56916__auto____1 = (function (state_58265){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_58265);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e58406){var ex__56919__auto__ = e58406;
var statearr_58408_60066 = state_58265;
(statearr_58408_60066[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_58265[(4)]))){
var statearr_58409_60067 = state_58265;
(statearr_58409_60067[(1)] = cljs.core.first((state_58265[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60068 = state_58265;
state_58265 = G__60068;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__56916__auto__ = function(state_58265){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__56916__auto____1.call(this,state_58265);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__56916__auto____0;
cljs$core$async$mult_$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__56916__auto____1;
return cljs$core$async$mult_$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_58411 = f__57435__auto__();
(statearr_58411[(6)] = c__57434__auto___59989);

return statearr_58411;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__58415 = arguments.length;
switch (G__58415) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_60071 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_60071(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_60073 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_60073(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_60074 = (function (m){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5520__auto__.call(null,m));
} else {
var m__5518__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5518__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_60074(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_60075 = (function (m,state_map){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5520__auto__.call(null,m,state_map));
} else {
var m__5518__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5518__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_60075(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_60077 = (function (m,mode){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5520__auto__.call(null,m,mode));
} else {
var m__5518__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5518__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_60077(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___60078 = arguments.length;
var i__5898__auto___60079 = (0);
while(true){
if((i__5898__auto___60079 < len__5897__auto___60078)){
args__5903__auto__.push((arguments[i__5898__auto___60079]));

var G__60080 = (i__5898__auto___60079 + (1));
i__5898__auto___60079 = G__60080;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__58446){
var map__58447 = p__58446;
var map__58447__$1 = cljs.core.__destructure_map(map__58447);
var opts = map__58447__$1;
var statearr_58449_60081 = state;
(statearr_58449_60081[(1)] = cont_block);


var temp__5825__auto__ = cljs.core.async.do_alts((function (val){
var statearr_58451_60083 = state;
(statearr_58451_60083[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5825__auto__)){
var cb = temp__5825__auto__;
var statearr_58456_60084 = state;
(statearr_58456_60084[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq58438){
var G__58439 = cljs.core.first(seq58438);
var seq58438__$1 = cljs.core.next(seq58438);
var G__58440 = cljs.core.first(seq58438__$1);
var seq58438__$2 = cljs.core.next(seq58438__$1);
var G__58441 = cljs.core.first(seq58438__$2);
var seq58438__$3 = cljs.core.next(seq58438__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__58439,G__58440,G__58441,seq58438__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58467 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58468){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta58468 = meta58468;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58469,meta58468__$1){
var self__ = this;
var _58469__$1 = this;
return (new cljs.core.async.t_cljs$core$async58467(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta58468__$1));
}));

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58469){
var self__ = this;
var _58469__$1 = this;
return self__.meta58468;
}));

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58467.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"mode must be one of: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)))+"\n"+"(solo-modes mode)")));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async58467.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta58468","meta58468",1638171141,null)], null);
}));

(cljs.core.async.t_cljs$core$async58467.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58467.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58467");

(cljs.core.async.t_cljs$core$async58467.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58467");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58467.
 */
cljs.core.async.__GT_t_cljs$core$async58467 = (function cljs$core$async$__GT_t_cljs$core$async58467(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58468){
return (new cljs.core.async.t_cljs$core$async58467(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta58468));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && (cljs.core.seq(solos))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async58467(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__57434__auto___60094 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_58554){
var state_val_58555 = (state_58554[(1)]);
if((state_val_58555 === (7))){
var inst_58509 = (state_58554[(2)]);
var state_58554__$1 = state_58554;
if(cljs.core.truth_(inst_58509)){
var statearr_58557_60095 = state_58554__$1;
(statearr_58557_60095[(1)] = (8));

} else {
var statearr_58558_60096 = state_58554__$1;
(statearr_58558_60096[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (20))){
var inst_58501 = (state_58554[(7)]);
var state_58554__$1 = state_58554;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58554__$1,(23),out,inst_58501);
} else {
if((state_val_58555 === (1))){
var inst_58481 = calc_state();
var inst_58483 = cljs.core.__destructure_map(inst_58481);
var inst_58484 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58483,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_58485 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58483,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_58486 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58483,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_58487 = inst_58481;
var state_58554__$1 = (function (){var statearr_58559 = state_58554;
(statearr_58559[(8)] = inst_58484);

(statearr_58559[(9)] = inst_58485);

(statearr_58559[(10)] = inst_58486);

(statearr_58559[(11)] = inst_58487);

return statearr_58559;
})();
var statearr_58560_60099 = state_58554__$1;
(statearr_58560_60099[(2)] = null);

(statearr_58560_60099[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (24))){
var inst_58490 = (state_58554[(12)]);
var inst_58487 = inst_58490;
var state_58554__$1 = (function (){var statearr_58564 = state_58554;
(statearr_58564[(11)] = inst_58487);

return statearr_58564;
})();
var statearr_58565_60100 = state_58554__$1;
(statearr_58565_60100[(2)] = null);

(statearr_58565_60100[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (4))){
var inst_58501 = (state_58554[(7)]);
var inst_58503 = (state_58554[(13)]);
var inst_58500 = (state_58554[(2)]);
var inst_58501__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58500,(0),null);
var inst_58502 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58500,(1),null);
var inst_58503__$1 = (inst_58501__$1 == null);
var state_58554__$1 = (function (){var statearr_58566 = state_58554;
(statearr_58566[(7)] = inst_58501__$1);

(statearr_58566[(14)] = inst_58502);

(statearr_58566[(13)] = inst_58503__$1);

return statearr_58566;
})();
if(cljs.core.truth_(inst_58503__$1)){
var statearr_58567_60102 = state_58554__$1;
(statearr_58567_60102[(1)] = (5));

} else {
var statearr_58568_60103 = state_58554__$1;
(statearr_58568_60103[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (15))){
var inst_58491 = (state_58554[(15)]);
var inst_58523 = (state_58554[(16)]);
var inst_58523__$1 = cljs.core.empty_QMARK_(inst_58491);
var state_58554__$1 = (function (){var statearr_58569 = state_58554;
(statearr_58569[(16)] = inst_58523__$1);

return statearr_58569;
})();
if(inst_58523__$1){
var statearr_58570_60105 = state_58554__$1;
(statearr_58570_60105[(1)] = (17));

} else {
var statearr_58571_60106 = state_58554__$1;
(statearr_58571_60106[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (21))){
var inst_58490 = (state_58554[(12)]);
var inst_58487 = inst_58490;
var state_58554__$1 = (function (){var statearr_58572 = state_58554;
(statearr_58572[(11)] = inst_58487);

return statearr_58572;
})();
var statearr_58573_60109 = state_58554__$1;
(statearr_58573_60109[(2)] = null);

(statearr_58573_60109[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (13))){
var inst_58516 = (state_58554[(2)]);
var inst_58517 = calc_state();
var inst_58487 = inst_58517;
var state_58554__$1 = (function (){var statearr_58575 = state_58554;
(statearr_58575[(17)] = inst_58516);

(statearr_58575[(11)] = inst_58487);

return statearr_58575;
})();
var statearr_58576_60111 = state_58554__$1;
(statearr_58576_60111[(2)] = null);

(statearr_58576_60111[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (22))){
var inst_58543 = (state_58554[(2)]);
var state_58554__$1 = state_58554;
var statearr_58579_60112 = state_58554__$1;
(statearr_58579_60112[(2)] = inst_58543);

(statearr_58579_60112[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (6))){
var inst_58502 = (state_58554[(14)]);
var inst_58507 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_58502,change);
var state_58554__$1 = state_58554;
var statearr_58581_60113 = state_58554__$1;
(statearr_58581_60113[(2)] = inst_58507);

(statearr_58581_60113[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (25))){
var state_58554__$1 = state_58554;
var statearr_58582_60115 = state_58554__$1;
(statearr_58582_60115[(2)] = null);

(statearr_58582_60115[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (17))){
var inst_58493 = (state_58554[(18)]);
var inst_58502 = (state_58554[(14)]);
var inst_58525 = (inst_58493.cljs$core$IFn$_invoke$arity$1 ? inst_58493.cljs$core$IFn$_invoke$arity$1(inst_58502) : inst_58493.call(null,inst_58502));
var inst_58526 = cljs.core.not(inst_58525);
var state_58554__$1 = state_58554;
var statearr_58583_60118 = state_58554__$1;
(statearr_58583_60118[(2)] = inst_58526);

(statearr_58583_60118[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (3))){
var inst_58547 = (state_58554[(2)]);
var state_58554__$1 = state_58554;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58554__$1,inst_58547);
} else {
if((state_val_58555 === (12))){
var state_58554__$1 = state_58554;
var statearr_58585_60121 = state_58554__$1;
(statearr_58585_60121[(2)] = null);

(statearr_58585_60121[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (2))){
var inst_58487 = (state_58554[(11)]);
var inst_58490 = (state_58554[(12)]);
var inst_58490__$1 = cljs.core.__destructure_map(inst_58487);
var inst_58491 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58490__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_58493 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58490__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_58495 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58490__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_58554__$1 = (function (){var statearr_58589 = state_58554;
(statearr_58589[(12)] = inst_58490__$1);

(statearr_58589[(15)] = inst_58491);

(statearr_58589[(18)] = inst_58493);

return statearr_58589;
})();
return cljs.core.async.ioc_alts_BANG_(state_58554__$1,(4),inst_58495);
} else {
if((state_val_58555 === (23))){
var inst_58534 = (state_58554[(2)]);
var state_58554__$1 = state_58554;
if(cljs.core.truth_(inst_58534)){
var statearr_58591_60125 = state_58554__$1;
(statearr_58591_60125[(1)] = (24));

} else {
var statearr_58592_60126 = state_58554__$1;
(statearr_58592_60126[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (19))){
var inst_58529 = (state_58554[(2)]);
var state_58554__$1 = state_58554;
var statearr_58593_60129 = state_58554__$1;
(statearr_58593_60129[(2)] = inst_58529);

(statearr_58593_60129[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (11))){
var inst_58502 = (state_58554[(14)]);
var inst_58513 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_58502);
var state_58554__$1 = state_58554;
var statearr_58597_60130 = state_58554__$1;
(statearr_58597_60130[(2)] = inst_58513);

(statearr_58597_60130[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (9))){
var inst_58491 = (state_58554[(15)]);
var inst_58502 = (state_58554[(14)]);
var inst_58520 = (state_58554[(19)]);
var inst_58520__$1 = (inst_58491.cljs$core$IFn$_invoke$arity$1 ? inst_58491.cljs$core$IFn$_invoke$arity$1(inst_58502) : inst_58491.call(null,inst_58502));
var state_58554__$1 = (function (){var statearr_58599 = state_58554;
(statearr_58599[(19)] = inst_58520__$1);

return statearr_58599;
})();
if(cljs.core.truth_(inst_58520__$1)){
var statearr_58600_60131 = state_58554__$1;
(statearr_58600_60131[(1)] = (14));

} else {
var statearr_58601_60132 = state_58554__$1;
(statearr_58601_60132[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (5))){
var inst_58503 = (state_58554[(13)]);
var state_58554__$1 = state_58554;
var statearr_58605_60133 = state_58554__$1;
(statearr_58605_60133[(2)] = inst_58503);

(statearr_58605_60133[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (14))){
var inst_58520 = (state_58554[(19)]);
var state_58554__$1 = state_58554;
var statearr_58606_60134 = state_58554__$1;
(statearr_58606_60134[(2)] = inst_58520);

(statearr_58606_60134[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (26))){
var inst_58539 = (state_58554[(2)]);
var state_58554__$1 = state_58554;
var statearr_58607_60135 = state_58554__$1;
(statearr_58607_60135[(2)] = inst_58539);

(statearr_58607_60135[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (16))){
var inst_58531 = (state_58554[(2)]);
var state_58554__$1 = state_58554;
if(cljs.core.truth_(inst_58531)){
var statearr_58608_60137 = state_58554__$1;
(statearr_58608_60137[(1)] = (20));

} else {
var statearr_58609_60138 = state_58554__$1;
(statearr_58609_60138[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (10))){
var inst_58545 = (state_58554[(2)]);
var state_58554__$1 = state_58554;
var statearr_58610_60139 = state_58554__$1;
(statearr_58610_60139[(2)] = inst_58545);

(statearr_58610_60139[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (18))){
var inst_58523 = (state_58554[(16)]);
var state_58554__$1 = state_58554;
var statearr_58611_60140 = state_58554__$1;
(statearr_58611_60140[(2)] = inst_58523);

(statearr_58611_60140[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58555 === (8))){
var inst_58501 = (state_58554[(7)]);
var inst_58511 = (inst_58501 == null);
var state_58554__$1 = state_58554;
if(cljs.core.truth_(inst_58511)){
var statearr_58612_60141 = state_58554__$1;
(statearr_58612_60141[(1)] = (11));

} else {
var statearr_58613_60142 = state_58554__$1;
(statearr_58613_60142[(1)] = (12));

}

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
});
return (function() {
var cljs$core$async$mix_$_state_machine__56916__auto__ = null;
var cljs$core$async$mix_$_state_machine__56916__auto____0 = (function (){
var statearr_58614 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58614[(0)] = cljs$core$async$mix_$_state_machine__56916__auto__);

(statearr_58614[(1)] = (1));

return statearr_58614;
});
var cljs$core$async$mix_$_state_machine__56916__auto____1 = (function (state_58554){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_58554);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e58615){var ex__56919__auto__ = e58615;
var statearr_58616_60145 = state_58554;
(statearr_58616_60145[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_58554[(4)]))){
var statearr_58617_60146 = state_58554;
(statearr_58617_60146[(1)] = cljs.core.first((state_58554[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60148 = state_58554;
state_58554 = G__60148;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__56916__auto__ = function(state_58554){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__56916__auto____1.call(this,state_58554);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__56916__auto____0;
cljs$core$async$mix_$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__56916__auto____1;
return cljs$core$async$mix_$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_58618 = f__57435__auto__();
(statearr_58618[(6)] = c__57434__auto___60094);

return statearr_58618;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_60151 = (function (p,v,ch,close_QMARK_){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5520__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5518__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5518__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_60151(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_60153 = (function (p,v,ch){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5520__auto__.call(null,p,v,ch));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5518__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_60153(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_60154 = (function() {
var G__60155 = null;
var G__60155__1 = (function (p){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5520__auto__.call(null,p));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5518__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__60155__2 = (function (p,v){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5520__auto__.call(null,p,v));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5518__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__60155 = function(p,v){
switch(arguments.length){
case 1:
return G__60155__1.call(this,p);
case 2:
return G__60155__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__60155.cljs$core$IFn$_invoke$arity$1 = G__60155__1;
G__60155.cljs$core$IFn$_invoke$arity$2 = G__60155__2;
return G__60155;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__58639 = arguments.length;
switch (G__58639) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_60154(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_60154(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async58652 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta58653){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta58653 = meta58653;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_58654,meta58653__$1){
var self__ = this;
var _58654__$1 = this;
return (new cljs.core.async.t_cljs$core$async58652(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta58653__$1));
}));

(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_58654){
var self__ = this;
var _58654__$1 = this;
return self__.meta58653;
}));

(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5825__auto__)){
var m = temp__5825__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async58652.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async58652.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta58653","meta58653",-1556912283,null)], null);
}));

(cljs.core.async.t_cljs$core$async58652.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async58652.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async58652");

(cljs.core.async.t_cljs$core$async58652.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async58652");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async58652.
 */
cljs.core.async.__GT_t_cljs$core$async58652 = (function cljs$core$async$__GT_t_cljs$core$async58652(ch,topic_fn,buf_fn,mults,ensure_mult,meta58653){
return (new cljs.core.async.t_cljs$core$async58652(ch,topic_fn,buf_fn,mults,ensure_mult,meta58653));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__58649 = arguments.length;
switch (G__58649) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__58645_SHARP_){
if(cljs.core.truth_((p1__58645_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__58645_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__58645_SHARP_.call(null,topic)))){
return p1__58645_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__58645_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async58652(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__57434__auto___60165 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_58742){
var state_val_58743 = (state_58742[(1)]);
if((state_val_58743 === (7))){
var inst_58737 = (state_58742[(2)]);
var state_58742__$1 = state_58742;
var statearr_58747_60166 = state_58742__$1;
(statearr_58747_60166[(2)] = inst_58737);

(statearr_58747_60166[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (20))){
var state_58742__$1 = state_58742;
var statearr_58748_60167 = state_58742__$1;
(statearr_58748_60167[(2)] = null);

(statearr_58748_60167[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (1))){
var state_58742__$1 = state_58742;
var statearr_58749_60168 = state_58742__$1;
(statearr_58749_60168[(2)] = null);

(statearr_58749_60168[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (24))){
var inst_58717 = (state_58742[(7)]);
var inst_58729 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_58717);
var state_58742__$1 = state_58742;
var statearr_58751_60169 = state_58742__$1;
(statearr_58751_60169[(2)] = inst_58729);

(statearr_58751_60169[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (4))){
var inst_58665 = (state_58742[(8)]);
var inst_58665__$1 = (state_58742[(2)]);
var inst_58666 = (inst_58665__$1 == null);
var state_58742__$1 = (function (){var statearr_58752 = state_58742;
(statearr_58752[(8)] = inst_58665__$1);

return statearr_58752;
})();
if(cljs.core.truth_(inst_58666)){
var statearr_58753_60170 = state_58742__$1;
(statearr_58753_60170[(1)] = (5));

} else {
var statearr_58754_60171 = state_58742__$1;
(statearr_58754_60171[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (15))){
var inst_58711 = (state_58742[(2)]);
var state_58742__$1 = state_58742;
var statearr_58755_60173 = state_58742__$1;
(statearr_58755_60173[(2)] = inst_58711);

(statearr_58755_60173[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (21))){
var inst_58734 = (state_58742[(2)]);
var state_58742__$1 = (function (){var statearr_58758 = state_58742;
(statearr_58758[(9)] = inst_58734);

return statearr_58758;
})();
var statearr_58759_60174 = state_58742__$1;
(statearr_58759_60174[(2)] = null);

(statearr_58759_60174[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (13))){
var inst_58692 = (state_58742[(10)]);
var inst_58694 = cljs.core.chunked_seq_QMARK_(inst_58692);
var state_58742__$1 = state_58742;
if(inst_58694){
var statearr_58761_60175 = state_58742__$1;
(statearr_58761_60175[(1)] = (16));

} else {
var statearr_58762_60176 = state_58742__$1;
(statearr_58762_60176[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (22))){
var inst_58726 = (state_58742[(2)]);
var state_58742__$1 = state_58742;
if(cljs.core.truth_(inst_58726)){
var statearr_58763_60177 = state_58742__$1;
(statearr_58763_60177[(1)] = (23));

} else {
var statearr_58764_60179 = state_58742__$1;
(statearr_58764_60179[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (6))){
var inst_58665 = (state_58742[(8)]);
var inst_58717 = (state_58742[(7)]);
var inst_58721 = (state_58742[(11)]);
var inst_58717__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_58665) : topic_fn.call(null,inst_58665));
var inst_58720 = cljs.core.deref(mults);
var inst_58721__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_58720,inst_58717__$1);
var state_58742__$1 = (function (){var statearr_58766 = state_58742;
(statearr_58766[(7)] = inst_58717__$1);

(statearr_58766[(11)] = inst_58721__$1);

return statearr_58766;
})();
if(cljs.core.truth_(inst_58721__$1)){
var statearr_58767_60180 = state_58742__$1;
(statearr_58767_60180[(1)] = (19));

} else {
var statearr_58768_60181 = state_58742__$1;
(statearr_58768_60181[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (25))){
var inst_58731 = (state_58742[(2)]);
var state_58742__$1 = state_58742;
var statearr_58771_60182 = state_58742__$1;
(statearr_58771_60182[(2)] = inst_58731);

(statearr_58771_60182[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (17))){
var inst_58692 = (state_58742[(10)]);
var inst_58701 = cljs.core.first(inst_58692);
var inst_58702 = cljs.core.async.muxch_STAR_(inst_58701);
var inst_58703 = cljs.core.async.close_BANG_(inst_58702);
var inst_58705 = cljs.core.next(inst_58692);
var inst_58676 = inst_58705;
var inst_58677 = null;
var inst_58678 = (0);
var inst_58679 = (0);
var state_58742__$1 = (function (){var statearr_58773 = state_58742;
(statearr_58773[(12)] = inst_58703);

(statearr_58773[(13)] = inst_58676);

(statearr_58773[(14)] = inst_58677);

(statearr_58773[(15)] = inst_58678);

(statearr_58773[(16)] = inst_58679);

return statearr_58773;
})();
var statearr_58774_60184 = state_58742__$1;
(statearr_58774_60184[(2)] = null);

(statearr_58774_60184[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (3))){
var inst_58739 = (state_58742[(2)]);
var state_58742__$1 = state_58742;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58742__$1,inst_58739);
} else {
if((state_val_58743 === (12))){
var inst_58713 = (state_58742[(2)]);
var state_58742__$1 = state_58742;
var statearr_58776_60186 = state_58742__$1;
(statearr_58776_60186[(2)] = inst_58713);

(statearr_58776_60186[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (2))){
var state_58742__$1 = state_58742;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58742__$1,(4),ch);
} else {
if((state_val_58743 === (23))){
var state_58742__$1 = state_58742;
var statearr_58777_60190 = state_58742__$1;
(statearr_58777_60190[(2)] = null);

(statearr_58777_60190[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (19))){
var inst_58721 = (state_58742[(11)]);
var inst_58665 = (state_58742[(8)]);
var inst_58724 = cljs.core.async.muxch_STAR_(inst_58721);
var state_58742__$1 = state_58742;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58742__$1,(22),inst_58724,inst_58665);
} else {
if((state_val_58743 === (11))){
var inst_58676 = (state_58742[(13)]);
var inst_58692 = (state_58742[(10)]);
var inst_58692__$1 = cljs.core.seq(inst_58676);
var state_58742__$1 = (function (){var statearr_58781 = state_58742;
(statearr_58781[(10)] = inst_58692__$1);

return statearr_58781;
})();
if(inst_58692__$1){
var statearr_58782_60194 = state_58742__$1;
(statearr_58782_60194[(1)] = (13));

} else {
var statearr_58783_60195 = state_58742__$1;
(statearr_58783_60195[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (9))){
var inst_58715 = (state_58742[(2)]);
var state_58742__$1 = state_58742;
var statearr_58784_60198 = state_58742__$1;
(statearr_58784_60198[(2)] = inst_58715);

(statearr_58784_60198[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (5))){
var inst_58672 = cljs.core.deref(mults);
var inst_58673 = cljs.core.vals(inst_58672);
var inst_58675 = cljs.core.seq(inst_58673);
var inst_58676 = inst_58675;
var inst_58677 = null;
var inst_58678 = (0);
var inst_58679 = (0);
var state_58742__$1 = (function (){var statearr_58786 = state_58742;
(statearr_58786[(13)] = inst_58676);

(statearr_58786[(14)] = inst_58677);

(statearr_58786[(15)] = inst_58678);

(statearr_58786[(16)] = inst_58679);

return statearr_58786;
})();
var statearr_58787_60203 = state_58742__$1;
(statearr_58787_60203[(2)] = null);

(statearr_58787_60203[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (14))){
var state_58742__$1 = state_58742;
var statearr_58794_60205 = state_58742__$1;
(statearr_58794_60205[(2)] = null);

(statearr_58794_60205[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (16))){
var inst_58692 = (state_58742[(10)]);
var inst_58696 = cljs.core.chunk_first(inst_58692);
var inst_58697 = cljs.core.chunk_rest(inst_58692);
var inst_58698 = cljs.core.count(inst_58696);
var inst_58676 = inst_58697;
var inst_58677 = inst_58696;
var inst_58678 = inst_58698;
var inst_58679 = (0);
var state_58742__$1 = (function (){var statearr_58795 = state_58742;
(statearr_58795[(13)] = inst_58676);

(statearr_58795[(14)] = inst_58677);

(statearr_58795[(15)] = inst_58678);

(statearr_58795[(16)] = inst_58679);

return statearr_58795;
})();
var statearr_58796_60206 = state_58742__$1;
(statearr_58796_60206[(2)] = null);

(statearr_58796_60206[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (10))){
var inst_58677 = (state_58742[(14)]);
var inst_58679 = (state_58742[(16)]);
var inst_58676 = (state_58742[(13)]);
var inst_58678 = (state_58742[(15)]);
var inst_58685 = cljs.core._nth(inst_58677,inst_58679);
var inst_58686 = cljs.core.async.muxch_STAR_(inst_58685);
var inst_58687 = cljs.core.async.close_BANG_(inst_58686);
var inst_58688 = (inst_58679 + (1));
var tmp58790 = inst_58677;
var tmp58791 = inst_58676;
var tmp58792 = inst_58678;
var inst_58676__$1 = tmp58791;
var inst_58677__$1 = tmp58790;
var inst_58678__$1 = tmp58792;
var inst_58679__$1 = inst_58688;
var state_58742__$1 = (function (){var statearr_58798 = state_58742;
(statearr_58798[(17)] = inst_58687);

(statearr_58798[(13)] = inst_58676__$1);

(statearr_58798[(14)] = inst_58677__$1);

(statearr_58798[(15)] = inst_58678__$1);

(statearr_58798[(16)] = inst_58679__$1);

return statearr_58798;
})();
var statearr_58799_60208 = state_58742__$1;
(statearr_58799_60208[(2)] = null);

(statearr_58799_60208[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (18))){
var inst_58708 = (state_58742[(2)]);
var state_58742__$1 = state_58742;
var statearr_58800_60209 = state_58742__$1;
(statearr_58800_60209[(2)] = inst_58708);

(statearr_58800_60209[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58743 === (8))){
var inst_58679 = (state_58742[(16)]);
var inst_58678 = (state_58742[(15)]);
var inst_58682 = (inst_58679 < inst_58678);
var inst_58683 = inst_58682;
var state_58742__$1 = state_58742;
if(cljs.core.truth_(inst_58683)){
var statearr_58801_60210 = state_58742__$1;
(statearr_58801_60210[(1)] = (10));

} else {
var statearr_58802_60211 = state_58742__$1;
(statearr_58802_60211[(1)] = (11));

}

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
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_58804 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58804[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_58804[(1)] = (1));

return statearr_58804;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_58742){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_58742);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e58806){var ex__56919__auto__ = e58806;
var statearr_58807_60219 = state_58742;
(statearr_58807_60219[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_58742[(4)]))){
var statearr_58808_60220 = state_58742;
(statearr_58808_60220[(1)] = cljs.core.first((state_58742[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60221 = state_58742;
state_58742 = G__60221;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_58742){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_58742);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_58810 = f__57435__auto__();
(statearr_58810[(6)] = c__57434__auto___60165);

return statearr_58810;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__58813 = arguments.length;
switch (G__58813) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__58816 = arguments.length;
switch (G__58816) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__58822 = arguments.length;
switch (G__58822) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__57434__auto___60229 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_58874){
var state_val_58876 = (state_58874[(1)]);
if((state_val_58876 === (7))){
var state_58874__$1 = state_58874;
var statearr_58880_60230 = state_58874__$1;
(statearr_58880_60230[(2)] = null);

(statearr_58880_60230[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (1))){
var state_58874__$1 = state_58874;
var statearr_58881_60231 = state_58874__$1;
(statearr_58881_60231[(2)] = null);

(statearr_58881_60231[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (4))){
var inst_58830 = (state_58874[(7)]);
var inst_58829 = (state_58874[(8)]);
var inst_58832 = (inst_58830 < inst_58829);
var state_58874__$1 = state_58874;
if(cljs.core.truth_(inst_58832)){
var statearr_58882_60233 = state_58874__$1;
(statearr_58882_60233[(1)] = (6));

} else {
var statearr_58884_60234 = state_58874__$1;
(statearr_58884_60234[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (15))){
var inst_58860 = (state_58874[(9)]);
var inst_58865 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_58860);
var state_58874__$1 = state_58874;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58874__$1,(17),out,inst_58865);
} else {
if((state_val_58876 === (13))){
var inst_58860 = (state_58874[(9)]);
var inst_58860__$1 = (state_58874[(2)]);
var inst_58861 = cljs.core.some(cljs.core.nil_QMARK_,inst_58860__$1);
var state_58874__$1 = (function (){var statearr_58887 = state_58874;
(statearr_58887[(9)] = inst_58860__$1);

return statearr_58887;
})();
if(cljs.core.truth_(inst_58861)){
var statearr_58889_60235 = state_58874__$1;
(statearr_58889_60235[(1)] = (14));

} else {
var statearr_58890_60236 = state_58874__$1;
(statearr_58890_60236[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (6))){
var state_58874__$1 = state_58874;
var statearr_58891_60237 = state_58874__$1;
(statearr_58891_60237[(2)] = null);

(statearr_58891_60237[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (17))){
var inst_58867 = (state_58874[(2)]);
var state_58874__$1 = (function (){var statearr_58894 = state_58874;
(statearr_58894[(10)] = inst_58867);

return statearr_58894;
})();
var statearr_58895_60239 = state_58874__$1;
(statearr_58895_60239[(2)] = null);

(statearr_58895_60239[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (3))){
var inst_58872 = (state_58874[(2)]);
var state_58874__$1 = state_58874;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58874__$1,inst_58872);
} else {
if((state_val_58876 === (12))){
var _ = (function (){var statearr_58899 = state_58874;
(statearr_58899[(4)] = cljs.core.rest((state_58874[(4)])));

return statearr_58899;
})();
var state_58874__$1 = state_58874;
var ex58892 = (state_58874__$1[(2)]);
var statearr_58900_60240 = state_58874__$1;
(statearr_58900_60240[(5)] = ex58892);


if((ex58892 instanceof Object)){
var statearr_58901_60241 = state_58874__$1;
(statearr_58901_60241[(1)] = (11));

(statearr_58901_60241[(5)] = null);

} else {
throw ex58892;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (2))){
var inst_58828 = cljs.core.reset_BANG_(dctr,cnt);
var inst_58829 = cnt;
var inst_58830 = (0);
var state_58874__$1 = (function (){var statearr_58903 = state_58874;
(statearr_58903[(11)] = inst_58828);

(statearr_58903[(8)] = inst_58829);

(statearr_58903[(7)] = inst_58830);

return statearr_58903;
})();
var statearr_58904_60243 = state_58874__$1;
(statearr_58904_60243[(2)] = null);

(statearr_58904_60243[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (11))){
var inst_58839 = (state_58874[(2)]);
var inst_58840 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_58874__$1 = (function (){var statearr_58905 = state_58874;
(statearr_58905[(12)] = inst_58839);

return statearr_58905;
})();
var statearr_58906_60247 = state_58874__$1;
(statearr_58906_60247[(2)] = inst_58840);

(statearr_58906_60247[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (9))){
var inst_58830 = (state_58874[(7)]);
var _ = (function (){var statearr_58908 = state_58874;
(statearr_58908[(4)] = cljs.core.cons((12),(state_58874[(4)])));

return statearr_58908;
})();
var inst_58846 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_58830) : chs__$1.call(null,inst_58830));
var inst_58847 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_58830) : done.call(null,inst_58830));
var inst_58848 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_58846,inst_58847);
var ___$1 = (function (){var statearr_58910 = state_58874;
(statearr_58910[(4)] = cljs.core.rest((state_58874[(4)])));

return statearr_58910;
})();
var state_58874__$1 = state_58874;
var statearr_58911_60248 = state_58874__$1;
(statearr_58911_60248[(2)] = inst_58848);

(statearr_58911_60248[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (5))){
var inst_58858 = (state_58874[(2)]);
var state_58874__$1 = (function (){var statearr_58912 = state_58874;
(statearr_58912[(13)] = inst_58858);

return statearr_58912;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_58874__$1,(13),dchan);
} else {
if((state_val_58876 === (14))){
var inst_58863 = cljs.core.async.close_BANG_(out);
var state_58874__$1 = state_58874;
var statearr_58913_60250 = state_58874__$1;
(statearr_58913_60250[(2)] = inst_58863);

(statearr_58913_60250[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (16))){
var inst_58870 = (state_58874[(2)]);
var state_58874__$1 = state_58874;
var statearr_58914_60251 = state_58874__$1;
(statearr_58914_60251[(2)] = inst_58870);

(statearr_58914_60251[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (10))){
var inst_58830 = (state_58874[(7)]);
var inst_58851 = (state_58874[(2)]);
var inst_58852 = (inst_58830 + (1));
var inst_58830__$1 = inst_58852;
var state_58874__$1 = (function (){var statearr_58915 = state_58874;
(statearr_58915[(14)] = inst_58851);

(statearr_58915[(7)] = inst_58830__$1);

return statearr_58915;
})();
var statearr_58916_60253 = state_58874__$1;
(statearr_58916_60253[(2)] = null);

(statearr_58916_60253[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58876 === (8))){
var inst_58856 = (state_58874[(2)]);
var state_58874__$1 = state_58874;
var statearr_58917_60254 = state_58874__$1;
(statearr_58917_60254[(2)] = inst_58856);

(statearr_58917_60254[(1)] = (5));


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
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_58921 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_58921[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_58921[(1)] = (1));

return statearr_58921;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_58874){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_58874);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e58923){var ex__56919__auto__ = e58923;
var statearr_58924_60255 = state_58874;
(statearr_58924_60255[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_58874[(4)]))){
var statearr_58925_60257 = state_58874;
(statearr_58925_60257[(1)] = cljs.core.first((state_58874[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60258 = state_58874;
state_58874 = G__60258;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_58874){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_58874);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_58927 = f__57435__auto__();
(statearr_58927[(6)] = c__57434__auto___60229);

return statearr_58927;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__58930 = arguments.length;
switch (G__58930) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__57434__auto___60261 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_58984){
var state_val_58986 = (state_58984[(1)]);
if((state_val_58986 === (7))){
var inst_58953 = (state_58984[(7)]);
var inst_58954 = (state_58984[(8)]);
var inst_58953__$1 = (state_58984[(2)]);
var inst_58954__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58953__$1,(0),null);
var inst_58956 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_58953__$1,(1),null);
var inst_58960 = (inst_58954__$1 == null);
var state_58984__$1 = (function (){var statearr_58994 = state_58984;
(statearr_58994[(7)] = inst_58953__$1);

(statearr_58994[(8)] = inst_58954__$1);

(statearr_58994[(9)] = inst_58956);

return statearr_58994;
})();
if(cljs.core.truth_(inst_58960)){
var statearr_58995_60262 = state_58984__$1;
(statearr_58995_60262[(1)] = (8));

} else {
var statearr_58996_60264 = state_58984__$1;
(statearr_58996_60264[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58986 === (1))){
var inst_58940 = cljs.core.vec(chs);
var inst_58942 = inst_58940;
var state_58984__$1 = (function (){var statearr_58997 = state_58984;
(statearr_58997[(10)] = inst_58942);

return statearr_58997;
})();
var statearr_58999_60265 = state_58984__$1;
(statearr_58999_60265[(2)] = null);

(statearr_58999_60265[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58986 === (4))){
var inst_58942 = (state_58984[(10)]);
var state_58984__$1 = state_58984;
return cljs.core.async.ioc_alts_BANG_(state_58984__$1,(7),inst_58942);
} else {
if((state_val_58986 === (6))){
var inst_58980 = (state_58984[(2)]);
var state_58984__$1 = state_58984;
var statearr_59002_60266 = state_58984__$1;
(statearr_59002_60266[(2)] = inst_58980);

(statearr_59002_60266[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58986 === (3))){
var inst_58982 = (state_58984[(2)]);
var state_58984__$1 = state_58984;
return cljs.core.async.impl.ioc_helpers.return_chan(state_58984__$1,inst_58982);
} else {
if((state_val_58986 === (2))){
var inst_58942 = (state_58984[(10)]);
var inst_58946 = cljs.core.count(inst_58942);
var inst_58947 = (inst_58946 > (0));
var state_58984__$1 = state_58984;
if(cljs.core.truth_(inst_58947)){
var statearr_59005_60267 = state_58984__$1;
(statearr_59005_60267[(1)] = (4));

} else {
var statearr_59006_60268 = state_58984__$1;
(statearr_59006_60268[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58986 === (11))){
var inst_58942 = (state_58984[(10)]);
var inst_58971 = (state_58984[(2)]);
var tmp59004 = inst_58942;
var inst_58942__$1 = tmp59004;
var state_58984__$1 = (function (){var statearr_59010 = state_58984;
(statearr_59010[(11)] = inst_58971);

(statearr_59010[(10)] = inst_58942__$1);

return statearr_59010;
})();
var statearr_59011_60269 = state_58984__$1;
(statearr_59011_60269[(2)] = null);

(statearr_59011_60269[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58986 === (9))){
var inst_58954 = (state_58984[(8)]);
var state_58984__$1 = state_58984;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_58984__$1,(11),out,inst_58954);
} else {
if((state_val_58986 === (5))){
var inst_58978 = cljs.core.async.close_BANG_(out);
var state_58984__$1 = state_58984;
var statearr_59013_60270 = state_58984__$1;
(statearr_59013_60270[(2)] = inst_58978);

(statearr_59013_60270[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58986 === (10))){
var inst_58975 = (state_58984[(2)]);
var state_58984__$1 = state_58984;
var statearr_59014_60271 = state_58984__$1;
(statearr_59014_60271[(2)] = inst_58975);

(statearr_59014_60271[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_58986 === (8))){
var inst_58942 = (state_58984[(10)]);
var inst_58953 = (state_58984[(7)]);
var inst_58954 = (state_58984[(8)]);
var inst_58956 = (state_58984[(9)]);
var inst_58965 = (function (){var cs = inst_58942;
var vec__58949 = inst_58953;
var v = inst_58954;
var c = inst_58956;
return (function (p1__58928_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__58928_SHARP_);
});
})();
var inst_58967 = cljs.core.filterv(inst_58965,inst_58942);
var inst_58942__$1 = inst_58967;
var state_58984__$1 = (function (){var statearr_59023 = state_58984;
(statearr_59023[(10)] = inst_58942__$1);

return statearr_59023;
})();
var statearr_59024_60274 = state_58984__$1;
(statearr_59024_60274[(2)] = null);

(statearr_59024_60274[(1)] = (2));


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
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_59025 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59025[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_59025[(1)] = (1));

return statearr_59025;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_58984){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_58984);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e59026){var ex__56919__auto__ = e59026;
var statearr_59027_60275 = state_58984;
(statearr_59027_60275[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_58984[(4)]))){
var statearr_59028_60276 = state_58984;
(statearr_59028_60276[(1)] = cljs.core.first((state_58984[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60277 = state_58984;
state_58984 = G__60277;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_58984){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_58984);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_59032 = f__57435__auto__();
(statearr_59032[(6)] = c__57434__auto___60261);

return statearr_59032;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__59039 = arguments.length;
switch (G__59039) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__57434__auto___60280 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_59065){
var state_val_59066 = (state_59065[(1)]);
if((state_val_59066 === (7))){
var inst_59047 = (state_59065[(7)]);
var inst_59047__$1 = (state_59065[(2)]);
var inst_59048 = (inst_59047__$1 == null);
var inst_59049 = cljs.core.not(inst_59048);
var state_59065__$1 = (function (){var statearr_59069 = state_59065;
(statearr_59069[(7)] = inst_59047__$1);

return statearr_59069;
})();
if(inst_59049){
var statearr_59070_60282 = state_59065__$1;
(statearr_59070_60282[(1)] = (8));

} else {
var statearr_59072_60283 = state_59065__$1;
(statearr_59072_60283[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59066 === (1))){
var inst_59042 = (0);
var state_59065__$1 = (function (){var statearr_59073 = state_59065;
(statearr_59073[(8)] = inst_59042);

return statearr_59073;
})();
var statearr_59074_60284 = state_59065__$1;
(statearr_59074_60284[(2)] = null);

(statearr_59074_60284[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59066 === (4))){
var state_59065__$1 = state_59065;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59065__$1,(7),ch);
} else {
if((state_val_59066 === (6))){
var inst_59060 = (state_59065[(2)]);
var state_59065__$1 = state_59065;
var statearr_59077_60285 = state_59065__$1;
(statearr_59077_60285[(2)] = inst_59060);

(statearr_59077_60285[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59066 === (3))){
var inst_59062 = (state_59065[(2)]);
var inst_59063 = cljs.core.async.close_BANG_(out);
var state_59065__$1 = (function (){var statearr_59081 = state_59065;
(statearr_59081[(9)] = inst_59062);

return statearr_59081;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_59065__$1,inst_59063);
} else {
if((state_val_59066 === (2))){
var inst_59042 = (state_59065[(8)]);
var inst_59044 = (inst_59042 < n);
var state_59065__$1 = state_59065;
if(cljs.core.truth_(inst_59044)){
var statearr_59083_60287 = state_59065__$1;
(statearr_59083_60287[(1)] = (4));

} else {
var statearr_59084_60288 = state_59065__$1;
(statearr_59084_60288[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59066 === (11))){
var inst_59042 = (state_59065[(8)]);
var inst_59052 = (state_59065[(2)]);
var inst_59053 = (inst_59042 + (1));
var inst_59042__$1 = inst_59053;
var state_59065__$1 = (function (){var statearr_59085 = state_59065;
(statearr_59085[(10)] = inst_59052);

(statearr_59085[(8)] = inst_59042__$1);

return statearr_59085;
})();
var statearr_59086_60289 = state_59065__$1;
(statearr_59086_60289[(2)] = null);

(statearr_59086_60289[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59066 === (9))){
var state_59065__$1 = state_59065;
var statearr_59087_60291 = state_59065__$1;
(statearr_59087_60291[(2)] = null);

(statearr_59087_60291[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59066 === (5))){
var state_59065__$1 = state_59065;
var statearr_59089_60293 = state_59065__$1;
(statearr_59089_60293[(2)] = null);

(statearr_59089_60293[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59066 === (10))){
var inst_59057 = (state_59065[(2)]);
var state_59065__$1 = state_59065;
var statearr_59090_60295 = state_59065__$1;
(statearr_59090_60295[(2)] = inst_59057);

(statearr_59090_60295[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59066 === (8))){
var inst_59047 = (state_59065[(7)]);
var state_59065__$1 = state_59065;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59065__$1,(11),out,inst_59047);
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
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_59091 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_59091[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_59091[(1)] = (1));

return statearr_59091;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_59065){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_59065);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e59092){var ex__56919__auto__ = e59092;
var statearr_59093_60296 = state_59065;
(statearr_59093_60296[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_59065[(4)]))){
var statearr_59094_60297 = state_59065;
(statearr_59094_60297[(1)] = cljs.core.first((state_59065[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60298 = state_59065;
state_59065 = G__60298;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_59065){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_59065);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_59095 = f__57435__auto__();
(statearr_59095[(6)] = c__57434__auto___60280);

return statearr_59095;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59108 = (function (f,ch,meta59100,_,fn1,meta59109){
this.f = f;
this.ch = ch;
this.meta59100 = meta59100;
this._ = _;
this.fn1 = fn1;
this.meta59109 = meta59109;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59108.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59110,meta59109__$1){
var self__ = this;
var _59110__$1 = this;
return (new cljs.core.async.t_cljs$core$async59108(self__.f,self__.ch,self__.meta59100,self__._,self__.fn1,meta59109__$1));
}));

(cljs.core.async.t_cljs$core$async59108.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59110){
var self__ = this;
var _59110__$1 = this;
return self__.meta59109;
}));

(cljs.core.async.t_cljs$core$async59108.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59108.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async59108.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async59108.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__59096_SHARP_){
var G__59111 = (((p1__59096_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__59096_SHARP_) : self__.f.call(null,p1__59096_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__59111) : f1.call(null,G__59111));
});
}));

(cljs.core.async.t_cljs$core$async59108.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59100","meta59100",-1319902141,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async59099","cljs.core.async/t_cljs$core$async59099",-1429659239,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta59109","meta59109",-1908079560,null)], null);
}));

(cljs.core.async.t_cljs$core$async59108.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59108.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59108");

(cljs.core.async.t_cljs$core$async59108.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59108");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59108.
 */
cljs.core.async.__GT_t_cljs$core$async59108 = (function cljs$core$async$__GT_t_cljs$core$async59108(f,ch,meta59100,_,fn1,meta59109){
return (new cljs.core.async.t_cljs$core$async59108(f,ch,meta59100,_,fn1,meta59109));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59099 = (function (f,ch,meta59100){
this.f = f;
this.ch = ch;
this.meta59100 = meta59100;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59101,meta59100__$1){
var self__ = this;
var _59101__$1 = this;
return (new cljs.core.async.t_cljs$core$async59099(self__.f,self__.ch,meta59100__$1));
}));

(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59101){
var self__ = this;
var _59101__$1 = this;
return self__.meta59100;
}));

(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async59108(self__.f,self__.ch,self__.meta59100,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5160__auto__ = ret;
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5160__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__59116 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__59116) : self__.f.call(null,G__59116));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59099.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async59099.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59100","meta59100",-1319902141,null)], null);
}));

(cljs.core.async.t_cljs$core$async59099.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59099.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59099");

(cljs.core.async.t_cljs$core$async59099.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59099");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59099.
 */
cljs.core.async.__GT_t_cljs$core$async59099 = (function cljs$core$async$__GT_t_cljs$core$async59099(f,ch,meta59100){
return (new cljs.core.async.t_cljs$core$async59099(f,ch,meta59100));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async59099(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59119 = (function (f,ch,meta59120){
this.f = f;
this.ch = ch;
this.meta59120 = meta59120;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59119.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59121,meta59120__$1){
var self__ = this;
var _59121__$1 = this;
return (new cljs.core.async.t_cljs$core$async59119(self__.f,self__.ch,meta59120__$1));
}));

(cljs.core.async.t_cljs$core$async59119.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59121){
var self__ = this;
var _59121__$1 = this;
return self__.meta59120;
}));

(cljs.core.async.t_cljs$core$async59119.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59119.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59119.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59119.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async59119.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59119.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async59119.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59120","meta59120",-1647866032,null)], null);
}));

(cljs.core.async.t_cljs$core$async59119.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59119.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59119");

(cljs.core.async.t_cljs$core$async59119.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59119");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59119.
 */
cljs.core.async.__GT_t_cljs$core$async59119 = (function cljs$core$async$__GT_t_cljs$core$async59119(f,ch,meta59120){
return (new cljs.core.async.t_cljs$core$async59119(f,ch,meta59120));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async59119(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async59124 = (function (p,ch,meta59125){
this.p = p;
this.ch = ch;
this.meta59125 = meta59125;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_59126,meta59125__$1){
var self__ = this;
var _59126__$1 = this;
return (new cljs.core.async.t_cljs$core$async59124(self__.p,self__.ch,meta59125__$1));
}));

(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_59126){
var self__ = this;
var _59126__$1 = this;
return self__.meta59125;
}));

(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async59124.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async59124.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta59125","meta59125",560178897,null)], null);
}));

(cljs.core.async.t_cljs$core$async59124.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async59124.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async59124");

(cljs.core.async.t_cljs$core$async59124.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async59124");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async59124.
 */
cljs.core.async.__GT_t_cljs$core$async59124 = (function cljs$core$async$__GT_t_cljs$core$async59124(p,ch,meta59125){
return (new cljs.core.async.t_cljs$core$async59124(p,ch,meta59125));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async59124(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__59129 = arguments.length;
switch (G__59129) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__57434__auto___60323 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_59157){
var state_val_59158 = (state_59157[(1)]);
if((state_val_59158 === (7))){
var inst_59152 = (state_59157[(2)]);
var state_59157__$1 = state_59157;
var statearr_59160_60324 = state_59157__$1;
(statearr_59160_60324[(2)] = inst_59152);

(statearr_59160_60324[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59158 === (1))){
var state_59157__$1 = state_59157;
var statearr_59161_60326 = state_59157__$1;
(statearr_59161_60326[(2)] = null);

(statearr_59161_60326[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59158 === (4))){
var inst_59136 = (state_59157[(7)]);
var inst_59136__$1 = (state_59157[(2)]);
var inst_59137 = (inst_59136__$1 == null);
var state_59157__$1 = (function (){var statearr_59162 = state_59157;
(statearr_59162[(7)] = inst_59136__$1);

return statearr_59162;
})();
if(cljs.core.truth_(inst_59137)){
var statearr_59163_60327 = state_59157__$1;
(statearr_59163_60327[(1)] = (5));

} else {
var statearr_59164_60328 = state_59157__$1;
(statearr_59164_60328[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59158 === (6))){
var inst_59136 = (state_59157[(7)]);
var inst_59142 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_59136) : p.call(null,inst_59136));
var state_59157__$1 = state_59157;
if(cljs.core.truth_(inst_59142)){
var statearr_59165_60329 = state_59157__$1;
(statearr_59165_60329[(1)] = (8));

} else {
var statearr_59166_60330 = state_59157__$1;
(statearr_59166_60330[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59158 === (3))){
var inst_59154 = (state_59157[(2)]);
var state_59157__$1 = state_59157;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59157__$1,inst_59154);
} else {
if((state_val_59158 === (2))){
var state_59157__$1 = state_59157;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59157__$1,(4),ch);
} else {
if((state_val_59158 === (11))){
var inst_59146 = (state_59157[(2)]);
var state_59157__$1 = state_59157;
var statearr_59169_60333 = state_59157__$1;
(statearr_59169_60333[(2)] = inst_59146);

(statearr_59169_60333[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59158 === (9))){
var state_59157__$1 = state_59157;
var statearr_59172_60334 = state_59157__$1;
(statearr_59172_60334[(2)] = null);

(statearr_59172_60334[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59158 === (5))){
var inst_59140 = cljs.core.async.close_BANG_(out);
var state_59157__$1 = state_59157;
var statearr_59173_60335 = state_59157__$1;
(statearr_59173_60335[(2)] = inst_59140);

(statearr_59173_60335[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59158 === (10))){
var inst_59149 = (state_59157[(2)]);
var state_59157__$1 = (function (){var statearr_59174 = state_59157;
(statearr_59174[(8)] = inst_59149);

return statearr_59174;
})();
var statearr_59175_60337 = state_59157__$1;
(statearr_59175_60337[(2)] = null);

(statearr_59175_60337[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59158 === (8))){
var inst_59136 = (state_59157[(7)]);
var state_59157__$1 = state_59157;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59157__$1,(11),out,inst_59136);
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
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_59176 = [null,null,null,null,null,null,null,null,null];
(statearr_59176[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_59176[(1)] = (1));

return statearr_59176;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_59157){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_59157);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e59177){var ex__56919__auto__ = e59177;
var statearr_59178_60340 = state_59157;
(statearr_59178_60340[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_59157[(4)]))){
var statearr_59179_60341 = state_59157;
(statearr_59179_60341[(1)] = cljs.core.first((state_59157[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60342 = state_59157;
state_59157 = G__60342;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_59157){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_59157);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_59181 = f__57435__auto__();
(statearr_59181[(6)] = c__57434__auto___60323);

return statearr_59181;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__59183 = arguments.length;
switch (G__59183) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__57434__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_59282){
var state_val_59285 = (state_59282[(1)]);
if((state_val_59285 === (7))){
var inst_59278 = (state_59282[(2)]);
var state_59282__$1 = state_59282;
var statearr_59293_60348 = state_59282__$1;
(statearr_59293_60348[(2)] = inst_59278);

(statearr_59293_60348[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (20))){
var inst_59248 = (state_59282[(7)]);
var inst_59259 = (state_59282[(2)]);
var inst_59260 = cljs.core.next(inst_59248);
var inst_59209 = inst_59260;
var inst_59210 = null;
var inst_59211 = (0);
var inst_59212 = (0);
var state_59282__$1 = (function (){var statearr_59294 = state_59282;
(statearr_59294[(8)] = inst_59259);

(statearr_59294[(9)] = inst_59209);

(statearr_59294[(10)] = inst_59210);

(statearr_59294[(11)] = inst_59211);

(statearr_59294[(12)] = inst_59212);

return statearr_59294;
})();
var statearr_59295_60354 = state_59282__$1;
(statearr_59295_60354[(2)] = null);

(statearr_59295_60354[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (1))){
var state_59282__$1 = state_59282;
var statearr_59296_60355 = state_59282__$1;
(statearr_59296_60355[(2)] = null);

(statearr_59296_60355[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (4))){
var inst_59196 = (state_59282[(13)]);
var inst_59196__$1 = (state_59282[(2)]);
var inst_59198 = (inst_59196__$1 == null);
var state_59282__$1 = (function (){var statearr_59297 = state_59282;
(statearr_59297[(13)] = inst_59196__$1);

return statearr_59297;
})();
if(cljs.core.truth_(inst_59198)){
var statearr_59298_60359 = state_59282__$1;
(statearr_59298_60359[(1)] = (5));

} else {
var statearr_59299_60360 = state_59282__$1;
(statearr_59299_60360[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (15))){
var state_59282__$1 = state_59282;
var statearr_59304_60361 = state_59282__$1;
(statearr_59304_60361[(2)] = null);

(statearr_59304_60361[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (21))){
var state_59282__$1 = state_59282;
var statearr_59305_60362 = state_59282__$1;
(statearr_59305_60362[(2)] = null);

(statearr_59305_60362[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (13))){
var inst_59212 = (state_59282[(12)]);
var inst_59209 = (state_59282[(9)]);
var inst_59210 = (state_59282[(10)]);
var inst_59211 = (state_59282[(11)]);
var inst_59243 = (state_59282[(2)]);
var inst_59245 = (inst_59212 + (1));
var tmp59301 = inst_59211;
var tmp59302 = inst_59209;
var tmp59303 = inst_59210;
var inst_59209__$1 = tmp59302;
var inst_59210__$1 = tmp59303;
var inst_59211__$1 = tmp59301;
var inst_59212__$1 = inst_59245;
var state_59282__$1 = (function (){var statearr_59306 = state_59282;
(statearr_59306[(14)] = inst_59243);

(statearr_59306[(9)] = inst_59209__$1);

(statearr_59306[(10)] = inst_59210__$1);

(statearr_59306[(11)] = inst_59211__$1);

(statearr_59306[(12)] = inst_59212__$1);

return statearr_59306;
})();
var statearr_59307_60363 = state_59282__$1;
(statearr_59307_60363[(2)] = null);

(statearr_59307_60363[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (22))){
var state_59282__$1 = state_59282;
var statearr_59308_60365 = state_59282__$1;
(statearr_59308_60365[(2)] = null);

(statearr_59308_60365[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (6))){
var inst_59196 = (state_59282[(13)]);
var inst_59207 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_59196) : f.call(null,inst_59196));
var inst_59208 = cljs.core.seq(inst_59207);
var inst_59209 = inst_59208;
var inst_59210 = null;
var inst_59211 = (0);
var inst_59212 = (0);
var state_59282__$1 = (function (){var statearr_59309 = state_59282;
(statearr_59309[(9)] = inst_59209);

(statearr_59309[(10)] = inst_59210);

(statearr_59309[(11)] = inst_59211);

(statearr_59309[(12)] = inst_59212);

return statearr_59309;
})();
var statearr_59310_60367 = state_59282__$1;
(statearr_59310_60367[(2)] = null);

(statearr_59310_60367[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (17))){
var inst_59248 = (state_59282[(7)]);
var inst_59252 = cljs.core.chunk_first(inst_59248);
var inst_59253 = cljs.core.chunk_rest(inst_59248);
var inst_59254 = cljs.core.count(inst_59252);
var inst_59209 = inst_59253;
var inst_59210 = inst_59252;
var inst_59211 = inst_59254;
var inst_59212 = (0);
var state_59282__$1 = (function (){var statearr_59312 = state_59282;
(statearr_59312[(9)] = inst_59209);

(statearr_59312[(10)] = inst_59210);

(statearr_59312[(11)] = inst_59211);

(statearr_59312[(12)] = inst_59212);

return statearr_59312;
})();
var statearr_59313_60368 = state_59282__$1;
(statearr_59313_60368[(2)] = null);

(statearr_59313_60368[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (3))){
var inst_59280 = (state_59282[(2)]);
var state_59282__$1 = state_59282;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59282__$1,inst_59280);
} else {
if((state_val_59285 === (12))){
var inst_59268 = (state_59282[(2)]);
var state_59282__$1 = state_59282;
var statearr_59314_60369 = state_59282__$1;
(statearr_59314_60369[(2)] = inst_59268);

(statearr_59314_60369[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (2))){
var state_59282__$1 = state_59282;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59282__$1,(4),in$);
} else {
if((state_val_59285 === (23))){
var inst_59276 = (state_59282[(2)]);
var state_59282__$1 = state_59282;
var statearr_59315_60370 = state_59282__$1;
(statearr_59315_60370[(2)] = inst_59276);

(statearr_59315_60370[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (19))){
var inst_59263 = (state_59282[(2)]);
var state_59282__$1 = state_59282;
var statearr_59316_60372 = state_59282__$1;
(statearr_59316_60372[(2)] = inst_59263);

(statearr_59316_60372[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (11))){
var inst_59209 = (state_59282[(9)]);
var inst_59248 = (state_59282[(7)]);
var inst_59248__$1 = cljs.core.seq(inst_59209);
var state_59282__$1 = (function (){var statearr_59317 = state_59282;
(statearr_59317[(7)] = inst_59248__$1);

return statearr_59317;
})();
if(inst_59248__$1){
var statearr_59318_60373 = state_59282__$1;
(statearr_59318_60373[(1)] = (14));

} else {
var statearr_59319_60374 = state_59282__$1;
(statearr_59319_60374[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (9))){
var inst_59270 = (state_59282[(2)]);
var inst_59271 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_59282__$1 = (function (){var statearr_59320 = state_59282;
(statearr_59320[(15)] = inst_59270);

return statearr_59320;
})();
if(cljs.core.truth_(inst_59271)){
var statearr_59321_60376 = state_59282__$1;
(statearr_59321_60376[(1)] = (21));

} else {
var statearr_59322_60377 = state_59282__$1;
(statearr_59322_60377[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (5))){
var inst_59200 = cljs.core.async.close_BANG_(out);
var state_59282__$1 = state_59282;
var statearr_59325_60378 = state_59282__$1;
(statearr_59325_60378[(2)] = inst_59200);

(statearr_59325_60378[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (14))){
var inst_59248 = (state_59282[(7)]);
var inst_59250 = cljs.core.chunked_seq_QMARK_(inst_59248);
var state_59282__$1 = state_59282;
if(inst_59250){
var statearr_59328_60379 = state_59282__$1;
(statearr_59328_60379[(1)] = (17));

} else {
var statearr_59329_60380 = state_59282__$1;
(statearr_59329_60380[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (16))){
var inst_59266 = (state_59282[(2)]);
var state_59282__$1 = state_59282;
var statearr_59331_60381 = state_59282__$1;
(statearr_59331_60381[(2)] = inst_59266);

(statearr_59331_60381[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59285 === (10))){
var inst_59210 = (state_59282[(10)]);
var inst_59212 = (state_59282[(12)]);
var inst_59241 = cljs.core._nth(inst_59210,inst_59212);
var state_59282__$1 = state_59282;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59282__$1,(13),out,inst_59241);
} else {
if((state_val_59285 === (18))){
var inst_59248 = (state_59282[(7)]);
var inst_59257 = cljs.core.first(inst_59248);
var state_59282__$1 = state_59282;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59282__$1,(20),out,inst_59257);
} else {
if((state_val_59285 === (8))){
var inst_59212 = (state_59282[(12)]);
var inst_59211 = (state_59282[(11)]);
var inst_59216 = (inst_59212 < inst_59211);
var inst_59217 = inst_59216;
var state_59282__$1 = state_59282;
if(cljs.core.truth_(inst_59217)){
var statearr_59334_60385 = state_59282__$1;
(statearr_59334_60385[(1)] = (10));

} else {
var statearr_59335_60386 = state_59282__$1;
(statearr_59335_60386[(1)] = (11));

}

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
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__56916__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__56916__auto____0 = (function (){
var statearr_59337 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59337[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__56916__auto__);

(statearr_59337[(1)] = (1));

return statearr_59337;
});
var cljs$core$async$mapcat_STAR__$_state_machine__56916__auto____1 = (function (state_59282){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_59282);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e59338){var ex__56919__auto__ = e59338;
var statearr_59339_60387 = state_59282;
(statearr_59339_60387[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_59282[(4)]))){
var statearr_59340_60388 = state_59282;
(statearr_59340_60388[(1)] = cljs.core.first((state_59282[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60389 = state_59282;
state_59282 = G__60389;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__56916__auto__ = function(state_59282){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__56916__auto____1.call(this,state_59282);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__56916__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__56916__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_59341 = f__57435__auto__();
(statearr_59341[(6)] = c__57434__auto__);

return statearr_59341;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));

return c__57434__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__59347 = arguments.length;
switch (G__59347) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__59349 = arguments.length;
switch (G__59349) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__59355 = arguments.length;
switch (G__59355) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__57434__auto___60401 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_59384){
var state_val_59385 = (state_59384[(1)]);
if((state_val_59385 === (7))){
var inst_59379 = (state_59384[(2)]);
var state_59384__$1 = state_59384;
var statearr_59386_60402 = state_59384__$1;
(statearr_59386_60402[(2)] = inst_59379);

(statearr_59386_60402[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59385 === (1))){
var inst_59360 = null;
var state_59384__$1 = (function (){var statearr_59387 = state_59384;
(statearr_59387[(7)] = inst_59360);

return statearr_59387;
})();
var statearr_59388_60403 = state_59384__$1;
(statearr_59388_60403[(2)] = null);

(statearr_59388_60403[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59385 === (4))){
var inst_59363 = (state_59384[(8)]);
var inst_59363__$1 = (state_59384[(2)]);
var inst_59365 = (inst_59363__$1 == null);
var inst_59366 = cljs.core.not(inst_59365);
var state_59384__$1 = (function (){var statearr_59389 = state_59384;
(statearr_59389[(8)] = inst_59363__$1);

return statearr_59389;
})();
if(inst_59366){
var statearr_59390_60404 = state_59384__$1;
(statearr_59390_60404[(1)] = (5));

} else {
var statearr_59391_60405 = state_59384__$1;
(statearr_59391_60405[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59385 === (6))){
var state_59384__$1 = state_59384;
var statearr_59392_60408 = state_59384__$1;
(statearr_59392_60408[(2)] = null);

(statearr_59392_60408[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59385 === (3))){
var inst_59381 = (state_59384[(2)]);
var inst_59382 = cljs.core.async.close_BANG_(out);
var state_59384__$1 = (function (){var statearr_59393 = state_59384;
(statearr_59393[(9)] = inst_59381);

return statearr_59393;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_59384__$1,inst_59382);
} else {
if((state_val_59385 === (2))){
var state_59384__$1 = state_59384;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59384__$1,(4),ch);
} else {
if((state_val_59385 === (11))){
var inst_59363 = (state_59384[(8)]);
var inst_59373 = (state_59384[(2)]);
var inst_59360 = inst_59363;
var state_59384__$1 = (function (){var statearr_59396 = state_59384;
(statearr_59396[(10)] = inst_59373);

(statearr_59396[(7)] = inst_59360);

return statearr_59396;
})();
var statearr_59397_60410 = state_59384__$1;
(statearr_59397_60410[(2)] = null);

(statearr_59397_60410[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59385 === (9))){
var inst_59363 = (state_59384[(8)]);
var state_59384__$1 = state_59384;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59384__$1,(11),out,inst_59363);
} else {
if((state_val_59385 === (5))){
var inst_59363 = (state_59384[(8)]);
var inst_59360 = (state_59384[(7)]);
var inst_59368 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_59363,inst_59360);
var state_59384__$1 = state_59384;
if(inst_59368){
var statearr_59401_60412 = state_59384__$1;
(statearr_59401_60412[(1)] = (8));

} else {
var statearr_59402_60413 = state_59384__$1;
(statearr_59402_60413[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59385 === (10))){
var inst_59376 = (state_59384[(2)]);
var state_59384__$1 = state_59384;
var statearr_59404_60414 = state_59384__$1;
(statearr_59404_60414[(2)] = inst_59376);

(statearr_59404_60414[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59385 === (8))){
var inst_59360 = (state_59384[(7)]);
var tmp59400 = inst_59360;
var inst_59360__$1 = tmp59400;
var state_59384__$1 = (function (){var statearr_59406 = state_59384;
(statearr_59406[(7)] = inst_59360__$1);

return statearr_59406;
})();
var statearr_59407_60421 = state_59384__$1;
(statearr_59407_60421[(2)] = null);

(statearr_59407_60421[(1)] = (2));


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
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_59409 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_59409[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_59409[(1)] = (1));

return statearr_59409;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_59384){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_59384);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e59411){var ex__56919__auto__ = e59411;
var statearr_59412_60425 = state_59384;
(statearr_59412_60425[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_59384[(4)]))){
var statearr_59413_60426 = state_59384;
(statearr_59413_60426[(1)] = cljs.core.first((state_59384[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60428 = state_59384;
state_59384 = G__60428;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_59384){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_59384);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_59414 = f__57435__auto__();
(statearr_59414[(6)] = c__57434__auto___60401);

return statearr_59414;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__59416 = arguments.length;
switch (G__59416) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__57434__auto___60433 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_59461){
var state_val_59462 = (state_59461[(1)]);
if((state_val_59462 === (7))){
var inst_59457 = (state_59461[(2)]);
var state_59461__$1 = state_59461;
var statearr_59471_60434 = state_59461__$1;
(statearr_59471_60434[(2)] = inst_59457);

(statearr_59471_60434[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (1))){
var inst_59421 = (new Array(n));
var inst_59422 = inst_59421;
var inst_59423 = (0);
var state_59461__$1 = (function (){var statearr_59473 = state_59461;
(statearr_59473[(7)] = inst_59422);

(statearr_59473[(8)] = inst_59423);

return statearr_59473;
})();
var statearr_59474_60435 = state_59461__$1;
(statearr_59474_60435[(2)] = null);

(statearr_59474_60435[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (4))){
var inst_59426 = (state_59461[(9)]);
var inst_59426__$1 = (state_59461[(2)]);
var inst_59427 = (inst_59426__$1 == null);
var inst_59428 = cljs.core.not(inst_59427);
var state_59461__$1 = (function (){var statearr_59476 = state_59461;
(statearr_59476[(9)] = inst_59426__$1);

return statearr_59476;
})();
if(inst_59428){
var statearr_59477_60436 = state_59461__$1;
(statearr_59477_60436[(1)] = (5));

} else {
var statearr_59478_60437 = state_59461__$1;
(statearr_59478_60437[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (15))){
var inst_59451 = (state_59461[(2)]);
var state_59461__$1 = state_59461;
var statearr_59479_60438 = state_59461__$1;
(statearr_59479_60438[(2)] = inst_59451);

(statearr_59479_60438[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (13))){
var state_59461__$1 = state_59461;
var statearr_59485_60439 = state_59461__$1;
(statearr_59485_60439[(2)] = null);

(statearr_59485_60439[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (6))){
var inst_59423 = (state_59461[(8)]);
var inst_59447 = (inst_59423 > (0));
var state_59461__$1 = state_59461;
if(cljs.core.truth_(inst_59447)){
var statearr_59491_60440 = state_59461__$1;
(statearr_59491_60440[(1)] = (12));

} else {
var statearr_59496_60441 = state_59461__$1;
(statearr_59496_60441[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (3))){
var inst_59459 = (state_59461[(2)]);
var state_59461__$1 = state_59461;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59461__$1,inst_59459);
} else {
if((state_val_59462 === (12))){
var inst_59422 = (state_59461[(7)]);
var inst_59449 = cljs.core.vec(inst_59422);
var state_59461__$1 = state_59461;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59461__$1,(15),out,inst_59449);
} else {
if((state_val_59462 === (2))){
var state_59461__$1 = state_59461;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59461__$1,(4),ch);
} else {
if((state_val_59462 === (11))){
var inst_59440 = (state_59461[(2)]);
var inst_59442 = (new Array(n));
var inst_59422 = inst_59442;
var inst_59423 = (0);
var state_59461__$1 = (function (){var statearr_59503 = state_59461;
(statearr_59503[(10)] = inst_59440);

(statearr_59503[(7)] = inst_59422);

(statearr_59503[(8)] = inst_59423);

return statearr_59503;
})();
var statearr_59504_60444 = state_59461__$1;
(statearr_59504_60444[(2)] = null);

(statearr_59504_60444[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (9))){
var inst_59422 = (state_59461[(7)]);
var inst_59438 = cljs.core.vec(inst_59422);
var state_59461__$1 = state_59461;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59461__$1,(11),out,inst_59438);
} else {
if((state_val_59462 === (5))){
var inst_59422 = (state_59461[(7)]);
var inst_59423 = (state_59461[(8)]);
var inst_59426 = (state_59461[(9)]);
var inst_59431 = (state_59461[(11)]);
var inst_59430 = (inst_59422[inst_59423] = inst_59426);
var inst_59431__$1 = (inst_59423 + (1));
var inst_59432 = (inst_59431__$1 < n);
var state_59461__$1 = (function (){var statearr_59510 = state_59461;
(statearr_59510[(12)] = inst_59430);

(statearr_59510[(11)] = inst_59431__$1);

return statearr_59510;
})();
if(cljs.core.truth_(inst_59432)){
var statearr_59511_60448 = state_59461__$1;
(statearr_59511_60448[(1)] = (8));

} else {
var statearr_59512_60449 = state_59461__$1;
(statearr_59512_60449[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (14))){
var inst_59454 = (state_59461[(2)]);
var inst_59455 = cljs.core.async.close_BANG_(out);
var state_59461__$1 = (function (){var statearr_59516 = state_59461;
(statearr_59516[(13)] = inst_59454);

return statearr_59516;
})();
var statearr_59517_60450 = state_59461__$1;
(statearr_59517_60450[(2)] = inst_59455);

(statearr_59517_60450[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (10))){
var inst_59445 = (state_59461[(2)]);
var state_59461__$1 = state_59461;
var statearr_59518_60451 = state_59461__$1;
(statearr_59518_60451[(2)] = inst_59445);

(statearr_59518_60451[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59462 === (8))){
var inst_59422 = (state_59461[(7)]);
var inst_59431 = (state_59461[(11)]);
var tmp59515 = inst_59422;
var inst_59422__$1 = tmp59515;
var inst_59423 = inst_59431;
var state_59461__$1 = (function (){var statearr_59519 = state_59461;
(statearr_59519[(7)] = inst_59422__$1);

(statearr_59519[(8)] = inst_59423);

return statearr_59519;
})();
var statearr_59520_60452 = state_59461__$1;
(statearr_59520_60452[(2)] = null);

(statearr_59520_60452[(1)] = (2));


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
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_59521 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59521[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_59521[(1)] = (1));

return statearr_59521;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_59461){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_59461);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e59522){var ex__56919__auto__ = e59522;
var statearr_59523_60456 = state_59461;
(statearr_59523_60456[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_59461[(4)]))){
var statearr_59524_60457 = state_59461;
(statearr_59524_60457[(1)] = cljs.core.first((state_59461[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60458 = state_59461;
state_59461 = G__60458;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_59461){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_59461);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_59526 = f__57435__auto__();
(statearr_59526[(6)] = c__57434__auto___60433);

return statearr_59526;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__59528 = arguments.length;
switch (G__59528) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__57434__auto___60461 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__57435__auto__ = (function (){var switch__56915__auto__ = (function (state_59574){
var state_val_59575 = (state_59574[(1)]);
if((state_val_59575 === (7))){
var inst_59570 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
var statearr_59578_60463 = state_59574__$1;
(statearr_59578_60463[(2)] = inst_59570);

(statearr_59578_60463[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (1))){
var inst_59530 = [];
var inst_59531 = inst_59530;
var inst_59532 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_59574__$1 = (function (){var statearr_59579 = state_59574;
(statearr_59579[(7)] = inst_59531);

(statearr_59579[(8)] = inst_59532);

return statearr_59579;
})();
var statearr_59580_60464 = state_59574__$1;
(statearr_59580_60464[(2)] = null);

(statearr_59580_60464[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (4))){
var inst_59535 = (state_59574[(9)]);
var inst_59535__$1 = (state_59574[(2)]);
var inst_59536 = (inst_59535__$1 == null);
var inst_59537 = cljs.core.not(inst_59536);
var state_59574__$1 = (function (){var statearr_59586 = state_59574;
(statearr_59586[(9)] = inst_59535__$1);

return statearr_59586;
})();
if(inst_59537){
var statearr_59587_60466 = state_59574__$1;
(statearr_59587_60466[(1)] = (5));

} else {
var statearr_59589_60467 = state_59574__$1;
(statearr_59589_60467[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (15))){
var inst_59531 = (state_59574[(7)]);
var inst_59562 = cljs.core.vec(inst_59531);
var state_59574__$1 = state_59574;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59574__$1,(18),out,inst_59562);
} else {
if((state_val_59575 === (13))){
var inst_59557 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
var statearr_59591_60468 = state_59574__$1;
(statearr_59591_60468[(2)] = inst_59557);

(statearr_59591_60468[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (6))){
var inst_59531 = (state_59574[(7)]);
var inst_59559 = inst_59531.length;
var inst_59560 = (inst_59559 > (0));
var state_59574__$1 = state_59574;
if(cljs.core.truth_(inst_59560)){
var statearr_59592_60469 = state_59574__$1;
(statearr_59592_60469[(1)] = (15));

} else {
var statearr_59593_60470 = state_59574__$1;
(statearr_59593_60470[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (17))){
var inst_59567 = (state_59574[(2)]);
var inst_59568 = cljs.core.async.close_BANG_(out);
var state_59574__$1 = (function (){var statearr_59594 = state_59574;
(statearr_59594[(10)] = inst_59567);

return statearr_59594;
})();
var statearr_59595_60472 = state_59574__$1;
(statearr_59595_60472[(2)] = inst_59568);

(statearr_59595_60472[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (3))){
var inst_59572 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
return cljs.core.async.impl.ioc_helpers.return_chan(state_59574__$1,inst_59572);
} else {
if((state_val_59575 === (12))){
var inst_59531 = (state_59574[(7)]);
var inst_59550 = cljs.core.vec(inst_59531);
var state_59574__$1 = state_59574;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_59574__$1,(14),out,inst_59550);
} else {
if((state_val_59575 === (2))){
var state_59574__$1 = state_59574;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_59574__$1,(4),ch);
} else {
if((state_val_59575 === (11))){
var inst_59531 = (state_59574[(7)]);
var inst_59535 = (state_59574[(9)]);
var inst_59539 = (state_59574[(11)]);
var inst_59547 = inst_59531.push(inst_59535);
var tmp59598 = inst_59531;
var inst_59531__$1 = tmp59598;
var inst_59532 = inst_59539;
var state_59574__$1 = (function (){var statearr_59599 = state_59574;
(statearr_59599[(12)] = inst_59547);

(statearr_59599[(7)] = inst_59531__$1);

(statearr_59599[(8)] = inst_59532);

return statearr_59599;
})();
var statearr_59604_60473 = state_59574__$1;
(statearr_59604_60473[(2)] = null);

(statearr_59604_60473[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (9))){
var inst_59532 = (state_59574[(8)]);
var inst_59543 = cljs.core.keyword_identical_QMARK_(inst_59532,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_59574__$1 = state_59574;
var statearr_59605_60475 = state_59574__$1;
(statearr_59605_60475[(2)] = inst_59543);

(statearr_59605_60475[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (5))){
var inst_59535 = (state_59574[(9)]);
var inst_59539 = (state_59574[(11)]);
var inst_59532 = (state_59574[(8)]);
var inst_59540 = (state_59574[(13)]);
var inst_59539__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_59535) : f.call(null,inst_59535));
var inst_59540__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_59539__$1,inst_59532);
var state_59574__$1 = (function (){var statearr_59609 = state_59574;
(statearr_59609[(11)] = inst_59539__$1);

(statearr_59609[(13)] = inst_59540__$1);

return statearr_59609;
})();
if(inst_59540__$1){
var statearr_59610_60476 = state_59574__$1;
(statearr_59610_60476[(1)] = (8));

} else {
var statearr_59611_60478 = state_59574__$1;
(statearr_59611_60478[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (14))){
var inst_59535 = (state_59574[(9)]);
var inst_59539 = (state_59574[(11)]);
var inst_59552 = (state_59574[(2)]);
var inst_59553 = [];
var inst_59554 = inst_59553.push(inst_59535);
var inst_59531 = inst_59553;
var inst_59532 = inst_59539;
var state_59574__$1 = (function (){var statearr_59619 = state_59574;
(statearr_59619[(14)] = inst_59552);

(statearr_59619[(15)] = inst_59554);

(statearr_59619[(7)] = inst_59531);

(statearr_59619[(8)] = inst_59532);

return statearr_59619;
})();
var statearr_59620_60479 = state_59574__$1;
(statearr_59620_60479[(2)] = null);

(statearr_59620_60479[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (16))){
var state_59574__$1 = state_59574;
var statearr_59622_60480 = state_59574__$1;
(statearr_59622_60480[(2)] = null);

(statearr_59622_60480[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (10))){
var inst_59545 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
if(cljs.core.truth_(inst_59545)){
var statearr_59623_60482 = state_59574__$1;
(statearr_59623_60482[(1)] = (11));

} else {
var statearr_59625_60483 = state_59574__$1;
(statearr_59625_60483[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (18))){
var inst_59564 = (state_59574[(2)]);
var state_59574__$1 = state_59574;
var statearr_59628_60484 = state_59574__$1;
(statearr_59628_60484[(2)] = inst_59564);

(statearr_59628_60484[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_59575 === (8))){
var inst_59540 = (state_59574[(13)]);
var state_59574__$1 = state_59574;
var statearr_59629_60485 = state_59574__$1;
(statearr_59629_60485[(2)] = inst_59540);

(statearr_59629_60485[(1)] = (10));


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
var cljs$core$async$state_machine__56916__auto__ = null;
var cljs$core$async$state_machine__56916__auto____0 = (function (){
var statearr_59633 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_59633[(0)] = cljs$core$async$state_machine__56916__auto__);

(statearr_59633[(1)] = (1));

return statearr_59633;
});
var cljs$core$async$state_machine__56916__auto____1 = (function (state_59574){
while(true){
var ret_value__56917__auto__ = (function (){try{while(true){
var result__56918__auto__ = switch__56915__auto__(state_59574);
if(cljs.core.keyword_identical_QMARK_(result__56918__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__56918__auto__;
}
break;
}
}catch (e59634){var ex__56919__auto__ = e59634;
var statearr_59635_60486 = state_59574;
(statearr_59635_60486[(2)] = ex__56919__auto__);


if(cljs.core.seq((state_59574[(4)]))){
var statearr_59637_60487 = state_59574;
(statearr_59637_60487[(1)] = cljs.core.first((state_59574[(4)])));

} else {
throw ex__56919__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__56917__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__60488 = state_59574;
state_59574 = G__60488;
continue;
} else {
return ret_value__56917__auto__;
}
break;
}
});
cljs$core$async$state_machine__56916__auto__ = function(state_59574){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__56916__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__56916__auto____1.call(this,state_59574);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__56916__auto____0;
cljs$core$async$state_machine__56916__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__56916__auto____1;
return cljs$core$async$state_machine__56916__auto__;
})()
})();
var state__57436__auto__ = (function (){var statearr_59641 = f__57435__auto__();
(statearr_59641[(6)] = c__57434__auto___60461);

return statearr_59641;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__57436__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
