import "./cljs_env.js";
import "./cljs.core.js";
import "./goog.async.nexttick.js";
import "./goog.labs.useragent.browser.js";
import "./devtools.context.js";
goog.provide('devtools.async');
goog.scope(function(){
  devtools.async.goog$module$goog$labs$userAgent$browser = goog.module.get('goog.labs.userAgent.browser');
});
devtools.async.available_QMARK_ = (function devtools$async$available_QMARK_(){
return (typeof Promise !== 'undefined');
});
devtools.async.fixed_chrome_version_for_async = "65.0.3321";
devtools.async.needed_QMARK_ = (function devtools$async$needed_QMARK_(){
return cljs.core.not((function (){var and__5160__auto__ = devtools.async.goog$module$goog$labs$userAgent$browser.isChrome();
if(cljs.core.truth_(and__5160__auto__)){
return devtools.async.goog$module$goog$labs$userAgent$browser.isVersionOrHigher(devtools.async.fixed_chrome_version_for_async);
} else {
return and__5160__auto__;
}
})());
});
devtools.async.get_not_needed_message = (function devtools$async$get_not_needed_message(){
return (""+"cljs-devtools: the :async feature is no longer needed since Chrome "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(devtools.async.fixed_chrome_version_for_async)+", "+"see https://github.com/binaryage/cljs-devtools/issues/20");
});
devtools.async._STAR_installed_STAR_ = false;
devtools.async._STAR_original_set_immediate_STAR_ = null;
devtools.async.rethrow_outside_promise = (function devtools$async$rethrow_outside_promise(e){
return setTimeout((function (){
throw e;
}),(0));
});
devtools.async.promise_based_set_immediate = (function devtools$async$promise_based_set_immediate(callback){
var o__39920__auto___41199 = (function (){var o__39920__auto___41199 = (function (){var o__39920__auto___41199 = Promise;
return (o__39920__auto___41199["resolve"]).call(o__39920__auto___41199);
})();
return (o__39920__auto___41199["then"]).call(o__39920__auto___41199,callback);
})();
(o__39920__auto___41199["catch"]).call(o__39920__auto___41199,devtools.async.rethrow_outside_promise);

return null;
});
devtools.async.install_async_set_immediate_BANG_ = (function devtools$async$install_async_set_immediate_BANG_(){
(devtools.async._STAR_original_set_immediate_STAR_ = goog.async.nextTick.setImmediate_);

return (goog.async.nextTick.setImmediate_ = devtools.async.promise_based_set_immediate);
});
devtools.async.uninstall_async_set_immediate_BANG_ = (function devtools$async$uninstall_async_set_immediate_BANG_(){
return (goog.async.nextTick.setImmediate_ = devtools.async._STAR_original_set_immediate_STAR_);
});
devtools.async.installed_QMARK_ = (function devtools$async$installed_QMARK_(){
return devtools.async._STAR_installed_STAR_;
});
devtools.async.install_BANG_ = (function devtools$async$install_BANG_(){
if(cljs.core.truth_(devtools.async._STAR_installed_STAR_)){
return null;
} else {
(devtools.async._STAR_installed_STAR_ = true);

var G__41194_41200 = Error;
var target__39947__auto___41201 = G__41194_41200;
if(cljs.core.truth_(target__39947__auto___41201)){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"unable to locate object path "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(null)+" in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__41194_41200)))+"\n"+"target__39947__auto__")));
}

(target__39947__auto___41201["stackTraceLimit"] = Infinity);


devtools.async.install_async_set_immediate_BANG_();

if(devtools.async.needed_QMARK_.call(null)){
} else {
devtools.context.get_console.call(null).info(devtools.async.get_not_needed_message.call(null));
}

return true;
}
});
devtools.async.uninstall_BANG_ = (function devtools$async$uninstall_BANG_(){
if(cljs.core.truth_(devtools.async._STAR_installed_STAR_)){
(devtools.async._STAR_installed_STAR_ = false);

return devtools.async.uninstall_async_set_immediate_BANG_();
} else {
return null;
}
});

//# sourceMappingURL=devtools.async.js.map
