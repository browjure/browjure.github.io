import "./cljs_env.js";
import "./cljs.core.js";
import "./taoensso.encore.js";
import "./taoensso.sente.interfaces.js";
goog.provide('taoensso.sente.packers.edn');

/**
* @constructor
 * @implements {taoensso.sente.interfaces.IPacker2}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786 = (function (meta64787){
this.meta64787 = meta64787;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_64788,meta64787__$1){
var self__ = this;
var _64788__$1 = this;
return (new taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786(meta64787__$1));
}));

(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_64788){
var self__ = this;
var _64788__$1 = this;
return self__.meta64787;
}));

(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.prototype.taoensso$sente$interfaces$IPacker2$ = cljs.core.PROTOCOL_SENTINEL);

(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.prototype.taoensso$sente$interfaces$IPacker2$pack$arity$4 = (function (_,ws_QMARK_,clj,cb_fn){
var self__ = this;
var ___$1 = this;
var G__64798 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),taoensso.encore.pr_edn(clj)], null);
return (cb_fn.cljs$core$IFn$_invoke$arity$1 ? cb_fn.cljs$core$IFn$_invoke$arity$1(G__64798) : cb_fn.call(null,G__64798));
}));

(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.prototype.taoensso$sente$interfaces$IPacker2$unpack$arity$4 = (function (_,ws_QMARK_,packed,cb_fn){
var self__ = this;
var ___$1 = this;
var G__64803 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),taoensso.encore.read_edn.cljs$core$IFn$_invoke$arity$1(packed)], null);
return (cb_fn.cljs$core$IFn$_invoke$arity$1 ? cb_fn.cljs$core$IFn$_invoke$arity$1(G__64803) : cb_fn.call(null,G__64803));
}));

(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta64787","meta64787",1587454287,null)], null);
}));

(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.cljs$lang$type = true);

(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.cljs$lang$ctorStr = "taoensso.sente.packers.edn/t_taoensso$sente$packers$edn64786");

(taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"taoensso.sente.packers.edn/t_taoensso$sente$packers$edn64786");
}));

/**
 * Positional factory function for taoensso.sente.packers.edn/t_taoensso$sente$packers$edn64786.
 */
taoensso.sente.packers.edn.__GT_t_taoensso$sente$packers$edn64786 = (function taoensso$sente$packers$edn$__GT_t_taoensso$sente$packers$edn64786(meta64787){
return (new taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786(meta64787));
});


/**
 * Returns Sente packer that uses the EDN text format.
 *   A reasonable default choice for most users.
 */
taoensso.sente.packers.edn.get_packer = (function taoensso$sente$packers$edn$get_packer(){
return (new taoensso.sente.packers.edn.t_taoensso$sente$packers$edn64786(cljs.core.PersistentArrayMap.EMPTY));
});

//# sourceMappingURL=taoensso.sente.packers.edn.js.map
