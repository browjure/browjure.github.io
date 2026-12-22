import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.types.js";
import "./sci.impl.utils.js";
goog.provide('sci.impl.interop');
sci.impl.interop.invoke_instance_field = (function sci$impl$interop$invoke_instance_field(obj,_target_class,field_name){
return (obj[field_name]);
});
sci.impl.interop.invoke_instance_method = (function sci$impl$interop$invoke_instance_method(ctx,bindings,obj,_target_class,method_name,args,_arg_count,_arg_types){
var temp__5827__auto__ = (obj[method_name]);
if((temp__5827__auto__ == null)){
throw (new Error((""+"Could not find instance method: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(method_name))));
} else {
var method = temp__5827__auto__;
var args__$1 = args.map((function (p1__48587_SHARP_){
return sci.impl.types.eval(p1__48587_SHARP_,ctx,bindings);
}));
return Reflect.apply(method,obj,args__$1);
}
});
sci.impl.interop.get_static_field = (function sci$impl$interop$get_static_field(class$,field_name_sym){
return (class$[field_name_sym]);
});
sci.impl.interop.fn_eval_allowed_QMARK_ = sci.impl.types.js_eval_available;
sci.impl.interop.get_static_fields = (function sci$impl$interop$get_static_fields(cur,parts){
var cur__$1 = cur;
var i = (0);
while(true){
if((i < parts.length)){
var G__48659 = (cur__$1[(parts[i])]);
var G__48660 = (i + (1));
cur__$1 = G__48659;
i = G__48660;
continue;
} else {
return cur__$1;
}
break;
}
});

/**
 * TODO: use this to look up at runtime, rather than look up at compile time, for correct behavior wrt. issue 877
 */
sci.impl.interop.accessor_fn = (function sci$impl$interop$accessor_fn(parts){
if(sci.impl.interop.fn_eval_allowed_QMARK_){
return (new Function("obj",(""+"return obj."+cljs.core.str.cljs$core$IFn$_invoke$arity$1(parts.join(".")))));
} else {
return (function (obj){
return sci.impl.interop.get_static_fields(obj,parts);
});
}
});
sci.impl.interop.invoke_js_constructor_STAR_ = (function sci$impl$interop$invoke_js_constructor_STAR_(ctx,bindings,constructor$,args){
return Reflect.construct(constructor$,args.map((function (p1__48603_SHARP_){
return sci.impl.types.eval(p1__48603_SHARP_,ctx,bindings);
})));
});
sci.impl.interop.invoke_static_method = (function sci$impl$interop$invoke_static_method(ctx,bindings,class$,method,args){
return Reflect.apply(method,class$,args.map((function (p1__48606_SHARP_){
return sci.impl.types.eval(p1__48606_SHARP_,ctx,bindings);
})));
});
sci.impl.interop.fully_qualify_class = (function sci$impl$interop$fully_qualify_class(ctx,sym){
var env = cljs.core.deref(new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx));
var class__GT_opts = new cljs.core.Keyword(null,"class->opts","class->opts",2061906477).cljs$core$IFn$_invoke$arity$1(env);
var or__5162__auto__ = (function (){var temp__5823__auto__ = cljs.core.namespace(sym);
if(cljs.core.truth_(temp__5823__auto__)){
var ns_STAR_ = temp__5823__auto__;
if(("js" === ns_STAR_)){
if(cljs.core.contains_QMARK_(class__GT_opts,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(sym)))){
return sym;
} else {
return null;
}
} else {
return null;
}
} else {
if(cljs.core.contains_QMARK_(class__GT_opts,sym)){
return sym;
} else {
return null;
}
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var cnn = sci.impl.utils.current_ns_name();
var imports = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cnn,new cljs.core.Keyword(null,"imports","imports",-1249933394)], null));
var temp__5823__auto__ = cljs.core.find(imports,sym);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__48612 = temp__5823__auto__;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48612,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48612,(1),null);
return v;
} else {
return cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"imports","imports",-1249933394),sym], null));
}
}
});
/**
 * True when class-opts closes the given section (:instance-methods,
 *   :static-methods, :instance-fields or :static-fields). Class-level
 *   `:closed true` closes all sections, a section-level `:closed true`
 *   closes just that section.
 */
sci.impl.interop.closed_QMARK_ = (function sci$impl$interop$closed_QMARK_(class_opts,section){
return ((new cljs.core.Keyword(null,"closed","closed",-919675359).cljs$core$IFn$_invoke$arity$1(class_opts) === true) || (new cljs.core.Keyword(null,"closed","closed",-919675359).cljs$core$IFn$_invoke$arity$1(cljs.core.get.cljs$core$IFn$_invoke$arity$2(class_opts,section)) === true));
});
/**
 * How a configured member value resolves. `override` is the value looked up in
 *   a member section (nil, `true`, or a fn). Returns `:override` when it is a fn to
 *   apply, `:deny` when the member is unlisted and the section is closed, and
 *   `:reflect` otherwise (unlisted and open, or the `true` sentinel).
 */
sci.impl.interop.member_disposition = (function sci$impl$interop$member_disposition(override,class_opts,section){
if(cljs.core.truth_((function (){var and__5160__auto__ = override;
if(cljs.core.truth_(and__5160__auto__)){
return (!(override === true));
} else {
return and__5160__auto__;
}
})())){
return new cljs.core.Keyword(null,"override","override",1422085626);
} else {
if(((cljs.core.not(override)) && (sci.impl.interop.closed_QMARK_(class_opts,section)))){
return new cljs.core.Keyword(null,"deny","deny",1589338523);
} else {
return new cljs.core.Keyword(null,"reflect","reflect",-2113821122);

}
}
});
sci.impl.interop.resolve_class_opts = (function sci$impl$interop$resolve_class_opts(ctx,sym){
var env = cljs.core.deref(new cljs.core.Keyword(null,"env","env",-1815813235).cljs$core$IFn$_invoke$arity$1(ctx));
var class__GT_opts = new cljs.core.Keyword(null,"class->opts","class->opts",2061906477).cljs$core$IFn$_invoke$arity$1(env);
var class_opts = (function (){var or__5162__auto__ = (function (){var temp__5823__auto__ = cljs.core.namespace(sym);
if(cljs.core.truth_(temp__5823__auto__)){
var ns_STAR_ = temp__5823__auto__;
if(("js" === ns_STAR_)){
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(class__GT_opts,cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(cljs.core.name(sym)));
} else {
return null;
}
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(class__GT_opts,sym);
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var cnn = sci.impl.utils.current_ns_name();
var imports = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"namespaces","namespaces",-1444157469),cnn,new cljs.core.Keyword(null,"imports","imports",-1249933394)], null));
var temp__5823__auto__ = cljs.core.find(imports,sym);
if(cljs.core.truth_(temp__5823__auto__)){
var vec__48636 = temp__5823__auto__;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48636,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__48636,(1),null);
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(class__GT_opts,v);
} else {
var temp__5825__auto__ = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(env,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"imports","imports",-1249933394),sym], null));
if(cljs.core.truth_(temp__5825__auto__)){
var v = temp__5825__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(class__GT_opts,v);
} else {
return null;
}
}
}
})();
return class_opts;
});
sci.impl.interop.resolve_class = (function sci$impl$interop$resolve_class(ctx,sym){
return new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(sci.impl.interop.resolve_class_opts(ctx,sym));
});

//# sourceMappingURL=sci.impl.interop.js.map
