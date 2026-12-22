import "./cljs_env.js";
import "./cljs.core.js";
import "./goog.object.object.js";
import "./shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.js";
import "./hx.hiccup.js";
import "./hx.utils.js";
goog.provide('hx.react');
goog.scope(function(){
  hx.react.goog$module$goog$object = goog.module.get('goog.object');
});
hx.react.props__GT_clj = hx.utils.props__GT_clj;
hx.react.props = (function hx$react$props(el,first_arg,props_QMARK_){
if(cljs.core.truth_((function (){var and__5160__auto__ = typeof el === 'string';
if(and__5160__auto__){
return props_QMARK_;
} else {
return and__5160__auto__;
}
})())){
return hx.utils.clj__GT_props.cljs$core$IFn$_invoke$arity$1(first_arg);
} else {
if(cljs.core.truth_(props_QMARK_)){
return hx.utils.clj__GT_props.cljs$core$IFn$_invoke$arity$2(first_arg,false);
} else {
return null;

}
}
});
hx.react.fn_as_child = (function hx$react$fn_as_child(config,first_child,args){
return (function() { 
var G__51923__delegate = function (args__$1){
var ret = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(first_child,args__$1);
if(cljs.core.vector_QMARK_(ret)){
return hx.hiccup._as_element(ret,config);
} else {
return ret;
}
};
var G__51923 = function (var_args){
var args__$1 = null;
if (arguments.length > 0) {
var G__51924__i = 0, G__51924__a = new Array(arguments.length -  0);
while (G__51924__i < G__51924__a.length) {G__51924__a[G__51924__i] = arguments[G__51924__i + 0]; ++G__51924__i;}
  args__$1 = new cljs.core.IndexedSeq(G__51924__a,0,null);
} 
return G__51923__delegate.call(this,args__$1);};
G__51923.cljs$lang$maxFixedArity = 0;
G__51923.cljs$lang$applyTo = (function (arglist__51925){
var args__$1 = cljs.core.seq(arglist__51925);
return G__51923__delegate(args__$1);
});
G__51923.cljs$core$IFn$_invoke$arity$variadic = G__51923__delegate;
return G__51923;
})()
;
});
hx.react.create_element = (function hx$react$create_element(config,el,args){
var first_arg = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(args,(0),null);
var props_QMARK_ = cljs.core.map_QMARK_(first_arg);
var props = hx.react.props(el,first_arg,props_QMARK_);
var children = ((props_QMARK_)?cljs.core._rest(args):args);
var first_child = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(children,(0),null);
var G__51731 = cljs.core.count(children);
switch (G__51731) {
case (0):
return shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.createElement(el,props);

break;
case (1):
if(goog.isFunction(first_child)){
return shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.createElement(el,props,hx.react.fn_as_child(config,first_child,args));
} else {
return shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.createElement(el,props,hx.hiccup._as_element(first_child,config));
}

break;
default:
return shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.createElement.apply(null,(function (){var a = [el,props];
var c = children;
while(true){
if((!((c == null)))){
a.push(hx.hiccup._as_element(cljs.core._first(c),config));

var G__51944 = a;
var G__51945 = cljs.core._next(c);
a = G__51944;
c = G__51945;
continue;
} else {
return a;
}
break;
}
})());

}
});
hx.react.react_hiccup_config = new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"create-element","create-element",193243064),hx.react.create_element,new cljs.core.Keyword(null,"is-element?","is-element?",-1231778016),shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.isValidElement,new cljs.core.Keyword(null,"fragment","fragment",826775688),shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.Fragment], null);
hx.react.f = (function hx$react$f(form){
return hx.hiccup.parse(hx.react.react_hiccup_config,form);
});
hx.react.parse_body = (function hx$react$parse_body(body){
if(cljs.core.vector_QMARK_(body)){
return hx.react.f(body);
} else {
return body;
}
});
hx.react.fragment = shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.Fragment;
hx.hiccup.extend_tag(new cljs.core.Keyword(null,"<>","<>",1280186386),hx.react.fragment);
hx.react.Provider = (function hx$react$Provider(props__51644__auto__,maybe_ref__51645__auto__){
var vec__51756 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(hx.react.props__GT_clj.cljs$core$IFn$_invoke$arity$1 ? hx.react.props__GT_clj.cljs$core$IFn$_invoke$arity$1(props__51644__auto__) : hx.react.props__GT_clj.call(null,props__51644__auto__)),maybe_ref__51645__auto__], null);
var map__51759 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51756,(0),null);
var map__51759__$1 = cljs.core.__destructure_map(map__51759);
var context = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__51759__$1,new cljs.core.Keyword(null,"context","context",-830191113));
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__51759__$1,new cljs.core.Keyword(null,"value","value",305978217));
var children = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__51759__$1,new cljs.core.Keyword(null,"children","children",-940561982));
return hx.react.parse_body(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [context.Provider,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),value], null),children], null));
});

if(cljs.core.truth_(goog.DEBUG)){
hx.react.goog$module$goog$object.set(hx.react.Provider,"displayName","hx.react/Provider");
} else {
}
hx.hiccup.extend_tag(new cljs.core.Keyword(null,"provider","provider",-302056900),hx.react.Provider);
hx.react.$ = (function hx$react$$(var_args){
var args__5903__auto__ = [];
var len__5897__auto___51954 = arguments.length;
var i__5898__auto___51955 = (0);
while(true){
if((i__5898__auto___51955 < len__5897__auto___51954)){
args__5903__auto__.push((arguments[i__5898__auto___51955]));

var G__51956 = (i__5898__auto___51955 + (1));
i__5898__auto___51955 = G__51956;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return hx.react.$.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(hx.react.$.cljs$core$IFn$_invoke$arity$variadic = (function (el,args){
return hx.hiccup.make_element(hx.react.react_hiccup_config,el,args);
}));

(hx.react.$.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(hx.react.$.cljs$lang$applyTo = (function (seq51770){
var G__51771 = cljs.core.first(seq51770);
var seq51770__$1 = cljs.core.next(seq51770);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__51771,seq51770__$1);
}));

hx.react.assign_methods = (function hx$react$assign_methods(class$,method_map){
var seq__51777_51958 = cljs.core.seq(method_map);
var chunk__51778_51959 = null;
var count__51779_51960 = (0);
var i__51780_51961 = (0);
while(true){
if((i__51780_51961 < count__51779_51960)){
var vec__51788_51962 = chunk__51778_51959.cljs$core$IIndexed$_nth$arity$2(null,i__51780_51961);
var method_name_51963 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51788_51962,(0),null);
var method_fn_51964 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51788_51962,(1),null);
hx.react.goog$module$goog$object.set(class$.prototype,cljs.core.munge(cljs.core.name(method_name_51963)),method_fn_51964);


var G__51965 = seq__51777_51958;
var G__51966 = chunk__51778_51959;
var G__51967 = count__51779_51960;
var G__51968 = (i__51780_51961 + (1));
seq__51777_51958 = G__51965;
chunk__51778_51959 = G__51966;
count__51779_51960 = G__51967;
i__51780_51961 = G__51968;
continue;
} else {
var temp__5825__auto___51969 = cljs.core.seq(seq__51777_51958);
if(temp__5825__auto___51969){
var seq__51777_51970__$1 = temp__5825__auto___51969;
if(cljs.core.chunked_seq_QMARK_(seq__51777_51970__$1)){
var c__5694__auto___51972 = cljs.core.chunk_first(seq__51777_51970__$1);
var G__51974 = cljs.core.chunk_rest(seq__51777_51970__$1);
var G__51975 = c__5694__auto___51972;
var G__51976 = cljs.core.count(c__5694__auto___51972);
var G__51977 = (0);
seq__51777_51958 = G__51974;
chunk__51778_51959 = G__51975;
count__51779_51960 = G__51976;
i__51780_51961 = G__51977;
continue;
} else {
var vec__51791_51979 = cljs.core.first(seq__51777_51970__$1);
var method_name_51980 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51791_51979,(0),null);
var method_fn_51981 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51791_51979,(1),null);
hx.react.goog$module$goog$object.set(class$.prototype,cljs.core.munge(cljs.core.name(method_name_51980)),method_fn_51981);


var G__51982 = cljs.core.next(seq__51777_51970__$1);
var G__51983 = null;
var G__51984 = (0);
var G__51985 = (0);
seq__51777_51958 = G__51982;
chunk__51778_51959 = G__51983;
count__51779_51960 = G__51984;
i__51780_51961 = G__51985;
continue;
}
} else {
}
}
break;
}

return class$;
});
hx.react.create_class = (function hx$react$create_class(super_class,init_fn,static_properties,method_names){
var ctor = (function (props){
var this$ = this;
var seq__51822_51986 = cljs.core.seq(method_names);
var chunk__51823_51987 = null;
var count__51824_51988 = (0);
var i__51825_51989 = (0);
while(true){
if((i__51825_51989 < count__51824_51988)){
var method_51991 = chunk__51823_51987.cljs$core$IIndexed$_nth$arity$2(null,i__51825_51989);
hx.react.goog$module$goog$object.set(this$,cljs.core.munge(method_51991),hx.react.goog$module$goog$object.get(this$,cljs.core.munge(method_51991)).bind(this$));


var G__51992 = seq__51822_51986;
var G__51993 = chunk__51823_51987;
var G__51994 = count__51824_51988;
var G__51995 = (i__51825_51989 + (1));
seq__51822_51986 = G__51992;
chunk__51823_51987 = G__51993;
count__51824_51988 = G__51994;
i__51825_51989 = G__51995;
continue;
} else {
var temp__5825__auto___51996 = cljs.core.seq(seq__51822_51986);
if(temp__5825__auto___51996){
var seq__51822_51997__$1 = temp__5825__auto___51996;
if(cljs.core.chunked_seq_QMARK_(seq__51822_51997__$1)){
var c__5694__auto___52002 = cljs.core.chunk_first(seq__51822_51997__$1);
var G__52006 = cljs.core.chunk_rest(seq__51822_51997__$1);
var G__52007 = c__5694__auto___52002;
var G__52008 = cljs.core.count(c__5694__auto___52002);
var G__52009 = (0);
seq__51822_51986 = G__52006;
chunk__51823_51987 = G__52007;
count__51824_51988 = G__52008;
i__51825_51989 = G__52009;
continue;
} else {
var method_52010 = cljs.core.first(seq__51822_51997__$1);
hx.react.goog$module$goog$object.set(this$,cljs.core.munge(method_52010),hx.react.goog$module$goog$object.get(this$,cljs.core.munge(method_52010)).bind(this$));


var G__52011 = cljs.core.next(seq__51822_51997__$1);
var G__52012 = null;
var G__52013 = (0);
var G__52014 = (0);
seq__51822_51986 = G__52011;
chunk__51823_51987 = G__52012;
count__51824_51988 = G__52013;
i__51825_51989 = G__52014;
continue;
}
} else {
}
}
break;
}

return (init_fn.cljs$core$IFn$_invoke$arity$2 ? init_fn.cljs$core$IFn$_invoke$arity$2(this$,props) : init_fn.call(null,this$,props));
});
goog.inherits(ctor,super_class);

var seq__51867_52015 = cljs.core.seq(static_properties);
var chunk__51868_52016 = null;
var count__51869_52017 = (0);
var i__51870_52018 = (0);
while(true){
if((i__51870_52018 < count__51869_52017)){
var vec__51895_52020 = chunk__51868_52016.cljs$core$IIndexed$_nth$arity$2(null,i__51870_52018);
var k_52021 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51895_52020,(0),null);
var v_52022 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51895_52020,(1),null);
hx.react.goog$module$goog$object.set(ctor,k_52021,v_52022);


var G__52023 = seq__51867_52015;
var G__52024 = chunk__51868_52016;
var G__52025 = count__51869_52017;
var G__52026 = (i__51870_52018 + (1));
seq__51867_52015 = G__52023;
chunk__51868_52016 = G__52024;
count__51869_52017 = G__52025;
i__51870_52018 = G__52026;
continue;
} else {
var temp__5825__auto___52027 = cljs.core.seq(seq__51867_52015);
if(temp__5825__auto___52027){
var seq__51867_52029__$1 = temp__5825__auto___52027;
if(cljs.core.chunked_seq_QMARK_(seq__51867_52029__$1)){
var c__5694__auto___52030 = cljs.core.chunk_first(seq__51867_52029__$1);
var G__52031 = cljs.core.chunk_rest(seq__51867_52029__$1);
var G__52032 = c__5694__auto___52030;
var G__52033 = cljs.core.count(c__5694__auto___52030);
var G__52034 = (0);
seq__51867_52015 = G__52031;
chunk__51868_52016 = G__52032;
count__51869_52017 = G__52033;
i__51870_52018 = G__52034;
continue;
} else {
var vec__51902_52035 = cljs.core.first(seq__51867_52029__$1);
var k_52036 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51902_52035,(0),null);
var v_52037 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51902_52035,(1),null);
hx.react.goog$module$goog$object.set(ctor,k_52036,v_52037);


var G__52038 = cljs.core.next(seq__51867_52029__$1);
var G__52039 = null;
var G__52040 = (0);
var G__52041 = (0);
seq__51867_52015 = G__52038;
chunk__51868_52016 = G__52039;
count__51869_52017 = G__52040;
i__51870_52018 = G__52041;
continue;
}
} else {
}
}
break;
}

return ctor;
});
hx.react.create_component = (function hx$react$create_component(init_fn,static_properties,method_names){
return hx.react.create_class(shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.Component,init_fn,static_properties,method_names);
});
hx.react.create_pure_component = (function hx$react$create_pure_component(init_fn,static_properties,method_names){
return hx.react.create_class(shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.PureComponent,init_fn,static_properties,method_names);
});
/**
 * Just react/createContext
 */
hx.react.create_context = shadow.esm.esm_import$esm_https_$$esm_sh$react$19_2_4.createContext;
/**
 * Takes a React component, and creates a function that returns
 *   a new React element
 */
hx.react.factory = (function hx$react$factory(component){
return cljs.core.partial.cljs$core$IFn$_invoke$arity$2(hx.react.$,component);
});

//# sourceMappingURL=hx.react.js.map
