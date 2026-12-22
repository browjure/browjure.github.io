import "./cljs_env.js";
import "./cljs.core.js";
import "./sci.impl.macros.js";
import "./sci.impl.types.js";
import "./sci.impl.utils.js";
goog.provide('sci.impl.fns');
sci.impl.fns.this_as_sentinel = ({});
sci.impl.fns.fun = (function sci$impl$fns$fun(ctx,enclosed_array,_fn_body,fn_name,macro_QMARK_,fixed_arity,enclosed__GT_invocation,body,invoc_size,nsm,vararg_idx,this_as_idx){
var f = (cljs.core.truth_(vararg_idx)?(function (){var G__48006 = fixed_arity;
switch (G__48006) {
case (0):
var recur__47240__auto__ = sci.impl.utils.recur;
var interrupt_fn__47241__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_0__delegate = function (G__48008){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48008);

while(true){
if((interrupt_fn__47241__auto__ == null)){
} else {
(interrupt_fn__47241__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47241__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47241__auto__.call(null));
}

var ret__47242__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47240__auto__ === ret__47242__auto__)){
continue;
} else {
return ret__47242__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_0 = function (var_args){
var G__48008 = null;
if (arguments.length > 0) {
var G__48634__i = 0, G__48634__a = new Array(arguments.length -  0);
while (G__48634__i < G__48634__a.length) {G__48634__a[G__48634__i] = arguments[G__48634__i + 0]; ++G__48634__i;}
  G__48008 = new cljs.core.IndexedSeq(G__48634__a,0,null);
} 
return sci$impl$fns$fun_$_arity_0__delegate.call(this,G__48008);};
sci$impl$fns$fun_$_arity_0.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_0.cljs$lang$applyTo = (function (arglist__48635){
var G__48008 = cljs.core.seq(arglist__48635);
return sci$impl$fns$fun_$_arity_0__delegate(G__48008);
});
sci$impl$fns$fun_$_arity_0.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_0__delegate;
return sci$impl$fns$fun_$_arity_0;
})()
;

break;
case (1):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_1__delegate = function (G__48013,G__48014){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48013);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48014);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_1 = function (G__48013,var_args){
var G__48014 = null;
if (arguments.length > 1) {
var G__48640__i = 0, G__48640__a = new Array(arguments.length -  1);
while (G__48640__i < G__48640__a.length) {G__48640__a[G__48640__i] = arguments[G__48640__i + 1]; ++G__48640__i;}
  G__48014 = new cljs.core.IndexedSeq(G__48640__a,0,null);
} 
return sci$impl$fns$fun_$_arity_1__delegate.call(this,G__48013,G__48014);};
sci$impl$fns$fun_$_arity_1.cljs$lang$maxFixedArity = 1;
sci$impl$fns$fun_$_arity_1.cljs$lang$applyTo = (function (arglist__48641){
var G__48013 = cljs.core.first(arglist__48641);
var G__48014 = cljs.core.rest(arglist__48641);
return sci$impl$fns$fun_$_arity_1__delegate(G__48013,G__48014);
});
sci$impl$fns$fun_$_arity_1.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_1__delegate;
return sci$impl$fns$fun_$_arity_1;
})()
;

break;
case (2):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_2__delegate = function (G__48015,G__48016,G__48017){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48015);

(invoc_array[(1)] = G__48016);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48017);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_2 = function (G__48015,G__48016,var_args){
var G__48017 = null;
if (arguments.length > 2) {
var G__48644__i = 0, G__48644__a = new Array(arguments.length -  2);
while (G__48644__i < G__48644__a.length) {G__48644__a[G__48644__i] = arguments[G__48644__i + 2]; ++G__48644__i;}
  G__48017 = new cljs.core.IndexedSeq(G__48644__a,0,null);
} 
return sci$impl$fns$fun_$_arity_2__delegate.call(this,G__48015,G__48016,G__48017);};
sci$impl$fns$fun_$_arity_2.cljs$lang$maxFixedArity = 2;
sci$impl$fns$fun_$_arity_2.cljs$lang$applyTo = (function (arglist__48645){
var G__48015 = cljs.core.first(arglist__48645);
arglist__48645 = cljs.core.next(arglist__48645);
var G__48016 = cljs.core.first(arglist__48645);
var G__48017 = cljs.core.rest(arglist__48645);
return sci$impl$fns$fun_$_arity_2__delegate(G__48015,G__48016,G__48017);
});
sci$impl$fns$fun_$_arity_2.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_2__delegate;
return sci$impl$fns$fun_$_arity_2;
})()
;

break;
case (3):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_3__delegate = function (G__48018,G__48019,G__48020,G__48021){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48018);

(invoc_array[(1)] = G__48019);

(invoc_array[(2)] = G__48020);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48021);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_3 = function (G__48018,G__48019,G__48020,var_args){
var G__48021 = null;
if (arguments.length > 3) {
var G__48647__i = 0, G__48647__a = new Array(arguments.length -  3);
while (G__48647__i < G__48647__a.length) {G__48647__a[G__48647__i] = arguments[G__48647__i + 3]; ++G__48647__i;}
  G__48021 = new cljs.core.IndexedSeq(G__48647__a,0,null);
} 
return sci$impl$fns$fun_$_arity_3__delegate.call(this,G__48018,G__48019,G__48020,G__48021);};
sci$impl$fns$fun_$_arity_3.cljs$lang$maxFixedArity = 3;
sci$impl$fns$fun_$_arity_3.cljs$lang$applyTo = (function (arglist__48648){
var G__48018 = cljs.core.first(arglist__48648);
arglist__48648 = cljs.core.next(arglist__48648);
var G__48019 = cljs.core.first(arglist__48648);
arglist__48648 = cljs.core.next(arglist__48648);
var G__48020 = cljs.core.first(arglist__48648);
var G__48021 = cljs.core.rest(arglist__48648);
return sci$impl$fns$fun_$_arity_3__delegate(G__48018,G__48019,G__48020,G__48021);
});
sci$impl$fns$fun_$_arity_3.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_3__delegate;
return sci$impl$fns$fun_$_arity_3;
})()
;

break;
case (4):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_4__delegate = function (G__48022,G__48023,G__48024,G__48025,G__48026){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48022);

(invoc_array[(1)] = G__48023);

(invoc_array[(2)] = G__48024);

(invoc_array[(3)] = G__48025);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48026);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_4 = function (G__48022,G__48023,G__48024,G__48025,var_args){
var G__48026 = null;
if (arguments.length > 4) {
var G__48649__i = 0, G__48649__a = new Array(arguments.length -  4);
while (G__48649__i < G__48649__a.length) {G__48649__a[G__48649__i] = arguments[G__48649__i + 4]; ++G__48649__i;}
  G__48026 = new cljs.core.IndexedSeq(G__48649__a,0,null);
} 
return sci$impl$fns$fun_$_arity_4__delegate.call(this,G__48022,G__48023,G__48024,G__48025,G__48026);};
sci$impl$fns$fun_$_arity_4.cljs$lang$maxFixedArity = 4;
sci$impl$fns$fun_$_arity_4.cljs$lang$applyTo = (function (arglist__48650){
var G__48022 = cljs.core.first(arglist__48650);
arglist__48650 = cljs.core.next(arglist__48650);
var G__48023 = cljs.core.first(arglist__48650);
arglist__48650 = cljs.core.next(arglist__48650);
var G__48024 = cljs.core.first(arglist__48650);
arglist__48650 = cljs.core.next(arglist__48650);
var G__48025 = cljs.core.first(arglist__48650);
var G__48026 = cljs.core.rest(arglist__48650);
return sci$impl$fns$fun_$_arity_4__delegate(G__48022,G__48023,G__48024,G__48025,G__48026);
});
sci$impl$fns$fun_$_arity_4.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_4__delegate;
return sci$impl$fns$fun_$_arity_4;
})()
;

break;
case (5):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_5__delegate = function (G__48027,G__48028,G__48029,G__48030,G__48031,G__48032){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48027);

(invoc_array[(1)] = G__48028);

(invoc_array[(2)] = G__48029);

(invoc_array[(3)] = G__48030);

(invoc_array[(4)] = G__48031);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48032);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_5 = function (G__48027,G__48028,G__48029,G__48030,G__48031,var_args){
var G__48032 = null;
if (arguments.length > 5) {
var G__48653__i = 0, G__48653__a = new Array(arguments.length -  5);
while (G__48653__i < G__48653__a.length) {G__48653__a[G__48653__i] = arguments[G__48653__i + 5]; ++G__48653__i;}
  G__48032 = new cljs.core.IndexedSeq(G__48653__a,0,null);
} 
return sci$impl$fns$fun_$_arity_5__delegate.call(this,G__48027,G__48028,G__48029,G__48030,G__48031,G__48032);};
sci$impl$fns$fun_$_arity_5.cljs$lang$maxFixedArity = 5;
sci$impl$fns$fun_$_arity_5.cljs$lang$applyTo = (function (arglist__48654){
var G__48027 = cljs.core.first(arglist__48654);
arglist__48654 = cljs.core.next(arglist__48654);
var G__48028 = cljs.core.first(arglist__48654);
arglist__48654 = cljs.core.next(arglist__48654);
var G__48029 = cljs.core.first(arglist__48654);
arglist__48654 = cljs.core.next(arglist__48654);
var G__48030 = cljs.core.first(arglist__48654);
arglist__48654 = cljs.core.next(arglist__48654);
var G__48031 = cljs.core.first(arglist__48654);
var G__48032 = cljs.core.rest(arglist__48654);
return sci$impl$fns$fun_$_arity_5__delegate(G__48027,G__48028,G__48029,G__48030,G__48031,G__48032);
});
sci$impl$fns$fun_$_arity_5.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_5__delegate;
return sci$impl$fns$fun_$_arity_5;
})()
;

break;
case (6):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_6__delegate = function (G__48033,G__48034,G__48035,G__48036,G__48037,G__48038,G__48039){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48033);

(invoc_array[(1)] = G__48034);

(invoc_array[(2)] = G__48035);

(invoc_array[(3)] = G__48036);

(invoc_array[(4)] = G__48037);

(invoc_array[(5)] = G__48038);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48039);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_6 = function (G__48033,G__48034,G__48035,G__48036,G__48037,G__48038,var_args){
var G__48039 = null;
if (arguments.length > 6) {
var G__48655__i = 0, G__48655__a = new Array(arguments.length -  6);
while (G__48655__i < G__48655__a.length) {G__48655__a[G__48655__i] = arguments[G__48655__i + 6]; ++G__48655__i;}
  G__48039 = new cljs.core.IndexedSeq(G__48655__a,0,null);
} 
return sci$impl$fns$fun_$_arity_6__delegate.call(this,G__48033,G__48034,G__48035,G__48036,G__48037,G__48038,G__48039);};
sci$impl$fns$fun_$_arity_6.cljs$lang$maxFixedArity = 6;
sci$impl$fns$fun_$_arity_6.cljs$lang$applyTo = (function (arglist__48656){
var G__48033 = cljs.core.first(arglist__48656);
arglist__48656 = cljs.core.next(arglist__48656);
var G__48034 = cljs.core.first(arglist__48656);
arglist__48656 = cljs.core.next(arglist__48656);
var G__48035 = cljs.core.first(arglist__48656);
arglist__48656 = cljs.core.next(arglist__48656);
var G__48036 = cljs.core.first(arglist__48656);
arglist__48656 = cljs.core.next(arglist__48656);
var G__48037 = cljs.core.first(arglist__48656);
arglist__48656 = cljs.core.next(arglist__48656);
var G__48038 = cljs.core.first(arglist__48656);
var G__48039 = cljs.core.rest(arglist__48656);
return sci$impl$fns$fun_$_arity_6__delegate(G__48033,G__48034,G__48035,G__48036,G__48037,G__48038,G__48039);
});
sci$impl$fns$fun_$_arity_6.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_6__delegate;
return sci$impl$fns$fun_$_arity_6;
})()
;

break;
case (7):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_7__delegate = function (G__48041,G__48042,G__48043,G__48044,G__48045,G__48046,G__48047,G__48048){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48041);

(invoc_array[(1)] = G__48042);

(invoc_array[(2)] = G__48043);

(invoc_array[(3)] = G__48044);

(invoc_array[(4)] = G__48045);

(invoc_array[(5)] = G__48046);

(invoc_array[(6)] = G__48047);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48048);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_7 = function (G__48041,G__48042,G__48043,G__48044,G__48045,G__48046,G__48047,var_args){
var G__48048 = null;
if (arguments.length > 7) {
var G__48657__i = 0, G__48657__a = new Array(arguments.length -  7);
while (G__48657__i < G__48657__a.length) {G__48657__a[G__48657__i] = arguments[G__48657__i + 7]; ++G__48657__i;}
  G__48048 = new cljs.core.IndexedSeq(G__48657__a,0,null);
} 
return sci$impl$fns$fun_$_arity_7__delegate.call(this,G__48041,G__48042,G__48043,G__48044,G__48045,G__48046,G__48047,G__48048);};
sci$impl$fns$fun_$_arity_7.cljs$lang$maxFixedArity = 7;
sci$impl$fns$fun_$_arity_7.cljs$lang$applyTo = (function (arglist__48658){
var G__48041 = cljs.core.first(arglist__48658);
arglist__48658 = cljs.core.next(arglist__48658);
var G__48042 = cljs.core.first(arglist__48658);
arglist__48658 = cljs.core.next(arglist__48658);
var G__48043 = cljs.core.first(arglist__48658);
arglist__48658 = cljs.core.next(arglist__48658);
var G__48044 = cljs.core.first(arglist__48658);
arglist__48658 = cljs.core.next(arglist__48658);
var G__48045 = cljs.core.first(arglist__48658);
arglist__48658 = cljs.core.next(arglist__48658);
var G__48046 = cljs.core.first(arglist__48658);
arglist__48658 = cljs.core.next(arglist__48658);
var G__48047 = cljs.core.first(arglist__48658);
var G__48048 = cljs.core.rest(arglist__48658);
return sci$impl$fns$fun_$_arity_7__delegate(G__48041,G__48042,G__48043,G__48044,G__48045,G__48046,G__48047,G__48048);
});
sci$impl$fns$fun_$_arity_7.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_7__delegate;
return sci$impl$fns$fun_$_arity_7;
})()
;

break;
case (8):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_8__delegate = function (G__48051,G__48052,G__48053,G__48054,G__48055,G__48056,G__48057,G__48058,G__48059){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48051);

(invoc_array[(1)] = G__48052);

(invoc_array[(2)] = G__48053);

(invoc_array[(3)] = G__48054);

(invoc_array[(4)] = G__48055);

(invoc_array[(5)] = G__48056);

(invoc_array[(6)] = G__48057);

(invoc_array[(7)] = G__48058);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48059);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_8 = function (G__48051,G__48052,G__48053,G__48054,G__48055,G__48056,G__48057,G__48058,var_args){
var G__48059 = null;
if (arguments.length > 8) {
var G__48661__i = 0, G__48661__a = new Array(arguments.length -  8);
while (G__48661__i < G__48661__a.length) {G__48661__a[G__48661__i] = arguments[G__48661__i + 8]; ++G__48661__i;}
  G__48059 = new cljs.core.IndexedSeq(G__48661__a,0,null);
} 
return sci$impl$fns$fun_$_arity_8__delegate.call(this,G__48051,G__48052,G__48053,G__48054,G__48055,G__48056,G__48057,G__48058,G__48059);};
sci$impl$fns$fun_$_arity_8.cljs$lang$maxFixedArity = 8;
sci$impl$fns$fun_$_arity_8.cljs$lang$applyTo = (function (arglist__48663){
var G__48051 = cljs.core.first(arglist__48663);
arglist__48663 = cljs.core.next(arglist__48663);
var G__48052 = cljs.core.first(arglist__48663);
arglist__48663 = cljs.core.next(arglist__48663);
var G__48053 = cljs.core.first(arglist__48663);
arglist__48663 = cljs.core.next(arglist__48663);
var G__48054 = cljs.core.first(arglist__48663);
arglist__48663 = cljs.core.next(arglist__48663);
var G__48055 = cljs.core.first(arglist__48663);
arglist__48663 = cljs.core.next(arglist__48663);
var G__48056 = cljs.core.first(arglist__48663);
arglist__48663 = cljs.core.next(arglist__48663);
var G__48057 = cljs.core.first(arglist__48663);
arglist__48663 = cljs.core.next(arglist__48663);
var G__48058 = cljs.core.first(arglist__48663);
var G__48059 = cljs.core.rest(arglist__48663);
return sci$impl$fns$fun_$_arity_8__delegate(G__48051,G__48052,G__48053,G__48054,G__48055,G__48056,G__48057,G__48058,G__48059);
});
sci$impl$fns$fun_$_arity_8.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_8__delegate;
return sci$impl$fns$fun_$_arity_8;
})()
;

break;
case (9):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_9__delegate = function (G__48061,G__48062,G__48063,G__48064,G__48065,G__48066,G__48067,G__48068,G__48069,G__48070){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48061);

(invoc_array[(1)] = G__48062);

(invoc_array[(2)] = G__48063);

(invoc_array[(3)] = G__48064);

(invoc_array[(4)] = G__48065);

(invoc_array[(5)] = G__48066);

(invoc_array[(6)] = G__48067);

(invoc_array[(7)] = G__48068);

(invoc_array[(8)] = G__48069);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48070);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_9 = function (G__48061,G__48062,G__48063,G__48064,G__48065,G__48066,G__48067,G__48068,G__48069,var_args){
var G__48070 = null;
if (arguments.length > 9) {
var G__48666__i = 0, G__48666__a = new Array(arguments.length -  9);
while (G__48666__i < G__48666__a.length) {G__48666__a[G__48666__i] = arguments[G__48666__i + 9]; ++G__48666__i;}
  G__48070 = new cljs.core.IndexedSeq(G__48666__a,0,null);
} 
return sci$impl$fns$fun_$_arity_9__delegate.call(this,G__48061,G__48062,G__48063,G__48064,G__48065,G__48066,G__48067,G__48068,G__48069,G__48070);};
sci$impl$fns$fun_$_arity_9.cljs$lang$maxFixedArity = 9;
sci$impl$fns$fun_$_arity_9.cljs$lang$applyTo = (function (arglist__48667){
var G__48061 = cljs.core.first(arglist__48667);
arglist__48667 = cljs.core.next(arglist__48667);
var G__48062 = cljs.core.first(arglist__48667);
arglist__48667 = cljs.core.next(arglist__48667);
var G__48063 = cljs.core.first(arglist__48667);
arglist__48667 = cljs.core.next(arglist__48667);
var G__48064 = cljs.core.first(arglist__48667);
arglist__48667 = cljs.core.next(arglist__48667);
var G__48065 = cljs.core.first(arglist__48667);
arglist__48667 = cljs.core.next(arglist__48667);
var G__48066 = cljs.core.first(arglist__48667);
arglist__48667 = cljs.core.next(arglist__48667);
var G__48067 = cljs.core.first(arglist__48667);
arglist__48667 = cljs.core.next(arglist__48667);
var G__48068 = cljs.core.first(arglist__48667);
arglist__48667 = cljs.core.next(arglist__48667);
var G__48069 = cljs.core.first(arglist__48667);
var G__48070 = cljs.core.rest(arglist__48667);
return sci$impl$fns$fun_$_arity_9__delegate(G__48061,G__48062,G__48063,G__48064,G__48065,G__48066,G__48067,G__48068,G__48069,G__48070);
});
sci$impl$fns$fun_$_arity_9.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_9__delegate;
return sci$impl$fns$fun_$_arity_9;
})()
;

break;
case (10):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_10__delegate = function (G__48071,G__48072,G__48073,G__48074,G__48075,G__48076,G__48077,G__48078,G__48079,G__48080,G__48081){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48071);

(invoc_array[(1)] = G__48072);

(invoc_array[(2)] = G__48073);

(invoc_array[(3)] = G__48074);

(invoc_array[(4)] = G__48075);

(invoc_array[(5)] = G__48076);

(invoc_array[(6)] = G__48077);

(invoc_array[(7)] = G__48078);

(invoc_array[(8)] = G__48079);

(invoc_array[(9)] = G__48080);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48081);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_10 = function (G__48071,G__48072,G__48073,G__48074,G__48075,G__48076,G__48077,G__48078,G__48079,G__48080,var_args){
var G__48081 = null;
if (arguments.length > 10) {
var G__48673__i = 0, G__48673__a = new Array(arguments.length -  10);
while (G__48673__i < G__48673__a.length) {G__48673__a[G__48673__i] = arguments[G__48673__i + 10]; ++G__48673__i;}
  G__48081 = new cljs.core.IndexedSeq(G__48673__a,0,null);
} 
return sci$impl$fns$fun_$_arity_10__delegate.call(this,G__48071,G__48072,G__48073,G__48074,G__48075,G__48076,G__48077,G__48078,G__48079,G__48080,G__48081);};
sci$impl$fns$fun_$_arity_10.cljs$lang$maxFixedArity = 10;
sci$impl$fns$fun_$_arity_10.cljs$lang$applyTo = (function (arglist__48674){
var G__48071 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48072 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48073 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48074 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48075 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48076 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48077 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48078 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48079 = cljs.core.first(arglist__48674);
arglist__48674 = cljs.core.next(arglist__48674);
var G__48080 = cljs.core.first(arglist__48674);
var G__48081 = cljs.core.rest(arglist__48674);
return sci$impl$fns$fun_$_arity_10__delegate(G__48071,G__48072,G__48073,G__48074,G__48075,G__48076,G__48077,G__48078,G__48079,G__48080,G__48081);
});
sci$impl$fns$fun_$_arity_10.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_10__delegate;
return sci$impl$fns$fun_$_arity_10;
})()
;

break;
case (11):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_11__delegate = function (G__48083,G__48084,G__48085,G__48086,G__48087,G__48088,G__48089,G__48090,G__48091,G__48092,G__48093,G__48094){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48083);

(invoc_array[(1)] = G__48084);

(invoc_array[(2)] = G__48085);

(invoc_array[(3)] = G__48086);

(invoc_array[(4)] = G__48087);

(invoc_array[(5)] = G__48088);

(invoc_array[(6)] = G__48089);

(invoc_array[(7)] = G__48090);

(invoc_array[(8)] = G__48091);

(invoc_array[(9)] = G__48092);

(invoc_array[(10)] = G__48093);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48094);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_11 = function (G__48083,G__48084,G__48085,G__48086,G__48087,G__48088,G__48089,G__48090,G__48091,G__48092,G__48093,var_args){
var G__48094 = null;
if (arguments.length > 11) {
var G__48675__i = 0, G__48675__a = new Array(arguments.length -  11);
while (G__48675__i < G__48675__a.length) {G__48675__a[G__48675__i] = arguments[G__48675__i + 11]; ++G__48675__i;}
  G__48094 = new cljs.core.IndexedSeq(G__48675__a,0,null);
} 
return sci$impl$fns$fun_$_arity_11__delegate.call(this,G__48083,G__48084,G__48085,G__48086,G__48087,G__48088,G__48089,G__48090,G__48091,G__48092,G__48093,G__48094);};
sci$impl$fns$fun_$_arity_11.cljs$lang$maxFixedArity = 11;
sci$impl$fns$fun_$_arity_11.cljs$lang$applyTo = (function (arglist__48677){
var G__48083 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48084 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48085 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48086 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48087 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48088 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48089 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48090 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48091 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48092 = cljs.core.first(arglist__48677);
arglist__48677 = cljs.core.next(arglist__48677);
var G__48093 = cljs.core.first(arglist__48677);
var G__48094 = cljs.core.rest(arglist__48677);
return sci$impl$fns$fun_$_arity_11__delegate(G__48083,G__48084,G__48085,G__48086,G__48087,G__48088,G__48089,G__48090,G__48091,G__48092,G__48093,G__48094);
});
sci$impl$fns$fun_$_arity_11.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_11__delegate;
return sci$impl$fns$fun_$_arity_11;
})()
;

break;
case (12):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_12__delegate = function (G__48096,G__48097,G__48098,G__48099,G__48100,G__48101,G__48102,G__48103,G__48104,G__48105,G__48106,G__48107,G__48108){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48096);

(invoc_array[(1)] = G__48097);

(invoc_array[(2)] = G__48098);

(invoc_array[(3)] = G__48099);

(invoc_array[(4)] = G__48100);

(invoc_array[(5)] = G__48101);

(invoc_array[(6)] = G__48102);

(invoc_array[(7)] = G__48103);

(invoc_array[(8)] = G__48104);

(invoc_array[(9)] = G__48105);

(invoc_array[(10)] = G__48106);

(invoc_array[(11)] = G__48107);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48108);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_12 = function (G__48096,G__48097,G__48098,G__48099,G__48100,G__48101,G__48102,G__48103,G__48104,G__48105,G__48106,G__48107,var_args){
var G__48108 = null;
if (arguments.length > 12) {
var G__48686__i = 0, G__48686__a = new Array(arguments.length -  12);
while (G__48686__i < G__48686__a.length) {G__48686__a[G__48686__i] = arguments[G__48686__i + 12]; ++G__48686__i;}
  G__48108 = new cljs.core.IndexedSeq(G__48686__a,0,null);
} 
return sci$impl$fns$fun_$_arity_12__delegate.call(this,G__48096,G__48097,G__48098,G__48099,G__48100,G__48101,G__48102,G__48103,G__48104,G__48105,G__48106,G__48107,G__48108);};
sci$impl$fns$fun_$_arity_12.cljs$lang$maxFixedArity = 12;
sci$impl$fns$fun_$_arity_12.cljs$lang$applyTo = (function (arglist__48687){
var G__48096 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48097 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48098 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48099 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48100 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48101 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48102 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48103 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48104 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48105 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48106 = cljs.core.first(arglist__48687);
arglist__48687 = cljs.core.next(arglist__48687);
var G__48107 = cljs.core.first(arglist__48687);
var G__48108 = cljs.core.rest(arglist__48687);
return sci$impl$fns$fun_$_arity_12__delegate(G__48096,G__48097,G__48098,G__48099,G__48100,G__48101,G__48102,G__48103,G__48104,G__48105,G__48106,G__48107,G__48108);
});
sci$impl$fns$fun_$_arity_12.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_12__delegate;
return sci$impl$fns$fun_$_arity_12;
})()
;

break;
case (13):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_13__delegate = function (G__48109,G__48110,G__48111,G__48112,G__48113,G__48114,G__48115,G__48116,G__48117,G__48118,G__48119,G__48120,G__48121,G__48122){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48109);

(invoc_array[(1)] = G__48110);

(invoc_array[(2)] = G__48111);

(invoc_array[(3)] = G__48112);

(invoc_array[(4)] = G__48113);

(invoc_array[(5)] = G__48114);

(invoc_array[(6)] = G__48115);

(invoc_array[(7)] = G__48116);

(invoc_array[(8)] = G__48117);

(invoc_array[(9)] = G__48118);

(invoc_array[(10)] = G__48119);

(invoc_array[(11)] = G__48120);

(invoc_array[(12)] = G__48121);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48122);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_13 = function (G__48109,G__48110,G__48111,G__48112,G__48113,G__48114,G__48115,G__48116,G__48117,G__48118,G__48119,G__48120,G__48121,var_args){
var G__48122 = null;
if (arguments.length > 13) {
var G__48692__i = 0, G__48692__a = new Array(arguments.length -  13);
while (G__48692__i < G__48692__a.length) {G__48692__a[G__48692__i] = arguments[G__48692__i + 13]; ++G__48692__i;}
  G__48122 = new cljs.core.IndexedSeq(G__48692__a,0,null);
} 
return sci$impl$fns$fun_$_arity_13__delegate.call(this,G__48109,G__48110,G__48111,G__48112,G__48113,G__48114,G__48115,G__48116,G__48117,G__48118,G__48119,G__48120,G__48121,G__48122);};
sci$impl$fns$fun_$_arity_13.cljs$lang$maxFixedArity = 13;
sci$impl$fns$fun_$_arity_13.cljs$lang$applyTo = (function (arglist__48693){
var G__48109 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48110 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48111 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48112 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48113 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48114 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48115 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48116 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48117 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48118 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48119 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48120 = cljs.core.first(arglist__48693);
arglist__48693 = cljs.core.next(arglist__48693);
var G__48121 = cljs.core.first(arglist__48693);
var G__48122 = cljs.core.rest(arglist__48693);
return sci$impl$fns$fun_$_arity_13__delegate(G__48109,G__48110,G__48111,G__48112,G__48113,G__48114,G__48115,G__48116,G__48117,G__48118,G__48119,G__48120,G__48121,G__48122);
});
sci$impl$fns$fun_$_arity_13.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_13__delegate;
return sci$impl$fns$fun_$_arity_13;
})()
;

break;
case (14):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_14__delegate = function (G__48123,G__48124,G__48125,G__48126,G__48127,G__48128,G__48129,G__48130,G__48131,G__48132,G__48133,G__48134,G__48135,G__48136,G__48137){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48123);

(invoc_array[(1)] = G__48124);

(invoc_array[(2)] = G__48125);

(invoc_array[(3)] = G__48126);

(invoc_array[(4)] = G__48127);

(invoc_array[(5)] = G__48128);

(invoc_array[(6)] = G__48129);

(invoc_array[(7)] = G__48130);

(invoc_array[(8)] = G__48131);

(invoc_array[(9)] = G__48132);

(invoc_array[(10)] = G__48133);

(invoc_array[(11)] = G__48134);

(invoc_array[(12)] = G__48135);

(invoc_array[(13)] = G__48136);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48137);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_14 = function (G__48123,G__48124,G__48125,G__48126,G__48127,G__48128,G__48129,G__48130,G__48131,G__48132,G__48133,G__48134,G__48135,G__48136,var_args){
var G__48137 = null;
if (arguments.length > 14) {
var G__48695__i = 0, G__48695__a = new Array(arguments.length -  14);
while (G__48695__i < G__48695__a.length) {G__48695__a[G__48695__i] = arguments[G__48695__i + 14]; ++G__48695__i;}
  G__48137 = new cljs.core.IndexedSeq(G__48695__a,0,null);
} 
return sci$impl$fns$fun_$_arity_14__delegate.call(this,G__48123,G__48124,G__48125,G__48126,G__48127,G__48128,G__48129,G__48130,G__48131,G__48132,G__48133,G__48134,G__48135,G__48136,G__48137);};
sci$impl$fns$fun_$_arity_14.cljs$lang$maxFixedArity = 14;
sci$impl$fns$fun_$_arity_14.cljs$lang$applyTo = (function (arglist__48696){
var G__48123 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48124 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48125 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48126 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48127 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48128 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48129 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48130 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48131 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48132 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48133 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48134 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48135 = cljs.core.first(arglist__48696);
arglist__48696 = cljs.core.next(arglist__48696);
var G__48136 = cljs.core.first(arglist__48696);
var G__48137 = cljs.core.rest(arglist__48696);
return sci$impl$fns$fun_$_arity_14__delegate(G__48123,G__48124,G__48125,G__48126,G__48127,G__48128,G__48129,G__48130,G__48131,G__48132,G__48133,G__48134,G__48135,G__48136,G__48137);
});
sci$impl$fns$fun_$_arity_14.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_14__delegate;
return sci$impl$fns$fun_$_arity_14;
})()
;

break;
case (15):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_15__delegate = function (G__48138,G__48139,G__48140,G__48141,G__48142,G__48143,G__48144,G__48145,G__48146,G__48147,G__48148,G__48149,G__48150,G__48151,G__48152,G__48153){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48138);

(invoc_array[(1)] = G__48139);

(invoc_array[(2)] = G__48140);

(invoc_array[(3)] = G__48141);

(invoc_array[(4)] = G__48142);

(invoc_array[(5)] = G__48143);

(invoc_array[(6)] = G__48144);

(invoc_array[(7)] = G__48145);

(invoc_array[(8)] = G__48146);

(invoc_array[(9)] = G__48147);

(invoc_array[(10)] = G__48148);

(invoc_array[(11)] = G__48149);

(invoc_array[(12)] = G__48150);

(invoc_array[(13)] = G__48151);

(invoc_array[(14)] = G__48152);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48153);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_15 = function (G__48138,G__48139,G__48140,G__48141,G__48142,G__48143,G__48144,G__48145,G__48146,G__48147,G__48148,G__48149,G__48150,G__48151,G__48152,var_args){
var G__48153 = null;
if (arguments.length > 15) {
var G__48697__i = 0, G__48697__a = new Array(arguments.length -  15);
while (G__48697__i < G__48697__a.length) {G__48697__a[G__48697__i] = arguments[G__48697__i + 15]; ++G__48697__i;}
  G__48153 = new cljs.core.IndexedSeq(G__48697__a,0,null);
} 
return sci$impl$fns$fun_$_arity_15__delegate.call(this,G__48138,G__48139,G__48140,G__48141,G__48142,G__48143,G__48144,G__48145,G__48146,G__48147,G__48148,G__48149,G__48150,G__48151,G__48152,G__48153);};
sci$impl$fns$fun_$_arity_15.cljs$lang$maxFixedArity = 15;
sci$impl$fns$fun_$_arity_15.cljs$lang$applyTo = (function (arglist__48699){
var G__48138 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48139 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48140 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48141 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48142 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48143 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48144 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48145 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48146 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48147 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48148 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48149 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48150 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48151 = cljs.core.first(arglist__48699);
arglist__48699 = cljs.core.next(arglist__48699);
var G__48152 = cljs.core.first(arglist__48699);
var G__48153 = cljs.core.rest(arglist__48699);
return sci$impl$fns$fun_$_arity_15__delegate(G__48138,G__48139,G__48140,G__48141,G__48142,G__48143,G__48144,G__48145,G__48146,G__48147,G__48148,G__48149,G__48150,G__48151,G__48152,G__48153);
});
sci$impl$fns$fun_$_arity_15.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_15__delegate;
return sci$impl$fns$fun_$_arity_15;
})()
;

break;
case (16):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_16__delegate = function (G__48154,G__48155,G__48156,G__48157,G__48158,G__48159,G__48160,G__48161,G__48162,G__48163,G__48164,G__48165,G__48166,G__48167,G__48168,G__48169,G__48170){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48154);

(invoc_array[(1)] = G__48155);

(invoc_array[(2)] = G__48156);

(invoc_array[(3)] = G__48157);

(invoc_array[(4)] = G__48158);

(invoc_array[(5)] = G__48159);

(invoc_array[(6)] = G__48160);

(invoc_array[(7)] = G__48161);

(invoc_array[(8)] = G__48162);

(invoc_array[(9)] = G__48163);

(invoc_array[(10)] = G__48164);

(invoc_array[(11)] = G__48165);

(invoc_array[(12)] = G__48166);

(invoc_array[(13)] = G__48167);

(invoc_array[(14)] = G__48168);

(invoc_array[(15)] = G__48169);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48170);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_16 = function (G__48154,G__48155,G__48156,G__48157,G__48158,G__48159,G__48160,G__48161,G__48162,G__48163,G__48164,G__48165,G__48166,G__48167,G__48168,G__48169,var_args){
var G__48170 = null;
if (arguments.length > 16) {
var G__48712__i = 0, G__48712__a = new Array(arguments.length -  16);
while (G__48712__i < G__48712__a.length) {G__48712__a[G__48712__i] = arguments[G__48712__i + 16]; ++G__48712__i;}
  G__48170 = new cljs.core.IndexedSeq(G__48712__a,0,null);
} 
return sci$impl$fns$fun_$_arity_16__delegate.call(this,G__48154,G__48155,G__48156,G__48157,G__48158,G__48159,G__48160,G__48161,G__48162,G__48163,G__48164,G__48165,G__48166,G__48167,G__48168,G__48169,G__48170);};
sci$impl$fns$fun_$_arity_16.cljs$lang$maxFixedArity = 16;
sci$impl$fns$fun_$_arity_16.cljs$lang$applyTo = (function (arglist__48713){
var G__48154 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48155 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48156 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48157 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48158 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48159 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48160 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48161 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48162 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48163 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48164 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48165 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48166 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48167 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48168 = cljs.core.first(arglist__48713);
arglist__48713 = cljs.core.next(arglist__48713);
var G__48169 = cljs.core.first(arglist__48713);
var G__48170 = cljs.core.rest(arglist__48713);
return sci$impl$fns$fun_$_arity_16__delegate(G__48154,G__48155,G__48156,G__48157,G__48158,G__48159,G__48160,G__48161,G__48162,G__48163,G__48164,G__48165,G__48166,G__48167,G__48168,G__48169,G__48170);
});
sci$impl$fns$fun_$_arity_16.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_16__delegate;
return sci$impl$fns$fun_$_arity_16;
})()
;

break;
case (17):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_17__delegate = function (G__48172,G__48173,G__48174,G__48175,G__48176,G__48177,G__48178,G__48179,G__48180,G__48181,G__48182,G__48183,G__48184,G__48185,G__48186,G__48187,G__48188,G__48189){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48172);

(invoc_array[(1)] = G__48173);

(invoc_array[(2)] = G__48174);

(invoc_array[(3)] = G__48175);

(invoc_array[(4)] = G__48176);

(invoc_array[(5)] = G__48177);

(invoc_array[(6)] = G__48178);

(invoc_array[(7)] = G__48179);

(invoc_array[(8)] = G__48180);

(invoc_array[(9)] = G__48181);

(invoc_array[(10)] = G__48182);

(invoc_array[(11)] = G__48183);

(invoc_array[(12)] = G__48184);

(invoc_array[(13)] = G__48185);

(invoc_array[(14)] = G__48186);

(invoc_array[(15)] = G__48187);

(invoc_array[(16)] = G__48188);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48189);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_17 = function (G__48172,G__48173,G__48174,G__48175,G__48176,G__48177,G__48178,G__48179,G__48180,G__48181,G__48182,G__48183,G__48184,G__48185,G__48186,G__48187,G__48188,var_args){
var G__48189 = null;
if (arguments.length > 17) {
var G__48718__i = 0, G__48718__a = new Array(arguments.length -  17);
while (G__48718__i < G__48718__a.length) {G__48718__a[G__48718__i] = arguments[G__48718__i + 17]; ++G__48718__i;}
  G__48189 = new cljs.core.IndexedSeq(G__48718__a,0,null);
} 
return sci$impl$fns$fun_$_arity_17__delegate.call(this,G__48172,G__48173,G__48174,G__48175,G__48176,G__48177,G__48178,G__48179,G__48180,G__48181,G__48182,G__48183,G__48184,G__48185,G__48186,G__48187,G__48188,G__48189);};
sci$impl$fns$fun_$_arity_17.cljs$lang$maxFixedArity = 17;
sci$impl$fns$fun_$_arity_17.cljs$lang$applyTo = (function (arglist__48719){
var G__48172 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48173 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48174 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48175 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48176 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48177 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48178 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48179 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48180 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48181 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48182 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48183 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48184 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48185 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48186 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48187 = cljs.core.first(arglist__48719);
arglist__48719 = cljs.core.next(arglist__48719);
var G__48188 = cljs.core.first(arglist__48719);
var G__48189 = cljs.core.rest(arglist__48719);
return sci$impl$fns$fun_$_arity_17__delegate(G__48172,G__48173,G__48174,G__48175,G__48176,G__48177,G__48178,G__48179,G__48180,G__48181,G__48182,G__48183,G__48184,G__48185,G__48186,G__48187,G__48188,G__48189);
});
sci$impl$fns$fun_$_arity_17.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_17__delegate;
return sci$impl$fns$fun_$_arity_17;
})()
;

break;
case (18):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_18__delegate = function (G__48191,G__48192,G__48193,G__48194,G__48195,G__48196,G__48197,G__48198,G__48199,G__48200,G__48201,G__48202,G__48203,G__48204,G__48205,G__48206,G__48207,G__48208,G__48209){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48191);

(invoc_array[(1)] = G__48192);

(invoc_array[(2)] = G__48193);

(invoc_array[(3)] = G__48194);

(invoc_array[(4)] = G__48195);

(invoc_array[(5)] = G__48196);

(invoc_array[(6)] = G__48197);

(invoc_array[(7)] = G__48198);

(invoc_array[(8)] = G__48199);

(invoc_array[(9)] = G__48200);

(invoc_array[(10)] = G__48201);

(invoc_array[(11)] = G__48202);

(invoc_array[(12)] = G__48203);

(invoc_array[(13)] = G__48204);

(invoc_array[(14)] = G__48205);

(invoc_array[(15)] = G__48206);

(invoc_array[(16)] = G__48207);

(invoc_array[(17)] = G__48208);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48209);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_18 = function (G__48191,G__48192,G__48193,G__48194,G__48195,G__48196,G__48197,G__48198,G__48199,G__48200,G__48201,G__48202,G__48203,G__48204,G__48205,G__48206,G__48207,G__48208,var_args){
var G__48209 = null;
if (arguments.length > 18) {
var G__48724__i = 0, G__48724__a = new Array(arguments.length -  18);
while (G__48724__i < G__48724__a.length) {G__48724__a[G__48724__i] = arguments[G__48724__i + 18]; ++G__48724__i;}
  G__48209 = new cljs.core.IndexedSeq(G__48724__a,0,null);
} 
return sci$impl$fns$fun_$_arity_18__delegate.call(this,G__48191,G__48192,G__48193,G__48194,G__48195,G__48196,G__48197,G__48198,G__48199,G__48200,G__48201,G__48202,G__48203,G__48204,G__48205,G__48206,G__48207,G__48208,G__48209);};
sci$impl$fns$fun_$_arity_18.cljs$lang$maxFixedArity = 18;
sci$impl$fns$fun_$_arity_18.cljs$lang$applyTo = (function (arglist__48725){
var G__48191 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48192 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48193 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48194 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48195 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48196 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48197 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48198 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48199 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48200 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48201 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48202 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48203 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48204 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48205 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48206 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48207 = cljs.core.first(arglist__48725);
arglist__48725 = cljs.core.next(arglist__48725);
var G__48208 = cljs.core.first(arglist__48725);
var G__48209 = cljs.core.rest(arglist__48725);
return sci$impl$fns$fun_$_arity_18__delegate(G__48191,G__48192,G__48193,G__48194,G__48195,G__48196,G__48197,G__48198,G__48199,G__48200,G__48201,G__48202,G__48203,G__48204,G__48205,G__48206,G__48207,G__48208,G__48209);
});
sci$impl$fns$fun_$_arity_18.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_18__delegate;
return sci$impl$fns$fun_$_arity_18;
})()
;

break;
case (19):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_19__delegate = function (G__48210,G__48211,G__48212,G__48213,G__48214,G__48215,G__48216,G__48217,G__48218,G__48219,G__48220,G__48221,G__48222,G__48223,G__48224,G__48225,G__48226,G__48227,G__48228,G__48229){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48210);

(invoc_array[(1)] = G__48211);

(invoc_array[(2)] = G__48212);

(invoc_array[(3)] = G__48213);

(invoc_array[(4)] = G__48214);

(invoc_array[(5)] = G__48215);

(invoc_array[(6)] = G__48216);

(invoc_array[(7)] = G__48217);

(invoc_array[(8)] = G__48218);

(invoc_array[(9)] = G__48219);

(invoc_array[(10)] = G__48220);

(invoc_array[(11)] = G__48221);

(invoc_array[(12)] = G__48222);

(invoc_array[(13)] = G__48223);

(invoc_array[(14)] = G__48224);

(invoc_array[(15)] = G__48225);

(invoc_array[(16)] = G__48226);

(invoc_array[(17)] = G__48227);

(invoc_array[(18)] = G__48228);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48229);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_19 = function (G__48210,G__48211,G__48212,G__48213,G__48214,G__48215,G__48216,G__48217,G__48218,G__48219,G__48220,G__48221,G__48222,G__48223,G__48224,G__48225,G__48226,G__48227,G__48228,var_args){
var G__48229 = null;
if (arguments.length > 19) {
var G__48738__i = 0, G__48738__a = new Array(arguments.length -  19);
while (G__48738__i < G__48738__a.length) {G__48738__a[G__48738__i] = arguments[G__48738__i + 19]; ++G__48738__i;}
  G__48229 = new cljs.core.IndexedSeq(G__48738__a,0,null);
} 
return sci$impl$fns$fun_$_arity_19__delegate.call(this,G__48210,G__48211,G__48212,G__48213,G__48214,G__48215,G__48216,G__48217,G__48218,G__48219,G__48220,G__48221,G__48222,G__48223,G__48224,G__48225,G__48226,G__48227,G__48228,G__48229);};
sci$impl$fns$fun_$_arity_19.cljs$lang$maxFixedArity = 19;
sci$impl$fns$fun_$_arity_19.cljs$lang$applyTo = (function (arglist__48739){
var G__48210 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48211 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48212 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48213 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48214 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48215 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48216 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48217 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48218 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48219 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48220 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48221 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48222 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48223 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48224 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48225 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48226 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48227 = cljs.core.first(arglist__48739);
arglist__48739 = cljs.core.next(arglist__48739);
var G__48228 = cljs.core.first(arglist__48739);
var G__48229 = cljs.core.rest(arglist__48739);
return sci$impl$fns$fun_$_arity_19__delegate(G__48210,G__48211,G__48212,G__48213,G__48214,G__48215,G__48216,G__48217,G__48218,G__48219,G__48220,G__48221,G__48222,G__48223,G__48224,G__48225,G__48226,G__48227,G__48228,G__48229);
});
sci$impl$fns$fun_$_arity_19.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_19__delegate;
return sci$impl$fns$fun_$_arity_19;
})()
;

break;
case (20):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_20__delegate = function (G__48232,G__48233,G__48234,G__48235,G__48236,G__48237,G__48238,G__48239,G__48240,G__48241,G__48242,G__48243,G__48244,G__48245,G__48246,G__48247,G__48248,G__48249,G__48250,G__48251,G__48252){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48232);

(invoc_array[(1)] = G__48233);

(invoc_array[(2)] = G__48234);

(invoc_array[(3)] = G__48235);

(invoc_array[(4)] = G__48236);

(invoc_array[(5)] = G__48237);

(invoc_array[(6)] = G__48238);

(invoc_array[(7)] = G__48239);

(invoc_array[(8)] = G__48240);

(invoc_array[(9)] = G__48241);

(invoc_array[(10)] = G__48242);

(invoc_array[(11)] = G__48243);

(invoc_array[(12)] = G__48244);

(invoc_array[(13)] = G__48245);

(invoc_array[(14)] = G__48246);

(invoc_array[(15)] = G__48247);

(invoc_array[(16)] = G__48248);

(invoc_array[(17)] = G__48249);

(invoc_array[(18)] = G__48250);

(invoc_array[(19)] = G__48251);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

(invoc_array[vararg_idx] = G__48252);

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
};
var sci$impl$fns$fun_$_arity_20 = function (G__48232,G__48233,G__48234,G__48235,G__48236,G__48237,G__48238,G__48239,G__48240,G__48241,G__48242,G__48243,G__48244,G__48245,G__48246,G__48247,G__48248,G__48249,G__48250,G__48251,var_args){
var G__48252 = null;
if (arguments.length > 20) {
var G__48744__i = 0, G__48744__a = new Array(arguments.length -  20);
while (G__48744__i < G__48744__a.length) {G__48744__a[G__48744__i] = arguments[G__48744__i + 20]; ++G__48744__i;}
  G__48252 = new cljs.core.IndexedSeq(G__48744__a,0,null);
} 
return sci$impl$fns$fun_$_arity_20__delegate.call(this,G__48232,G__48233,G__48234,G__48235,G__48236,G__48237,G__48238,G__48239,G__48240,G__48241,G__48242,G__48243,G__48244,G__48245,G__48246,G__48247,G__48248,G__48249,G__48250,G__48251,G__48252);};
sci$impl$fns$fun_$_arity_20.cljs$lang$maxFixedArity = 20;
sci$impl$fns$fun_$_arity_20.cljs$lang$applyTo = (function (arglist__48745){
var G__48232 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48233 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48234 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48235 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48236 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48237 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48238 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48239 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48240 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48241 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48242 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48243 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48244 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48245 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48246 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48247 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48248 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48249 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48250 = cljs.core.first(arglist__48745);
arglist__48745 = cljs.core.next(arglist__48745);
var G__48251 = cljs.core.first(arglist__48745);
var G__48252 = cljs.core.rest(arglist__48745);
return sci$impl$fns$fun_$_arity_20__delegate(G__48232,G__48233,G__48234,G__48235,G__48236,G__48237,G__48238,G__48239,G__48240,G__48241,G__48242,G__48243,G__48244,G__48245,G__48246,G__48247,G__48248,G__48249,G__48250,G__48251,G__48252);
});
sci$impl$fns$fun_$_arity_20.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_20__delegate;
return sci$impl$fns$fun_$_arity_20;
})()
;

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__48006))));

}
})():(function (){var G__48257 = fixed_arity;
switch (G__48257) {
case (0):
var recur__47240__auto__ = sci.impl.utils.recur;
var interrupt_fn__47241__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_0(){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47241__auto__ == null)){
} else {
(interrupt_fn__47241__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47241__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47241__auto__.call(null));
}

var ret__47242__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47240__auto__ === ret__47242__auto__)){
continue;
} else {
return ret__47242__auto__;
}
break;
}
});

break;
case (1):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_1(G__48258){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48258);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (2):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_2(G__48260,G__48261){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48260);

(invoc_array[(1)] = G__48261);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (3):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_3(G__48262,G__48263,G__48264){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48262);

(invoc_array[(1)] = G__48263);

(invoc_array[(2)] = G__48264);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (4):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_4(G__48266,G__48267,G__48268,G__48269){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48266);

(invoc_array[(1)] = G__48267);

(invoc_array[(2)] = G__48268);

(invoc_array[(3)] = G__48269);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (5):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_5(G__48275,G__48276,G__48277,G__48278,G__48279){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48275);

(invoc_array[(1)] = G__48276);

(invoc_array[(2)] = G__48277);

(invoc_array[(3)] = G__48278);

(invoc_array[(4)] = G__48279);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (6):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_6(G__48288,G__48289,G__48290,G__48291,G__48292,G__48293){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48288);

(invoc_array[(1)] = G__48289);

(invoc_array[(2)] = G__48290);

(invoc_array[(3)] = G__48291);

(invoc_array[(4)] = G__48292);

(invoc_array[(5)] = G__48293);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (7):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_7(G__48294,G__48295,G__48296,G__48297,G__48298,G__48299,G__48300){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48294);

(invoc_array[(1)] = G__48295);

(invoc_array[(2)] = G__48296);

(invoc_array[(3)] = G__48297);

(invoc_array[(4)] = G__48298);

(invoc_array[(5)] = G__48299);

(invoc_array[(6)] = G__48300);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (8):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_8(G__48301,G__48302,G__48303,G__48304,G__48305,G__48306,G__48307,G__48308){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48301);

(invoc_array[(1)] = G__48302);

(invoc_array[(2)] = G__48303);

(invoc_array[(3)] = G__48304);

(invoc_array[(4)] = G__48305);

(invoc_array[(5)] = G__48306);

(invoc_array[(6)] = G__48307);

(invoc_array[(7)] = G__48308);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (9):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_9(G__48309,G__48310,G__48311,G__48312,G__48313,G__48314,G__48315,G__48316,G__48317){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48309);

(invoc_array[(1)] = G__48310);

(invoc_array[(2)] = G__48311);

(invoc_array[(3)] = G__48312);

(invoc_array[(4)] = G__48313);

(invoc_array[(5)] = G__48314);

(invoc_array[(6)] = G__48315);

(invoc_array[(7)] = G__48316);

(invoc_array[(8)] = G__48317);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (10):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_10(G__48318,G__48319,G__48320,G__48321,G__48322,G__48323,G__48324,G__48325,G__48326,G__48327){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48318);

(invoc_array[(1)] = G__48319);

(invoc_array[(2)] = G__48320);

(invoc_array[(3)] = G__48321);

(invoc_array[(4)] = G__48322);

(invoc_array[(5)] = G__48323);

(invoc_array[(6)] = G__48324);

(invoc_array[(7)] = G__48325);

(invoc_array[(8)] = G__48326);

(invoc_array[(9)] = G__48327);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (11):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_11(G__48328,G__48329,G__48330,G__48331,G__48332,G__48333,G__48334,G__48335,G__48336,G__48337,G__48338){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48328);

(invoc_array[(1)] = G__48329);

(invoc_array[(2)] = G__48330);

(invoc_array[(3)] = G__48331);

(invoc_array[(4)] = G__48332);

(invoc_array[(5)] = G__48333);

(invoc_array[(6)] = G__48334);

(invoc_array[(7)] = G__48335);

(invoc_array[(8)] = G__48336);

(invoc_array[(9)] = G__48337);

(invoc_array[(10)] = G__48338);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (12):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_12(G__48339,G__48340,G__48341,G__48342,G__48343,G__48344,G__48345,G__48346,G__48347,G__48348,G__48349,G__48350){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48339);

(invoc_array[(1)] = G__48340);

(invoc_array[(2)] = G__48341);

(invoc_array[(3)] = G__48342);

(invoc_array[(4)] = G__48343);

(invoc_array[(5)] = G__48344);

(invoc_array[(6)] = G__48345);

(invoc_array[(7)] = G__48346);

(invoc_array[(8)] = G__48347);

(invoc_array[(9)] = G__48348);

(invoc_array[(10)] = G__48349);

(invoc_array[(11)] = G__48350);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (13):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_13(G__48354,G__48355,G__48356,G__48357,G__48358,G__48359,G__48360,G__48361,G__48362,G__48363,G__48364,G__48365,G__48366){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48354);

(invoc_array[(1)] = G__48355);

(invoc_array[(2)] = G__48356);

(invoc_array[(3)] = G__48357);

(invoc_array[(4)] = G__48358);

(invoc_array[(5)] = G__48359);

(invoc_array[(6)] = G__48360);

(invoc_array[(7)] = G__48361);

(invoc_array[(8)] = G__48362);

(invoc_array[(9)] = G__48363);

(invoc_array[(10)] = G__48364);

(invoc_array[(11)] = G__48365);

(invoc_array[(12)] = G__48366);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (14):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_14(G__48368,G__48369,G__48370,G__48371,G__48372,G__48373,G__48374,G__48375,G__48376,G__48377,G__48378,G__48379,G__48380,G__48381){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48368);

(invoc_array[(1)] = G__48369);

(invoc_array[(2)] = G__48370);

(invoc_array[(3)] = G__48371);

(invoc_array[(4)] = G__48372);

(invoc_array[(5)] = G__48373);

(invoc_array[(6)] = G__48374);

(invoc_array[(7)] = G__48375);

(invoc_array[(8)] = G__48376);

(invoc_array[(9)] = G__48377);

(invoc_array[(10)] = G__48378);

(invoc_array[(11)] = G__48379);

(invoc_array[(12)] = G__48380);

(invoc_array[(13)] = G__48381);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (15):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_15(G__48382,G__48383,G__48384,G__48385,G__48386,G__48387,G__48388,G__48389,G__48390,G__48391,G__48392,G__48393,G__48394,G__48395,G__48396){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48382);

(invoc_array[(1)] = G__48383);

(invoc_array[(2)] = G__48384);

(invoc_array[(3)] = G__48385);

(invoc_array[(4)] = G__48386);

(invoc_array[(5)] = G__48387);

(invoc_array[(6)] = G__48388);

(invoc_array[(7)] = G__48389);

(invoc_array[(8)] = G__48390);

(invoc_array[(9)] = G__48391);

(invoc_array[(10)] = G__48392);

(invoc_array[(11)] = G__48393);

(invoc_array[(12)] = G__48394);

(invoc_array[(13)] = G__48395);

(invoc_array[(14)] = G__48396);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (16):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_16(G__48398,G__48399,G__48400,G__48401,G__48402,G__48403,G__48404,G__48405,G__48406,G__48407,G__48408,G__48409,G__48410,G__48411,G__48412,G__48413){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48398);

(invoc_array[(1)] = G__48399);

(invoc_array[(2)] = G__48400);

(invoc_array[(3)] = G__48401);

(invoc_array[(4)] = G__48402);

(invoc_array[(5)] = G__48403);

(invoc_array[(6)] = G__48404);

(invoc_array[(7)] = G__48405);

(invoc_array[(8)] = G__48406);

(invoc_array[(9)] = G__48407);

(invoc_array[(10)] = G__48408);

(invoc_array[(11)] = G__48409);

(invoc_array[(12)] = G__48410);

(invoc_array[(13)] = G__48411);

(invoc_array[(14)] = G__48412);

(invoc_array[(15)] = G__48413);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (17):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_17(G__48417,G__48418,G__48419,G__48420,G__48421,G__48422,G__48423,G__48424,G__48425,G__48426,G__48427,G__48428,G__48429,G__48430,G__48431,G__48432,G__48433){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48417);

(invoc_array[(1)] = G__48418);

(invoc_array[(2)] = G__48419);

(invoc_array[(3)] = G__48420);

(invoc_array[(4)] = G__48421);

(invoc_array[(5)] = G__48422);

(invoc_array[(6)] = G__48423);

(invoc_array[(7)] = G__48424);

(invoc_array[(8)] = G__48425);

(invoc_array[(9)] = G__48426);

(invoc_array[(10)] = G__48427);

(invoc_array[(11)] = G__48428);

(invoc_array[(12)] = G__48429);

(invoc_array[(13)] = G__48430);

(invoc_array[(14)] = G__48431);

(invoc_array[(15)] = G__48432);

(invoc_array[(16)] = G__48433);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (18):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_18(G__48436,G__48437,G__48438,G__48439,G__48440,G__48441,G__48442,G__48443,G__48444,G__48445,G__48446,G__48447,G__48448,G__48449,G__48450,G__48451,G__48452,G__48453){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48436);

(invoc_array[(1)] = G__48437);

(invoc_array[(2)] = G__48438);

(invoc_array[(3)] = G__48439);

(invoc_array[(4)] = G__48440);

(invoc_array[(5)] = G__48441);

(invoc_array[(6)] = G__48442);

(invoc_array[(7)] = G__48443);

(invoc_array[(8)] = G__48444);

(invoc_array[(9)] = G__48445);

(invoc_array[(10)] = G__48446);

(invoc_array[(11)] = G__48447);

(invoc_array[(12)] = G__48448);

(invoc_array[(13)] = G__48449);

(invoc_array[(14)] = G__48450);

(invoc_array[(15)] = G__48451);

(invoc_array[(16)] = G__48452);

(invoc_array[(17)] = G__48453);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (19):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_19(G__48458,G__48459,G__48460,G__48461,G__48462,G__48463,G__48464,G__48465,G__48466,G__48467,G__48468,G__48469,G__48470,G__48471,G__48472,G__48473,G__48474,G__48475,G__48476){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48458);

(invoc_array[(1)] = G__48459);

(invoc_array[(2)] = G__48460);

(invoc_array[(3)] = G__48461);

(invoc_array[(4)] = G__48462);

(invoc_array[(5)] = G__48463);

(invoc_array[(6)] = G__48464);

(invoc_array[(7)] = G__48465);

(invoc_array[(8)] = G__48466);

(invoc_array[(9)] = G__48467);

(invoc_array[(10)] = G__48468);

(invoc_array[(11)] = G__48469);

(invoc_array[(12)] = G__48470);

(invoc_array[(13)] = G__48471);

(invoc_array[(14)] = G__48472);

(invoc_array[(15)] = G__48473);

(invoc_array[(16)] = G__48474);

(invoc_array[(17)] = G__48475);

(invoc_array[(18)] = G__48476);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
case (20):
var recur__47243__auto__ = sci.impl.utils.recur;
var interrupt_fn__47244__auto__ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function sci$impl$fns$fun_$_arity_20(G__48486,G__48487,G__48488,G__48489,G__48490,G__48491,G__48492,G__48493,G__48494,G__48495,G__48496,G__48497,G__48498,G__48499,G__48500,G__48501,G__48502,G__48503,G__48504,G__48505){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

(invoc_array[(0)] = G__48486);

(invoc_array[(1)] = G__48487);

(invoc_array[(2)] = G__48488);

(invoc_array[(3)] = G__48489);

(invoc_array[(4)] = G__48490);

(invoc_array[(5)] = G__48491);

(invoc_array[(6)] = G__48492);

(invoc_array[(7)] = G__48493);

(invoc_array[(8)] = G__48494);

(invoc_array[(9)] = G__48495);

(invoc_array[(10)] = G__48496);

(invoc_array[(11)] = G__48497);

(invoc_array[(12)] = G__48498);

(invoc_array[(13)] = G__48499);

(invoc_array[(14)] = G__48500);

(invoc_array[(15)] = G__48501);

(invoc_array[(16)] = G__48502);

(invoc_array[(17)] = G__48503);

(invoc_array[(18)] = G__48504);

(invoc_array[(19)] = G__48505);

if(cljs.core.truth_(this_as_idx)){
(invoc_array[this_as_idx] = this);
} else {
}

while(true){
if((interrupt_fn__47244__auto__ == null)){
} else {
(interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn__47244__auto__.cljs$core$IFn$_invoke$arity$0() : interrupt_fn__47244__auto__.call(null));
}

var ret__47245__auto__ = sci.impl.types.eval(body,ctx,invoc_array);
if((recur__47243__auto__ === ret__47245__auto__)){
continue;
} else {
return ret__47245__auto__;
}
break;
}
});

break;
default:
var recur_SHARP_ = sci.impl.utils.recur;
var interrupt_fn_SHARP_ = new cljs.core.Keyword(null,"interrupt-fn","interrupt-fn",-1305940178).cljs$core$IFn$_invoke$arity$1(ctx);
return (function() { 
var sci$impl$fns$fun_$_arity_many__delegate = function (args){
var invoc_array = (((invoc_size == null))?null:cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(invoc_size));
if(cljs.core.truth_(enclosed__GT_invocation)){
(enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2 ? enclosed__GT_invocation.cljs$core$IFn$_invoke$arity$2(enclosed_array,invoc_array) : enclosed__GT_invocation.call(null,enclosed_array,invoc_array));
} else {
}

var args_48795__$1 = args;
var i_48796 = (0);
while(true){
if((i_48796 < fixed_arity)){
(invoc_array[i_48796] = cljs.core.first(args_48795__$1));

var G__48797 = cljs.core.next(args_48795__$1);
var G__48798 = (i_48796 + (1));
args_48795__$1 = G__48797;
i_48796 = G__48798;
continue;
} else {
}
break;
}

while(true){
if((interrupt_fn_SHARP_ == null)){
} else {
(interrupt_fn_SHARP_.cljs$core$IFn$_invoke$arity$0 ? interrupt_fn_SHARP_.cljs$core$IFn$_invoke$arity$0() : interrupt_fn_SHARP_.call(null));
}

var ret = sci.impl.types.eval(body,ctx,invoc_array);
if((recur_SHARP_ === ret)){
continue;
} else {
return ret;
}
break;
}
};
var sci$impl$fns$fun_$_arity_many = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__48799__i = 0, G__48799__a = new Array(arguments.length -  0);
while (G__48799__i < G__48799__a.length) {G__48799__a[G__48799__i] = arguments[G__48799__i + 0]; ++G__48799__i;}
  args = new cljs.core.IndexedSeq(G__48799__a,0,null);
} 
return sci$impl$fns$fun_$_arity_many__delegate.call(this,args);};
sci$impl$fns$fun_$_arity_many.cljs$lang$maxFixedArity = 0;
sci$impl$fns$fun_$_arity_many.cljs$lang$applyTo = (function (arglist__48800){
var args = cljs.core.seq(arglist__48800);
return sci$impl$fns$fun_$_arity_many__delegate(args);
});
sci$impl$fns$fun_$_arity_many.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$fun_$_arity_many__delegate;
return sci$impl$fns$fun_$_arity_many;
})()
;

}
})());
return f;
});
/**
 * Returns the fn for a multi-arity fn*. fixed-fns is an array of the fixed
 *   arity fns indexed by arg count, with nil for an arity that does not exist.
 *   variadic-fn takes every arg count from variadic-min up.
 */
sci.impl.fns.multi_arity_dispatch = (function sci$impl$fns$multi_arity_dispatch(fixed_fns,variadic_fn,variadic_min,fn_name,macro_QMARK_){
var fixed_cnt = fixed_fns.length;
var find_fn = (function (arg_count){
var f = (((arg_count < fixed_cnt))?(fixed_fns[arg_count]):null);
if((f == null)){
if((((!((variadic_fn == null)))) && ((arg_count >= variadic_min)))){
return variadic_fn;
} else {
return null;
}
} else {
return f;
}
});
var no_arity = (function() { 
var G__48801__delegate = function (args){
throw (new Error((function (){var arg_count = cljs.core.count(args);
var actual_count = (cljs.core.truth_(macro_QMARK_)?(arg_count - (2)):arg_count);
return (""+"Cannot call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_name)+" with "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(actual_count)+" arguments");
})()));
};
var G__48801 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__48802__i = 0, G__48802__a = new Array(arguments.length -  0);
while (G__48802__i < G__48802__a.length) {G__48802__a[G__48802__i] = arguments[G__48802__i + 0]; ++G__48802__i;}
  args = new cljs.core.IndexedSeq(G__48802__a,0,null);
} 
return G__48801__delegate.call(this,args);};
G__48801.cljs$lang$maxFixedArity = 0;
G__48801.cljs$lang$applyTo = (function (arglist__48803){
var args = cljs.core.seq(arglist__48803);
return G__48801__delegate(args);
});
G__48801.cljs$core$IFn$_invoke$arity$variadic = G__48801__delegate;
return G__48801;
})()
;
var arity_fn = (function (arg_count){
var or__5162__auto__ = find_fn(arg_count);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return no_arity;
}
});
var f0 = arity_fn((0));
var f1 = arity_fn((1));
var f2 = arity_fn((2));
var f3 = arity_fn((3));
var f4 = arity_fn((4));
return (function() {
var sci$impl$fns$multi_arity_dispatch_$_multi_arity = null;
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__0 = (function (){
return (f0.cljs$core$IFn$_invoke$arity$0 ? f0.cljs$core$IFn$_invoke$arity$0() : f0.call(null));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__1 = (function (a){
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(a) : f1.call(null,a));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__2 = (function (a,b){
return (f2.cljs$core$IFn$_invoke$arity$2 ? f2.cljs$core$IFn$_invoke$arity$2(a,b) : f2.call(null,a,b));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__3 = (function (a,b,c){
return (f3.cljs$core$IFn$_invoke$arity$3 ? f3.cljs$core$IFn$_invoke$arity$3(a,b,c) : f3.call(null,a,b,c));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__4 = (function (a,b,c,d){
return (f4.cljs$core$IFn$_invoke$arity$4 ? f4.cljs$core$IFn$_invoke$arity$4(a,b,c,d) : f4.call(null,a,b,c,d));
});
var sci$impl$fns$multi_arity_dispatch_$_multi_arity__5 = (function() { 
var G__48807__delegate = function (a,b,c,d,more){
return cljs.core.apply.cljs$core$IFn$_invoke$arity$variadic((function (){var or__5162__auto__ = find_fn(((4) + cljs.core.count(more)));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return no_arity;
}
})(),a,b,c,d,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([more], 0));
};
var G__48807 = function (a,b,c,d,var_args){
var more = null;
if (arguments.length > 4) {
var G__48808__i = 0, G__48808__a = new Array(arguments.length -  4);
while (G__48808__i < G__48808__a.length) {G__48808__a[G__48808__i] = arguments[G__48808__i + 4]; ++G__48808__i;}
  more = new cljs.core.IndexedSeq(G__48808__a,0,null);
} 
return G__48807__delegate.call(this,a,b,c,d,more);};
G__48807.cljs$lang$maxFixedArity = 4;
G__48807.cljs$lang$applyTo = (function (arglist__48809){
var a = cljs.core.first(arglist__48809);
arglist__48809 = cljs.core.next(arglist__48809);
var b = cljs.core.first(arglist__48809);
arglist__48809 = cljs.core.next(arglist__48809);
var c = cljs.core.first(arglist__48809);
arglist__48809 = cljs.core.next(arglist__48809);
var d = cljs.core.first(arglist__48809);
var more = cljs.core.rest(arglist__48809);
return G__48807__delegate(a,b,c,d,more);
});
G__48807.cljs$core$IFn$_invoke$arity$variadic = G__48807__delegate;
return G__48807;
})()
;
sci$impl$fns$multi_arity_dispatch_$_multi_arity = function(a,b,c,d,var_args){
var more = var_args;
switch(arguments.length){
case 0:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__0.call(this);
case 1:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__1.call(this,a);
case 2:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__2.call(this,a,b);
case 3:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__3.call(this,a,b,c);
case 4:
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__4.call(this,a,b,c,d);
default:
var G__48810 = null;
if (arguments.length > 4) {
var G__48811__i = 0, G__48811__a = new Array(arguments.length -  4);
while (G__48811__i < G__48811__a.length) {G__48811__a[G__48811__i] = arguments[G__48811__i + 4]; ++G__48811__i;}
G__48810 = new cljs.core.IndexedSeq(G__48811__a,0,null);
}
return sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$core$IFn$_invoke$arity$variadic(a,b,c,d, G__48810);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$lang$maxFixedArity = 4;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$lang$applyTo = sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$lang$applyTo;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$0 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__0;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$1 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__1;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$2 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__2;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$3 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__3;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$4 = sci$impl$fns$multi_arity_dispatch_$_multi_arity__4;
sci$impl$fns$multi_arity_dispatch_$_multi_arity.cljs$core$IFn$_invoke$arity$variadic = sci$impl$fns$multi_arity_dispatch_$_multi_arity__5.cljs$core$IFn$_invoke$arity$variadic;
return sci$impl$fns$multi_arity_dispatch_$_multi_arity;
})()
});
sci.impl.fns.maybe_destructured = (function sci$impl$fns$maybe_destructured(params,body,loc){
if(cljs.core.every_QMARK_(cljs.core.symbol_QMARK_,params)){
return cljs.core.cons(params,body);
} else {
var params__$1 = params;
var new_params = cljs.core.with_meta(cljs.core.PersistentVector.EMPTY,cljs.core.meta(params__$1));
var lets = cljs.core.PersistentVector.EMPTY;
while(true){
if(cljs.core.truth_(params__$1)){
if((cljs.core.first(params__$1) instanceof cljs.core.Symbol)){
var G__48812 = cljs.core.next(params__$1);
var G__48813 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,cljs.core.first(params__$1));
var G__48814 = lets;
params__$1 = G__48812;
new_params = G__48813;
lets = G__48814;
continue;
} else {
var gparam = cljs.core.gensym.cljs$core$IFn$_invoke$arity$1("p__");
var G__48815 = cljs.core.next(params__$1);
var G__48816 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new_params,gparam);
var G__48817 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(lets,cljs.core.first(params__$1)),gparam);
params__$1 = G__48815;
new_params = G__48816;
lets = G__48817;
continue;
}
} else {
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new_params,null,(1),null)),(new cljs.core.List(null,cljs.core.with_meta(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,lets,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([body], 0)))),loc),null,(1),null)))));
}
break;
}
}
});
sci.impl.fns.fn_STAR__STAR_ = (function sci$impl$fns$fn_STAR__STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___48819 = arguments.length;
var i__5898__auto___48820 = (0);
while(true){
if((i__5898__auto___48820 < len__5897__auto___48819)){
args__5903__auto__.push((arguments[i__5898__auto___48820]));

var G__48821 = (i__5898__auto___48820 + (1));
i__5898__auto___48820 = G__48821;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return sci.impl.fns.fn_STAR__STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(sci.impl.fns.fn_STAR__STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (form,_env,sigs){
var fn_sym = cljs.core.first(form);
var fn_sym_meta = cljs.core.meta(fn_sym);
var fn_STAR__sym = (function (){var G__48540 = cljs.core.symbol.cljs$core$IFn$_invoke$arity$1(new cljs.core.Symbol(null,"fn*","fn*",-752876845,null));
if(cljs.core.truth_(fn_sym_meta)){
return cljs.core.with_meta(G__48540,fn_sym_meta);
} else {
return G__48540;
}
})();
var name = (((cljs.core.first(sigs) instanceof cljs.core.Symbol))?cljs.core.first(sigs):null);
var sigs__$1 = (cljs.core.truth_(name)?cljs.core.next(sigs):sigs);
var sigs__$2 = ((cljs.core.vector_QMARK_(cljs.core.first(sigs__$1)))?(new cljs.core.List(null,sigs__$1,null,(1),null)):((cljs.core.seq_QMARK_(cljs.core.first(sigs__$1)))?sigs__$1:sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2(((cljs.core.seq(sigs__$1))?(""+"Parameter declaration "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.first(sigs__$1))+" should be a vector"):"Parameter declaration missing"),form)));
var psig = (function (sig){
if((!(cljs.core.seq_QMARK_(sig)))){
throw sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2((""+"Invalid signature "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sig)+" should be a list"),form);
} else {
}

var vec__48543 = sig;
var seq__48544 = cljs.core.seq(vec__48543);
var first__48545 = cljs.core.first(seq__48544);
var seq__48544__$1 = cljs.core.next(seq__48544);
var params = first__48545;
var body = seq__48544__$1;
var _ = (((!(cljs.core.vector_QMARK_(params))))?sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2(((cljs.core.seq_QMARK_(cljs.core.first(sigs__$2)))?(""+"Parameter declaration "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(params)+" should be a vector"):(""+"Invalid signature "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sig)+" should be a list")),form):null);
var conds = ((((cljs.core.next(body)) && (cljs.core.map_QMARK_(cljs.core.first(body)))))?cljs.core.first(body):null);
var body__$1 = (cljs.core.truth_(conds)?cljs.core.next(body):body);
var conds__$1 = (function (){var or__5162__auto__ = conds;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.meta(params);
}
})();
var pre = new cljs.core.Keyword(null,"pre","pre",2118456869).cljs$core$IFn$_invoke$arity$1(conds__$1);
var post = new cljs.core.Keyword(null,"post","post",269697687).cljs$core$IFn$_invoke$arity$1(conds__$1);
var body__$2 = (cljs.core.truth_(post)?cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$1((new cljs.core.List(null,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","let","cljs.core/let",-308701135,null),null,(1),null)),(new cljs.core.List(null,cljs.core.vec(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"%","%",-950237169,null),null,(1),null)),(new cljs.core.List(null,((((1) < cljs.core.count(body__$1)))?cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),null,(1),null)),body__$1))):cljs.core.first(body__$1)),null,(1),null)))))),null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (c){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","assert","cljs.core/assert",1075777968,null),null,(1),null)),(new cljs.core.List(null,c,null,(1),null)))));
}),post),(new cljs.core.List(null,new cljs.core.Symbol(null,"%","%",-950237169,null),null,(1),null))], 0)))),null,(1),null))))):body__$1);
var body__$3 = (cljs.core.truth_(pre)?cljs.core.concat.cljs$core$IFn$_invoke$arity$2(cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (c){
return cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Symbol("cljs.core","assert","cljs.core/assert",1075777968,null),null,(1),null)),(new cljs.core.List(null,c,null,(1),null)))));
}),pre),body__$2):body__$2);
return sci.impl.fns.maybe_destructured(params,body__$3,cljs.core.meta(form));
});
var new_sigs = cljs.core.map.cljs$core$IFn$_invoke$arity$2(psig,sigs__$2);
var expr = cljs.core.with_meta((cljs.core.truth_(name)?cljs.core.list_STAR_.cljs$core$IFn$_invoke$arity$3(fn_STAR__sym,name,new_sigs):cljs.core.cons(fn_STAR__sym,new_sigs)),cljs.core.meta(form));
return expr;
}));

(sci.impl.fns.fn_STAR__STAR_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(sci.impl.fns.fn_STAR__STAR_.cljs$lang$applyTo = (function (seq48532){
var G__48533 = cljs.core.first(seq48532);
var seq48532__$1 = cljs.core.next(seq48532);
var G__48534 = cljs.core.first(seq48532__$1);
var seq48532__$2 = cljs.core.next(seq48532__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__48533,G__48534,seq48532__$2);
}));

sci.impl.fns.sigs = (function sci$impl$fns$sigs(fdecl){
var asig = (function (fdecl__$1){
var arglist = cljs.core.first(fdecl__$1);
var arglist__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"&form","&form",1482799337,null),cljs.core.first(arglist)))?cljs.core.subvec.cljs$core$IFn$_invoke$arity$3(arglist,(2),cljs.core.count(arglist)):arglist);
var body = cljs.core.next(fdecl__$1);
if(cljs.core.map_QMARK_(cljs.core.first(body))){
if(cljs.core.next(body)){
return cljs.core.with_meta(arglist__$1,cljs.core.conj.cljs$core$IFn$_invoke$arity$2((cljs.core.truth_(cljs.core.meta(arglist__$1))?cljs.core.meta(arglist__$1):cljs.core.PersistentArrayMap.EMPTY),cljs.core.first(body)));
} else {
return arglist__$1;
}
} else {
return arglist__$1;
}
});
if(cljs.core.seq_QMARK_(cljs.core.first(fdecl))){
var ret = cljs.core.PersistentVector.EMPTY;
var fdecls = fdecl;
while(true){
if(cljs.core.truth_(fdecls)){
var G__48825 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,cljs.core.identity(asig(cljs.core.first(fdecls))));
var G__48826 = cljs.core.next(fdecls);
ret = G__48825;
fdecls = G__48826;
continue;
} else {
return cljs.core.seq(ret);
}
break;
}
} else {
return (new cljs.core.List(null,cljs.core.identity(asig(fdecl)),null,(1),null));
}
});
sci.impl.fns.defn_STAR_ = (function sci$impl$fns$defn_STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___48828 = arguments.length;
var i__5898__auto___48830 = (0);
while(true){
if((i__5898__auto___48830 < len__5897__auto___48828)){
args__5903__auto__.push((arguments[i__5898__auto___48830]));

var G__48835 = (i__5898__auto___48830 + (1));
i__5898__auto___48830 = G__48835;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return sci.impl.fns.defn_STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(sci.impl.fns.defn_STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (form,_,name,fdecl){
if((name instanceof cljs.core.Symbol)){
} else {
sci.impl.utils.throw_error_with_location.cljs$core$IFn$_invoke$arity$2("First argument to defn must be a symbol",form);
}

var m = ((typeof cljs.core.first(fdecl) === 'string')?new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"doc","doc",1913296891),cljs.core.first(fdecl)], null):cljs.core.PersistentArrayMap.EMPTY);
var fdecl__$1 = ((typeof cljs.core.first(fdecl) === 'string')?cljs.core.next(fdecl):fdecl);
var m__$1 = ((cljs.core.map_QMARK_(cljs.core.first(fdecl__$1)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(m,cljs.core.first(fdecl__$1)):m);
var fdecl__$2 = ((cljs.core.map_QMARK_(cljs.core.first(fdecl__$1)))?cljs.core.next(fdecl__$1):fdecl__$1);
var fdecl__$3 = ((cljs.core.vector_QMARK_(cljs.core.first(fdecl__$2)))?(new cljs.core.List(null,fdecl__$2,null,(1),null)):fdecl__$2);
var m__$2 = ((cljs.core.map_QMARK_(cljs.core.last(fdecl__$3)))?cljs.core.conj.cljs$core$IFn$_invoke$arity$2(m__$1,cljs.core.last(fdecl__$3)):m__$1);
var fdecl__$4 = ((cljs.core.map_QMARK_(cljs.core.last(fdecl__$3)))?cljs.core.butlast(fdecl__$3):fdecl__$3);
var m__$3 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"arglists","arglists",1661989754),(new cljs.core.List(null,new cljs.core.Symbol(null,"quote","quote",1377916282,null),(new cljs.core.List(null,sci.impl.fns.sigs(fdecl__$4),null,(1),null)),(2),null))], null),m__$2);
var name_m = cljs.core.meta(name);
var m__$4 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2((cljs.core.truth_(name_m)?name_m:cljs.core.PersistentArrayMap.EMPTY),m__$3);
var macro_QMARK_ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(name_m);
var async_QMARK_ = new cljs.core.Keyword(null,"async","async",1050769601).cljs$core$IFn$_invoke$arity$1(m__$4);
var expr = cljs.core.cons(new cljs.core.Symbol("cljs.core","fn","cljs.core/fn",-1065745098,null),fdecl__$4);
var expr__$1 = (new cljs.core.List(null,new cljs.core.Symbol(null,"def","def",597100991,null),(new cljs.core.List(null,cljs.core.with_meta(name,m__$4),(new cljs.core.List(null,(cljs.core.truth_((function (){var or__5162__auto__ = macro_QMARK_;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return name;
}
})())?cljs.core.with_meta(expr,(function (){var G__48585 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("sci.impl","fn","sci.impl/fn",1695180073),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"macro","macro",-867863404),macro_QMARK_,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),name], null)], null);
if(cljs.core.truth_(async_QMARK_)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__48585,new cljs.core.Keyword(null,"async","async",1050769601),true);
} else {
return G__48585;
}
})()):expr),null,(1),null)),(2),null)),(3),null));
return expr__$1;
}));

(sci.impl.fns.defn_STAR_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(sci.impl.fns.defn_STAR_.cljs$lang$applyTo = (function (seq48579){
var G__48580 = cljs.core.first(seq48579);
var seq48579__$1 = cljs.core.next(seq48579);
var G__48581 = cljs.core.first(seq48579__$1);
var seq48579__$2 = cljs.core.next(seq48579__$1);
var G__48582 = cljs.core.first(seq48579__$2);
var seq48579__$3 = cljs.core.next(seq48579__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__48580,G__48581,G__48582,seq48579__$3);
}));

sci.impl.fns.defmacro_STAR_ = (function sci$impl$fns$defmacro_STAR_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___48844 = arguments.length;
var i__5898__auto___48845 = (0);
while(true){
if((i__5898__auto___48845 < len__5897__auto___48844)){
args__5903__auto__.push((arguments[i__5898__auto___48845]));

var G__48846 = (i__5898__auto___48845 + (1));
i__5898__auto___48845 = G__48846;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return sci.impl.fns.defmacro_STAR_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(sci.impl.fns.defmacro_STAR_.cljs$core$IFn$_invoke$arity$variadic = (function (__AMPERSAND_form,__AMPERSAND_env,name,args){
var name__$1 = cljs.core.vary_meta.cljs$core$IFn$_invoke$arity$4(name,cljs.core.assoc,new cljs.core.Keyword(null,"macro","macro",-867863404),true);
var prefix = (function (){var p = (new cljs.core.List(null,name__$1,null,(1),null));
var args__$1 = args;
while(true){
var f = cljs.core.first(args__$1);
if(typeof f === 'string'){
var G__48847 = cljs.core.cons(f,p);
var G__48848 = cljs.core.next(args__$1);
p = G__48847;
args__$1 = G__48848;
continue;
} else {
if(cljs.core.map_QMARK_(f)){
var G__48849 = cljs.core.cons(f,p);
var G__48850 = cljs.core.next(args__$1);
p = G__48849;
args__$1 = G__48850;
continue;
} else {
return p;
}
}
break;
}
})();
var fdecl = (function (){var fd = args;
while(true){
if(typeof cljs.core.first(fd) === 'string'){
var G__48855 = cljs.core.next(fd);
fd = G__48855;
continue;
} else {
if(cljs.core.map_QMARK_(cljs.core.first(fd))){
var G__48856 = cljs.core.next(fd);
fd = G__48856;
continue;
} else {
return fd;
}
}
break;
}
})();
var fdecl__$1 = ((cljs.core.vector_QMARK_(cljs.core.first(fdecl)))?(new cljs.core.List(null,fdecl,null,(1),null)):fdecl);
var add_implicit_args = (function (fd){
var args__$1 = cljs.core.first(fd);
return cljs.core.cons(cljs.core.vec(cljs.core.cons(new cljs.core.Symbol(null,"&form","&form",1482799337,null),cljs.core.cons(new cljs.core.Symbol(null,"&env","&env",-919163083,null),args__$1))),cljs.core.next(fd));
});
var add_args = (function (acc,ds){
while(true){
if((ds == null)){
return acc;
} else {
var d = cljs.core.first(ds);
if(cljs.core.map_QMARK_(d)){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,d);
} else {
var G__48857 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(acc,add_implicit_args(d));
var G__48858 = cljs.core.next(ds);
acc = G__48857;
ds = G__48858;
continue;
}
}
break;
}
});
var fdecl__$2 = cljs.core.seq(add_args(cljs.core.PersistentVector.EMPTY,fdecl__$1));
var decl = (function (){var p = prefix;
var d = fdecl__$2;
while(true){
if(cljs.core.truth_(p)){
var G__48859 = cljs.core.next(p);
var G__48860 = cljs.core.cons(cljs.core.first(p),d);
p = G__48859;
d = G__48860;
continue;
} else {
return d;
}
break;
}
})();
return (new cljs.core.List(null,new cljs.core.Symbol(null,"do","do",1686842252,null),(new cljs.core.List(null,cljs.core.cons(new cljs.core.Symbol("cljs.core","defn","cljs.core/defn",-1606493717,null),decl),(new cljs.core.List(null,(new cljs.core.List(null,new cljs.core.Symbol(null,"var","var",870848730,null),(new cljs.core.List(null,name__$1,null,(1),null)),(2),null)),null,(1),null)),(2),null)),(3),null));
}));

(sci.impl.fns.defmacro_STAR_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(sci.impl.fns.defmacro_STAR_.cljs$lang$applyTo = (function (seq48592){
var G__48593 = cljs.core.first(seq48592);
var seq48592__$1 = cljs.core.next(seq48592);
var G__48594 = cljs.core.first(seq48592__$1);
var seq48592__$2 = cljs.core.next(seq48592__$1);
var G__48595 = cljs.core.first(seq48592__$2);
var seq48592__$3 = cljs.core.next(seq48592__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__48593,G__48594,G__48595,seq48592__$3);
}));


//# sourceMappingURL=sci.impl.fns.js.map
