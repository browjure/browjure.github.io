import "./cljs_env.js";
import "./cljs.core.js";
import "./taoensso.encore.js";
import "./taoensso.truss.js";
import "./cognitect.transit.js";
import "./taoensso.sente.interfaces.js";
goog.provide('taoensso.sente.packers.transit');
/**
 * Returns thread-safe (fn [x-to-write])
 */
taoensso.sente.packers.transit.get_writer_fn = taoensso.encore.fmemoize((function (fmt,opts){
var writer = cognitect.transit.writer.cljs$core$IFn$_invoke$arity$2(fmt,opts);
return (function (x){
return cognitect.transit.write(writer,x);
});
}));
/**
 * Returns thread-safe (fn [str-to-read])
 */
taoensso.sente.packers.transit.get_reader_fn = taoensso.encore.fmemoize((function (fmt,opts){
var reader = cognitect.transit.reader.cljs$core$IFn$_invoke$arity$2(fmt,opts);
return (function (s){
return cognitect.transit.read(reader,s);
});
}));

/**
* @constructor
 * @implements {taoensso.sente.interfaces.IPacker2}
*/
taoensso.sente.packers.transit.TransitPacker = (function (transit_fmt,writer_opts,reader_opts){
this.transit_fmt = transit_fmt;
this.writer_opts = writer_opts;
this.reader_opts = reader_opts;
});
(taoensso.sente.packers.transit.TransitPacker.prototype.taoensso$sente$interfaces$IPacker2$ = cljs.core.PROTOCOL_SENTINEL);

(taoensso.sente.packers.transit.TransitPacker.prototype.taoensso$sente$interfaces$IPacker2$pack$arity$4 = (function (_,ws_QMARK_,clj,cb_fn){
var self__ = this;
var ___$1 = this;
var G__64806 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(function (){var fexpr__64807 = taoensso.sente.packers.transit.get_writer_fn(self__.transit_fmt,self__.writer_opts);
return (fexpr__64807.cljs$core$IFn$_invoke$arity$1 ? fexpr__64807.cljs$core$IFn$_invoke$arity$1(clj) : fexpr__64807.call(null,clj));
})()], null);
return (cb_fn.cljs$core$IFn$_invoke$arity$1 ? cb_fn.cljs$core$IFn$_invoke$arity$1(G__64806) : cb_fn.call(null,G__64806));
}));

(taoensso.sente.packers.transit.TransitPacker.prototype.taoensso$sente$interfaces$IPacker2$unpack$arity$4 = (function (_,ws_QMARK_,packed,cb_fn){
var self__ = this;
var ___$1 = this;
var G__64809 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),(function (){var fexpr__64810 = taoensso.sente.packers.transit.get_reader_fn(self__.transit_fmt,self__.reader_opts);
return (fexpr__64810.cljs$core$IFn$_invoke$arity$1 ? fexpr__64810.cljs$core$IFn$_invoke$arity$1(packed) : fexpr__64810.call(null,packed));
})()], null);
return (cb_fn.cljs$core$IFn$_invoke$arity$1 ? cb_fn.cljs$core$IFn$_invoke$arity$1(G__64809) : cb_fn.call(null,G__64809));
}));

(taoensso.sente.packers.transit.TransitPacker.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"transit-fmt","transit-fmt",913727703,null),new cljs.core.Symbol(null,"writer-opts","writer-opts",1122222818,null),new cljs.core.Symbol(null,"reader-opts","reader-opts",-1524615329,null)], null);
}));

(taoensso.sente.packers.transit.TransitPacker.cljs$lang$type = true);

(taoensso.sente.packers.transit.TransitPacker.cljs$lang$ctorStr = "taoensso.sente.packers.transit/TransitPacker");

(taoensso.sente.packers.transit.TransitPacker.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"taoensso.sente.packers.transit/TransitPacker");
}));

/**
 * Positional factory function for taoensso.sente.packers.transit/TransitPacker.
 */
taoensso.sente.packers.transit.__GT_TransitPacker = (function taoensso$sente$packers$transit$__GT_TransitPacker(transit_fmt,writer_opts,reader_opts){
return (new taoensso.sente.packers.transit.TransitPacker(transit_fmt,writer_opts,reader_opts));
});

/**
 * Returns Sente packer that uses the Transit format,
 *   Ref. <https://github.com/cognitect/transit-format>.
 */
taoensso.sente.packers.transit.get_packer = (function taoensso$sente$packers$transit$get_packer(var_args){
var G__64812 = arguments.length;
switch (G__64812) {
case 0:
return taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 3:
return taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$0 = (function (){
return taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$3(new cljs.core.Keyword(null,"json","json",1279968570),cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY);
}));

(taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$1 = (function (transit_fmt){
return taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$3(transit_fmt,cljs.core.PersistentArrayMap.EMPTY,cljs.core.PersistentArrayMap.EMPTY);
}));

(taoensso.sente.packers.transit.get_packer.cljs$core$IFn$_invoke$arity$3 = (function (transit_fmt,writer_opts,reader_opts){
var error64819_64840 = (function (){try{if((function (){var arg64814 = transit_fmt;
return cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"json-verbose","json-verbose",-542533531),null,new cljs.core.Keyword(null,"json","json",1279968570),null], null), null),arg64814);
})()){
return null;
} else {
return taoensso.truss.impl.FalsePredError;
}
}catch (e64821){var e = e64821;
return e;
}})();
if(cljs.core.truth_(error64819_64840)){
taoensso.truss.failed_assertion_BANG_("taoensso.sente.packers.transit",90,4,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"el","el",-1618201118),new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"json-verbose","json-verbose",-542533531),"null",new cljs.core.Keyword(null,"json","json",1279968570),"null"], null), null)], null),new cljs.core.Symbol(null,"transit-fmt","transit-fmt",913727703,null),transit_fmt,null,error64819_64840);

} else {
}

var ps64826_64841 = new cljs.core.Symbol("cljs.core","map?","cljs.core/map?",-1390345523,null);
var pf64827_64842 = cljs.core.map_QMARK_;
var df64828_64843 = null;
if(cljs.core.truth_((pf64827_64842.cljs$core$IFn$_invoke$arity$1 ? pf64827_64842.cljs$core$IFn$_invoke$arity$1(writer_opts) : pf64827_64842.call(null,writer_opts)))){
} else {
taoensso.truss.failed_assertion_BANG_("taoensso.sente.packers.transit",91,4,ps64826_64841,new cljs.core.Symbol(null,"writer-opts","writer-opts",1122222818,null),writer_opts,df64828_64843,null);

}

if(cljs.core.truth_((pf64827_64842.cljs$core$IFn$_invoke$arity$1 ? pf64827_64842.cljs$core$IFn$_invoke$arity$1(reader_opts) : pf64827_64842.call(null,reader_opts)))){
} else {
taoensso.truss.failed_assertion_BANG_("taoensso.sente.packers.transit",91,4,ps64826_64841,new cljs.core.Symbol(null,"reader-opts","reader-opts",-1524615329,null),reader_opts,df64828_64843,null);

}


return (new taoensso.sente.packers.transit.TransitPacker(transit_fmt,writer_opts,reader_opts));
}));

(taoensso.sente.packers.transit.get_packer.cljs$lang$maxFixedArity = 3);

/**
 * Prefer `get-packer`
 */
taoensso.sente.packers.transit.get_transit_packer = taoensso.sente.packers.transit.get_packer;

//# sourceMappingURL=taoensso.sente.packers.transit.js.map
