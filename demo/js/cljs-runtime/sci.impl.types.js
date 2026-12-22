import "./cljs_env.js";
import "./cljs.core.js";
goog.provide('sci.impl.types');

/**
 * @interface
 */
sci.impl.types.IBox = function(){};

var sci$impl$types$IBox$setVal$dyn_45798 = (function (_this,_v){
var x__5519__auto__ = (((_this == null))?null:_this);
var m__5520__auto__ = (sci.impl.types.setVal[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(_this,_v) : m__5520__auto__.call(null,_this,_v));
} else {
var m__5518__auto__ = (sci.impl.types.setVal["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(_this,_v) : m__5518__auto__.call(null,_this,_v));
} else {
throw cljs.core.missing_protocol("IBox.setVal",_this);
}
}
});
sci.impl.types.setVal = (function sci$impl$types$setVal(_this,_v){
if((((!((_this == null)))) && ((!((_this.sci$impl$types$IBox$setVal$arity$2 == null)))))){
return _this.sci$impl$types$IBox$setVal$arity$2(_this,_v);
} else {
return sci$impl$types$IBox$setVal$dyn_45798(_this,_v);
}
});

var sci$impl$types$IBox$getVal$dyn_45802 = (function (_this){
var x__5519__auto__ = (((_this == null))?null:_this);
var m__5520__auto__ = (sci.impl.types.getVal[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_this) : m__5520__auto__.call(null,_this));
} else {
var m__5518__auto__ = (sci.impl.types.getVal["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_this) : m__5518__auto__.call(null,_this));
} else {
throw cljs.core.missing_protocol("IBox.getVal",_this);
}
}
});
sci.impl.types.getVal = (function sci$impl$types$getVal(_this){
if((((!((_this == null)))) && ((!((_this.sci$impl$types$IBox$getVal$arity$1 == null)))))){
return _this.sci$impl$types$IBox$getVal$arity$1(_this);
} else {
return sci$impl$types$IBox$getVal$dyn_45802(_this);
}
});


/**
 * @interface
 */
sci.impl.types.ICustomType = function(){};

var sci$impl$types$ICustomType$getInterfaces$dyn_45804 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (sci.impl.types.getInterfaces[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (sci.impl.types.getInterfaces["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("ICustomType.getInterfaces",_);
}
}
});
sci.impl.types.getInterfaces = (function sci$impl$types$getInterfaces(_){
if((((!((_ == null)))) && ((!((_.sci$impl$types$ICustomType$getInterfaces$arity$1 == null)))))){
return _.sci$impl$types$ICustomType$getInterfaces$arity$1(_);
} else {
return sci$impl$types$ICustomType$getInterfaces$dyn_45804(_);
}
});

var sci$impl$types$ICustomType$getMethods$dyn_45805 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (sci.impl.types.getMethods[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (sci.impl.types.getMethods["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("ICustomType.getMethods",_);
}
}
});
sci.impl.types.getMethods = (function sci$impl$types$getMethods(_){
if((((!((_ == null)))) && ((!((_.sci$impl$types$ICustomType$getMethods$arity$1 == null)))))){
return _.sci$impl$types$ICustomType$getMethods$arity$1(_);
} else {
return sci$impl$types$ICustomType$getMethods$dyn_45805(_);
}
});

var sci$impl$types$ICustomType$getProtocols$dyn_45806 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (sci.impl.types.getProtocols[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (sci.impl.types.getProtocols["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("ICustomType.getProtocols",_);
}
}
});
sci.impl.types.getProtocols = (function sci$impl$types$getProtocols(_){
if((((!((_ == null)))) && ((!((_.sci$impl$types$ICustomType$getProtocols$arity$1 == null)))))){
return _.sci$impl$types$ICustomType$getProtocols$arity$1(_);
} else {
return sci$impl$types$ICustomType$getProtocols$dyn_45806(_);
}
});

var sci$impl$types$ICustomType$getFields$dyn_45811 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (sci.impl.types.getFields[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (sci.impl.types.getFields["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("ICustomType.getFields",_);
}
}
});
sci.impl.types.getFields = (function sci$impl$types$getFields(_){
if((((!((_ == null)))) && ((!((_.sci$impl$types$ICustomType$getFields$arity$1 == null)))))){
return _.sci$impl$types$ICustomType$getFields$arity$1(_);
} else {
return sci$impl$types$ICustomType$getFields$dyn_45811(_);
}
});


/**
* @constructor
 * @implements {cljs.core.IFn}
 * @implements {sci.impl.types.ICustomType}
 * @implements {cljs.core.IPrintWithWriter}
*/
sci.impl.types.Reified = (function (interfaces,meths,protocols){
this.interfaces = interfaces;
this.meths = meths;
this.protocols = protocols;
this.cljs$lang$protocol_mask$partition0$ = 2147483649;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(sci.impl.types.Reified.prototype.sci$impl$types$ICustomType$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.types.Reified.prototype.sci$impl$types$ICustomType$getInterfaces$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.interfaces;
}));

(sci.impl.types.Reified.prototype.sci$impl$types$ICustomType$getMethods$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.meths;
}));

(sci.impl.types.Reified.prototype.sci$impl$types$ICustomType$getProtocols$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.protocols;
}));

(sci.impl.types.Reified.prototype.sci$impl$types$ICustomType$getFields$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(sci.impl.types.Reified.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this$,w,opts){
var self__ = this;
var this$__$1 = this;
return (sci.impl.types.sci_pr_writer.cljs$core$IFn$_invoke$arity$3 ? sci.impl.types.sci_pr_writer.cljs$core$IFn$_invoke$arity$3(this$__$1,w,opts) : sci.impl.types.sci_pr_writer.call(null,this$__$1,w,opts));
}));

(sci.impl.types.Reified.prototype.call = (function (unused__23375__auto__){
var self__ = this;
var self__ = this;
var G__45650 = (arguments.length - (1));
switch (G__45650) {
case (0):
return self__.cljs$core$IFn$_invoke$arity$0();

break;
case (1):
return self__.cljs$core$IFn$_invoke$arity$1((arguments[(1)]));

break;
case (2):
return self__.cljs$core$IFn$_invoke$arity$2((arguments[(1)]),(arguments[(2)]));

break;
case (3):
return self__.cljs$core$IFn$_invoke$arity$3((arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case (4):
return self__.cljs$core$IFn$_invoke$arity$4((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case (5):
return self__.cljs$core$IFn$_invoke$arity$5((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
case (6):
return self__.cljs$core$IFn$_invoke$arity$6((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]));

break;
case (7):
return self__.cljs$core$IFn$_invoke$arity$7((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]));

break;
case (8):
return self__.cljs$core$IFn$_invoke$arity$8((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]));

break;
case (9):
return self__.cljs$core$IFn$_invoke$arity$9((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]));

break;
case (10):
return self__.cljs$core$IFn$_invoke$arity$10((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]));

break;
case (11):
return self__.cljs$core$IFn$_invoke$arity$11((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]));

break;
case (12):
return self__.cljs$core$IFn$_invoke$arity$12((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]));

break;
case (13):
return self__.cljs$core$IFn$_invoke$arity$13((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]));

break;
case (14):
return self__.cljs$core$IFn$_invoke$arity$14((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]));

break;
case (15):
return self__.cljs$core$IFn$_invoke$arity$15((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]));

break;
case (16):
return self__.cljs$core$IFn$_invoke$arity$16((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]));

break;
case (17):
return self__.cljs$core$IFn$_invoke$arity$17((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]));

break;
case (18):
return self__.cljs$core$IFn$_invoke$arity$18((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]));

break;
case (19):
return self__.cljs$core$IFn$_invoke$arity$19((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]),(arguments[(19)]));

break;
case (20):
return self__.cljs$core$IFn$_invoke$arity$20((arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]),(arguments[(6)]),(arguments[(7)]),(arguments[(8)]),(arguments[(9)]),(arguments[(10)]),(arguments[(11)]),(arguments[(12)]),(arguments[(13)]),(arguments[(14)]),(arguments[(15)]),(arguments[(16)]),(arguments[(17)]),(arguments[(18)]),(arguments[(19)]),(arguments[(20)]));

break;
default:
throw (new Error((""+"Invalid arity: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((arguments.length - (1))))));

}
}));

(sci.impl.types.Reified.prototype.apply = (function (self__,args45647){
var self__ = this;
var self____$1 = this;
var args__23376__auto__ = cljs.core.aclone(args45647);
return self____$1.call.apply(self____$1,[self____$1].concat((((args__23376__auto__.length > (20)))?(function (){var G__45660 = args__23376__auto__.slice((0),(20));
G__45660.push(args__23376__auto__.slice((20)));

return G__45660;
})():args__23376__auto__)));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$0 = (function (){
var self__ = this;
var this$ = this;
var fexpr__45665 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45665.cljs$core$IFn$_invoke$arity$1 ? fexpr__45665.cljs$core$IFn$_invoke$arity$1(this$) : fexpr__45665.call(null,this$));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$1 = (function (a){
var self__ = this;
var this$ = this;
var fexpr__45666 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45666.cljs$core$IFn$_invoke$arity$2 ? fexpr__45666.cljs$core$IFn$_invoke$arity$2(this$,a) : fexpr__45666.call(null,this$,a));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$2 = (function (a,b){
var self__ = this;
var this$ = this;
var fexpr__45668 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45668.cljs$core$IFn$_invoke$arity$3 ? fexpr__45668.cljs$core$IFn$_invoke$arity$3(this$,a,b) : fexpr__45668.call(null,this$,a,b));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$3 = (function (a,b,c){
var self__ = this;
var this$ = this;
var fexpr__45669 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45669.cljs$core$IFn$_invoke$arity$4 ? fexpr__45669.cljs$core$IFn$_invoke$arity$4(this$,a,b,c) : fexpr__45669.call(null,this$,a,b,c));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$4 = (function (a,b,c,d){
var self__ = this;
var this$ = this;
var fexpr__45670 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45670.cljs$core$IFn$_invoke$arity$5 ? fexpr__45670.cljs$core$IFn$_invoke$arity$5(this$,a,b,c,d) : fexpr__45670.call(null,this$,a,b,c,d));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$5 = (function (a,b,c,d,e){
var self__ = this;
var this$ = this;
var fexpr__45671 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45671.cljs$core$IFn$_invoke$arity$6 ? fexpr__45671.cljs$core$IFn$_invoke$arity$6(this$,a,b,c,d,e) : fexpr__45671.call(null,this$,a,b,c,d,e));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$6 = (function (a,b,c,d,e,f){
var self__ = this;
var this$ = this;
var fexpr__45672 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45672.cljs$core$IFn$_invoke$arity$7 ? fexpr__45672.cljs$core$IFn$_invoke$arity$7(this$,a,b,c,d,e,f) : fexpr__45672.call(null,this$,a,b,c,d,e,f));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$7 = (function (a,b,c,d,e,f,g){
var self__ = this;
var this$ = this;
var fexpr__45673 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45673.cljs$core$IFn$_invoke$arity$8 ? fexpr__45673.cljs$core$IFn$_invoke$arity$8(this$,a,b,c,d,e,f,g) : fexpr__45673.call(null,this$,a,b,c,d,e,f,g));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$8 = (function (a,b,c,d,e,f,g,h){
var self__ = this;
var this$ = this;
var fexpr__45674 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45674.cljs$core$IFn$_invoke$arity$9 ? fexpr__45674.cljs$core$IFn$_invoke$arity$9(this$,a,b,c,d,e,f,g,h) : fexpr__45674.call(null,this$,a,b,c,d,e,f,g,h));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$9 = (function (a,b,c,d,e,f,g,h,i){
var self__ = this;
var this$ = this;
var fexpr__45675 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45675.cljs$core$IFn$_invoke$arity$10 ? fexpr__45675.cljs$core$IFn$_invoke$arity$10(this$,a,b,c,d,e,f,g,h,i) : fexpr__45675.call(null,this$,a,b,c,d,e,f,g,h,i));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$10 = (function (a,b,c,d,e,f,g,h,i,j){
var self__ = this;
var this$ = this;
var fexpr__45677 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45677.cljs$core$IFn$_invoke$arity$11 ? fexpr__45677.cljs$core$IFn$_invoke$arity$11(this$,a,b,c,d,e,f,g,h,i,j) : fexpr__45677.call(null,this$,a,b,c,d,e,f,g,h,i,j));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$11 = (function (a,b,c,d,e,f,g,h,i,j,k){
var self__ = this;
var this$ = this;
var fexpr__45678 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45678.cljs$core$IFn$_invoke$arity$12 ? fexpr__45678.cljs$core$IFn$_invoke$arity$12(this$,a,b,c,d,e,f,g,h,i,j,k) : fexpr__45678.call(null,this$,a,b,c,d,e,f,g,h,i,j,k));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$12 = (function (a,b,c,d,e,f,g,h,i,j,k,l){
var self__ = this;
var this$ = this;
var fexpr__45679 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45679.cljs$core$IFn$_invoke$arity$13 ? fexpr__45679.cljs$core$IFn$_invoke$arity$13(this$,a,b,c,d,e,f,g,h,i,j,k,l) : fexpr__45679.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$13 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m){
var self__ = this;
var this$ = this;
var fexpr__45681 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45681.cljs$core$IFn$_invoke$arity$14 ? fexpr__45681.cljs$core$IFn$_invoke$arity$14(this$,a,b,c,d,e,f,g,h,i,j,k,l,m) : fexpr__45681.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l,m));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$14 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n){
var self__ = this;
var this$ = this;
var fexpr__45687 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45687.cljs$core$IFn$_invoke$arity$15 ? fexpr__45687.cljs$core$IFn$_invoke$arity$15(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n) : fexpr__45687.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$15 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o){
var self__ = this;
var this$ = this;
var fexpr__45688 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45688.cljs$core$IFn$_invoke$arity$16 ? fexpr__45688.cljs$core$IFn$_invoke$arity$16(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o) : fexpr__45688.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$16 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){
var self__ = this;
var this$ = this;
var fexpr__45691 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45691.cljs$core$IFn$_invoke$arity$17 ? fexpr__45691.cljs$core$IFn$_invoke$arity$17(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p) : fexpr__45691.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$17 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q){
var self__ = this;
var this$ = this;
var fexpr__45692 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45692.cljs$core$IFn$_invoke$arity$18 ? fexpr__45692.cljs$core$IFn$_invoke$arity$18(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q) : fexpr__45692.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$18 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){
var self__ = this;
var this$ = this;
var fexpr__45696 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45696.cljs$core$IFn$_invoke$arity$19 ? fexpr__45696.cljs$core$IFn$_invoke$arity$19(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r) : fexpr__45696.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$19 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s){
var self__ = this;
var this$ = this;
var fexpr__45697 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45697.cljs$core$IFn$_invoke$arity$20 ? fexpr__45697.cljs$core$IFn$_invoke$arity$20(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s) : fexpr__45697.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s));
}));

(sci.impl.types.Reified.prototype.cljs$core$IFn$_invoke$arity$20 = (function (a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){
var self__ = this;
var this$ = this;
var fexpr__45699 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(self__.meths,new cljs.core.Symbol(null,"-invoke","-invoke",1821963807,null));
return (fexpr__45699.cljs$core$IFn$_invoke$arity$21 ? fexpr__45699.cljs$core$IFn$_invoke$arity$21(this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s, new cljs.core.IndexedSeq([t],0,null)) : fexpr__45699.call(null,this$,a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t));
}));

(sci.impl.types.Reified.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"interfaces","interfaces",1469182407,null),new cljs.core.Symbol(null,"meths","meths",1226876764,null),new cljs.core.Symbol(null,"protocols","protocols",1634915631,null)], null);
}));

(sci.impl.types.Reified.cljs$lang$type = true);

(sci.impl.types.Reified.cljs$lang$ctorStr = "sci.impl.types/Reified");

(sci.impl.types.Reified.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"sci.impl.types/Reified");
}));

/**
 * Positional factory function for sci.impl.types/Reified.
 */
sci.impl.types.__GT_Reified = (function sci$impl$types$__GT_Reified(interfaces,meths,protocols){
return (new sci.impl.types.Reified(interfaces,meths,protocols));
});


/**
 * @interface
 */
sci.impl.types.SciTypeInstance = function(){};

var sci$impl$types$SciTypeInstance$_get_type$dyn_45823 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (sci.impl.types._get_type[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (sci.impl.types._get_type["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("SciTypeInstance.-get-type",_);
}
}
});
sci.impl.types._get_type = (function sci$impl$types$_get_type(_){
if((((!((_ == null)))) && ((!((_.sci$impl$types$SciTypeInstance$_get_type$arity$1 == null)))))){
return _.sci$impl$types$SciTypeInstance$_get_type$arity$1(_);
} else {
return sci$impl$types$SciTypeInstance$_get_type$dyn_45823(_);
}
});

var sci$impl$types$SciTypeInstance$_mutate$dyn_45825 = (function (_,k,v){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (sci.impl.types._mutate[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(_,k,v) : m__5520__auto__.call(null,_,k,v));
} else {
var m__5518__auto__ = (sci.impl.types._mutate["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(_,k,v) : m__5518__auto__.call(null,_,k,v));
} else {
throw cljs.core.missing_protocol("SciTypeInstance.-mutate",_);
}
}
});
sci.impl.types._mutate = (function sci$impl$types$_mutate(_,k,v){
if((((!((_ == null)))) && ((!((_.sci$impl$types$SciTypeInstance$_mutate$arity$3 == null)))))){
return _.sci$impl$types$SciTypeInstance$_mutate$arity$3(_,k,v);
} else {
return sci$impl$types$SciTypeInstance$_mutate$dyn_45825(_,k,v);
}
});

/**
 * Must be varargs because used in multimethods
 *   Only for internal use!
 */
sci.impl.types.type_impl = (function sci$impl$types$type_impl(var_args){
var args__5903__auto__ = [];
var len__5897__auto___45826 = arguments.length;
var i__5898__auto___45827 = (0);
while(true){
if((i__5898__auto___45827 < len__5897__auto___45826)){
args__5903__auto__.push((arguments[i__5898__auto___45827]));

var G__45828 = (i__5898__auto___45827 + (1));
i__5898__auto___45827 = G__45828;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return sci.impl.types.type_impl.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(sci.impl.types.type_impl.cljs$core$IFn$_invoke$arity$variadic = (function (x,_){
var or__5162__auto__ = (((((!((x == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === x.sci$impl$types$SciTypeInstance$))))?true:false):false))?x.sci$impl$types$SciTypeInstance$_get_type$arity$1(null):null);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (((((!((x == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === x.sci$impl$types$ICustomType$))))?true:false):false))?new cljs.core.Keyword("sci.impl.protocols","reified","sci.impl.protocols/reified",-2019939396):null);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
var or__5162__auto____$2 = (function (){var G__45737 = x;
var G__45737__$1 = (((G__45737 == null))?null:cljs.core.meta(G__45737));
if((G__45737__$1 == null)){
return null;
} else {
return new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(G__45737__$1);
}
})();
if(cljs.core.truth_(or__5162__auto____$2)){
return or__5162__auto____$2;
} else {
return cljs.core.type(x);
}
}
}
}));

(sci.impl.types.type_impl.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(sci.impl.types.type_impl.cljs$lang$applyTo = (function (seq45729){
var G__45730 = cljs.core.first(seq45729);
var seq45729__$1 = cljs.core.next(seq45729);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__45730,seq45729__$1);
}));

if((typeof sci !== 'undefined') && (typeof sci.impl !== 'undefined') && (typeof sci.impl.types !== 'undefined') && (typeof sci.impl.types.sci_pr_writer !== 'undefined')){
} else {
sci.impl.types.sci_pr_writer = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__45742 = cljs.core.get_global_hierarchy;
return (fexpr__45742.cljs$core$IFn$_invoke$arity$0 ? fexpr__45742.cljs$core$IFn$_invoke$arity$0() : fexpr__45742.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("sci.impl.types","sci-pr-writer"),(function() { 
var G__45829__delegate = function (x,_){
return sci.impl.types.type_impl(x);
};
var G__45829 = function (x,var_args){
var _ = null;
if (arguments.length > 1) {
var G__45830__i = 0, G__45830__a = new Array(arguments.length -  1);
while (G__45830__i < G__45830__a.length) {G__45830__a[G__45830__i] = arguments[G__45830__i + 1]; ++G__45830__i;}
  _ = new cljs.core.IndexedSeq(G__45830__a,0,null);
} 
return G__45829__delegate.call(this,x,_);};
G__45829.cljs$lang$maxFixedArity = 1;
G__45829.cljs$lang$applyTo = (function (arglist__45831){
var x = cljs.core.first(arglist__45831);
var _ = cljs.core.rest(arglist__45831);
return G__45829__delegate(x,_);
});
G__45829.cljs$core$IFn$_invoke$arity$variadic = G__45829__delegate;
return G__45829;
})()
,new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
if((typeof sci !== 'undefined') && (typeof sci.impl !== 'undefined') && (typeof sci.impl.types !== 'undefined') && (typeof sci.impl.types.sci_invoke !== 'undefined')){
} else {
sci.impl.types.sci_invoke = (function (){var method_table__5768__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var prefer_table__5769__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var method_cache__5770__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var cached_hierarchy__5771__auto__ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var hierarchy__5772__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"hierarchy","hierarchy",-1053470341),(function (){var fexpr__45743 = cljs.core.get_global_hierarchy;
return (fexpr__45743.cljs$core$IFn$_invoke$arity$0 ? fexpr__45743.cljs$core$IFn$_invoke$arity$0() : fexpr__45743.call(null));
})());
return (new cljs.core.MultiFn(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("sci.impl.types","sci-invoke"),(function() { 
var G__45832__delegate = function (x,_){
return sci.impl.types.type_impl(x);
};
var G__45832 = function (x,var_args){
var _ = null;
if (arguments.length > 1) {
var G__45833__i = 0, G__45833__a = new Array(arguments.length -  1);
while (G__45833__i < G__45833__a.length) {G__45833__a[G__45833__i] = arguments[G__45833__i + 1]; ++G__45833__i;}
  _ = new cljs.core.IndexedSeq(G__45833__a,0,null);
} 
return G__45832__delegate.call(this,x,_);};
G__45832.cljs$lang$maxFixedArity = 1;
G__45832.cljs$lang$applyTo = (function (arglist__45834){
var x = cljs.core.first(arglist__45834);
var _ = cljs.core.rest(arglist__45834);
return G__45832__delegate(x,_);
});
G__45832.cljs$core$IFn$_invoke$arity$variadic = G__45832__delegate;
return G__45832;
})()
,new cljs.core.Keyword(null,"default","default",-1987822328),hierarchy__5772__auto__,method_table__5768__auto__,prefer_table__5769__auto__,method_cache__5770__auto__,cached_hierarchy__5771__auto__));
})();
}
/**
 * Externally available type implementation.
 */
sci.impl.types.type_impl2 = (function sci$impl$types$type_impl2(x){
var or__5162__auto__ = (function (){var G__45744 = x;
var G__45744__$1 = (((G__45744 == null))?null:cljs.core.meta(G__45744));
if((G__45744__$1 == null)){
return null;
} else {
return new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(G__45744__$1);
}
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var or__5162__auto____$1 = (((((!((x == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === x.sci$impl$types$SciTypeInstance$))))?true:false):false))?x.sci$impl$types$SciTypeInstance$_get_type$arity$1(null):null);
if(cljs.core.truth_(or__5162__auto____$1)){
return or__5162__auto____$1;
} else {
return cljs.core.type(x);
}
}
});

/**
* @constructor
 * @implements {sci.impl.types.IBox}
*/
sci.impl.types.EvalForm = (function (form){
this.form = form;
});
(sci.impl.types.EvalForm.prototype.sci$impl$types$IBox$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.types.EvalForm.prototype.sci$impl$types$IBox$getVal$arity$1 = (function (_this){
var self__ = this;
var _this__$1 = this;
return self__.form;
}));

(sci.impl.types.EvalForm.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"form","form",16469056,null)], null);
}));

(sci.impl.types.EvalForm.cljs$lang$type = true);

(sci.impl.types.EvalForm.cljs$lang$ctorStr = "sci.impl.types/EvalForm");

(sci.impl.types.EvalForm.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"sci.impl.types/EvalForm");
}));

/**
 * Positional factory function for sci.impl.types/EvalForm.
 */
sci.impl.types.__GT_EvalForm = (function sci$impl$types$__GT_EvalForm(form){
return (new sci.impl.types.EvalForm(form));
});


/**
 * @interface
 */
sci.impl.types.Stack = function(){};

var sci$impl$types$Stack$stack$dyn_45837 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (sci.impl.types.stack[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (sci.impl.types.stack["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("Stack.stack",this$);
}
}
});
sci.impl.types.stack = (function sci$impl$types$stack(this$){
if((((!((this$ == null)))) && ((!((this$.sci$impl$types$Stack$stack$arity$1 == null)))))){
return this$.sci$impl$types$Stack$stack$arity$1(this$);
} else {
return sci$impl$types$Stack$stack$dyn_45837(this$);
}
});

(sci.impl.types.Stack["_"] = true);

(sci.impl.types.stack["_"] = (function (_this){
return null;
}));
sci.impl.types.js_eval_available = (function (){var and__5160__auto__ = cljs.core.not((globalThis["SCI_DISABLE_JIT"]));
if(and__5160__auto__){
try{var fexpr__45752_45838 = (new Function("return 1"));
(fexpr__45752_45838.cljs$core$IFn$_invoke$arity$0 ? fexpr__45752_45838.cljs$core$IFn$_invoke$arity$0() : fexpr__45752_45838.call(null));

return true;
}catch (e45751){var _ = e45751;
return false;
}} else {
return and__5160__auto__;
}
})();
sci.impl.types.jit_enabled = cljs.core.volatile_BANG_(sci.impl.types.js_eval_available);

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {sci.impl.types.Stack}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
sci.impl.types.NodeR = (function (f,stack,ast,__meta,__extmap,__hash){
this.f = f;
this.stack = stack;
this.ast = ast;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(sci.impl.types.NodeR.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(sci.impl.types.NodeR.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k45756,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__45762 = k45756;
var G__45762__$1 = (((G__45762 instanceof cljs.core.Keyword))?G__45762.fqn:null);
switch (G__45762__$1) {
case "f":
return self__.f;

break;
case "stack":
return self__.stack;

break;
case "ast":
return self__.ast;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k45756,else__5472__auto__);

}
}));

(sci.impl.types.NodeR.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__45763){
var vec__45764 = p__45763;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45764,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__45764,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(sci.impl.types.NodeR.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#sci.impl.types.NodeR{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"f","f",-1597136552),self__.f],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"stack","stack",-793405930),self__.stack],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"ast","ast",-860334068),self__.ast],null))], null),self__.__extmap));
}));

(sci.impl.types.NodeR.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__45755){
var self__ = this;
var G__45755__$1 = this;
return (new cljs.core.RecordIter((0),G__45755__$1,3,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"f","f",-1597136552),new cljs.core.Keyword(null,"stack","stack",-793405930),new cljs.core.Keyword(null,"ast","ast",-860334068)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(sci.impl.types.NodeR.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(sci.impl.types.NodeR.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new sci.impl.types.NodeR(self__.f,self__.stack,self__.ast,self__.__meta,self__.__extmap,self__.__hash));
}));

(sci.impl.types.NodeR.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (3 + cljs.core.count(self__.__extmap));
}));

(sci.impl.types.NodeR.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (256596302 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(sci.impl.types.NodeR.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this45757,other45758){
var self__ = this;
var this45757__$1 = this;
return (((!((other45758 == null)))) && ((((this45757__$1.constructor === other45758.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45757__$1.f,other45758.f)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45757__$1.stack,other45758.stack)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45757__$1.ast,other45758.ast)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this45757__$1.__extmap,other45758.__extmap)))))))))));
}));

(sci.impl.types.NodeR.prototype.sci$impl$types$Stack$ = cljs.core.PROTOCOL_SENTINEL);

(sci.impl.types.NodeR.prototype.sci$impl$types$Stack$stack$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.stack;
}));

(sci.impl.types.NodeR.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"ast","ast",-860334068),null,new cljs.core.Keyword(null,"stack","stack",-793405930),null,new cljs.core.Keyword(null,"f","f",-1597136552),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new sci.impl.types.NodeR(self__.f,self__.stack,self__.ast,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(sci.impl.types.NodeR.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k45756){
var self__ = this;
var this__5476__auto____$1 = this;
var G__45771 = k45756;
var G__45771__$1 = (((G__45771 instanceof cljs.core.Keyword))?G__45771.fqn:null);
switch (G__45771__$1) {
case "f":
case "stack":
case "ast":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k45756);

}
}));

(sci.impl.types.NodeR.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__45755){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__45772 = cljs.core.keyword_identical_QMARK_;
var expr__45773 = k__5478__auto__;
if(cljs.core.truth_((pred__45772.cljs$core$IFn$_invoke$arity$2 ? pred__45772.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"f","f",-1597136552),expr__45773) : pred__45772.call(null,new cljs.core.Keyword(null,"f","f",-1597136552),expr__45773)))){
return (new sci.impl.types.NodeR(G__45755,self__.stack,self__.ast,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__45772.cljs$core$IFn$_invoke$arity$2 ? pred__45772.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"stack","stack",-793405930),expr__45773) : pred__45772.call(null,new cljs.core.Keyword(null,"stack","stack",-793405930),expr__45773)))){
return (new sci.impl.types.NodeR(self__.f,G__45755,self__.ast,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__45772.cljs$core$IFn$_invoke$arity$2 ? pred__45772.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"ast","ast",-860334068),expr__45773) : pred__45772.call(null,new cljs.core.Keyword(null,"ast","ast",-860334068),expr__45773)))){
return (new sci.impl.types.NodeR(self__.f,self__.stack,G__45755,self__.__meta,self__.__extmap,null));
} else {
return (new sci.impl.types.NodeR(self__.f,self__.stack,self__.ast,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__45755),null));
}
}
}
}));

(sci.impl.types.NodeR.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"f","f",-1597136552),self__.f,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"stack","stack",-793405930),self__.stack,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"ast","ast",-860334068),self__.ast,null))], null),self__.__extmap));
}));

(sci.impl.types.NodeR.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__45755){
var self__ = this;
var this__5468__auto____$1 = this;
return (new sci.impl.types.NodeR(self__.f,self__.stack,self__.ast,G__45755,self__.__extmap,self__.__hash));
}));

(sci.impl.types.NodeR.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(sci.impl.types.NodeR.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"stack","stack",847125597,null),new cljs.core.Symbol(null,"ast","ast",780197459,null)], null);
}));

(sci.impl.types.NodeR.cljs$lang$type = true);

(sci.impl.types.NodeR.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"sci.impl.types/NodeR",null,(1),null));
}));

(sci.impl.types.NodeR.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"sci.impl.types/NodeR");
}));

/**
 * Positional factory function for sci.impl.types/NodeR.
 */
sci.impl.types.__GT_NodeR = (function sci$impl$types$__GT_NodeR(f,stack,ast){
return (new sci.impl.types.NodeR(f,stack,ast,null,null,null));
});

/**
 * Factory function for sci.impl.types/NodeR, taking a map of keywords to field values.
 */
sci.impl.types.map__GT_NodeR = (function sci$impl$types$map__GT_NodeR(G__45761){
var extmap__5511__auto__ = (function (){var G__45778 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__45761,new cljs.core.Keyword(null,"f","f",-1597136552),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"stack","stack",-793405930),new cljs.core.Keyword(null,"ast","ast",-860334068)], 0));
if(cljs.core.record_QMARK_(G__45761)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__45778);
} else {
return G__45778;
}
})();
return (new sci.impl.types.NodeR(new cljs.core.Keyword(null,"f","f",-1597136552).cljs$core$IFn$_invoke$arity$1(G__45761),new cljs.core.Keyword(null,"stack","stack",-793405930).cljs$core$IFn$_invoke$arity$1(G__45761),new cljs.core.Keyword(null,"ast","ast",-860334068).cljs$core$IFn$_invoke$arity$1(G__45761),null,cljs.core.not_empty(extmap__5511__auto__),null));
});


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
sci.impl.types.BindingNode = (function (idx,_meta){
this.idx = idx;
this._meta = _meta;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(sci.impl.types.BindingNode.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__._meta;
}));

(sci.impl.types.BindingNode.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_,m){
var self__ = this;
var ___$1 = this;
return (new sci.impl.types.BindingNode(self__.idx,m));
}));

(sci.impl.types.BindingNode.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"idx","idx",-1600747296,null),new cljs.core.Symbol(null,"_meta","_meta",-1716892533,null)], null);
}));

(sci.impl.types.BindingNode.cljs$lang$type = true);

(sci.impl.types.BindingNode.cljs$lang$ctorStr = "sci.impl.types/BindingNode");

(sci.impl.types.BindingNode.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"sci.impl.types/BindingNode");
}));

/**
 * Positional factory function for sci.impl.types/BindingNode.
 */
sci.impl.types.__GT_BindingNode = (function sci$impl$types$__GT_BindingNode(idx,_meta){
return (new sci.impl.types.BindingNode(idx,_meta));
});

sci.impl.types.eval_node_QMARK_ = (function sci$impl$types$eval_node_QMARK_(x){
return (((x instanceof sci.impl.types.NodeR)) || ((x instanceof sci.impl.types.BindingNode)));
});
sci.impl.types.eval = (function sci$impl$types$eval(expr,ctx,bindings){
if((expr instanceof sci.impl.types.NodeR)){
var fexpr__45780 = expr.f;
return (fexpr__45780.cljs$core$IFn$_invoke$arity$3 ? fexpr__45780.cljs$core$IFn$_invoke$arity$3(expr,ctx,bindings) : fexpr__45780.call(null,expr,ctx,bindings));
} else {
if((expr instanceof sci.impl.types.BindingNode)){
return (bindings[expr.idx]);
} else {
return expr;
}
}
});
sci.impl.types.__GT_constant = (function sci$impl$types$__GT_constant(x){
return x;
});

/**
 * @interface
 */
sci.impl.types.HasName = function(){};

var sci$impl$types$HasName$getName$dyn_45844 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (sci.impl.types.getName[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (sci.impl.types.getName["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("HasName.getName",_);
}
}
});
sci.impl.types.getName = (function sci$impl$types$getName(_){
if((((!((_ == null)))) && ((!((_.sci$impl$types$HasName$getName$arity$1 == null)))))){
return _.sci$impl$types$HasName$getName$arity$1(_);
} else {
return sci$impl$types$HasName$getName$dyn_45844(_);
}
});


//# sourceMappingURL=sci.impl.types.js.map
