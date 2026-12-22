import "./cljs_env.js";
import "./cljs.core.js";
import "./taoensso.trove.utils.js";
import "./taoensso.trove.console.js";
goog.provide('taoensso.trove');
/**
 * Optional context map (state) attached to all Trove logs.
 *   Default (root) value is nil.
 * 
 *   Useful for dynamically attaching arbitrary app-level state to logs.
 * 
 *   Re/bind dynamic        value using `with-ctx`, `with-ctx+`, or `binding`.
 *   Modify  root (default) value using `set-root-ctx!`.
 * 
 *   As with all dynamic Clojure vars, binding conveyance applies when using
 *   futures, agents, etc.
 */
taoensso.trove._STAR_ctx_STAR_ = null;
/**
 * Returns ?map `new-ctx` given ?map `old-ctx` and an update map or fn.
 */
taoensso.trove.update_ctx = (function taoensso$trove$update_ctx(old_ctx,update_map_or_fn){
if((update_map_or_fn == null)){
return old_ctx;
} else {
if(cljs.core.map_QMARK_(update_map_or_fn)){
return cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([old_ctx,update_map_or_fn], 0));
} else {
if(cljs.core.ifn_QMARK_(update_map_or_fn)){
return (update_map_or_fn.cljs$core$IFn$_invoke$arity$1 ? update_map_or_fn.cljs$core$IFn$_invoke$arity$1(old_ctx) : update_map_or_fn.call(null,old_ctx));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("Unexpected context update",new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"context","context",-830191113),new cljs.core.Symbol("taoensso.trove","update-ctx","taoensso.trove/update-ctx",2138639620,null),new cljs.core.Keyword(null,"param","param",2013631823),new cljs.core.Symbol(null,"update-map-or-fn","update-map-or-fn",1067081399,null),new cljs.core.Keyword(null,"arg","arg",-1747261837),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),update_map_or_fn,new cljs.core.Keyword(null,"type","type",1174270348),cljs.core.type(update_map_or_fn)], null),new cljs.core.Keyword(null,"expected","expected",1583670997),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [null,"null",new cljs.core.Symbol(null,"map","map",-1282745308,null),"null",new cljs.core.Symbol(null,"fn","fn",465265323,null),"null"], null), null)], null));

}
}
}
});
/**
 * The value of this var determines the Trove backend,
 *   i.e. what happens on `trove/log!` calls.
 * 
 *   When `nil`, all `trove/log!` calls will noop.
 *   Otherwise value should be a (fn [ns coords level id payload_]) with:
 * 
 *  `ns` ------- String namespace  of   `log!` callsite, e.g. "my-app.utils"
 *  `coords` --- ?[line column]    of   `log!` callsite, may be lost (nil) for macros wrapping `log!`
 * 
 *  `level` ----  Keyword `:level` from `log!` call ∈ #{:trace :debug :info :warn :error :fatal :report}
 *  `id` ------- ?Keyword `:id`    from `log!` call, e.g. `:auth/login`, `::order-complete`, etc.
 * 
 *  `payload_` - {:keys [ctx msg data error kvs]}, MAY be wrapped with `delay` so access with `force`:
 *    `:ctx` --- ?Map    `*ctx*` value at   `log!` call time
 *    `:msg` --- ?String `:msg`        from `log!` call
 *    `:data` -- ?Map    `:data`       from `log!` call, e.g. {:user-id 1234}
 *    `:error` - ?Error  `:error`      from `log!` call, (`java.lang.Throwable`, `js/Error`, or nil)
 *    `:kvs` --- ?Map of any other kvs from `log!` call, handy for custom `log-fn` opts, etc.
 * 
 *   The configured `log-fn` may filter (conditionally noop), or produce the
 *   relevant logging side effects (printing, etc.).
 * 
 *   The configured `log-fn` will be called SYNCHRONOUSLY so:
 *  - It should implement appropriate async/threading/backpressure for expensive work.
 *  - It has access to `trove/log!` calling thread/context (can be handy).
 *  - It has access to `trove/*ctx*` for filtering.
 * 
 *   Config:
 *  Change dynamic value with `binding`.
 *  Change root    value with `set-log-fn!`.
 * 
 *  Basic fns are provided for some common backends, see `taoensso.trove.x/get-log-fn`
 *  with x ∈ #{console telemere timbre mulog tools-logging slf4j} (default console).
 */
taoensso.trove._STAR_log_fn_STAR_ = taoensso.trove.console.get_log_fn.cljs$core$IFn$_invoke$arity$0();
/**
 * For custom backend (log-fn) authors that wish to support `with-ctx-bridge`.
 *   Returns given `log-fn` wrapped with appropriate metadata (retain this!).
 * 
 *   Given `wrap-ctx-fn` should be a (fn [ctx thunk]) -> (with-native-ctx ctx (thunk)):
 *  It will be called by `with-ctx-bridge` when `trove/*ctx*` is non-empty.
 *  It should establish relevant native context, then execute and return (thunk).
 */
taoensso.trove.add_ctx_bridge = (function taoensso$trove$add_ctx_bridge(log_fn,wrap_ctx_fn){
return taoensso.trove.utils.assoc_log_fn_meta(log_fn,new cljs.core.Keyword("taoensso.trove","wrap-ctx-fn","taoensso.trove/wrap-ctx-fn",1739011444),wrap_ctx_fn);
});
taoensso.trove.call_with_ctx_bridge = (function taoensso$trove$call_with_ctx_bridge(ctx,thunk){
if(cljs.core.seq(ctx)){
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.meta(taoensso.trove._STAR_log_fn_STAR_),new cljs.core.Keyword("taoensso.trove","wrap-ctx-fn","taoensso.trove/wrap-ctx-fn",1739011444));
if(cljs.core.truth_(temp__5823__auto__)){
var wrap_ctx_fn = temp__5823__auto__;
return (wrap_ctx_fn.cljs$core$IFn$_invoke$arity$2 ? wrap_ctx_fn.cljs$core$IFn$_invoke$arity$2(ctx,thunk) : wrap_ctx_fn.call(null,ctx,thunk));
} else {
return (thunk.cljs$core$IFn$_invoke$arity$0 ? thunk.cljs$core$IFn$_invoke$arity$0() : thunk.call(null));
}
} else {
return (thunk.cljs$core$IFn$_invoke$arity$0 ? thunk.cljs$core$IFn$_invoke$arity$0() : thunk.call(null));
}
});

//# sourceMappingURL=taoensso.trove.js.map
