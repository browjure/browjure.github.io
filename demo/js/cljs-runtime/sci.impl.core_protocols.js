import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.deftype.js";
import "./sci.impl.copy_vars.js";
import "./sci.impl.records.js";
import "./sci.impl.types.js";
import "./sci.impl.utils.js";
import "./sci.lang.js";
goog.provide('sci.impl.core_protocols');
sci.impl.core_protocols.cljs_core_ns = sci.lang.__GT_Namespace(new cljs.core.Symbol(null,"cljs.core","cljs.core",770546058,null),null);
sci.impl.core_protocols.deref_protocol = sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"cljs.core.IDeref","cljs.core.IDeref",-783543206,null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"protocol","protocol",652470118),cljs.core.IDeref,new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Symbol("cljs.core","IDeref","cljs.core/IDeref",1331648568,null),new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354),(function (o__48538__auto__){
(o__48538__auto__.cljs$core$IDeref$ = cljs.core.PROTOCOL_SENTINEL);

return null;
}),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol(null,"-deref","-deref",-283116853,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"setters","setters",1079616252),new cljs.core.PersistentArrayMap(null, 1, [1,(function (o__48535__auto__,f__48536__auto__){
(o__48535__auto__.cljs$core$IDeref$_deref$arity$1 = f__48536__auto__);

return null;
})], null)], null)], null),new cljs.core.Keyword(null,"methods","methods",453930866),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"satisfies-fn","satisfies-fn",-1398658946),(function (x__48537__auto__){
if((!((x__48537__auto__ == null)))){
if((((x__48537__auto__.cljs$lang$protocol_mask$partition0$ & (32768))) || ((cljs.core.PROTOCOL_SENTINEL === x__48537__auto__.cljs$core$IDeref$)))){
return true;
} else {
if((!x__48537__auto__.cljs$lang$protocol_mask$partition0$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.IDeref,x__48537__auto__);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.IDeref,x__48537__auto__);
}
})], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns], null));
sci.impl.core_protocols.swap_protocol = sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"cljs.core.ISwap","cljs.core.ISwap",2045511362,null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"protocol","protocol",652470118),cljs.core.ISwap,new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Symbol("cljs.core","ISwap","cljs.core/ISwap",-190928468,null),new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354),(function (o__48538__auto__){
(o__48538__auto__.cljs$core$ISwap$ = cljs.core.PROTOCOL_SENTINEL);

return null;
}),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol(null,"-swap!","-swap!",-535359318,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"setters","setters",1079616252),new cljs.core.PersistentArrayMap(null, 4, [2,(function (o__48535__auto__,f__48536__auto__){
(o__48535__auto__.cljs$core$ISwap$_swap_BANG_$arity$2 = f__48536__auto__);

return null;
}),3,(function (o__48535__auto__,f__48536__auto__){
(o__48535__auto__.cljs$core$ISwap$_swap_BANG_$arity$3 = f__48536__auto__);

return null;
}),4,(function (o__48535__auto__,f__48536__auto__){
(o__48535__auto__.cljs$core$ISwap$_swap_BANG_$arity$4 = f__48536__auto__);

return null;
}),5,(function (o__48535__auto__,f__48536__auto__){
(o__48535__auto__.cljs$core$ISwap$_swap_BANG_$arity$5 = f__48536__auto__);

return null;
})], null)], null)], null),new cljs.core.Keyword(null,"methods","methods",453930866),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"satisfies-fn","satisfies-fn",-1398658946),(function (x__48537__auto__){
if((!((x__48537__auto__ == null)))){
if((((x__48537__auto__.cljs$lang$protocol_mask$partition1$ & (65536))) || ((cljs.core.PROTOCOL_SENTINEL === x__48537__auto__.cljs$core$ISwap$)))){
return true;
} else {
if((!x__48537__auto__.cljs$lang$protocol_mask$partition1$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.ISwap,x__48537__auto__);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.ISwap,x__48537__auto__);
}
})], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns], null));
sci.impl.core_protocols.reset_protocol = sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"cljs.core.IReset","cljs.core.IReset",348905844,null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"protocol","protocol",652470118),cljs.core.IReset,new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Symbol("cljs.core","IReset","cljs.core/IReset",-1478584309,null),new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354),(function (o__48538__auto__){
(o__48538__auto__.cljs$core$IReset$ = cljs.core.PROTOCOL_SENTINEL);

return null;
}),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol(null,"-reset!","-reset!",1965723739,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"setters","setters",1079616252),new cljs.core.PersistentArrayMap(null, 1, [2,(function (o__48535__auto__,f__48536__auto__){
(o__48535__auto__.cljs$core$IReset$_reset_BANG_$arity$2 = f__48536__auto__);

return null;
})], null)], null)], null),new cljs.core.Keyword(null,"methods","methods",453930866),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"satisfies-fn","satisfies-fn",-1398658946),(function (x__48537__auto__){
if((!((x__48537__auto__ == null)))){
if((((x__48537__auto__.cljs$lang$protocol_mask$partition1$ & (32768))) || ((cljs.core.PROTOCOL_SENTINEL === x__48537__auto__.cljs$core$IReset$)))){
return true;
} else {
if((!x__48537__auto__.cljs$lang$protocol_mask$partition1$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.IReset,x__48537__auto__);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.IReset,x__48537__auto__);
}
})], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns], null));
sci.impl.core_protocols.print_writer_protocol = sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"cljs.core.IPrintWithWriter","cljs.core.IPrintWithWriter",-757712002,null),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"protocol","protocol",652470118),cljs.core.IPrintWithWriter,new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns,new cljs.core.Keyword(null,"name","name",1843675177),new cljs.core.Symbol("cljs.core","IPrintWithWriter","cljs.core/IPrintWithWriter",1349251417,null),new cljs.core.Keyword(null,"marker-setter","marker-setter",-2016550354),(function (o__48538__auto__){
(o__48538__auto__.cljs$core$IPrintWithWriter$ = cljs.core.PROTOCOL_SENTINEL);

return null;
}),new cljs.core.Keyword(null,"native-methods","native-methods",-280481425),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Symbol(null,"-pr-writer","-pr-writer",-445354136,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"setters","setters",1079616252),new cljs.core.PersistentArrayMap(null, 1, [3,(function (o__48535__auto__,f__48536__auto__){
(o__48535__auto__.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = f__48536__auto__);

return null;
})], null)], null)], null),new cljs.core.Keyword(null,"methods","methods",453930866),cljs.core.PersistentHashSet.EMPTY,new cljs.core.Keyword(null,"satisfies-fn","satisfies-fn",-1398658946),(function (x__48537__auto__){
if((!((x__48537__auto__ == null)))){
if((((x__48537__auto__.cljs$lang$protocol_mask$partition0$ & (2147483648))) || ((cljs.core.PROTOCOL_SENTINEL === x__48537__auto__.cljs$core$IPrintWithWriter$)))){
return true;
} else {
if((!x__48537__auto__.cljs$lang$protocol_mask$partition0$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.IPrintWithWriter,x__48537__auto__);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.IPrintWithWriter,x__48537__auto__);
}
})], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns], null));
sci.impl.core_protocols.ifn_protocol = sci.impl.utils.new_var.cljs$core$IFn$_invoke$arity$3(new cljs.core.Symbol(null,"cljs.core.IFn","cljs.core.IFn",2039673258,null),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"protocol","protocol",652470118),cljs.core.IFn,new cljs.core.Keyword(null,"methods","methods",453930866),cljs.core.PersistentHashSet.createAsIfByAssoc([sci.impl.types.sci_invoke]),new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ns","ns",441598760),sci.impl.core_protocols.cljs_core_ns], null));
sci.impl.core_protocols.sci_ifn_QMARK_ = (function sci$impl$core_protocols$sci_ifn_QMARK_(x){
if(cljs.core.fn_QMARK_(x)){
return true;
} else {
if((((!((x == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === x.sci$impl$types$SciTypeInstance$))))?true:false):false)){
return cljs.core.boolean$(cljs.core.get_method(sci.impl.types.sci_invoke,sci.impl.types.type_impl(x)));
} else {
if((x instanceof sci.impl.types.Reified)){
return cljs.core.boolean$(cljs.core.get.cljs$core$IFn$_invoke$arity$2(x.sci$impl$types$ICustomType$getMethods$arity$1(null),new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null)));
} else {
return cljs.core.ifn_QMARK_(x);

}
}
}
});

//# sourceMappingURL=sci.impl.core_protocols.js.map
