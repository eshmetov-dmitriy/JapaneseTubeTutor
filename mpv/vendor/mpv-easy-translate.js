var _excluded = ["text"],
  _excluded2 = ["mousePos"];
var _Vt$console;
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? i < 3 ? (i > 1 && (G.n = -1), l(i, u)) : G.n = u : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _objectWithoutProperties(t, r) { if (null == t) return {}; var o, n, i = _objectWithoutPropertiesLoose(t, r); if (Object.getOwnPropertySymbols) { var l = Object.getOwnPropertySymbols(t); for (n = 0; n < l.length; n++) o = l[n], -1 === r.indexOf(o) && {}.propertyIsEnumerable.call(t, o) && (i[o] = t[o]); } return i; }
function _objectWithoutPropertiesLoose(r, e) { if (null == r) return {}; var t = {}; for (var n in r) if ({}.hasOwnProperty.call(r, n)) { if (-1 !== e.indexOf(n)) continue; t[n] = r[n]; } return t; }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toConsumableArray(a) { return _arrayWithoutHoles(a) || _iterableToArray(a) || _unsupportedIterableToArray(a) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayWithoutHoles(a) { if (Array.isArray(a)) return _arrayLikeToArray(a); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
function _inherits(t, r) { if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function"); t.prototype = Object.create(r && r.prototype, { constructor: { value: t, writable: !0, configurable: !0 } }), Object.defineProperty(t, "prototype", { writable: !1 }), r && _setPrototypeOf(t, r); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function _callSuper(e, c, p) { return c = _getPrototypeOf(c), _possibleConstructorReturn(e, _isNativeReflectConstruct() ? Reflect.construct(c, p || [], _getPrototypeOf(e).constructor) : c.apply(e, p)); }
function _possibleConstructorReturn(t, e) { if (e && ("object" == _typeof(e) || "function" == typeof e)) return e; if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined"); return _assertThisInitialized(t); }
function _assertThisInitialized(e) { if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); return e; }
function _isNativeReflectConstruct() { try { var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); } catch (t) {} return (_isNativeReflectConstruct = function _isNativeReflectConstruct() { return !!t; })(); }
function _getPrototypeOf(t) { return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) { return t.__proto__ || Object.getPrototypeOf(t); }, _getPrototypeOf(t); }
function _createForOfIteratorHelper(e, t) { var _n2 = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n2) { if (Array.isArray(e) || (_n2 = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n2 && (e = _n2); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, u, i = !0; return { s: function s() { _n2 = _n2.call(e); }, n: function n() { i = !0; var r = _n2.next(); return r.done ? { done: !0 } : { value: r.value, done: i = !1 }; }, e: function e(r) { a = !0, u = r; }, f: function f() { try { i || null == _n2.return || _n2.return(); } finally { if (a) throw u; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var cH = Object.create;
var QT = Object.defineProperty;
var fH = Object.getOwnPropertyDescriptor;
var pH = Object.getOwnPropertyNames;
var dH = Object.getPrototypeOf,
  mH = Object.prototype.hasOwnProperty;
var ZT = function (e) {
  return (typeof require === "undefined" ? "undefined" : _typeof(require)) < "u" ? require : (typeof Proxy === "undefined" ? "undefined" : _typeof(Proxy)) < "u" ? new Proxy(e, {
    get: function get(t, a) {
      return ((typeof require === "undefined" ? "undefined" : _typeof(require)) < "u" ? require : t)[a];
    }
  }) : e;
}(function (e) {
  if ((typeof require === "undefined" ? "undefined" : _typeof(require)) < "u") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + e + '" is not supported');
});
var v = function v(e, t) {
  return function () {
    try {
      return t || e((t = {
        exports: {}
      }).exports, t), t.exports;
    } catch (a) {
      throw t = 0, a;
    }
  };
};
var vH = function vH(e, t, a, o) {
  if (t && _typeof(t) == "object" || typeof t == "function") {
    var _iterator = _createForOfIteratorHelper(pH(t)),
      _step;
    try {
      var _loop = function _loop() {
        var s = _step.value;
        !mH.call(e, s) && s !== a && QT(e, s, {
          get: function get() {
            return t[s];
          },
          enumerable: !(o = fH(t, s)) || o.enumerable
        });
      };
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        _loop();
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
  }
  return e;
};
var W = function W(e, t, a) {
  return a = e != null ? cH(dH(e)) : {}, vH(t || !e || !e.__esModule ? QT(a, "default", {
    value: e,
    enumerable: !0
  }) : a, e);
};
var ie = v(function (ng, JT) {
  "use strict";

  var Vs = function Vs(e) {
    return e && e.Math === Math && e;
  };
  JT.exports = Vs((typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) == "object" && globalThis) || Vs((typeof window === "undefined" ? "undefined" : _typeof(window)) == "object" && window) || Vs((typeof self === "undefined" ? "undefined" : _typeof(self)) == "object" && self) || Vs((typeof global === "undefined" ? "undefined" : _typeof(global)) == "object" && global) || Vs(_typeof(ng) == "object" && ng) || function () {
    return this;
  }() || Function("return this")();
});
var k = v(function (Dge, kT) {
  "use strict";

  kT.exports = function (e) {
    try {
      return !!e();
    } catch (_unused) {
      return !0;
    }
  };
});
var Ue = v(function (Bge, WT) {
  "use strict";

  var yH = k();
  WT.exports = !yH(function () {
    return Object.defineProperty({}, 1, {
      get: function get() {
        return 7;
      }
    })[1] !== 7;
  });
});
var Ys = v(function (Ige, $T) {
  "use strict";

  var xH = k();
  $T.exports = !xH(function () {
    var e = function () {}.bind();
    return typeof e != "function" || e.hasOwnProperty("prototype");
  });
});
var Me = v(function (zge, eq) {
  "use strict";

  var bH = Ys(),
    Hf = Function.prototype.call;
  eq.exports = bH ? Hf.bind(Hf) : function () {
    return Hf.apply(Hf, arguments);
  };
});
var Ff = v(function (nq) {
  "use strict";

  var tq = {}.propertyIsEnumerable,
    rq = Object.getOwnPropertyDescriptor,
    SH = rq && !tq.call({
      1: 2
    }, 1);
  nq.f = SH ? function (t) {
    var a = rq(this, t);
    return !!a && a.enumerable;
  } : tq;
});
var Zn = v(function (Pge, aq) {
  "use strict";

  aq.exports = function (e, t) {
    return {
      enumerable: !(e & 1),
      configurable: !(e & 2),
      writable: !(e & 4),
      value: t
    };
  };
});
var J = v(function (jge, uq) {
  "use strict";

  var iq = Ys(),
    oq = Function.prototype,
    ag = oq.call,
    EH = iq && oq.bind.bind(ag, ag);
  uq.exports = iq ? EH : function (e) {
    return function () {
      return ag.apply(e, arguments);
    };
  };
});
var br = v(function (Lge, lq) {
  "use strict";

  var sq = J(),
    TH = sq({}.toString),
    qH = sq("".slice);
  lq.exports = function (e) {
    return qH(TH(e), 8, -1);
  };
});
var Xs = v(function (Hge, cq) {
  "use strict";

  var _H = J(),
    AH = k(),
    OH = br(),
    ig = Object,
    CH = _H("".split);
  cq.exports = AH(function () {
    return !ig("z").propertyIsEnumerable(0);
  }) ? function (e) {
    return OH(e) === "String" ? CH(e, "") : ig(e);
  } : ig;
});
var Jn = v(function (Fge, fq) {
  "use strict";

  fq.exports = function (e) {
    return e == null;
  };
});
var Le = v(function (Gge, pq) {
  "use strict";

  var RH = Jn(),
    NH = TypeError;
  pq.exports = function (e) {
    if (RH(e)) throw new NH("Can't call method on " + e);
    return e;
  };
});
var kn = v(function (Kge, dq) {
  "use strict";

  var wH = Xs(),
    MH = Le();
  dq.exports = function (e) {
    return wH(MH(e));
  };
});
var Ne = v(function (Vge, mq) {
  "use strict";

  var og = (typeof document === "undefined" ? "undefined" : _typeof(document)) == "object" && document.all;
  mq.exports = _typeof(og) > "u" && og !== void 0 ? function (e) {
    return typeof e == "function" || e === og;
  } : function (e) {
    return typeof e == "function";
  };
});
var Oe = v(function (Yge, vq) {
  "use strict";

  var DH = Ne();
  vq.exports = function (e) {
    return _typeof(e) == "object" ? e !== null : DH(e);
  };
});
var Ht = v(function (Xge, hq) {
  "use strict";

  var ug = ie(),
    BH = Ne(),
    IH = function IH(e) {
      return BH(e) ? e : void 0;
    };
  hq.exports = function (e, t) {
    return arguments.length < 2 ? IH(ug[e]) : ug[e] && ug[e][t];
  };
});
var Ga = v(function (Qge, gq) {
  "use strict";

  var zH = J();
  gq.exports = zH({}.isPrototypeOf);
});
var Gi = v(function (Zge, bq) {
  "use strict";

  var UH = ie(),
    yq = UH.navigator,
    xq = yq && yq.userAgent;
  bq.exports = xq ? String(xq) : "";
});
var Kf = v(function (Jge, Aq) {
  "use strict";

  var _q = ie(),
    sg = Gi(),
    Sq = _q.process,
    Eq = _q.Deno,
    Tq = Sq && Sq.versions || Eq && Eq.version,
    qq = Tq && Tq.v8,
    Xr,
    Gf;
  qq && (Xr = qq.split("."), Gf = Xr[0] > 0 && Xr[0] < 4 ? 1 : +(Xr[0] + Xr[1]));
  !Gf && sg && (Xr = sg.match(/Edge\/(\d+)/), (!Xr || Xr[1] >= 74) && (Xr = sg.match(/Chrome\/(\d+)/), Xr && (Gf = +Xr[1])));
  Aq.exports = Gf;
});
var lg = v(function (kge, Cq) {
  "use strict";

  var Oq = Kf(),
    PH = k(),
    jH = ie(),
    LH = jH.String;
  Cq.exports = !!Object.getOwnPropertySymbols && !PH(function () {
    var e = Symbol("symbol detection");
    return !LH(e) || !(Object(e) instanceof Symbol) || !Symbol.sham && Oq && Oq < 41;
  });
});
var cg = v(function (Wge, Rq) {
  "use strict";

  var HH = lg();
  Rq.exports = HH && !Symbol.sham && _typeof(Symbol.iterator) == "symbol";
});
var Qs = v(function ($ge, Nq) {
  "use strict";

  var FH = Ht(),
    GH = Ne(),
    KH = Ga(),
    VH = cg(),
    YH = Object;
  Nq.exports = VH ? function (e) {
    return _typeof(e) == "symbol";
  } : function (e) {
    var t = FH("Symbol");
    return GH(t) && KH(t.prototype, YH(e));
  };
});
var nu = v(function (eye, wq) {
  "use strict";

  var XH = String;
  wq.exports = function (e) {
    try {
      return XH(e);
    } catch (_unused2) {
      return "Object";
    }
  };
});
var Ft = v(function (tye, Mq) {
  "use strict";

  var QH = Ne(),
    ZH = nu(),
    JH = TypeError;
  Mq.exports = function (e) {
    if (QH(e)) return e;
    throw new JH(ZH(e) + " is not a function");
  };
});
var gn = v(function (rye, Dq) {
  "use strict";

  var kH = Ft(),
    WH = Jn();
  Dq.exports = function (e, t) {
    var a = e[t];
    return WH(a) ? void 0 : kH(a);
  };
});
var Iq = v(function (nye, Bq) {
  "use strict";

  var fg = Me(),
    pg = Ne(),
    dg = Oe(),
    $H = TypeError;
  Bq.exports = function (e, t) {
    var a, o;
    if (t === "string" && pg(a = e.toString) && !dg(o = fg(a, e)) || pg(a = e.valueOf) && !dg(o = fg(a, e)) || t !== "string" && pg(a = e.toString) && !dg(o = fg(a, e))) return o;
    throw new $H("Can't convert object to primitive value");
  };
});
var Je = v(function (aye, zq) {
  "use strict";

  zq.exports = !1;
});
var Vf = v(function (iye, Pq) {
  "use strict";

  var Uq = ie(),
    e7 = Object.defineProperty;
  Pq.exports = function (e, t) {
    try {
      e7(Uq, e, {
        value: t,
        configurable: !0,
        writable: !0
      });
    } catch (_unused3) {
      Uq[e] = t;
    }
    return t;
  };
});
var Yf = v(function (oye, Hq) {
  "use strict";

  var t7 = Je(),
    r7 = ie(),
    n7 = Vf(),
    jq = "__core-js_shared__",
    Lq = Hq.exports = r7[jq] || n7(jq, {});
  (Lq.versions || (Lq.versions = [])).push({
    version: "3.51.0",
    mode: t7 ? "pure" : "global",
    copyright: "© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",
    license: "https://github.com/zloirock/core-js/blob/v3.51.0/LICENSE",
    source: "https://github.com/zloirock/core-js"
  });
});
var Xf = v(function (uye, Gq) {
  "use strict";

  var Fq = Yf(),
    a7 = Object.create || Object;
  Gq.exports = function (e, t) {
    return Fq[e] || (Fq[e] = t || a7(null));
  };
});
var Sr = v(function (sye, Kq) {
  "use strict";

  var i7 = Le(),
    o7 = Object;
  Kq.exports = function (e) {
    return o7(i7(e));
  };
});
var ft = v(function (lye, Vq) {
  "use strict";

  var u7 = J(),
    s7 = Sr(),
    l7 = u7({}.hasOwnProperty);
  Vq.exports = Object.hasOwn || function (t, a) {
    return l7(s7(t), a);
  };
});
var au = v(function (cye, Yq) {
  "use strict";

  var c7 = J(),
    f7 = 0,
    p7 = Math.random(),
    d7 = c7(1.1.toString);
  Yq.exports = function (e) {
    return "Symbol(" + (e === void 0 ? "" : e) + ")_" + d7(++f7 + p7, 36);
  };
});
var He = v(function (fye, Qq) {
  "use strict";

  var m7 = ie(),
    v7 = Xf(),
    Xq = ft(),
    h7 = au(),
    g7 = lg(),
    y7 = cg(),
    iu = m7.Symbol,
    mg = v7("wks"),
    x7 = y7 ? iu.for || iu : iu && iu.withoutSetter || h7;
  Qq.exports = function (e) {
    return Xq(mg, e) || (mg[e] = g7 && Xq(iu, e) ? iu[e] : x7("Symbol." + e)), mg[e];
  };
});
var vg = v(function (pye, kq) {
  "use strict";

  var b7 = Me(),
    Zq = Oe(),
    Jq = Qs(),
    S7 = gn(),
    E7 = Iq(),
    T7 = He(),
    q7 = TypeError,
    _7 = T7("toPrimitive");
  kq.exports = function (e, t) {
    if (!Zq(e) || Jq(e)) return e;
    var a = S7(e, _7),
      o;
    if (a) {
      if (t === void 0 && (t = "default"), o = b7(a, e, t), !Zq(o) || Jq(o)) return o;
      throw new q7("Can't convert object to primitive value");
    }
    return t === void 0 && (t = "number"), E7(e, t);
  };
});
var hg = v(function (dye, Wq) {
  "use strict";

  var A7 = vg(),
    O7 = Qs();
  Wq.exports = function (e) {
    var t = A7(e, "string");
    return O7(t) ? t : t + "";
  };
});
var Zs = v(function (mye, e2) {
  "use strict";

  var C7 = ie(),
    $q = Oe(),
    gg = C7.document,
    R7 = $q(gg) && $q(gg.createElement);
  e2.exports = function (e) {
    return R7 ? gg.createElement(e) : {};
  };
});
var yg = v(function (vye, t2) {
  "use strict";

  var N7 = Ue(),
    w7 = k(),
    M7 = Zs();
  t2.exports = !N7 && !w7(function () {
    return Object.defineProperty(M7("div"), "a", {
      get: function get() {
        return 7;
      }
    }).a !== 7;
  });
});
var ou = v(function (n2) {
  "use strict";

  var D7 = Ue(),
    B7 = Me(),
    I7 = Ff(),
    z7 = Zn(),
    U7 = kn(),
    P7 = hg(),
    j7 = ft(),
    L7 = yg(),
    r2 = Object.getOwnPropertyDescriptor;
  n2.f = D7 ? r2 : function (t, a) {
    if (t = U7(t), a = P7(a), L7) try {
      return r2(t, a);
    } catch (_unused4) {}
    if (j7(t, a)) return z7(!B7(I7.f, t, a), t[a]);
  };
});
var xg = v(function (gye, a2) {
  "use strict";

  var H7 = Ue(),
    F7 = k();
  a2.exports = H7 && F7(function () {
    return Object.defineProperty(function () {}, "prototype", {
      value: 42,
      writable: !1
    }).prototype !== 42;
  });
});
var Fe = v(function (yye, i2) {
  "use strict";

  var G7 = Oe(),
    K7 = String,
    V7 = TypeError;
  i2.exports = function (e) {
    if (G7(e)) return e;
    throw new V7(K7(e) + " is not an object");
  };
});
var Wt = v(function (u2) {
  "use strict";

  var Y7 = Ue(),
    X7 = yg(),
    Q7 = xg(),
    Qf = Fe(),
    o2 = hg(),
    Z7 = TypeError,
    bg = Object.defineProperty,
    J7 = Object.getOwnPropertyDescriptor,
    Sg = "enumerable",
    Eg = "configurable",
    Tg = "writable";
  u2.f = Y7 ? Q7 ? function (t, a, o) {
    if (Qf(t), a = o2(a), Qf(o), typeof t == "function" && a === "prototype" && "value" in o && Tg in o && !o[Tg]) {
      var s = J7(t, a);
      s && s[Tg] && (t[a] = o.value, o = {
        configurable: Eg in o ? o[Eg] : s[Eg],
        enumerable: Sg in o ? o[Sg] : s[Sg],
        writable: !1
      });
    }
    return bg(t, a, o);
  } : bg : function (t, a, o) {
    if (Qf(t), a = o2(a), Qf(o), X7) try {
      return bg(t, a, o);
    } catch (_unused5) {}
    if ("get" in o || "set" in o) throw new Z7("Accessors not supported");
    return "value" in o && (t[a] = o.value), t;
  };
});
var Mr = v(function (bye, s2) {
  "use strict";

  var k7 = Ue(),
    W7 = Wt(),
    $7 = Zn();
  s2.exports = k7 ? function (e, t, a) {
    return W7.f(e, t, $7(1, a));
  } : function (e, t, a) {
    return e[t] = a, e;
  };
});
var Js = v(function (Sye, c2) {
  "use strict";

  var qg = Ue(),
    eF = ft(),
    l2 = Function.prototype,
    tF = qg && Object.getOwnPropertyDescriptor,
    _g = eF(l2, "name"),
    rF = _g && function () {}.name === "something",
    nF = _g && (!qg || qg && tF(l2, "name").configurable);
  c2.exports = {
    EXISTS: _g,
    PROPER: rF,
    CONFIGURABLE: nF
  };
});
var Zf = v(function (Eye, f2) {
  "use strict";

  var aF = J(),
    iF = Ne(),
    Ag = Yf(),
    oF = aF(Function.toString);
  iF(Ag.inspectSource) || (Ag.inspectSource = function (e) {
    return oF(e);
  });
  f2.exports = Ag.inspectSource;
});
var Og = v(function (Tye, d2) {
  "use strict";

  var uF = ie(),
    sF = Ne(),
    p2 = uF.WeakMap;
  d2.exports = sF(p2) && /native code/.test(String(p2));
});
var Jf = v(function (qye, v2) {
  "use strict";

  var lF = Xf(),
    cF = au(),
    m2 = lF("keys");
  v2.exports = function (e) {
    return m2[e] || (m2[e] = cF(e));
  };
});
var ks = v(function (_ye, h2) {
  "use strict";

  h2.exports = {};
});
var Er = v(function (Aye, x2) {
  "use strict";

  var fF = Og(),
    y2 = ie(),
    pF = Oe(),
    dF = Mr(),
    Cg = ft(),
    Rg = Yf(),
    mF = Jf(),
    vF = ks(),
    g2 = "Object already initialized",
    Ng = y2.TypeError,
    hF = y2.WeakMap,
    kf,
    Ws,
    Wf,
    gF = function gF(e) {
      return Wf(e) ? Ws(e) : kf(e, {});
    },
    yF = function yF(e) {
      return function (t) {
        var a;
        if (!pF(t) || (a = Ws(t)).type !== e) throw new Ng("Incompatible receiver, " + e + " required");
        return a;
      };
    };
  fF || Rg.state ? (Qr = Rg.state || (Rg.state = new hF()), Qr.get = Qr.get, Qr.has = Qr.has, Qr.set = Qr.set, kf = function kf(e, t) {
    if (Qr.has(e)) throw new Ng(g2);
    return t.facade = e, Qr.set(e, t), t;
  }, Ws = function Ws(e) {
    return Qr.get(e) || {};
  }, Wf = function Wf(e) {
    return Qr.has(e);
  }) : (Ki = mF("state"), vF[Ki] = !0, kf = function kf(e, t) {
    if (Cg(e, Ki)) throw new Ng(g2);
    return t.facade = e, dF(e, Ki, t), t;
  }, Ws = function Ws(e) {
    return Cg(e, Ki) ? e[Ki] : {};
  }, Wf = function Wf(e) {
    return Cg(e, Ki);
  });
  var Qr, Ki;
  x2.exports = {
    set: kf,
    get: Ws,
    has: Wf,
    enforce: gF,
    getterFor: yF
  };
});
var Dg = v(function (Oye, E2) {
  "use strict";

  var Mg = J(),
    xF = k(),
    bF = Ne(),
    $f = ft(),
    wg = Ue(),
    SF = Js().CONFIGURABLE,
    EF = Zf(),
    S2 = Er(),
    TF = S2.enforce,
    qF = S2.get,
    b2 = String,
    ep = Object.defineProperty,
    _F = Mg("".slice),
    AF = Mg("".replace),
    OF = Mg([].join),
    CF = wg && !xF(function () {
      return ep(function () {}, "length", {
        value: 8
      }).length !== 8;
    }),
    RF = String(String).split("String"),
    NF = E2.exports = function (e, t, a) {
      _F(b2(t), 0, 7) === "Symbol(" && (t = "[" + AF(b2(t), /^Symbol\(([^)]*)\).*$/, "$1") + "]"), a && a.getter && (t = "get " + t), a && a.setter && (t = "set " + t), (!$f(e, "name") || SF && e.name !== t) && (wg ? ep(e, "name", {
        value: t,
        configurable: !0
      }) : e.name = t), CF && a && $f(a, "arity") && e.length !== a.arity && ep(e, "length", {
        value: a.arity
      });
      try {
        a && $f(a, "constructor") && a.constructor ? wg && ep(e, "prototype", {
          writable: !1
        }) : e.prototype && (e.prototype = void 0);
      } catch (_unused6) {}
      var o = TF(e);
      return $f(o, "source") || (o.source = OF(RF, typeof t == "string" ? t : "")), e;
    };
  Function.prototype.toString = NF(function () {
    return bF(this) && qF(this).source || EF(this);
  }, "toString");
});
var Gt = v(function (Cye, T2) {
  "use strict";

  var wF = Ne(),
    MF = Wt(),
    DF = Dg(),
    BF = Vf();
  T2.exports = function (e, t, a, o) {
    o || (o = {});
    var s = o.enumerable,
      l = o.name !== void 0 ? o.name : t;
    if (wF(a) && DF(a, l, o), o.global) s ? e[t] = a : BF(t, a);else {
      try {
        o.unsafe ? e[t] && (s = !0) : delete e[t];
      } catch (_unused7) {}
      s ? e[t] = a : MF.f(e, t, {
        value: a,
        enumerable: !1,
        configurable: !o.nonConfigurable,
        writable: !o.nonWritable
      });
    }
    return e;
  };
});
var _2 = v(function (Rye, q2) {
  "use strict";

  var IF = Math.ceil,
    zF = Math.floor;
  q2.exports = Math.trunc || function (t) {
    var a = +t;
    return (a > 0 ? zF : IF)(a);
  };
});
var $t = v(function (Nye, A2) {
  "use strict";

  var UF = _2();
  A2.exports = function (e) {
    var t = +e;
    return t !== t || t === 0 ? 0 : UF(t);
  };
});
var $s = v(function (wye, O2) {
  "use strict";

  var PF = $t(),
    jF = Math.max,
    LF = Math.min;
  O2.exports = function (e, t) {
    var a = PF(e);
    return a < 0 ? jF(a + t, 0) : LF(a, t);
  };
});
var Zr = v(function (Mye, C2) {
  "use strict";

  var HF = $t(),
    FF = Math.min;
  C2.exports = function (e) {
    var t = HF(e);
    return t > 0 ? FF(t, 9007199254740991) : 0;
  };
});
var yn = v(function (Dye, R2) {
  "use strict";

  var GF = Zr();
  R2.exports = function (e) {
    return GF(e.length);
  };
});
var Bg = v(function (Bye, w2) {
  "use strict";

  var KF = kn(),
    VF = $s(),
    YF = yn(),
    N2 = function N2(e) {
      return function (t, a, o) {
        var s = KF(t),
          l = YF(s);
        if (l === 0) return !e && -1;
        var f = VF(o, l),
          d;
        if (e && a !== a) {
          for (; l > f;) if (d = s[f++], d !== d) return !0;
        } else for (; l > f; f++) if ((e || f in s) && s[f] === a) return e || f || 0;
        return !e && -1;
      };
    };
  w2.exports = {
    includes: N2(!0),
    indexOf: N2(!1)
  };
});
var zg = v(function (Iye, D2) {
  "use strict";

  var XF = J(),
    Ig = ft(),
    QF = kn(),
    ZF = Bg().indexOf,
    JF = ks(),
    M2 = XF([].push);
  D2.exports = function (e, t) {
    var a = QF(e),
      o = 0,
      s = [],
      l;
    for (l in a) !Ig(JF, l) && Ig(a, l) && M2(s, l);
    for (; t.length > o;) Ig(a, l = t[o++]) && (~ZF(s, l) || M2(s, l));
    return s;
  };
});
var tp = v(function (zye, B2) {
  "use strict";

  B2.exports = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"];
});
var el = v(function (I2) {
  "use strict";

  var kF = zg(),
    WF = tp(),
    $F = WF.concat("length", "prototype");
  I2.f = Object.getOwnPropertyNames || function (t) {
    return kF(t, $F);
  };
});
var Ug = v(function (z2) {
  "use strict";

  z2.f = Object.getOwnPropertySymbols;
});
var P2 = v(function (jye, U2) {
  "use strict";

  var eG = Ht(),
    tG = J(),
    rG = el(),
    nG = Ug(),
    aG = Fe(),
    iG = tG([].concat);
  U2.exports = eG("Reflect", "ownKeys") || function (t) {
    var a = rG.f(aG(t)),
      o = nG.f;
    return o ? iG(a, o(t)) : a;
  };
});
var rp = v(function (Lye, L2) {
  "use strict";

  var j2 = ft(),
    oG = P2(),
    uG = ou(),
    sG = Wt();
  L2.exports = function (e, t, a) {
    for (var o = oG(t), s = sG.f, l = uG.f, f = 0; f < o.length; f++) {
      var d = o[f];
      !j2(e, d) && !(a && j2(a, d)) && s(e, d, l(t, d));
    }
  };
});
var rl = v(function (Hye, H2) {
  "use strict";

  var lG = k(),
    cG = Ne(),
    fG = /#|\.prototype\./,
    tl = function tl(e, t) {
      var a = dG[pG(e)];
      return a === vG ? !0 : a === mG ? !1 : cG(t) ? lG(t) : !!t;
    },
    pG = tl.normalize = function (e) {
      return String(e).replace(fG, ".").toLowerCase();
    },
    dG = tl.data = {},
    mG = tl.NATIVE = "N",
    vG = tl.POLYFILL = "P";
  H2.exports = tl;
});
var z = v(function (Fye, F2) {
  "use strict";

  var np = ie(),
    hG = ou().f,
    gG = Mr(),
    yG = Gt(),
    xG = Vf(),
    bG = rp(),
    SG = rl();
  F2.exports = function (e, t) {
    var a = e.target,
      o = e.global,
      s = e.stat,
      l,
      f,
      d,
      m,
      g,
      y;
    if (o ? f = np : s ? f = np[a] || xG(a, {}) : f = np[a] && np[a].prototype, f) for (d in t) {
      if (g = t[d], e.dontCallGetSet ? (y = hG(f, d), m = y && y.value) : m = f[d], l = SG(o ? d : a + (s ? "." : "#") + d, e.forced), !l && m !== void 0) {
        if (_typeof(g) == _typeof(m)) continue;
        bG(g, m);
      }
      (e.sham || m && m.sham) && gG(g, "sham", !0), yG(f, d, g, e);
    }
  };
});
var uu = v(function (Gye, G2) {
  "use strict";

  var EG = br(),
    TG = J();
  G2.exports = function (e) {
    if (EG(e) === "Function") return TG(e);
  };
});
var Ka = v(function (Kye, V2) {
  "use strict";

  var K2 = uu(),
    qG = Ft(),
    _G = Ys(),
    AG = K2(K2.bind);
  V2.exports = function (e, t) {
    return qG(e), t === void 0 ? e : _G ? AG(e, t) : function () {
      return e.apply(t, arguments);
    };
  };
});
var Pg = v(function (Vye, Y2) {
  "use strict";

  var OG = br();
  Y2.exports = Array.isArray || function (t) {
    return OG(t) === "Array";
  };
});
var ap = v(function (Yye, Q2) {
  "use strict";

  var CG = He(),
    RG = CG("toStringTag"),
    X2 = {};
  X2[RG] = "z";
  Q2.exports = String(X2) === "[object z]";
});
var su = v(function (Xye, Z2) {
  "use strict";

  var NG = ap(),
    wG = Ne(),
    ip = br(),
    MG = He(),
    DG = MG("toStringTag"),
    BG = Object,
    IG = ip(function () {
      return arguments;
    }()) === "Arguments",
    zG = function zG(e, t) {
      try {
        return e[t];
      } catch (_unused8) {}
    };
  Z2.exports = NG ? ip : function (e) {
    var t, a, o;
    return e === void 0 ? "Undefined" : e === null ? "Null" : typeof (a = zG(t = BG(e), DG)) == "string" ? a : IG ? ip(t) : (o = ip(t)) === "Object" && wG(t.callee) ? "Arguments" : o;
  };
});
var al = v(function (Qye, e_) {
  "use strict";

  var UG = J(),
    PG = k(),
    J2 = Ne(),
    jG = su(),
    LG = Ht(),
    HG = Zf(),
    k2 = function k2() {},
    W2 = LG("Reflect", "construct"),
    jg = /^\s*(?:class|function)\b/,
    FG = UG(jg.exec),
    GG = !jg.test(k2),
    nl = function nl(t) {
      if (!J2(t)) return !1;
      try {
        return W2(k2, [], t), !0;
      } catch (_unused9) {
        return !1;
      }
    },
    $2 = function $2(t) {
      if (!J2(t)) return !1;
      switch (jG(t)) {
        case "AsyncFunction":
        case "GeneratorFunction":
        case "AsyncGeneratorFunction":
          return !1;
      }
      try {
        return GG || !!FG(jg, HG(t));
      } catch (_unused0) {
        return !0;
      }
    };
  $2.sham = !0;
  e_.exports = !W2 || PG(function () {
    var e;
    return nl(nl.call) || !nl(Object) || !nl(function () {
      e = !0;
    }) || e;
  }) ? $2 : nl;
});
var a_ = v(function (Zye, n_) {
  "use strict";

  var t_ = Pg(),
    KG = al(),
    VG = Oe(),
    YG = He(),
    XG = YG("species"),
    r_ = Array;
  n_.exports = function (e) {
    var t;
    return t_(e) && (t = e.constructor, KG(t) && (t === r_ || t_(t.prototype)) ? t = void 0 : VG(t) && (t = t[XG], t === null && (t = void 0))), t === void 0 ? r_ : t;
  };
});
var o_ = v(function (Jye, i_) {
  "use strict";

  var QG = a_();
  i_.exports = function (e, t) {
    return new (QG(e))(t === 0 ? 0 : t);
  };
});
var op = v(function (kye, u_) {
  "use strict";

  var ZG = Ue(),
    JG = Wt(),
    kG = Zn();
  u_.exports = function (e, t, a) {
    ZG ? JG.f(e, t, kG(0, a)) : e[t] = a;
  };
});
var Vi = v(function (Wye, l_) {
  "use strict";

  var WG = Ka(),
    $G = Xs(),
    eK = Sr(),
    tK = yn(),
    s_ = o_(),
    Lg = op(),
    Va = function Va(e) {
      var t = e === 1,
        a = e === 2,
        o = e === 3,
        s = e === 4,
        l = e === 6,
        f = e === 7,
        d = e === 5 || l;
      return function (m, g, y) {
        for (var x = eK(m), b = $G(x), S = tK(b), O = WG(g, y), C = 0, _ = 0, T = t ? s_(m, S) : a || f ? s_(m, 0) : void 0, q, M; S > C; C++) if ((d || C in b) && (q = b[C], M = O(q, C, x), e)) if (t) Lg(T, C, M);else if (M) switch (e) {
          case 3:
            return !0;
          case 5:
            return q;
          case 6:
            return C;
          case 2:
            Lg(T, _++, q);
        } else switch (e) {
          case 4:
            return !1;
          case 7:
            Lg(T, _++, q);
        }
        return l ? -1 : o || s ? s : T;
      };
    };
  l_.exports = {
    forEach: Va(0),
    map: Va(1),
    filter: Va(2),
    some: Va(3),
    every: Va(4),
    find: Va(5),
    findIndex: Va(6),
    filterReject: Va(7)
  };
});
var up = v(function ($ye, c_) {
  "use strict";

  var rK = k();
  c_.exports = function (e, t) {
    var a = [][e];
    return !!a && rK(function () {
      a.call(null, t || function () {
        return 1;
      }, 1);
    });
  };
});
var f_ = v(function () {
  "use strict";

  var nK = z(),
    aK = Vi().every,
    iK = up(),
    oK = iK("every");
  nK({
    target: "Array",
    proto: !0,
    forced: !oK
  }, {
    every: function every(t) {
      return aK(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
});
var er = v(function (r0e, p_) {
  "use strict";

  var uK = ie(),
    sK = J();
  p_.exports = function (e, t) {
    return sK(uK[e].prototype[t]);
  };
});
var m_ = v(function (n0e, d_) {
  "use strict";

  f_();
  var lK = er();
  d_.exports = lK("Array", "every");
});
var h_ = v(function (a0e, v_) {
  "use strict";

  var cK = m_();
  v_.exports = cK;
});
var Hg = v(function (i0e, y_) {
  "use strict";

  var fK = Sr(),
    g_ = $s(),
    pK = yn();
  y_.exports = [].fill || function (t) {
    for (var a = fK(this), o = pK(a), s = arguments.length, l = g_(s > 1 ? arguments[1] : void 0, o), f = s > 2 ? arguments[2] : void 0, d = f === void 0 ? o : g_(f, o); d > l;) a[l++] = t;
    return a;
  };
});
var il = v(function (o0e, x_) {
  "use strict";

  var dK = zg(),
    mK = tp();
  x_.exports = Object.keys || function (t) {
    return dK(t, mK);
  };
});
var S_ = v(function (b_) {
  "use strict";

  var vK = Ue(),
    hK = xg(),
    gK = Wt(),
    yK = Fe(),
    xK = kn(),
    bK = il();
  b_.f = vK && !hK ? Object.defineProperties : function (t, a) {
    yK(t);
    for (var o = xK(a), s = bK(a), l = s.length, f = 0, d; l > f;) gK.f(t, d = s[f++], o[d]);
    return t;
  };
});
var Fg = v(function (s0e, E_) {
  "use strict";

  var SK = Ht();
  E_.exports = SK("document", "documentElement");
});
var Ya = v(function (l0e, R_) {
  "use strict";

  var EK = Fe(),
    TK = S_(),
    T_ = tp(),
    qK = ks(),
    _K = Fg(),
    AK = Zs(),
    OK = Jf(),
    q_ = ">",
    __ = "<",
    Kg = "prototype",
    Vg = "script",
    O_ = OK("IE_PROTO"),
    Gg = function Gg() {},
    C_ = function C_(e) {
      return __ + Vg + q_ + e + __ + "/" + Vg + q_;
    },
    A_ = function A_(e) {
      e.write(C_("")), e.close();
      var t = e.parentWindow.Object;
      return e = null, t;
    },
    CK = function CK() {
      var e = AK("iframe"),
        t = "java" + Vg + ":",
        a;
      return e.style.display = "none", _K.appendChild(e), e.src = String(t), a = e.contentWindow.document, a.open(), a.write(C_("document.F=Object")), a.close(), a.F;
    },
    sp,
    _lp = function lp() {
      try {
        sp = new ActiveXObject("htmlfile");
      } catch (_unused1) {}
      _lp = (typeof document === "undefined" ? "undefined" : _typeof(document)) < "u" ? document.domain && sp ? A_(sp) : CK() : A_(sp);
      for (var e = T_.length; e--;) delete _lp[Kg][T_[e]];
      return _lp();
    };
  qK[O_] = !0;
  R_.exports = Object.create || function (t, a) {
    var o;
    return t !== null ? (Gg[Kg] = EK(t), o = new Gg(), Gg[Kg] = null, o[O_] = t) : o = _lp(), a === void 0 ? o : TK.f(o, a);
  };
});
var Wn = v(function (c0e, N_) {
  "use strict";

  var RK = He(),
    NK = Ya(),
    wK = Wt().f,
    Yg = RK("unscopables"),
    Xg = Array.prototype;
  Xg[Yg] === void 0 && wK(Xg, Yg, {
    configurable: !0,
    value: NK(null)
  });
  N_.exports = function (e) {
    Xg[Yg][e] = !0;
  };
});
var w_ = v(function () {
  "use strict";

  var MK = z(),
    DK = Hg(),
    BK = Wn();
  MK({
    target: "Array",
    proto: !0
  }, {
    fill: DK
  });
  BK("fill");
});
var D_ = v(function (d0e, M_) {
  "use strict";

  w_();
  var IK = er();
  M_.exports = IK("Array", "fill");
});
var I_ = v(function (m0e, B_) {
  "use strict";

  var zK = D_();
  B_.exports = zK;
});
var U_ = v(function () {
  "use strict";

  var UK = z(),
    PK = Vi().findIndex,
    jK = Wn(),
    Qg = "findIndex",
    z_ = !0;
  Qg in [] && Array(1)[Qg](function () {
    z_ = !1;
  });
  UK({
    target: "Array",
    proto: !0,
    forced: z_
  }, {
    findIndex: function findIndex(t) {
      return PK(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
  jK(Qg);
});
var j_ = v(function (g0e, P_) {
  "use strict";

  U_();
  var LK = er();
  P_.exports = LK("Array", "findIndex");
});
var H_ = v(function (y0e, L_) {
  "use strict";

  var HK = j_();
  L_.exports = HK;
});
var G_ = v(function () {
  "use strict";

  var FK = z(),
    GK = Vi().find,
    KK = Wn(),
    Zg = "find",
    F_ = !0;
  Zg in [] && Array(1)[Zg](function () {
    F_ = !1;
  });
  FK({
    target: "Array",
    proto: !0,
    forced: F_
  }, {
    find: function find(t) {
      return GK(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
  KK(Zg);
});
var V_ = v(function (S0e, K_) {
  "use strict";

  G_();
  var VK = er();
  K_.exports = VK("Array", "find");
});
var X_ = v(function (E0e, Y_) {
  "use strict";

  var YK = V_();
  Y_.exports = YK;
});
var Jg = v(function (T0e, Z_) {
  "use strict";

  var XK = Ka(),
    QK = Xs(),
    ZK = Sr(),
    JK = yn(),
    Q_ = function Q_(e) {
      var t = e === 1;
      return function (a, o, s) {
        for (var l = ZK(a), f = QK(l), d = JK(f), m = XK(o, s), g, y; d-- > 0;) if (g = f[d], y = m(g, d, l), y) switch (e) {
          case 0:
            return g;
          case 1:
            return d;
        }
        return t ? -1 : void 0;
      };
    };
  Z_.exports = {
    findLast: Q_(0),
    findLastIndex: Q_(1)
  };
});
var J_ = v(function () {
  "use strict";

  var kK = z(),
    WK = Jg().findLast,
    $K = Wn();
  kK({
    target: "Array",
    proto: !0
  }, {
    findLast: function findLast(t) {
      return WK(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
  $K("findLast");
});
var W_ = v(function (A0e, k_) {
  "use strict";

  J_();
  var eV = er();
  k_.exports = eV("Array", "findLast");
});
var eA = v(function (O0e, $_) {
  "use strict";

  $_.exports = W_();
});
var ol = v(function (C0e, tA) {
  "use strict";

  tA.exports = (typeof ArrayBuffer === "undefined" ? "undefined" : _typeof(ArrayBuffer)) < "u" && (typeof DataView === "undefined" ? "undefined" : _typeof(DataView)) < "u";
});
var Xa = v(function (R0e, nA) {
  "use strict";

  var rA = Dg(),
    tV = Wt();
  nA.exports = function (e, t, a) {
    return a.get && rA(a.get, t, {
      getter: !0
    }), a.set && rA(a.set, t, {
      setter: !0
    }), tV.f(e, t, a);
  };
});
var ul = v(function (N0e, aA) {
  "use strict";

  var rV = Gt();
  aA.exports = function (e, t, a) {
    for (var o in t) rV(e, o, t[o], a);
    return e;
  };
});
var Qa = v(function (w0e, iA) {
  "use strict";

  var nV = Ga(),
    aV = TypeError;
  iA.exports = function (e, t) {
    if (nV(t, e)) return e;
    throw new aV("Incorrect invocation");
  };
});
var kg = v(function (M0e, oA) {
  "use strict";

  var iV = $t(),
    oV = Zr(),
    uV = RangeError;
  oA.exports = function (e) {
    if (e === void 0) return 0;
    var t = iV(e),
      a = oV(t);
    if (t !== a) throw new uV("Wrong length or index");
    return a;
  };
});
var sA = v(function (D0e, uA) {
  "use strict";

  uA.exports = Math.sign || function (t) {
    var a = +t;
    return a === 0 || a !== a ? a : a < 0 ? -1 : 1;
  };
});
var fA = v(function (B0e, cA) {
  "use strict";

  var sV = 2220446049250313e-31,
    lA = 1 / sV;
  cA.exports = function (e) {
    return e + lA - lA;
  };
});
var dA = v(function (I0e, pA) {
  "use strict";

  var lV = sA(),
    cV = fA(),
    fV = Math.abs,
    pV = 2220446049250313e-31;
  pA.exports = function (e, t, a, o) {
    var s = +e,
      l = fV(s),
      f = lV(s);
    if (l < o) return f * cV(l / o / t) * o * t;
    var d = (1 + t / pV) * l,
      m = d - (d - l);
    return m > a || m !== m ? f * (1 / 0) : f * m;
  };
});
var vA = v(function (z0e, mA) {
  "use strict";

  var dV = dA(),
    mV = 11920928955078125e-23,
    vV = 34028234663852886e22,
    hV = 11754943508222875e-54;
  mA.exports = Math.fround || function (t) {
    return dV(t, mV, vV, hV);
  };
});
var gA = v(function (U0e, hA) {
  "use strict";

  var gV = Array,
    yV = Math.abs,
    $n = Math.pow,
    xV = Math.floor,
    bV = Math.log,
    SV = Math.LN2,
    EV = function EV(e, t, a) {
      var o = gV(a),
        s = a * 8 - t - 1,
        l = (1 << s) - 1,
        f = l >> 1,
        d = t === 23 ? $n(2, -24) - $n(2, -77) : 0,
        m = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0,
        g = 0,
        y,
        x,
        b;
      for (e = yV(e), e !== e || e === 1 / 0 ? (x = e !== e ? 1 : 0, y = l) : (y = xV(bV(e) / SV), b = $n(2, -y), e * b < 1 && (y--, b *= 2), y + f >= 1 ? e += d / b : e += d * $n(2, 1 - f), e * b >= 2 && (y++, b /= 2), y + f >= l ? (x = 0, y = l) : y + f >= 1 ? (x = (e * b - 1) * $n(2, t), y += f) : (x = e * $n(2, f - 1) * $n(2, t), y = 0)); t >= 8;) o[g++] = x & 255, x /= 256, t -= 8;
      for (y = y << t | x, s += t; s > 0;) o[g++] = y & 255, y /= 256, s -= 8;
      return o[g - 1] |= m * 128, o;
    },
    TV = function TV(e, t) {
      var a = e.length,
        o = a * 8 - t - 1,
        s = (1 << o) - 1,
        l = s >> 1,
        f = o - 7,
        d = a - 1,
        m = e[d--],
        g = m & 127,
        y;
      for (m >>= 7; f > 0;) g = g * 256 + e[d--], f -= 8;
      for (y = g & (1 << -f) - 1, g >>= -f, f += t; f > 0;) y = y * 256 + e[d--], f -= 8;
      if (g === 0) g = 1 - l;else {
        if (g === s) return y ? NaN : m ? -1 / 0 : 1 / 0;
        y += $n(2, t), g -= l;
      }
      return (m ? -1 : 1) * y * $n(2, g - t);
    };
  hA.exports = {
    pack: EV,
    unpack: TV
  };
});
var xA = v(function (P0e, yA) {
  "use strict";

  var qV = k();
  yA.exports = !qV(function () {
    function e() {}
    return e.prototype.constructor = null, Object.getPrototypeOf(new e()) !== e.prototype;
  });
});
var Yi = v(function (j0e, SA) {
  "use strict";

  var _V = ft(),
    AV = Ne(),
    OV = Sr(),
    CV = Jf(),
    RV = xA(),
    bA = CV("IE_PROTO"),
    Wg = Object,
    NV = Wg.prototype;
  SA.exports = RV ? Wg.getPrototypeOf : function (e) {
    var t = OV(e);
    if (_V(t, bA)) return t[bA];
    var a = t.constructor;
    return AV(a) && t instanceof a ? a.prototype : t instanceof Wg ? NV : null;
  };
});
var sl = v(function (L0e, EA) {
  "use strict";

  var wV = J(),
    MV = Ft();
  EA.exports = function (e, t, a) {
    try {
      return wV(MV(Object.getOwnPropertyDescriptor(e, t)[a]));
    } catch (_unused10) {}
  };
});
var $g = v(function (H0e, TA) {
  "use strict";

  var DV = Oe();
  TA.exports = function (e) {
    return DV(e) || e === null;
  };
});
var _A = v(function (F0e, qA) {
  "use strict";

  var BV = $g(),
    IV = String,
    zV = TypeError;
  qA.exports = function (e) {
    if (BV(e)) return e;
    throw new zV("Can't set " + IV(e) + " as a prototype");
  };
});
var Xi = v(function (G0e, AA) {
  "use strict";

  var UV = sl(),
    PV = Oe(),
    jV = Le(),
    LV = _A();
  AA.exports = Object.setPrototypeOf || ("__proto__" in {} ? function () {
    var e = !1,
      t = {},
      a;
    try {
      a = UV(Object.prototype, "__proto__", "set"), a(t, []), e = t instanceof Array;
    } catch (_unused11) {}
    return function (s, l) {
      return jV(s), LV(l), PV(s) && (e ? a(s, l) : s.__proto__ = l), s;
    };
  }() : void 0);
});
var ll = v(function (K0e, OA) {
  "use strict";

  var HV = J();
  OA.exports = HV([].slice);
});
var cl = v(function (V0e, RA) {
  "use strict";

  var FV = Ne(),
    GV = Oe(),
    CA = Xi();
  RA.exports = function (e, t, a) {
    var o, s;
    return CA && FV(o = t.constructor) && o !== a && GV(s = o.prototype) && s !== a.prototype && CA(e, s), e;
  };
});
var Za = v(function (Y0e, wA) {
  "use strict";

  var KV = Wt().f,
    VV = ft(),
    YV = He(),
    NA = YV("toStringTag");
  wA.exports = function (e, t, a) {
    e && !a && (e = e.prototype), e && !VV(e, NA) && KV(e, NA, {
      configurable: !0,
      value: t
    });
  };
});
var hp = v(function (X0e, QA) {
  "use strict";

  var dp = ie(),
    ay = J(),
    ey = Ue(),
    XV = ol(),
    GA = Js(),
    QV = Mr(),
    ZV = Xa(),
    MA = ul(),
    ty = k(),
    cp = Qa(),
    JV = $t(),
    pl = kg(),
    kV = vA(),
    KA = gA(),
    WV = Yi(),
    DA = Xi(),
    $V = Hg(),
    e9 = ll(),
    t9 = cl(),
    r9 = rp(),
    VA = Za(),
    iy = Er(),
    n9 = GA.PROPER,
    BA = GA.CONFIGURABLE,
    cu = "ArrayBuffer",
    vp = "DataView",
    fu = "prototype",
    a9 = "Wrong length",
    YA = "Wrong index",
    IA = iy.getterFor(cu),
    dl = iy.getterFor(vp),
    zA = iy.set,
    Jr = dp[cu],
    _Tr = Jr,
    lu = _Tr && _Tr[fu],
    xn = dp[vp],
    Qi = xn && xn[fu],
    UA = Object.prototype,
    i9 = dp.Array,
    pp = dp.RangeError,
    o9 = ay($V),
    u9 = ay([].reverse),
    XA = KA.pack,
    PA = KA.unpack,
    jA = function jA(e) {
      return [e & 255];
    },
    LA = function LA(e) {
      return [e & 255, e >> 8 & 255];
    },
    HA = function HA(e) {
      return [e & 255, e >> 8 & 255, e >> 16 & 255, e >> 24 & 255];
    },
    FA = function FA(e) {
      return e[3] << 24 | e[2] << 16 | e[1] << 8 | e[0];
    },
    s9 = function s9(e) {
      return XA(kV(e), 23, 4);
    },
    l9 = function l9(e) {
      return XA(e, 52, 8);
    },
    fp = function fp(e, t, a) {
      ZV(e[fu], t, {
        configurable: !0,
        get: function get() {
          return a(this)[t];
        }
      });
    },
    Ja = function Ja(e, t, a, o) {
      var s = dl(e),
        l = pl(a),
        f = !!o;
      if (l + t > s.byteLength) throw new pp(YA);
      var d = s.bytes,
        m = l + s.byteOffset,
        g = e9(d, m, m + t);
      return f ? g : u9(g);
    },
    ka = function ka(e, t, a, o, s, l) {
      var f = dl(e),
        d = pl(a),
        m = o(+s),
        g = !!l;
      if (d + t > f.byteLength) throw new pp(YA);
      for (var y = f.bytes, x = d + f.byteOffset, b = 0; b < t; b++) y[x + b] = m[g ? b : t - b - 1];
    };
  XV ? (ry = n9 && Jr.name !== cu, !ty(function () {
    Jr(1);
  }) || !ty(function () {
    new Jr(-1);
  }) || ty(function () {
    return new Jr(), new Jr(1.5), new Jr(NaN), Jr.length !== 1 || ry && !BA;
  }) ? (_Tr = function Tr(t) {
    return cp(this, lu), t9(new Jr(pl(t)), this, _Tr);
  }, _Tr[fu] = lu, lu.constructor = _Tr, r9(_Tr, Jr)) : ry && BA && QV(Jr, "name", cu), DA && WV(Qi) !== UA && DA(Qi, UA), fl = new xn(new _Tr(2)), ny = ay(Qi.setInt8), fl.setInt8(0, 2147483648), fl.setInt8(1, 2147483649), (fl.getInt8(0) || !fl.getInt8(1)) && MA(Qi, {
    setInt8: function setInt8(t, a) {
      ny(this, t, a << 24 >> 24);
    },
    setUint8: function setUint8(t, a) {
      ny(this, t, a << 24 >> 24);
    }
  }, {
    unsafe: !0
  })) : (_Tr = function _Tr(t) {
    cp(this, lu);
    var a = pl(t);
    zA(this, {
      type: cu,
      bytes: o9(i9(a), 0),
      byteLength: a
    }), ey || (this.byteLength = a, this.detached = !1);
  }, lu = _Tr[fu], xn = function xn(t, a, o) {
    cp(this, Qi), cp(t, lu);
    var s = IA(t),
      l = s.byteLength,
      f = JV(a);
    if (f < 0 || f > l) throw new pp("Wrong offset");
    if (o = o === void 0 ? l - f : pl(o), f + o > l) throw new pp(a9);
    zA(this, {
      type: vp,
      buffer: t,
      byteLength: o,
      byteOffset: f,
      bytes: s.bytes
    }), ey || (this.buffer = t, this.byteLength = o, this.byteOffset = f);
  }, Qi = xn[fu], ey && (fp(_Tr, "byteLength", IA), fp(xn, "buffer", dl), fp(xn, "byteLength", dl), fp(xn, "byteOffset", dl)), MA(Qi, {
    getInt8: function getInt8(t) {
      return Ja(this, 1, t)[0] << 24 >> 24;
    },
    getUint8: function getUint8(t) {
      return Ja(this, 1, t)[0];
    },
    getInt16: function getInt16(t) {
      var a = Ja(this, 2, t, arguments.length > 1 ? arguments[1] : !1);
      return (a[1] << 8 | a[0]) << 16 >> 16;
    },
    getUint16: function getUint16(t) {
      var a = Ja(this, 2, t, arguments.length > 1 ? arguments[1] : !1);
      return a[1] << 8 | a[0];
    },
    getInt32: function getInt32(t) {
      return FA(Ja(this, 4, t, arguments.length > 1 ? arguments[1] : !1));
    },
    getUint32: function getUint32(t) {
      return FA(Ja(this, 4, t, arguments.length > 1 ? arguments[1] : !1)) >>> 0;
    },
    getFloat32: function getFloat32(t) {
      return PA(Ja(this, 4, t, arguments.length > 1 ? arguments[1] : !1), 23);
    },
    getFloat64: function getFloat64(t) {
      return PA(Ja(this, 8, t, arguments.length > 1 ? arguments[1] : !1), 52);
    },
    setInt8: function setInt8(t, a) {
      ka(this, 1, t, jA, a);
    },
    setUint8: function setUint8(t, a) {
      ka(this, 1, t, jA, a);
    },
    setInt16: function setInt16(t, a) {
      ka(this, 2, t, LA, a, arguments.length > 2 ? arguments[2] : !1);
    },
    setUint16: function setUint16(t, a) {
      ka(this, 2, t, LA, a, arguments.length > 2 ? arguments[2] : !1);
    },
    setInt32: function setInt32(t, a) {
      ka(this, 4, t, HA, a, arguments.length > 2 ? arguments[2] : !1);
    },
    setUint32: function setUint32(t, a) {
      ka(this, 4, t, HA, a, arguments.length > 2 ? arguments[2] : !1);
    },
    setFloat32: function setFloat32(t, a) {
      ka(this, 4, t, s9, a, arguments.length > 2 ? arguments[2] : !1);
    },
    setFloat64: function setFloat64(t, a) {
      ka(this, 8, t, l9, a, arguments.length > 2 ? arguments[2] : !1);
    }
  }));
  var ry, fl, ny;
  VA(_Tr, cu);
  VA(xn, vp);
  QA.exports = {
    ArrayBuffer: _Tr,
    DataView: xn
  };
});
var gp = v(function (Q0e, JA) {
  "use strict";

  var c9 = Ht(),
    f9 = Xa(),
    p9 = He(),
    d9 = Ue(),
    ZA = p9("species");
  JA.exports = function (e) {
    var t = c9(e);
    d9 && t && !t[ZA] && f9(t, ZA, {
      configurable: !0,
      get: function get() {
        return this;
      }
    });
  };
});
var WA = v(function () {
  "use strict";

  var m9 = z(),
    v9 = ie(),
    h9 = hp(),
    g9 = gp(),
    oy = "ArrayBuffer",
    kA = h9[oy],
    y9 = v9[oy];
  m9({
    global: !0,
    constructor: !0,
    forced: y9 !== kA
  }, {
    ArrayBuffer: kA
  });
  g9(oy);
});
var lO = v(function (k0e, sO) {
  "use strict";

  var x9 = ol(),
    cy = Ue(),
    Kt = ie(),
    rO = Ne(),
    bp = Oe(),
    $a = ft(),
    fy = su(),
    b9 = nu(),
    S9 = Mr(),
    uy = Gt(),
    E9 = Xa(),
    T9 = Ga(),
    Sp = Yi(),
    du = Xi(),
    q9 = He(),
    _9 = au(),
    nO = Er(),
    aO = nO.enforce,
    A9 = nO.get,
    yp = Kt.Int8Array,
    sy = yp && yp.prototype,
    $A = Kt.Uint8ClampedArray,
    eO = $A && $A.prototype,
    bn = yp && Sp(yp),
    kr = sy && Sp(sy),
    O9 = Object.prototype,
    py = Kt.TypeError,
    tO = q9("toStringTag"),
    ly = _9("TYPED_ARRAY_TAG"),
    xp = "TypedArrayConstructor",
    ea = x9 && !!du && fy(Kt.opera) !== "Opera",
    iO = !1,
    tr,
    Wa,
    pu,
    ta = {
      Int8Array: 1,
      Uint8Array: 1,
      Uint8ClampedArray: 1,
      Int16Array: 2,
      Uint16Array: 2,
      Int32Array: 4,
      Uint32Array: 4,
      Float32Array: 4,
      Float64Array: 8
    },
    dy = {
      BigInt64Array: 8,
      BigUint64Array: 8
    },
    C9 = function C9(t) {
      if (!bp(t)) return !1;
      var a = fy(t);
      return a === "DataView" || $a(ta, a) || $a(dy, a);
    },
    _oO = function oO(e) {
      var t = Sp(e);
      if (bp(t)) {
        var a = A9(t);
        return a && $a(a, xp) ? a[xp] : _oO(t);
      }
    },
    uO = function uO(e) {
      if (!bp(e)) return !1;
      var t = fy(e);
      return $a(ta, t) || $a(dy, t);
    },
    R9 = function R9(e) {
      if (uO(e)) return e;
      throw new py("Target is not a typed array");
    },
    N9 = function N9(e) {
      if (rO(e) && (!du || T9(bn, e))) return e;
      throw new py(b9(e) + " is not a typed array constructor");
    },
    w9 = function w9(e, t, a, o) {
      if (cy) {
        if (a) for (var s in ta) {
          var l = Kt[s];
          if (l && $a(l.prototype, e)) try {
            delete l.prototype[e];
          } catch (_unused12) {
            try {
              l.prototype[e] = t;
            } catch (_unused13) {}
          }
        }
        (!kr[e] || a) && uy(kr, e, a ? t : ea && sy[e] || t, o);
      }
    },
    M9 = function M9(e, t, a) {
      var o, s;
      if (cy) {
        if (du) {
          if (a) {
            for (o in ta) if (s = Kt[o], s && $a(s, e)) try {
              delete s[e];
            } catch (_unused14) {}
          }
          if (!bn[e] || a) try {
            return uy(bn, e, a ? t : ea && bn[e] || t);
          } catch (_unused15) {} else return;
        }
        for (o in ta) s = Kt[o], s && (!s[e] || a) && uy(s, e, t);
      }
    };
  for (tr in ta) Wa = Kt[tr], pu = Wa && Wa.prototype, pu ? aO(pu)[xp] = Wa : ea = !1;
  for (tr in dy) Wa = Kt[tr], pu = Wa && Wa.prototype, pu && (aO(pu)[xp] = Wa);
  if ((!ea || !rO(bn) || bn === Function.prototype) && (bn = function bn() {
    throw new py("Incorrect invocation");
  }, ea)) for (tr in ta) Kt[tr] && du(Kt[tr], bn);
  if ((!ea || !kr || kr === O9) && (kr = bn.prototype, ea)) for (tr in ta) Kt[tr] && du(Kt[tr].prototype, kr);
  ea && Sp(eO) !== kr && du(eO, kr);
  if (cy && !$a(kr, tO)) {
    iO = !0, E9(kr, tO, {
      configurable: !0,
      get: function get() {
        return bp(this) ? this[ly] : void 0;
      }
    });
    for (tr in ta) Kt[tr] && S9(Kt[tr].prototype, ly, tr);
  }
  sO.exports = {
    NATIVE_ARRAY_BUFFER_VIEWS: ea,
    TYPED_ARRAY_TAG: iO && ly,
    aTypedArray: R9,
    aTypedArrayConstructor: N9,
    exportTypedArrayMethod: w9,
    exportTypedArrayStaticMethod: M9,
    getTypedArrayConstructor: _oO,
    isView: C9,
    isTypedArray: uO,
    TypedArray: bn,
    TypedArrayPrototype: kr
  };
});
var fO = v(function () {
  "use strict";

  var D9 = z(),
    cO = lO(),
    B9 = cO.NATIVE_ARRAY_BUFFER_VIEWS;
  D9({
    target: "ArrayBuffer",
    stat: !0,
    forced: !B9
  }, {
    isView: cO.isView
  });
});
var gO = v(function () {
  "use strict";

  var I9 = z(),
    vy = uu(),
    z9 = k(),
    vO = hp(),
    pO = Fe(),
    dO = $s(),
    U9 = Zr(),
    hy = vO.ArrayBuffer,
    my = vO.DataView,
    hO = my.prototype,
    mO = vy(hy.prototype.slice),
    P9 = vy(hO.getUint8),
    j9 = vy(hO.setUint8),
    L9 = z9(function () {
      return !new hy(2).slice(1, void 0).byteLength;
    });
  I9({
    target: "ArrayBuffer",
    proto: !0,
    unsafe: !0,
    forced: L9
  }, {
    slice: function slice(t, a) {
      if (mO && a === void 0) return mO(pO(this), t);
      for (var o = pO(this).byteLength, s = dO(t, o), l = dO(a === void 0 ? o : a, o), f = new hy(U9(l - s)), d = new my(this), m = new my(f), g = 0; s < l;) j9(m, g++, P9(d, s++));
      return f;
    }
  });
});
var yO = v(function () {
  "use strict";

  var H9 = z(),
    F9 = hp(),
    G9 = ol();
  H9({
    global: !0,
    constructor: !0,
    forced: !G9
  }, {
    DataView: F9.DataView
  });
});
var xO = v(function () {
  "use strict";

  yO();
});
var gy = v(function (oxe, EO) {
  "use strict";

  var SO = ie(),
    K9 = sl(),
    V9 = br(),
    bO = SO.ArrayBuffer,
    Y9 = SO.TypeError;
  EO.exports = bO && K9(bO.prototype, "byteLength", "get") || function (e) {
    if (V9(e) !== "ArrayBuffer") throw new Y9("ArrayBuffer expected");
    return e.byteLength;
  };
});
var yy = v(function (uxe, TO) {
  "use strict";

  var X9 = ie(),
    Q9 = ol(),
    Z9 = gy(),
    J9 = X9.DataView;
  TO.exports = function (e) {
    if (!Q9 || Z9(e) !== 0) return !1;
    try {
      return new J9(e), !1;
    } catch (_unused16) {
      return !0;
    }
  };
});
var _O = v(function () {
  "use strict";

  var k9 = Ue(),
    W9 = Xa(),
    $9 = yy(),
    qO = ArrayBuffer.prototype;
  k9 && !("detached" in qO) && W9(qO, "detached", {
    configurable: !0,
    get: function get() {
      return $9(this);
    }
  });
});
var OO = v(function (cxe, AO) {
  "use strict";

  var eY = yy(),
    tY = TypeError;
  AO.exports = function (e) {
    if (eY(e)) throw new tY("ArrayBuffer is detached");
    return e;
  };
});
var Tp = v(function (fxe, CO) {
  "use strict";

  var ml = ie(),
    rY = Gi(),
    nY = br(),
    Ep = function Ep(e) {
      return rY.slice(0, e.length) === e;
    };
  CO.exports = function () {
    return Ep("Bun/") ? "BUN" : Ep("Cloudflare-Workers") ? "CLOUDFLARE" : Ep("Deno/") ? "DENO" : Ep("Node.js/") ? "NODE" : ml.Bun && typeof Bun.version == "string" ? "BUN" : ml.Deno && _typeof(Deno.version) == "object" ? "DENO" : nY(ml.process) === "process" ? "NODE" : ml.window && ml.document ? "BROWSER" : "REST";
  }();
});
var vl = v(function (pxe, RO) {
  "use strict";

  var aY = Tp();
  RO.exports = aY === "NODE";
});
var xy = v(function (dxe, NO) {
  "use strict";

  var iY = ie(),
    oY = vl();
  NO.exports = function (e) {
    if (oY) {
      try {
        return iY.process.getBuiltinModule(e);
      } catch (_unused17) {}
      try {
        return Function('return require("' + e + '")')();
      } catch (_unused18) {}
    }
  };
});
var qp = v(function (mxe, MO) {
  "use strict";

  var uY = ie(),
    sY = k(),
    by = Kf(),
    Sy = Tp(),
    wO = uY.structuredClone;
  MO.exports = !!wO && !sY(function () {
    if (Sy === "DENO" && by > 92 || Sy === "NODE" && by > 94 || Sy === "BROWSER" && by > 97) return !1;
    var e = new ArrayBuffer(8),
      t = wO(e, {
        transfer: [e]
      });
    return e.byteLength !== 0 || t.byteLength !== 8;
  });
});
var Ay = v(function (vxe, IO) {
  "use strict";

  var _y = ie(),
    lY = xy(),
    cY = qp(),
    fY = _y.structuredClone,
    DO = _y.ArrayBuffer,
    _p = _y.MessageChannel,
    qy = !1,
    Ey,
    BO,
    Ap,
    Ty;
  if (cY) qy = function qy(e) {
    fY(e, {
      transfer: [e]
    });
  };else if (DO) try {
    _p || (Ey = lY("worker_threads"), Ey && (_p = Ey.MessageChannel)), _p && (BO = new _p(), Ap = new DO(2), Ty = function Ty(e) {
      BO.port1.postMessage(null, [e]);
    }, Ap.byteLength === 2 && (Ty(Ap), Ap.byteLength === 0 && (qy = Ty)));
  } catch (_unused19) {}
  IO.exports = qy;
});
var My = v(function (hxe, FO) {
  "use strict";

  var Ry = ie(),
    Ny = J(),
    jO = sl(),
    pY = kg(),
    dY = OO(),
    mY = gy(),
    zO = Ay(),
    Oy = qp(),
    vY = Ry.structuredClone,
    LO = Ry.ArrayBuffer,
    Cy = Ry.DataView,
    hY = Math.max,
    gY = Math.min,
    wy = LO.prototype,
    HO = Cy.prototype,
    yY = Ny(wy.slice),
    UO = jO(wy, "resizable", "get"),
    PO = jO(wy, "maxByteLength", "get"),
    xY = Ny(HO.getInt8),
    bY = Ny(HO.setInt8);
  FO.exports = (Oy || zO) && function (e, t, a) {
    var o = mY(e),
      s = t === void 0 ? o : pY(t),
      l = !UO || !UO(e),
      f;
    if (dY(e), Oy && (e = vY(e, {
      transfer: [e]
    }), o === s && (a || l))) return e;
    if (o >= s && (!a || l)) f = yY(e, 0, s);else {
      var d = a && !l && PO ? {
        maxByteLength: hY(s, PO(e))
      } : void 0;
      f = new LO(s, d);
      for (var m = new Cy(e), g = new Cy(f), y = gY(s, o), x = 0; x < y; x++) bY(g, x, xY(m, x));
    }
    return Oy || zO(e), f;
  };
});
var KO = v(function () {
  "use strict";

  var SY = z(),
    GO = My();
  GO && SY({
    target: "ArrayBuffer",
    proto: !0
  }, {
    transfer: function transfer() {
      return GO(this, arguments.length ? arguments[0] : void 0, !0);
    }
  });
});
var YO = v(function () {
  "use strict";

  var EY = z(),
    VO = My();
  VO && EY({
    target: "ArrayBuffer",
    proto: !0
  }, {
    transferToFixedLength: function transferToFixedLength() {
      return VO(this, arguments.length ? arguments[0] : void 0, !1);
    }
  });
});
var QO = v(function (Sxe, XO) {
  "use strict";

  var TY = ap(),
    qY = su();
  XO.exports = TY ? {}.toString : function () {
    return "[object " + qY(this) + "]";
  };
});
var ra = v(function () {
  "use strict";

  var _Y = ap(),
    AY = Gt(),
    OY = QO();
  _Y || AY(Object.prototype, "toString", OY, {
    unsafe: !0
  });
});
var pt = v(function (qxe, ZO) {
  "use strict";

  var CY = ie();
  ZO.exports = CY;
});
var kO = v(function (_xe, JO) {
  "use strict";

  WA();
  fO();
  gO();
  xO();
  _O();
  KO();
  YO();
  ra();
  var RY = pt();
  JO.exports = RY.ArrayBuffer;
});
var $O = v(function (Axe, WO) {
  "use strict";

  var NY = kO();
  WO.exports = NY;
});
var eC = v(function () {
  "use strict";

  var wY = z(),
    MY = Jg().findLastIndex,
    DY = Wn();
  wY({
    target: "Array",
    proto: !0
  }, {
    findLastIndex: function findLastIndex(t) {
      return MY(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
  DY("findLastIndex");
});
var rC = v(function (Rxe, tC) {
  "use strict";

  eC();
  var BY = er();
  tC.exports = BY("Array", "findLastIndex");
});
var aC = v(function (Nxe, nC) {
  "use strict";

  nC.exports = rC();
});
var oC = v(function (wxe, iC) {
  "use strict";

  var IY = Vi().forEach,
    zY = up(),
    UY = zY("forEach");
  iC.exports = UY ? [].forEach : function (t) {
    return IY(this, t, arguments.length > 1 ? arguments[1] : void 0);
  };
});
var sC = v(function () {
  "use strict";

  var PY = z(),
    uC = oC();
  PY({
    target: "Array",
    proto: !0,
    forced: [].forEach !== uC
  }, {
    forEach: uC
  });
});
var cC = v(function (Bxe, lC) {
  "use strict";

  sC();
  var jY = er();
  lC.exports = jY("Array", "forEach");
});
var pC = v(function (Ixe, fC) {
  "use strict";

  var LY = cC();
  fC.exports = LY;
});
var Be = v(function (zxe, dC) {
  "use strict";

  var HY = su(),
    FY = String;
  dC.exports = function (e) {
    if (HY(e) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
    return FY(e);
  };
});
var Op = v(function (Uxe, hC) {
  "use strict";

  var Dy = J(),
    GY = $t(),
    KY = Be(),
    VY = Le(),
    YY = Dy("".charAt),
    mC = Dy("".charCodeAt),
    XY = Dy("".slice),
    vC = function vC(e) {
      return function (t, a) {
        var o = KY(VY(t)),
          s = GY(a),
          l = o.length,
          f,
          d;
        return s < 0 || s >= l ? e ? "" : void 0 : (f = mC(o, s), f < 55296 || f > 56319 || s + 1 === l || (d = mC(o, s + 1)) < 56320 || d > 57343 ? e ? YY(o, s) : f : e ? XY(o, s, s + 2) : (f - 55296 << 10) + (d - 56320) + 65536);
      };
    };
  hC.exports = {
    codeAt: vC(!1),
    charAt: vC(!0)
  };
});
var Uy = v(function (Pxe, xC) {
  "use strict";

  var QY = k(),
    ZY = Ne(),
    JY = Oe(),
    kY = Ya(),
    gC = Yi(),
    WY = Gt(),
    $Y = He(),
    eX = Je(),
    zy = $Y("iterator"),
    yC = !1,
    na,
    By,
    Iy;
  [].keys && (Iy = [].keys(), "next" in Iy ? (By = gC(gC(Iy)), By !== Object.prototype && (na = By)) : yC = !0);
  var tX = !JY(na) || QY(function () {
    var e = {};
    return na[zy].call(e) !== e;
  });
  tX ? na = {} : eX && (na = kY(na));
  ZY(na[zy]) || WY(na, zy, function () {
    return this;
  });
  xC.exports = {
    IteratorPrototype: na,
    BUGGY_SAFARI_ITERATORS: yC
  };
});
var hl = v(function (jxe, bC) {
  "use strict";

  bC.exports = Object.create ? Object.create(null) : {};
});
var Py = v(function (Lxe, SC) {
  "use strict";

  var rX = Uy().IteratorPrototype,
    nX = Ya(),
    aX = Zn(),
    iX = Za(),
    oX = hl(),
    uX = function uX() {
      return this;
    };
  SC.exports = function (e, t, a, o) {
    var s = t + " Iterator";
    return e.prototype = nX(rX, {
      next: aX(+!o, a)
    }), iX(e, s, !1, !0), oX[s] = uX, e;
  };
});
var Np = v(function (Hxe, wC) {
  "use strict";

  var sX = z(),
    lX = Me(),
    Cp = Je(),
    RC = Js(),
    cX = Ne(),
    fX = Py(),
    EC = Yi(),
    TC = Xi(),
    pX = Za(),
    dX = Mr(),
    jy = Gt(),
    mX = He(),
    qC = hl(),
    NC = Uy(),
    vX = RC.PROPER,
    hX = RC.CONFIGURABLE,
    _C = NC.IteratorPrototype,
    Rp = NC.BUGGY_SAFARI_ITERATORS,
    gl = mX("iterator"),
    AC = "keys",
    yl = "values",
    OC = "entries",
    CC = function CC() {
      return this;
    };
  wC.exports = function (e, t, a, o, s, l, f) {
    fX(a, t, o);
    var d = function d(T) {
        if (T === s && b) return b;
        if (!Rp && T && T in y) return y[T];
        switch (T) {
          case AC:
            return function () {
              return new a(this, T);
            };
          case yl:
            return function () {
              return new a(this, T);
            };
          case OC:
            return function () {
              return new a(this, T);
            };
        }
        return function () {
          return new a(this);
        };
      },
      m = t + " Iterator",
      g = !1,
      y = e.prototype,
      x = y[gl] || y["@@iterator"] || s && y[s],
      b = !Rp && x || d(s),
      S = t === "Array" && y.entries || x,
      O,
      C,
      _;
    if (S && (O = EC(S.call(new e())), O !== Object.prototype && O.next && (!Cp && EC(O) !== _C && (TC ? TC(O, _C) : cX(O[gl]) || jy(O, gl, CC)), pX(O, m, !0, !0), Cp && (qC[m] = CC))), vX && s === yl && x && x.name !== yl && (!Cp && hX ? dX(y, "name", yl) : (g = !0, b = function b() {
      return lX(x, this);
    })), s) if (C = {
      values: d(yl),
      keys: l ? b : d(AC),
      entries: d(OC)
    }, f) for (_ in C) (Rp || g || !(_ in y)) && jy(y, _, C[_]);else sX({
      target: t,
      proto: !0,
      forced: Rp || g
    }, C);
    return (!Cp || f) && y[gl] !== b && jy(y, gl, b, {
      name: s
    }), qC[t] = b, C;
  };
});
var xl = v(function (Fxe, MC) {
  "use strict";

  MC.exports = function (e, t) {
    return {
      value: e,
      done: t
    };
  };
});
var mu = v(function () {
  "use strict";

  var gX = Op().charAt,
    yX = Be(),
    BC = Er(),
    xX = Np(),
    DC = xl(),
    IC = "String Iterator",
    bX = BC.set,
    SX = BC.getterFor(IC);
  xX(String, "String", function (e) {
    bX(this, {
      type: IC,
      string: yX(e),
      index: 0
    });
  }, function () {
    var t = SX(this),
      a = t.string,
      o = t.index,
      s;
    return o >= a.length ? DC(void 0, !0) : (s = gX(a, o), t.index += s.length, DC(s, !1));
  });
});
var vu = v(function (Vxe, UC) {
  "use strict";

  var EX = Me(),
    zC = Fe(),
    TX = gn();
  UC.exports = function (e, t, a) {
    var o, s;
    zC(e);
    try {
      if (o = TX(e, "return"), !o) {
        if (t === "throw") throw a;
        return a;
      }
      o = EX(o, e);
    } catch (l) {
      s = !0, o = l;
    }
    if (t === "throw") throw a;
    if (s) throw o;
    return zC(o), a;
  };
});
var jC = v(function (Yxe, PC) {
  "use strict";

  var qX = Fe(),
    _X = vu();
  PC.exports = function (e, t, a, o) {
    try {
      return o ? t(qX(a)[0], a[1]) : t(a);
    } catch (s) {
      _X(e, "throw", s);
    }
  };
});
var Ly = v(function (Xxe, LC) {
  "use strict";

  var AX = He(),
    OX = hl(),
    CX = AX("iterator"),
    RX = Array.prototype;
  LC.exports = function (e) {
    return e !== void 0 && (OX.Array === e || RX[CX] === e);
  };
});
var FC = v(function (Qxe, HC) {
  "use strict";

  var NX = Ue(),
    wX = Pg(),
    MX = TypeError,
    DX = Object.getOwnPropertyDescriptor,
    BX = NX && !function () {
      if (this !== void 0) return !0;
      try {
        Object.defineProperty([], "length", {
          writable: !1
        }).length = 1;
      } catch (e) {
        return e instanceof TypeError;
      }
    }();
  HC.exports = BX ? function (e, t) {
    if (wX(e) && !DX(e, "length").writable) throw new MX("Cannot set read only .length");
    return e.length = t;
  } : function (e, t) {
    return e.length = t;
  };
});
var wp = v(function (Zxe, VC) {
  "use strict";

  var IX = br(),
    zX = Jn(),
    GC = gn(),
    UX = He(),
    KC = UX("iterator"),
    PX = Array.prototype;
  VC.exports = function (e) {
    if (!zX(e)) return GC(e, KC) || GC(e, "@@iterator") || (IX(e) === "Arguments" ? PX[KC] : void 0);
  };
});
var Hy = v(function (Jxe, YC) {
  "use strict";

  var jX = Me(),
    LX = Ne(),
    HX = Fe(),
    FX = nu(),
    GX = wp(),
    KX = TypeError;
  YC.exports = function (e, t) {
    var a = arguments.length < 2 ? GX(e) : t;
    if (LX(a)) return HX(jX(a, e));
    throw new KX(FX(e) + " is not iterable");
  };
});
var Fy = v(function (kxe, XC) {
  "use strict";

  var VX = TypeError,
    YX = 9007199254740991;
  XC.exports = function (e) {
    if (e > YX) throw new VX("Maximum allowed index exceeded");
    return e;
  };
});
var WC = v(function (Wxe, kC) {
  "use strict";

  var XX = Ka(),
    QX = Me(),
    ZX = Sr(),
    JX = jC(),
    kX = Ly(),
    WX = al(),
    $X = yn(),
    QC = op(),
    eQ = FC(),
    tQ = Hy(),
    rQ = wp(),
    ZC = vu(),
    nQ = Fy(),
    JC = Array;
  kC.exports = function (t) {
    var a = WX(this),
      o = arguments.length,
      s = o > 1 ? arguments[1] : void 0,
      l = s !== void 0;
    l && (s = XX(s, o > 2 ? arguments[2] : void 0));
    var f = ZX(t),
      d = rQ(f),
      m = 0,
      g,
      y,
      x,
      b,
      S,
      O;
    if (d && !(this === JC && kX(d))) for (y = a ? new this() : [], b = tQ(f, d), S = b.next; !(x = QX(S, b)).done; m++) {
      try {
        nQ(m);
      } catch (C) {
        ZC(b, "throw", C);
      }
      O = l ? JX(b, s, [x.value, m], !0) : x.value;
      try {
        QC(y, m, O);
      } catch (C) {
        ZC(b, "throw", C);
      }
    } else for (g = $X(f), y = a ? new this(g) : JC(g); g > m; m++) O = l ? s(f[m], m) : f[m], QC(y, m, O);
    return eQ(y, m), y;
  };
});
var Mp = v(function ($xe, rR) {
  "use strict";

  var aQ = He(),
    eR = aQ("iterator"),
    tR = !1;
  try {
    $C = 0, Gy = {
      next: function next() {
        return {
          done: !!$C++
        };
      },
      return: function _return() {
        tR = !0;
      }
    }, Gy[eR] = function () {
      return this;
    }, Array.from(Gy, function () {
      throw 2;
    });
  } catch (_unused20) {}
  var $C, Gy;
  rR.exports = function (e, t) {
    try {
      if (!t && !tR) return !1;
    } catch (_unused21) {
      return !1;
    }
    var a = !1;
    try {
      var o = {};
      o[eR] = function () {
        return {
          next: function next() {
            return {
              done: a = !0
            };
          }
        };
      }, e(o);
    } catch (_unused22) {}
    return a;
  };
});
var nR = v(function () {
  "use strict";

  var iQ = z(),
    oQ = WC(),
    uQ = Mp(),
    sQ = !uQ(function (e) {
      Array.from(e);
    });
  iQ({
    target: "Array",
    stat: !0,
    forced: sQ
  }, {
    from: oQ
  });
});
var iR = v(function (rbe, aR) {
  "use strict";

  mu();
  nR();
  var lQ = pt();
  aR.exports = lQ.Array.from;
});
var uR = v(function (nbe, oR) {
  "use strict";

  var cQ = iR();
  oR.exports = cQ;
});
var sR = v(function () {
  "use strict";

  var fQ = z(),
    pQ = Vi().some,
    dQ = up(),
    mQ = dQ("some");
  fQ({
    target: "Array",
    proto: !0,
    forced: !mQ
  }, {
    some: function some(t) {
      return pQ(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
});
var cR = v(function (obe, lR) {
  "use strict";

  sR();
  var vQ = er();
  lR.exports = vQ("Array", "some");
});
var pR = v(function (ube, fR) {
  "use strict";

  var hQ = cR();
  fR.exports = hQ;
});
var mR = v(function () {
  "use strict";

  var gQ = z(),
    yQ = Bg().includes,
    dR = k(),
    xQ = Wn(),
    bQ = dR(function () {
      return !Array(1).includes();
    }),
    SQ = dR(function () {
      return [, 1].includes(void 0, 1);
    });
  gQ({
    target: "Array",
    proto: !0,
    forced: bQ || SQ
  }, {
    includes: function includes(t) {
      return yQ(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
  xQ("includes");
});
var hR = v(function (cbe, vR) {
  "use strict";

  mR();
  var EQ = er();
  vR.exports = EQ("Array", "includes");
});
var yR = v(function (fbe, gR) {
  "use strict";

  var TQ = hR();
  gR.exports = TQ;
});
var xR = v(function () {
  "use strict";

  var qQ = z(),
    _Q = Sr(),
    AQ = yn(),
    OQ = $t(),
    CQ = Wn();
  qQ({
    target: "Array",
    proto: !0
  }, {
    at: function at(t) {
      var a = _Q(this),
        o = AQ(a),
        s = OQ(t),
        l = s >= 0 ? s : o + s;
      return l < 0 || l >= o ? void 0 : a[l];
    }
  });
  CQ("at");
});
var SR = v(function (mbe, bR) {
  "use strict";

  xR();
  var RQ = er();
  bR.exports = RQ("Array", "at");
});
var TR = v(function (vbe, ER) {
  "use strict";

  var NQ = SR();
  ER.exports = NQ;
});
var bl = v(function (hbe, qR) {
  "use strict";

  var wQ = J();
  qR.exports = wQ(1.1.valueOf);
});
var Sl = v(function (gbe, _R) {
  "use strict";

  _R.exports = "\t\n\x0B\f\r \xA0\u1680\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF";
});
var Zi = v(function (ybe, OR) {
  "use strict";

  var MQ = J(),
    DQ = Le(),
    BQ = Be(),
    Vy = Sl(),
    AR = MQ("".replace),
    IQ = RegExp("^[" + Vy + "]+"),
    zQ = RegExp("(^|[^" + Vy + "])[" + Vy + "]+$"),
    Ky = function Ky(e) {
      return function (t) {
        var a = BQ(DQ(t));
        return e & 1 && (a = AR(a, IQ, "")), e & 2 && (a = AR(a, zQ, "$1")), a;
      };
    };
  OR.exports = {
    start: Ky(1),
    end: Ky(2),
    trim: Ky(3)
  };
});
var BR = v(function () {
  "use strict";

  var UQ = z(),
    Yy = Je(),
    PQ = Ue(),
    NR = ie(),
    Xy = pt(),
    wR = J(),
    jQ = rl(),
    CR = ft(),
    LQ = cl(),
    HQ = Ga(),
    FQ = Qs(),
    MR = vg(),
    GQ = k(),
    KQ = el().f,
    VQ = ou().f,
    YQ = Wt().f,
    XQ = bl(),
    QQ = Zi().trim,
    El = "Number",
    hu = NR[El],
    RR = Xy[El],
    Qy = hu.prototype,
    ZQ = NR.TypeError,
    JQ = wR("".slice),
    Dp = wR("".charCodeAt),
    kQ = function kQ(e) {
      var t = MR(e, "number");
      return typeof t == "bigint" ? t : WQ(t);
    },
    WQ = function WQ(e) {
      var t = MR(e, "number"),
        a,
        o,
        s,
        l,
        f,
        d,
        m,
        g;
      if (FQ(t)) throw new ZQ("Cannot convert a Symbol value to a number");
      if (typeof t == "string" && t.length > 2) {
        if (t = QQ(t), a = Dp(t, 0), a === 43 || a === 45) {
          if (o = Dp(t, 2), o === 88 || o === 120) return NaN;
        } else if (a === 48) {
          switch (Dp(t, 1)) {
            case 66:
            case 98:
              s = 2, l = 49;
              break;
            case 79:
            case 111:
              s = 8, l = 55;
              break;
            default:
              return +t;
          }
          for (f = JQ(t, 2), d = f.length, m = 0; m < d; m++) if (g = Dp(f, m), g < 48 || g > l) return NaN;
          return parseInt(f, s);
        }
      }
      return +t;
    },
    Zy = jQ(El, !hu(" 0o1") || !hu("0b1") || hu("+0x1")),
    $Q = function $Q(e) {
      return HQ(Qy, e) && GQ(function () {
        XQ(e);
      });
    },
    _Bp = function Bp(t) {
      var a = arguments.length < 1 ? 0 : hu(kQ(t));
      return $Q(this) ? LQ(Object(a), this, _Bp) : a;
    };
  _Bp.prototype = Qy;
  Zy && !Yy && (Qy.constructor = _Bp);
  UQ({
    global: !0,
    constructor: !0,
    wrap: !0,
    forced: Zy
  }, {
    Number: _Bp
  });
  var DR = function DR(e, t) {
    for (var a = PQ ? KQ(t) : "MAX_VALUE,MIN_VALUE,NaN,NEGATIVE_INFINITY,POSITIVE_INFINITY,EPSILON,MAX_SAFE_INTEGER,MIN_SAFE_INTEGER,isFinite,isInteger,isNaN,isSafeInteger,parseFloat,parseInt,fromString,range".split(","), o = 0, s; a.length > o; o++) CR(t, s = a[o]) && !CR(e, s) && YQ(e, s, VQ(t, s));
  };
  Yy && RR && DR(Xy[El], RR);
  (Zy || Yy) && DR(Xy[El], hu);
});
var IR = v(function () {
  "use strict";

  var eZ = z();
  eZ({
    target: "Number",
    stat: !0,
    nonConfigurable: !0,
    nonWritable: !0
  }, {
    EPSILON: Math.pow(2, -52)
  });
});
var UR = v(function (Tbe, zR) {
  "use strict";

  var tZ = ie(),
    rZ = tZ.isFinite;
  zR.exports = Number.isFinite || function (t) {
    return typeof t == "number" && rZ(t);
  };
});
var PR = v(function () {
  "use strict";

  var nZ = z(),
    aZ = UR();
  nZ({
    target: "Number",
    stat: !0
  }, {
    isFinite: aZ
  });
});
var Jy = v(function (Abe, jR) {
  "use strict";

  var iZ = Oe(),
    oZ = Math.floor;
  jR.exports = Number.isInteger || function (t) {
    return !iZ(t) && isFinite(t) && oZ(t) === t;
  };
});
var LR = v(function () {
  "use strict";

  var uZ = z(),
    sZ = Jy();
  uZ({
    target: "Number",
    stat: !0
  }, {
    isInteger: sZ
  });
});
var HR = v(function () {
  "use strict";

  var lZ = z();
  lZ({
    target: "Number",
    stat: !0
  }, {
    isNaN: function isNaN(t) {
      return t !== t;
    }
  });
});
var FR = v(function () {
  "use strict";

  var cZ = z(),
    fZ = Jy(),
    pZ = Math.abs;
  cZ({
    target: "Number",
    stat: !0
  }, {
    isSafeInteger: function isSafeInteger(t) {
      return fZ(t) && pZ(t) <= 9007199254740991;
    }
  });
});
var GR = v(function () {
  "use strict";

  var dZ = z();
  dZ({
    target: "Number",
    stat: !0,
    nonConfigurable: !0,
    nonWritable: !0
  }, {
    MAX_SAFE_INTEGER: 9007199254740991
  });
});
var KR = v(function () {
  "use strict";

  var mZ = z();
  mZ({
    target: "Number",
    stat: !0,
    nonConfigurable: !0,
    nonWritable: !0
  }, {
    MIN_SAFE_INTEGER: -9007199254740991
  });
});
var ZR = v(function (Ube, QR) {
  "use strict";

  var XR = ie(),
    vZ = k(),
    hZ = J(),
    gZ = Be(),
    yZ = Zi().trim,
    xZ = Sl(),
    bZ = hZ("".charAt),
    Ip = XR.parseFloat,
    VR = XR.Symbol,
    YR = VR && VR.iterator,
    SZ = 1 / Ip(xZ + "-0") !== -1 / 0 || YR && !vZ(function () {
      Ip(Object(YR));
    });
  QR.exports = SZ ? function (t) {
    var a = yZ(gZ(t)),
      o = Ip(a);
    return o === 0 && bZ(a, 0) === "-" ? -0 : o;
  } : Ip;
});
var kR = v(function () {
  "use strict";

  var EZ = z(),
    JR = ZR();
  EZ({
    target: "Number",
    stat: !0,
    forced: Number.parseFloat !== JR
  }, {
    parseFloat: JR
  });
});
var aN = v(function (Lbe, nN) {
  "use strict";

  var tN = ie(),
    TZ = k(),
    qZ = J(),
    _Z = Be(),
    AZ = Zi().trim,
    WR = Sl(),
    Tl = tN.parseInt,
    $R = tN.Symbol,
    eN = $R && $R.iterator,
    rN = /^[+-]?0x/i,
    OZ = qZ(rN.exec),
    CZ = Tl(WR + "08") !== 8 || Tl(WR + "0x16") !== 22 || eN && !TZ(function () {
      Tl(Object(eN));
    });
  nN.exports = CZ ? function (t, a) {
    var o = AZ(_Z(t));
    return Tl(o, a >>> 0 || (OZ(rN, o) ? 16 : 10));
  } : Tl;
});
var oN = v(function () {
  "use strict";

  var RZ = z(),
    iN = aN();
  RZ({
    target: "Number",
    stat: !0,
    forced: Number.parseInt !== iN
  }, {
    parseInt: iN
  });
});
var ql = v(function (Gbe, uN) {
  "use strict";

  var NZ = $t(),
    wZ = Be(),
    MZ = Le(),
    DZ = RangeError,
    BZ = Math.floor;
  uN.exports = function (t) {
    var a = wZ(MZ(this)),
      o = "",
      s = NZ(t);
    if (s < 0 || s === 1 / 0) throw new DZ("Wrong number of repetitions");
    for (; s > 0; (s = BZ(s / 2)) && (a += a)) s % 2 && (o += a);
    return o;
  };
});
var lN = v(function (Kbe, sN) {
  "use strict";

  var IZ = Math.log,
    zZ = Math.LOG10E;
  sN.exports = Math.log10 || function (t) {
    return IZ(t) * zZ;
  };
});
var dN = v(function () {
  "use strict";

  var UZ = z(),
    Wy = J(),
    PZ = $t(),
    jZ = bl(),
    LZ = ql(),
    HZ = lN(),
    ky = k(),
    FZ = RangeError,
    cN = String,
    GZ = isFinite,
    KZ = Math.abs,
    VZ = Math.floor,
    zp = Math.pow,
    YZ = Math.round,
    Sn = Wy(1.1.toExponential),
    XZ = Wy(LZ),
    fN = Wy("".slice),
    QZ = zp(10, 308),
    pN = Sn(-69e-12, 4) === "-6.9000e-11" && Sn(1.255, 2) === "1.25e+0" && Sn(12345, 3) === "1.235e+4" && Sn(25, 0) === "3e+1",
    ZZ = function ZZ() {
      return ky(function () {
        Sn(1, 1 / 0);
      }) && ky(function () {
        Sn(1, -1 / 0);
      });
    },
    JZ = function JZ() {
      return !ky(function () {
        Sn(1 / 0, 1 / 0), Sn(NaN, 1 / 0);
      });
    },
    kZ = !pN || !ZZ() || !JZ();
  UZ({
    target: "Number",
    proto: !0,
    forced: kZ
  }, {
    toExponential: function toExponential(t) {
      var a = jZ(this);
      if (t === void 0) return Sn(a);
      var o = PZ(t);
      if (!GZ(a)) return String(a);
      if (o < 0 || o > 20) throw new FZ("Incorrect fraction digits");
      if (pN) return Sn(a, o);
      var s = "",
        l,
        f,
        d,
        m,
        g,
        y,
        x;
      return a < 0 && (s = "-", a = -a), a === 0 ? (f = 0, l = XZ("0", o + 1)) : (g = HZ(a), f = VZ(g), o - f >= 308 ? x = a * QZ * zp(10, o - f - 308) : x = a / zp(10, f - o), y = YZ(x), x - y >= .5 && (y += 1), y >= zp(10, o + 1) && (y /= 10, f += 1), l = cN(y)), o !== 0 && (l = fN(l, 0, 1) + "." + fN(l, 1)), f === 0 ? (d = "+", m = "0") : (d = f > 0 ? "+" : "-", m = cN(KZ(f))), l += "e" + d + m, s + l;
    }
  });
});
var xN = v(function () {
  "use strict";

  var WZ = z(),
    t0 = J(),
    $Z = $t(),
    eJ = bl(),
    tJ = ql(),
    mN = k(),
    rJ = RangeError,
    gN = String,
    yN = Math.floor,
    e0 = t0(tJ),
    vN = t0("".slice),
    _l = t0(1.1.toFixed),
    _yu = function yu(e, t, a) {
      return t === 0 ? a : t % 2 === 1 ? _yu(e, t - 1, a * e) : _yu(e * e, t / 2, a);
    },
    nJ = function nJ(e) {
      for (var t = 0, a = e; a >= 4096;) t += 12, a /= 4096;
      for (; a >= 2;) t += 1, a /= 2;
      return t;
    },
    gu = function gu(e, t, a) {
      for (var o = -1, s = a; ++o < 6;) s += t * e[o], e[o] = s % 1e7, s = yN(s / 1e7);
    },
    $y = function $y(e, t) {
      for (var a = 6, o = 0; --a >= 0;) o += e[a], e[a] = yN(o / t), o = o % t * 1e7;
    },
    hN = function hN(e) {
      for (var t = 6, a = ""; --t >= 0;) if (a !== "" || t === 0 || e[t] !== 0) {
        var o = gN(e[t]);
        a = a === "" ? o : a + e0("0", 7 - o.length) + o;
      }
      return a;
    },
    aJ = mN(function () {
      return _l(8e-5, 3) !== "0.000" || _l(.9, 0) !== "1" || _l(1.255, 2) !== "1.25" || _l(0xde0b6b3a7640080, 0) !== "1000000000000000128";
    }) || !mN(function () {
      _l({});
    });
  WZ({
    target: "Number",
    proto: !0,
    forced: aJ
  }, {
    toFixed: function toFixed(t) {
      var a = eJ(this),
        o = $Z(t),
        s = [0, 0, 0, 0, 0, 0],
        l = "",
        f = "0",
        d,
        m,
        g,
        y;
      if (o < 0 || o > 20) throw new rJ("Incorrect fraction digits");
      if (a !== a) return "NaN";
      if (a <= -1e21 || a >= 1e21) return gN(a);
      if (a < 0 && (l = "-", a = -a), a > 1e-21) if (d = nJ(a * _yu(2, 69, 1)) - 69, m = d < 0 ? a * _yu(2, -d, 1) : a / _yu(2, d, 1), m *= 4503599627370496, d = 52 - d, d > 0) {
        for (gu(s, 0, m), g = o; g >= 7;) gu(s, 1e7, 0), g -= 7;
        for (gu(s, _yu(10, g, 1), 0), g = d - 1; g >= 23;) $y(s, 1 << 23), g -= 23;
        $y(s, 1 << g), gu(s, 1, 1), $y(s, 2), f = hN(s);
      } else gu(s, 0, m), gu(s, 1 << -d, 0), f = hN(s) + e0("0", o);
      return o > 0 ? (y = f.length, f = l + (y <= o ? "0." + e0("0", o - y) + f : vN(f, 0, y - o) + "." + vN(f, y - o))) : f = l + f, f;
    }
  });
});
var EN = v(function () {
  "use strict";

  var iJ = z(),
    oJ = J(),
    bN = k(),
    SN = bl(),
    Up = oJ(1.1.toPrecision),
    uJ = bN(function () {
      return Up(1, void 0) !== "1";
    }) || !bN(function () {
      Up({});
    });
  iJ({
    target: "Number",
    proto: !0,
    forced: uJ
  }, {
    toPrecision: function toPrecision(t) {
      return t === void 0 ? Up(SN(this)) : Up(SN(this), t);
    }
  });
});
var qN = v(function (kbe, TN) {
  "use strict";

  BR();
  IR();
  PR();
  LR();
  HR();
  FR();
  GR();
  KR();
  kR();
  oN();
  dN();
  xN();
  EN();
  var sJ = pt();
  TN.exports = sJ.Number;
});
var AN = v(function (Wbe, _N) {
  "use strict";

  var lJ = qN();
  _N.exports = lJ;
});
var NN = v(function ($be, RN) {
  "use strict";

  var ON = Ue(),
    cJ = J(),
    fJ = Me(),
    pJ = k(),
    r0 = il(),
    dJ = Ug(),
    mJ = Ff(),
    vJ = Sr(),
    hJ = Xs(),
    xu = Object.assign,
    CN = Object.defineProperty,
    gJ = cJ([].concat);
  RN.exports = !xu || pJ(function () {
    if (ON && xu({
      b: 1
    }, xu(CN({}, "a", {
      enumerable: !0,
      get: function get() {
        CN(this, "b", {
          value: 3,
          enumerable: !1
        });
      }
    }), {
      b: 2
    })).b !== 1) return !0;
    var e = {},
      t = {},
      a = Symbol("assign detection"),
      o = "abcdefghijklmnopqrst";
    return e[a] = 7, o.split("").forEach(function (s) {
      t[s] = s;
    }), xu({}, e)[a] !== 7 || r0(xu({}, t)).join("") !== o;
  }) ? function (t, a) {
    for (var o = vJ(t), s = arguments.length, l = 1, f = dJ.f, d = mJ.f; s > l;) for (var m = hJ(arguments[l++]), g = f ? gJ(r0(m), f(m)) : r0(m), y = g.length, x = 0, b; y > x;) b = g[x++], (!ON || fJ(d, m, b)) && (o[b] = m[b]);
    return o;
  } : xu;
});
var MN = v(function () {
  "use strict";

  var yJ = z(),
    wN = NN();
  yJ({
    target: "Object",
    stat: !0,
    arity: 2,
    forced: Object.assign !== wN
  }, {
    assign: wN
  });
});
var BN = v(function (rSe, DN) {
  "use strict";

  MN();
  var xJ = pt();
  DN.exports = xJ.Object.assign;
});
var zN = v(function (nSe, IN) {
  "use strict";

  var bJ = BN();
  IN.exports = bJ;
});
var HN = v(function () {
  "use strict";

  var SJ = Ue(),
    EJ = Xa(),
    TJ = Oe(),
    qJ = $g(),
    _J = Sr(),
    AJ = Le(),
    UN = Object.getPrototypeOf,
    PN = Object.setPrototypeOf,
    jN = Object.prototype,
    LN = "__proto__";
  if (SJ && UN && PN && {}[LN] !== jN) try {
    EJ(jN, LN, {
      configurable: !0,
      get: function get() {
        return UN(_J(this));
      },
      set: function set(t) {
        var a = AJ(this);
        qJ(t) && TJ(a) && PN(a, t);
      }
    });
  } catch (_unused23) {}
});
var FN = v(function () {
  "use strict";

  HN();
});
var KN = v(function (sSe, GN) {
  "use strict";

  var OJ = FN();
  GN.exports = OJ;
});
var n0 = v(function (lSe, ZN) {
  "use strict";

  var YN = Ue(),
    CJ = k(),
    XN = J(),
    RJ = Yi(),
    NJ = il(),
    wJ = kn(),
    MJ = Ff().f,
    QN = XN(MJ),
    DJ = XN([].push),
    BJ = YN && CJ(function () {
      var e = Object.create(null);
      return e[2] = 2, !QN(e, 2);
    }),
    VN = function VN(e) {
      return function (t) {
        for (var a = wJ(t), o = NJ(a), s = BJ && RJ(a) === null, l = o.length, f = 0, d = [], m; l > f;) m = o[f++], (!YN || (s ? m in a : QN(a, m))) && DJ(d, e ? [m, a[m]] : a[m]);
        return d;
      };
    };
  ZN.exports = {
    entries: VN(!0),
    values: VN(!1)
  };
});
var JN = v(function () {
  "use strict";

  var IJ = z(),
    zJ = n0().entries;
  IJ({
    target: "Object",
    stat: !0
  }, {
    entries: function entries(t) {
      return zJ(t);
    }
  });
});
var WN = v(function (pSe, kN) {
  "use strict";

  JN();
  var UJ = pt();
  kN.exports = UJ.Object.entries;
});
var ew = v(function (dSe, $N) {
  "use strict";

  var PJ = WN();
  $N.exports = PJ;
});
var a0 = v(function (mSe, tw) {
  "use strict";

  tw.exports = Object.is || function (t, a) {
    return t === a ? t !== 0 || 1 / t === 1 / a : t !== t && a !== a;
  };
});
var rw = v(function () {
  "use strict";

  var jJ = z(),
    LJ = a0();
  jJ({
    target: "Object",
    stat: !0
  }, {
    is: LJ
  });
});
var aw = v(function (gSe, nw) {
  "use strict";

  rw();
  var HJ = pt();
  nw.exports = HJ.Object.is;
});
var ow = v(function (ySe, iw) {
  "use strict";

  var FJ = aw();
  iw.exports = FJ;
});
var uw = v(function () {
  "use strict";

  var GJ = z(),
    KJ = n0().values;
  GJ({
    target: "Object",
    stat: !0
  }, {
    values: function values(t) {
      return KJ(t);
    }
  });
});
var lw = v(function (SSe, sw) {
  "use strict";

  uw();
  var VJ = pt();
  sw.exports = VJ.Object.values;
});
var fw = v(function (ESe, cw) {
  "use strict";

  var YJ = lw();
  cw.exports = YJ;
});
var i0 = v(function (TSe, vw) {
  "use strict";

  var mw = J(),
    XJ = Zr(),
    pw = Be(),
    QJ = ql(),
    ZJ = Le(),
    JJ = mw(QJ),
    kJ = mw("".slice),
    WJ = Math.ceil,
    dw = function dw(e) {
      return function (t, a, o) {
        var s = pw(ZJ(t)),
          l = XJ(a),
          f = s.length;
        if (l <= f) return s;
        var d = o === void 0 ? " " : pw(o),
          m,
          g;
        return d === "" ? s : (m = l - f, g = JJ(d, WJ(m / d.length)), g.length > m && (g = kJ(g, 0, m)), e ? s + g : g + s);
      };
    };
  vw.exports = {
    start: dw(!1),
    end: dw(!0)
  };
});
var o0 = v(function (qSe, hw) {
  "use strict";

  var $J = Gi();
  hw.exports = /Version\/10(?:\.\d+){1,2}(?: [\w./]+)?(?: Mobile\/\w+)? Safari\//.test($J);
});
var u0 = v(function () {
  "use strict";

  var ek = z(),
    tk = i0().end,
    rk = o0();
  ek({
    target: "String",
    proto: !0,
    forced: rk
  }, {
    padEnd: function padEnd(t) {
      return tk(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
});
var yw = v(function (OSe, gw) {
  "use strict";

  u0();
  var nk = er();
  gw.exports = nk("String", "padEnd");
});
var bw = v(function (CSe, xw) {
  "use strict";

  var ak = yw();
  xw.exports = ak;
});
var s0 = v(function () {
  "use strict";

  var ik = z(),
    ok = i0().start,
    uk = o0();
  ik({
    target: "String",
    proto: !0,
    forced: uk
  }, {
    padStart: function padStart(t) {
      return ok(this, t, arguments.length > 1 ? arguments[1] : void 0);
    }
  });
});
var Ew = v(function (wSe, Sw) {
  "use strict";

  s0();
  var sk = er();
  Sw.exports = sk("String", "padStart");
});
var qw = v(function (MSe, Tw) {
  "use strict";

  var lk = Ew();
  Tw.exports = lk;
});
var l0 = v(function () {
  "use strict";

  var ck = z(),
    fk = J(),
    pk = Le(),
    dk = $t(),
    mk = Be(),
    vk = k(),
    hk = fk("".charAt),
    gk = vk(function () {
      return "𠮷".at(-2) !== "\uD842";
    });
  ck({
    target: "String",
    proto: !0,
    forced: gk
  }, {
    at: function at(t) {
      var a = mk(pk(this)),
        o = a.length,
        s = dk(t),
        l = s >= 0 ? s : o + s;
      return l < 0 || l >= o ? void 0 : hk(a, l);
    }
  });
});
var Aw = v(function (ISe, _w) {
  "use strict";

  l0();
  var yk = er();
  _w.exports = yk("String", "at");
});
var Cw = v(function (zSe, Ow) {
  "use strict";

  var xk = Aw();
  Ow.exports = xk;
});
var c0 = v(function (USe, Rw) {
  "use strict";

  var bk = Fe();
  Rw.exports = function () {
    var e = bk(this),
      t = "";
    return e.hasIndices && (t += "d"), e.global && (t += "g"), e.ignoreCase && (t += "i"), e.multiline && (t += "m"), e.dotAll && (t += "s"), e.unicode && (t += "u"), e.unicodeSets && (t += "v"), e.sticky && (t += "y"), t;
  };
});
var m0 = v(function (PSe, Nw) {
  "use strict";

  var f0 = k(),
    Sk = ie(),
    p0 = Sk.RegExp,
    d0 = f0(function () {
      var e = p0("a", "y");
      return e.lastIndex = 2, e.exec("abcd") !== null;
    }),
    Ek = d0 || f0(function () {
      return !p0("a", "y").sticky;
    }),
    Tk = d0 || f0(function () {
      var e = p0("^r", "gy");
      return e.lastIndex = 2, e.exec("str") !== null;
    });
  Nw.exports = {
    BROKEN_CARET: Tk,
    MISSED_STICKY: Ek,
    UNSUPPORTED_Y: d0
  };
});
var Mw = v(function (jSe, ww) {
  "use strict";

  var qk = k(),
    _k = ie(),
    Ak = _k.RegExp;
  ww.exports = qk(function () {
    var e = Ak(".", "s");
    return !(e.dotAll && e.test("\n") && e.flags === "s");
  });
});
var Bw = v(function (LSe, Dw) {
  "use strict";

  var Ok = k(),
    Ck = ie(),
    Rk = Ck.RegExp;
  Dw.exports = Ok(function () {
    var e = Rk("(?<a>b)", "g");
    return e.exec("b").groups.a !== "b" || "b".replace(e, "$<a>c") !== "bc";
  });
});
var Lp = v(function (HSe, Pw) {
  "use strict";

  var bu = Me(),
    jp = J(),
    Nk = Be(),
    wk = c0(),
    Mk = m0(),
    Dk = Xf(),
    Bk = Ya(),
    Ik = Er().get,
    zk = Mw(),
    Uk = Bw(),
    Pk = Dk("native-string-replace", String.prototype.replace),
    Pp = RegExp.prototype.exec,
    _v2 = Pp,
    jk = jp("".charAt),
    Lk = jp("".indexOf),
    Hk = jp("".replace),
    Iw = jp("".slice),
    h0 = function () {
      var e = /a/,
        t = /b*/g;
      return bu(Pp, e, "a"), bu(Pp, t, "a"), e.lastIndex !== 0 || t.lastIndex !== 0;
    }(),
    Uw = Mk.BROKEN_CARET,
    g0 = /()??/.exec("")[1] !== void 0,
    Fk = h0 || g0 || Uw || zk || Uk,
    zw = function zw(e, t) {
      for (var a = e.groups = Bk(null), o = 0; o < t.length; o++) {
        var s = t[o];
        a[s[0]] = e[s[1]];
      }
    };
  Fk && (_v2 = function v0(t) {
    var a = this,
      o = Ik(a),
      s = Nk(t),
      l = o.raw,
      f,
      d,
      m;
    if (l) return l.lastIndex = a.lastIndex, f = bu(_v2, l, s), a.lastIndex = l.lastIndex, f && o.groups && zw(f, o.groups), f;
    var g = o.groups,
      y = Uw && a.sticky,
      x = bu(wk, a),
      b = a.source,
      S = 0,
      O = s;
    if (y) {
      x = Hk(x, "y", ""), Lk(x, "g") === -1 && (x += "g"), O = Iw(s, a.lastIndex);
      var C = a.lastIndex > 0 && jk(s, a.lastIndex - 1);
      a.lastIndex > 0 && (!a.multiline || a.multiline && C !== "\n" && C !== "\r" && C !== "\u2028" && C !== "\u2029") && (b = "(?: (?:" + b + "))", O = " " + O, S++), d = new RegExp("^(?:" + b + ")", x);
    }
    g0 && (d = new RegExp("^" + b + "$(?!\\s)", x)), h0 && (m = a.lastIndex);
    var _ = bu(Pp, y ? d : a, O);
    return y ? _ ? (_.input = s, _[0] = Iw(_[0], S), _.index = a.lastIndex, a.lastIndex += _[0].length) : a.lastIndex = 0 : h0 && _ && (a.lastIndex = a.global ? _.index + _[0].length : m), g0 && _ && _.length > 1 && bu(Pk, _[0], d, function () {
      for (var T = 1; T < arguments.length - 2; T++) arguments[T] === void 0 && (_[T] = void 0);
    }), _ && g && zw(_, g), _;
  });
  Pw.exports = _v2;
});
var y0 = v(function () {
  "use strict";

  var Gk = z(),
    jw = Lp();
  Gk({
    target: "RegExp",
    proto: !0,
    forced: /./.exec !== jw
  }, {
    exec: jw
  });
});
var Fw = v(function () {
  "use strict";

  var Kk = z(),
    Vk = J(),
    Yk = $s(),
    Xk = RangeError,
    Lw = String.fromCharCode,
    Hw = String.fromCodePoint,
    Qk = Vk([].join),
    Zk = !!Hw && Hw.length !== 1;
  Kk({
    target: "String",
    stat: !0,
    arity: 1,
    forced: Zk
  }, {
    fromCodePoint: function fromCodePoint(t) {
      for (var a = [], o = arguments.length, s = 0, l; o > s;) {
        if (l = +arguments[s], Yk(l, 1114111) !== l) throw new Xk(l + " is not a valid code point");
        a[s++] = l < 65536 ? Lw(l) : Lw(((l -= 65536) >> 10) + 55296, l % 1024 + 56320);
      }
      return Qk(a, "");
    }
  });
});
var Yw = v(function () {
  "use strict";

  var Jk = z(),
    Vw = J(),
    kk = kn(),
    Wk = Sr(),
    Gw = Be(),
    $k = yn(),
    Kw = Vw([].push),
    eW = Vw([].join);
  Jk({
    target: "String",
    stat: !0
  }, {
    raw: function raw(t) {
      var a = kk(Wk(t).raw),
        o = $k(a);
      if (!o) return "";
      for (var s = arguments.length, l = [], f = 0;;) {
        if (Kw(l, Gw(a[f++])), f === o) return eW(l, "");
        f < s && Kw(l, Gw(arguments[f]));
      }
    }
  });
});
var Xw = v(function () {
  "use strict";

  var tW = z(),
    rW = Op().codeAt;
  tW({
    target: "String",
    proto: !0
  }, {
    codePointAt: function codePointAt(t) {
      return rW(this, t);
    }
  });
});
var Hp = v(function (JSe, Qw) {
  "use strict";

  var nW = Oe(),
    aW = br(),
    iW = He(),
    oW = iW("match");
  Qw.exports = function (e) {
    var t;
    return nW(e) && ((t = e[oW]) !== void 0 ? !!t : aW(e) === "RegExp");
  };
});
var Fp = v(function (kSe, Zw) {
  "use strict";

  var uW = Hp(),
    sW = TypeError;
  Zw.exports = function (e) {
    if (uW(e)) throw new sW("The method doesn't accept regular expressions");
    return e;
  };
});
var Gp = v(function (WSe, Jw) {
  "use strict";

  var lW = He(),
    cW = lW("match");
  Jw.exports = function (e) {
    var t = /./;
    try {
      "/./"[e](t);
    } catch (_unused24) {
      try {
        return t[cW] = !1, "/./"[e](t);
      } catch (_unused25) {}
    }
    return !1;
  };
});
var $w = v(function () {
  "use strict";

  var fW = z(),
    pW = uu(),
    dW = ou().f,
    mW = Zr(),
    kw = Be(),
    vW = Fp(),
    hW = Le(),
    gW = Gp(),
    yW = Je(),
    xW = pW("".slice),
    bW = Math.min,
    Ww = gW("endsWith"),
    SW = !yW && !Ww && !!function () {
      var e = dW(String.prototype, "endsWith");
      return e && !e.writable;
    }();
  fW({
    target: "String",
    proto: !0,
    forced: !SW && !Ww
  }, {
    endsWith: function endsWith(t) {
      var a = kw(hW(this));
      vW(t);
      var o = kw(t),
        s = arguments.length > 1 ? arguments[1] : void 0,
        l = a.length,
        f = s === void 0 ? l : bW(mW(s), l);
      return xW(a, f - o.length, f) === o;
    }
  });
});
var tM = v(function () {
  "use strict";

  var EW = z(),
    TW = J(),
    qW = Fp(),
    _W = Le(),
    eM = Be(),
    AW = Gp(),
    OW = TW("".indexOf);
  EW({
    target: "String",
    proto: !0,
    forced: !AW("includes")
  }, {
    includes: function includes(t) {
      return !!~OW(eM(_W(this)), eM(qW(t)), arguments.length > 1 ? arguments[1] : void 0);
    }
  });
});
var nM = v(function () {
  "use strict";

  var CW = z(),
    RW = J(),
    NW = Le(),
    wW = Be(),
    rM = RW("".charCodeAt);
  CW({
    target: "String",
    proto: !0
  }, {
    isWellFormed: function isWellFormed() {
      for (var t = wW(NW(this)), a = t.length, o = 0; o < a; o++) {
        var s = rM(t, o);
        if ((s & 63488) === 55296 && (s >= 56320 || ++o >= a || (rM(t, o) & 64512) !== 56320)) return !1;
      }
      return !0;
    }
  });
});
var Al = v(function (iEe, sM) {
  "use strict";

  y0();
  var aM = Me(),
    iM = Gt(),
    MW = Lp(),
    oM = k(),
    uM = He(),
    DW = Mr(),
    BW = uM("species"),
    x0 = RegExp.prototype;
  sM.exports = function (e, t, a, o) {
    var s = uM(e),
      l = !oM(function () {
        var g = {};
        return g[s] = function () {
          return 7;
        }, ""[e](g) !== 7;
      }),
      f = l && !oM(function () {
        var g = !1,
          y = /a/;
        if (e === "split") {
          var x = {};
          x[BW] = function () {
            return y;
          }, y = {
            constructor: x,
            flags: ""
          }, y[s] = /./[s];
        }
        return y.exec = function () {
          return g = !0, null;
        }, y[s](""), !g;
      });
    if (!l || !f || a) {
      var d = /./[s],
        m = t(s, ""[e], function (g, y, x, b, S) {
          var O = y.exec;
          return O === MW || O === x0.exec ? l && !S ? {
            done: !0,
            value: aM(d, y, x, b)
          } : {
            done: !0,
            value: aM(g, x, y, b)
          } : {
            done: !1
          };
        });
      iM(String.prototype, e, m[0]), iM(x0, s, m[1]);
    }
    o && DW(x0[s], "sham", !0);
  };
});
var Ol = v(function (oEe, lM) {
  "use strict";

  var IW = Op().charAt;
  lM.exports = function (e, t, a) {
    return t + (a && IW(e, t).length || 1);
  };
});
var pM = v(function (uEe, fM) {
  "use strict";

  var zW = ie(),
    UW = k(),
    cM = zW.RegExp,
    PW = !UW(function () {
      var e = !0;
      try {
        cM(".", "d");
      } catch (_unused26) {
        e = !1;
      }
      var t = {},
        a = "",
        o = e ? "dgimsy" : "gimsy",
        s = function s(m, g) {
          Object.defineProperty(t, m, {
            get: function get() {
              return a += g, !0;
            }
          });
        },
        l = {
          dotAll: "s",
          global: "g",
          ignoreCase: "i",
          multiline: "m",
          sticky: "y"
        };
      e && (l.hasIndices = "d");
      for (var f in l) s(f, l[f]);
      var d = Object.getOwnPropertyDescriptor(cM.prototype, "flags").get.call(t);
      return d !== o || a !== o;
    });
  fM.exports = {
    correct: PW
  };
});
var Ji = v(function (sEe, mM) {
  "use strict";

  var jW = Me(),
    LW = ft(),
    HW = Ga(),
    dM = pM(),
    FW = c0(),
    GW = RegExp.prototype;
  mM.exports = dM.correct ? function (e) {
    return e.flags;
  } : function (e) {
    return !dM.correct && HW(GW, e) && !LW(e, "flags") ? jW(FW, e) : e.flags;
  };
});
var Su = v(function (lEe, hM) {
  "use strict";

  var vM = Me(),
    KW = Fe(),
    VW = Ne(),
    YW = br(),
    XW = Lp(),
    QW = TypeError;
  hM.exports = function (e, t) {
    var a = e.exec;
    if (VW(a)) {
      var o = vM(a, e, t);
      return o !== null && KW(o), o;
    }
    if (YW(e) === "RegExp") return vM(XW, e, t);
    throw new QW("RegExp#exec called on incompatible receiver");
  };
});
var yM = v(function () {
  "use strict";

  var ZW = Me(),
    JW = J(),
    kW = Al(),
    WW = Fe(),
    $W = Oe(),
    e$ = Zr(),
    Kp = Be(),
    t$ = Le(),
    r$ = gn(),
    n$ = Ol(),
    a$ = Ji(),
    gM = Su(),
    b0 = JW("".indexOf);
  kW("match", function (e, t, a) {
    return [function (s) {
      var l = t$(this),
        f = $W(s) ? r$(s, e) : void 0;
      if (f) return ZW(f, s, l);
      var d = Kp(l);
      return new RegExp(s)[e](d);
    }, function (o) {
      var s = WW(this),
        l = Kp(o),
        f = a(t, s, l);
      if (f.done) return f.value;
      var d = Kp(a$(s));
      if (!~b0(d, "g")) return gM(s, l);
      var m = !!~b0(d, "u") || !!~b0(d, "v");
      s.lastIndex = 0;
      for (var g = [], y = 0, x; (x = gM(s, l)) !== null;) {
        var b = Kp(x[0]);
        g[y] = b, b === "" && (s.lastIndex = n$(l, e$(s.lastIndex), m)), y++;
      }
      return y === 0 ? null : g;
    }];
  });
});
var bM = v(function (pEe, xM) {
  "use strict";

  var i$ = al(),
    o$ = nu(),
    u$ = TypeError;
  xM.exports = function (e) {
    if (i$(e)) return e;
    throw new u$(o$(e) + " is not a constructor");
  };
});
var Cl = v(function (dEe, EM) {
  "use strict";

  var SM = Fe(),
    s$ = bM(),
    l$ = Jn(),
    c$ = He(),
    f$ = c$("species");
  EM.exports = function (e, t) {
    var a = SM(e).constructor,
      o;
    return a === void 0 || l$(o = SM(a)[f$]) ? t : s$(o);
  };
});
var MM = v(function () {
  "use strict";

  var p$ = z(),
    TM = Me(),
    AM = uu(),
    d$ = Py(),
    Vp = xl(),
    qM = Le(),
    OM = Zr(),
    Rl = Be(),
    m$ = Fe(),
    v$ = Oe(),
    h$ = br(),
    g$ = Hp(),
    CM = Ji(),
    y$ = gn(),
    x$ = Gt(),
    b$ = k(),
    S$ = He(),
    E$ = Cl(),
    T$ = Ol(),
    q$ = Su(),
    RM = Er(),
    E0 = Je(),
    Xp = S$("matchAll"),
    NM = "RegExp String",
    wM = NM + " Iterator",
    _$ = RM.set,
    A$ = RM.getterFor(wM),
    _M = RegExp.prototype,
    O$ = TypeError,
    Yp = AM("".indexOf),
    Qp = AM("".matchAll),
    S0 = !!Qp && !b$(function () {
      Qp("a", /./);
    }),
    C$ = d$(function (t, a, o, s) {
      _$(this, {
        type: wM,
        regexp: t,
        string: a,
        global: o,
        unicode: s,
        done: !1
      });
    }, NM, function () {
      var t = A$(this);
      if (t.done) return Vp(void 0, !0);
      var a = t.regexp,
        o = t.string,
        s = q$(a, o);
      return s === null ? (t.done = !0, Vp(void 0, !0)) : t.global ? (Rl(s[0]) === "" && (a.lastIndex = T$(o, OM(a.lastIndex), t.unicode)), Vp(s, !1)) : (t.done = !0, Vp(s, !1));
    }),
    T0 = function T0(e) {
      var t = m$(this),
        a = Rl(e),
        o = E$(t, RegExp),
        s = Rl(CM(t)),
        l = new o(o === RegExp ? t.source : t, s),
        f = !!~Yp(s, "g"),
        d = !!~Yp(s, "u") || !!~Yp(s, "v");
      return l.lastIndex = OM(t.lastIndex), new C$(l, a, f, d);
    };
  p$({
    target: "String",
    proto: !0,
    forced: S0
  }, {
    matchAll: function matchAll(t) {
      var a = qM(this),
        o,
        s,
        l,
        f;
      if (v$(t)) {
        if (g$(t) && (o = Rl(qM(CM(t))), !~Yp(o, "g"))) throw new O$("`.matchAll` does not allow non-global regexes");
        if (S0) return Qp(a, t);
        if (l = y$(t, Xp), l === void 0 && E0 && h$(t) === "RegExp" && (l = T0), l) return TM(l, t, a);
      } else if (S0) return Qp(a, t);
      return s = Rl(a), f = new RegExp(t, "g"), E0 ? TM(T0, f, s) : f[Xp](s);
    }
  });
  E0 || Xp in _M || x$(_M, Xp, T0);
});
var DM = v(function () {
  "use strict";

  var R$ = z(),
    N$ = ql();
  R$({
    target: "String",
    proto: !0
  }, {
    repeat: N$
  });
});
var Zp = v(function (yEe, UM) {
  "use strict";

  var w$ = Ys(),
    zM = Function.prototype,
    BM = zM.apply,
    IM = zM.call;
  UM.exports = (typeof Reflect === "undefined" ? "undefined" : _typeof(Reflect)) == "object" && Reflect.apply || (w$ ? IM.bind(BM) : function () {
    return IM.apply(BM, arguments);
  });
});
var O0 = v(function (xEe, PM) {
  "use strict";

  var A0 = J(),
    M$ = Sr(),
    D$ = Math.floor,
    q0 = A0("".charAt),
    B$ = A0("".replace),
    _0 = A0("".slice),
    I$ = /\$([$&'`]|\d{1,2}|<[^>]*>)/g,
    z$ = /\$([$&'`]|\d{1,2})/g;
  PM.exports = function (e, t, a, o, s, l) {
    var f = a + e.length,
      d = o.length,
      m = z$;
    return s !== void 0 && (s = M$(s), m = I$), B$(l, m, function (g, y) {
      var x;
      switch (q0(y, 0)) {
        case "$":
          return "$";
        case "&":
          return e;
        case "`":
          return _0(t, 0, a);
        case "'":
          return _0(t, f);
        case "<":
          x = s[_0(y, 1, -1)];
          break;
        default:
          var b = +y;
          if (b === 0) return g;
          if (b > d) {
            var S = D$(b / 10);
            return S === 0 ? g : S <= d ? o[S - 1] === void 0 ? q0(y, 1) : o[S - 1] + q0(y, 1) : g;
          }
          x = o[b - 1];
      }
      return x === void 0 ? "" : x;
    });
  };
});
var FM = v(function () {
  "use strict";

  var U$ = Zp(),
    jM = Me(),
    Jp = J(),
    P$ = Al(),
    j$ = k(),
    L$ = Fe(),
    H$ = Ne(),
    F$ = Oe(),
    G$ = $t(),
    K$ = Zr(),
    ki = Be(),
    V$ = Le(),
    Y$ = Ol(),
    X$ = gn(),
    Q$ = O0(),
    Z$ = Ji(),
    J$ = Su(),
    k$ = He(),
    R0 = k$("replace"),
    W$ = Math.max,
    $$ = Math.min,
    eee = Jp([].concat),
    C0 = Jp([].push),
    Eu = Jp("".indexOf),
    LM = Jp("".slice),
    tee = function tee(e) {
      return e === void 0 ? e : String(e);
    },
    ree = function () {
      return "a".replace(/./, "$0") === "$0";
    }(),
    HM = function () {
      return /./[R0] ? /./[R0]("a", "$0") === "" : !1;
    }(),
    nee = !j$(function () {
      var e = /./;
      return e.exec = function () {
        var t = [];
        return t.groups = {
          a: "7"
        }, t;
      }, "".replace(e, "$<a>") !== "7";
    });
  P$("replace", function (e, t, a) {
    var o = HM ? "$" : "$0";
    return [function (l, f) {
      var d = V$(this),
        m = F$(l) ? X$(l, R0) : void 0;
      return m ? jM(m, l, d, f) : jM(t, ki(d), l, f);
    }, function (s, l) {
      var f = L$(this),
        d = ki(s),
        m = H$(l);
      m || (l = ki(l));
      var g = ki(Z$(f));
      if (typeof l == "string" && !~Eu(l, o) && !~Eu(l, "$<") && !~Eu(g, "y")) {
        var y = a(t, f, d, l);
        if (y.done) return y.value;
      }
      var x = !!~Eu(g, "g"),
        b;
      x && (b = !!~Eu(g, "u") || !!~Eu(g, "v"), f.lastIndex = 0);
      for (var S = [], O; O = J$(f, d), !(O === null || (C0(S, O), !x));) {
        var C = ki(O[0]);
        C === "" && (f.lastIndex = Y$(d, K$(f.lastIndex), b));
      }
      for (var _ = "", T = 0, q = 0; q < S.length; q++) {
        O = S[q];
        for (var M = ki(O[0]), B = W$($$(G$(O.index), d.length), 0), G = [], V, te = 1; te < O.length; te++) C0(G, tee(O[te]));
        var oe = O.groups;
        if (m) {
          var Q = eee([M], G, B, d);
          oe !== void 0 && C0(Q, oe), V = ki(U$(l, void 0, Q));
        } else V = Q$(M, d, B, G, oe, l);
        B >= T && (_ += LM(d, T, B) + V, T = B + M.length);
      }
      return _ + LM(d, T);
    }];
  }, !nee || !ree || HM);
});
var VM = v(function () {
  "use strict";

  var aee = z(),
    iee = Me(),
    w0 = J(),
    GM = Le(),
    oee = Ne(),
    uee = Oe(),
    see = Hp(),
    Tu = Be(),
    lee = gn(),
    cee = Ji(),
    fee = O0(),
    pee = He(),
    dee = Je(),
    mee = pee("replace"),
    vee = TypeError,
    N0 = w0("".indexOf),
    hee = w0("".replace),
    KM = w0("".slice),
    gee = Math.max;
  aee({
    target: "String",
    proto: !0
  }, {
    replaceAll: function replaceAll(t, a) {
      var o = GM(this),
        s,
        l,
        f,
        d,
        m,
        g,
        y,
        x,
        b,
        S,
        O = 0,
        C = "";
      if (uee(t)) {
        if (s = see(t), s && (l = Tu(GM(cee(t))), !~N0(l, "g"))) throw new vee("`.replaceAll` does not allow non-global regexes");
        if (f = lee(t, mee), f) return iee(f, t, o, a);
        if (dee && s) return hee(Tu(o), t, a);
      }
      for (d = Tu(o), m = Tu(t), g = oee(a), g || (a = Tu(a)), y = m.length, x = gee(1, y), b = N0(d, m); b !== -1;) S = g ? Tu(a(m, b, d)) : fee(m, d, b, [], void 0, a), C += KM(d, O, b) + S, O = b + y, b = b + x > d.length ? -1 : N0(d, m, b + x);
      return O < d.length && (C += KM(d, O)), C;
    }
  });
});
var QM = v(function () {
  "use strict";

  var yee = Me(),
    xee = Al(),
    bee = Fe(),
    See = Oe(),
    Eee = Le(),
    YM = a0(),
    XM = Be(),
    Tee = gn(),
    qee = Su();
  xee("search", function (e, t, a) {
    return [function (s) {
      var l = Eee(this),
        f = See(s) ? Tee(s, e) : void 0;
      if (f) return yee(f, s, l);
      var d = XM(l);
      return new RegExp(s)[e](d);
    }, function (o) {
      var s = bee(this),
        l = XM(o),
        f = a(t, s, l);
      if (f.done) return f.value;
      var d = s.lastIndex;
      YM(d, 0) || (s.lastIndex = 0);
      var m = qee(s, l);
      return YM(s.lastIndex, d) || (s.lastIndex = d), m === null ? -1 : m.index;
    }];
  });
});
var kM = v(function () {
  "use strict";

  var M0 = Me(),
    z0 = J(),
    _ee = Al(),
    Aee = Fe(),
    Oee = Oe(),
    Cee = Le(),
    Ree = Cl(),
    Nee = Ol(),
    wee = Zr(),
    D0 = Be(),
    Mee = gn(),
    Dee = Ji(),
    ZM = Su(),
    Bee = m0(),
    Iee = k(),
    qu = Bee.UNSUPPORTED_Y,
    zee = 4294967295,
    Uee = Math.min,
    B0 = z0([].push),
    I0 = z0("".slice),
    kp = z0("".indexOf),
    Pee = !Iee(function () {
      var e = /(?:)/,
        t = e.exec;
      e.exec = function () {
        return t.apply(this, arguments);
      };
      var a = "ab".split(e);
      return a.length !== 2 || a[0] !== "a" || a[1] !== "b";
    }),
    JM = "abbc".split(/(b)*/)[1] === "c" || "test".split(/(?:)/, -1).length !== 4 || "ab".split(/(?:ab)*/).length !== 2 || ".".split(/(.?)(.?)/).length !== 4 || ".".split(/()()/).length > 1 || "".split(/.?/).length;
  _ee("split", function (e, t, a) {
    var o = "0".split(void 0, 0).length ? function (s, l) {
      return s === void 0 && l === 0 ? [] : M0(t, this, s, l);
    } : t;
    return [function (l, f) {
      var d = Cee(this),
        m = Oee(l) ? Mee(l, e) : void 0;
      return m ? M0(m, l, d, f) : M0(o, D0(d), l, f);
    }, function (s, l) {
      var f = Aee(this),
        d = D0(s);
      if (!JM) {
        var m = a(o, f, d, l, o !== t);
        if (m.done) return m.value;
      }
      var g = Ree(f, RegExp),
        y = D0(Dee(f)),
        x = !!~kp(y, "u") || !!~kp(y, "v");
      qu ? ~kp(y, "g") || (y += "g") : ~kp(y, "y") || (y += "y");
      var b = new g(qu ? "^(?:" + f.source + ")" : f, y),
        S = l === void 0 ? zee : l >>> 0;
      if (S === 0) return [];
      if (d.length === 0) return ZM(b, d) === null ? [d] : [];
      for (var O = 0, C = 0, _ = []; C < d.length;) {
        b.lastIndex = qu ? 0 : C;
        var T = ZM(b, qu ? I0(d, C) : d),
          q;
        if (T === null || (q = Uee(wee(b.lastIndex + (qu ? C : 0)), d.length)) === O) C = Nee(d, C, x);else {
          if (B0(_, I0(d, O, C)), _.length === S) return _;
          for (var M = 1; M <= T.length - 1; M++) if (B0(_, T[M]), _.length === S) return _;
          C = O = q;
        }
      }
      return B0(_, I0(d, O)), _;
    }];
  }, JM || !Pee, qu);
});
var eD = v(function () {
  "use strict";

  var jee = z(),
    Lee = uu(),
    Hee = ou().f,
    Fee = Zr(),
    WM = Be(),
    Gee = Fp(),
    Kee = Le(),
    Vee = Gp(),
    Yee = Je(),
    Xee = Lee("".slice),
    Qee = Math.min,
    $M = Vee("startsWith"),
    Zee = !Yee && !$M && !!function () {
      var e = Hee(String.prototype, "startsWith");
      return e && !e.writable;
    }();
  jee({
    target: "String",
    proto: !0,
    forced: !Zee && !$M
  }, {
    startsWith: function startsWith(t) {
      var a = WM(Kee(this));
      Gee(t);
      var o = WM(t),
        s = Fee(Qee(arguments.length > 1 ? arguments[1] : void 0, a.length));
      return Xee(a, s, s + o.length) === o;
    }
  });
});
var nD = v(function () {
  "use strict";

  var Jee = z(),
    kee = J(),
    Wee = Le(),
    tD = $t(),
    $ee = Be(),
    ete = kee("".slice),
    tte = Math.max,
    rD = Math.min,
    rte = !"".substr || "ab".substr(-1) !== "b";
  Jee({
    target: "String",
    proto: !0,
    forced: rte
  }, {
    substr: function substr(t, a) {
      var o = $ee(Wee(this)),
        s = o.length,
        l = tD(t),
        f = l < 0 ? tte(s + l, 0) : rD(l, s),
        d = a === void 0 ? s : tD(a);
      if (d <= 0) return "";
      var m = rD(f + d, s);
      return f >= m ? "" : ete(o, f, m);
    }
  });
});
var uD = v(function () {
  "use strict";

  var nte = z(),
    oD = Me(),
    j0 = J(),
    ate = Le(),
    ite = Be(),
    ote = k(),
    ute = Array,
    U0 = j0("".charAt),
    aD = j0("".charCodeAt),
    ste = j0([].join),
    P0 = "".toWellFormed,
    lte = "�",
    iD = P0 && ote(function () {
      return oD(P0, 1) !== "1";
    });
  nte({
    target: "String",
    proto: !0,
    forced: iD
  }, {
    toWellFormed: function toWellFormed() {
      var t = ite(ate(this));
      if (iD) return oD(P0, t);
      for (var a = t.length, o = ute(a), s = 0; s < a; s++) {
        var l = aD(t, s);
        (l & 63488) !== 55296 ? o[s] = U0(t, s) : l >= 56320 || s + 1 >= a || (aD(t, s + 1) & 64512) !== 56320 ? o[s] = lte : (o[s] = U0(t, s), o[++s] = U0(t, s));
      }
      return ste(o, "");
    }
  });
});
var Wp = v(function (BEe, cD) {
  "use strict";

  var cte = Js().PROPER,
    fte = k(),
    sD = Sl(),
    lD = "​᠎";
  cD.exports = function (e) {
    return fte(function () {
      return !!sD[e]() || lD[e]() !== lD || cte && sD[e].name !== e;
    });
  };
});
var fD = v(function () {
  "use strict";

  var pte = z(),
    dte = Zi().trim,
    mte = Wp();
  pte({
    target: "String",
    proto: !0,
    forced: mte("trim")
  }, {
    trim: function trim() {
      return dte(this);
    }
  });
});
var L0 = v(function (UEe, pD) {
  "use strict";

  var vte = Zi().start,
    hte = Wp();
  pD.exports = hte("trimStart") ? function () {
    return vte(this);
  } : "".trimStart;
});
var mD = v(function () {
  "use strict";

  var gte = z(),
    dD = L0();
  gte({
    target: "String",
    proto: !0,
    name: "trimStart",
    forced: "".trimLeft !== dD
  }, {
    trimLeft: dD
  });
});
var hD = v(function () {
  "use strict";

  mD();
  var yte = z(),
    vD = L0();
  yte({
    target: "String",
    proto: !0,
    name: "trimStart",
    forced: "".trimStart !== vD
  }, {
    trimStart: vD
  });
});
var H0 = v(function (FEe, gD) {
  "use strict";

  var xte = Zi().end,
    bte = Wp();
  gD.exports = bte("trimEnd") ? function () {
    return xte(this);
  } : "".trimEnd;
});
var xD = v(function () {
  "use strict";

  var Ste = z(),
    yD = H0();
  Ste({
    target: "String",
    proto: !0,
    name: "trimEnd",
    forced: "".trimRight !== yD
  }, {
    trimRight: yD
  });
});
var SD = v(function () {
  "use strict";

  xD();
  var Ete = z(),
    bD = H0();
  Ete({
    target: "String",
    proto: !0,
    name: "trimEnd",
    forced: "".trimEnd !== bD
  }, {
    trimEnd: bD
  });
});
var rr = v(function (XEe, TD) {
  "use strict";

  var Tte = J(),
    qte = Le(),
    ED = Be(),
    _te = /"/g,
    Ate = Tte("".replace);
  TD.exports = function (e, t, a, o) {
    var s = ED(qte(e)),
      l = "<" + t;
    return a !== "" && (l += " " + a + '="' + Ate(ED(o), _te, "&quot;") + '"'), l + ">" + s + "</" + t + ">";
  };
});
var nr = v(function (QEe, qD) {
  "use strict";

  var Ote = k();
  qD.exports = function (e) {
    return Ote(function () {
      var t = ""[e]('"');
      return t !== t.toLowerCase() || t.split('"').length > 3;
    });
  };
});
var _D = v(function () {
  "use strict";

  var Cte = z(),
    Rte = rr(),
    Nte = nr();
  Cte({
    target: "String",
    proto: !0,
    forced: Nte("anchor")
  }, {
    anchor: function anchor(t) {
      return Rte(this, "a", "name", t);
    }
  });
});
var AD = v(function () {
  "use strict";

  var wte = z(),
    Mte = rr(),
    Dte = nr();
  wte({
    target: "String",
    proto: !0,
    forced: Dte("big")
  }, {
    big: function big() {
      return Mte(this, "big", "", "");
    }
  });
});
var OD = v(function () {
  "use strict";

  var Bte = z(),
    Ite = rr(),
    zte = nr();
  Bte({
    target: "String",
    proto: !0,
    forced: zte("blink")
  }, {
    blink: function blink() {
      return Ite(this, "blink", "", "");
    }
  });
});
var CD = v(function () {
  "use strict";

  var Ute = z(),
    Pte = rr(),
    jte = nr();
  Ute({
    target: "String",
    proto: !0,
    forced: jte("bold")
  }, {
    bold: function bold() {
      return Pte(this, "b", "", "");
    }
  });
});
var RD = v(function () {
  "use strict";

  var Lte = z(),
    Hte = rr(),
    Fte = nr();
  Lte({
    target: "String",
    proto: !0,
    forced: Fte("fixed")
  }, {
    fixed: function fixed() {
      return Hte(this, "tt", "", "");
    }
  });
});
var ND = v(function () {
  "use strict";

  var Gte = z(),
    Kte = rr(),
    Vte = nr();
  Gte({
    target: "String",
    proto: !0,
    forced: Vte("fontcolor")
  }, {
    fontcolor: function fontcolor(t) {
      return Kte(this, "font", "color", t);
    }
  });
});
var wD = v(function () {
  "use strict";

  var Yte = z(),
    Xte = rr(),
    Qte = nr();
  Yte({
    target: "String",
    proto: !0,
    forced: Qte("fontsize")
  }, {
    fontsize: function fontsize(t) {
      return Xte(this, "font", "size", t);
    }
  });
});
var MD = v(function () {
  "use strict";

  var Zte = z(),
    Jte = rr(),
    kte = nr();
  Zte({
    target: "String",
    proto: !0,
    forced: kte("italics")
  }, {
    italics: function italics() {
      return Jte(this, "i", "", "");
    }
  });
});
var DD = v(function () {
  "use strict";

  var Wte = z(),
    $te = rr(),
    ere = nr();
  Wte({
    target: "String",
    proto: !0,
    forced: ere("link")
  }, {
    link: function link(t) {
      return $te(this, "a", "href", t);
    }
  });
});
var BD = v(function () {
  "use strict";

  var tre = z(),
    rre = rr(),
    nre = nr();
  tre({
    target: "String",
    proto: !0,
    forced: nre("small")
  }, {
    small: function small() {
      return rre(this, "small", "", "");
    }
  });
});
var ID = v(function () {
  "use strict";

  var are = z(),
    ire = rr(),
    ore = nr();
  are({
    target: "String",
    proto: !0,
    forced: ore("strike")
  }, {
    strike: function strike() {
      return ire(this, "strike", "", "");
    }
  });
});
var zD = v(function () {
  "use strict";

  var ure = z(),
    sre = rr(),
    lre = nr();
  ure({
    target: "String",
    proto: !0,
    forced: lre("sub")
  }, {
    sub: function sub() {
      return sre(this, "sub", "", "");
    }
  });
});
var UD = v(function () {
  "use strict";

  var cre = z(),
    fre = rr(),
    pre = nr();
  cre({
    target: "String",
    proto: !0,
    forced: pre("sup")
  }, {
    sup: function sup() {
      return fre(this, "sup", "", "");
    }
  });
});
var jD = v(function (S1e, PD) {
  "use strict";

  ra();
  y0();
  Fw();
  Yw();
  Xw();
  l0();
  $w();
  tM();
  nM();
  yM();
  MM();
  u0();
  s0();
  DM();
  FM();
  VM();
  QM();
  kM();
  eD();
  nD();
  uD();
  fD();
  hD();
  SD();
  mu();
  _D();
  AD();
  OD();
  CD();
  RD();
  ND();
  wD();
  MD();
  DD();
  BD();
  ID();
  zD();
  UD();
  var dre = pt();
  PD.exports = dre.String;
});
var HD = v(function (E1e, LD) {
  "use strict";

  var mre = jD();
  LD.exports = mre;
});
var Nl = v(function (T1e, FD) {
  "use strict";

  var vre = Be();
  FD.exports = function (e, t) {
    return e === void 0 ? arguments.length < 2 ? "" : t : vre(e);
  };
});
var F0 = v(function (q1e, KD) {
  "use strict";

  var hre = Ue(),
    gre = k(),
    yre = Fe(),
    GD = Nl(),
    $p = Error.prototype.toString,
    xre = gre(function () {
      if (hre) {
        var e = Object.create(Object.defineProperty({}, "name", {
          get: function get() {
            return this === e;
          }
        }));
        if ($p.call(e) !== "true") return !0;
      }
      return $p.call({
        message: 1,
        name: 2
      }) !== "2: 1" || $p.call({}) !== "Error";
    });
  KD.exports = xre ? function () {
    var t = yre(this),
      a = GD(t.name, "Error"),
      o = GD(t.message);
    return a ? o ? a + ": " + o : a : o;
  } : $p;
});
var XD = v(function () {
  "use strict";

  var bre = Gt(),
    VD = F0(),
    YD = Error.prototype;
  YD.toString !== VD && bre(YD, "toString", VD);
});
var ei = v(function (O1e, WD) {
  "use strict";

  var Sre = kn(),
    G0 = Wn(),
    QD = hl(),
    JD = Er(),
    Ere = Wt().f,
    Tre = Np(),
    ed = xl(),
    qre = Je(),
    _re = Ue(),
    kD = "Array Iterator",
    Are = JD.set,
    Ore = JD.getterFor(kD);
  WD.exports = Tre(Array, "Array", function (e, t) {
    Are(this, {
      type: kD,
      target: Sre(e),
      index: 0,
      kind: t
    });
  }, function () {
    var e = Ore(this),
      t = e.target,
      a = e.index++;
    if (!t || a >= t.length) return e.target = null, ed(void 0, !0);
    switch (e.kind) {
      case "keys":
        return ed(a, !1);
      case "values":
        return ed(t[a], !1);
    }
    return ed([a, t[a]], !1);
  }, "values");
  var ZD = QD.Arguments = QD.Array;
  G0("keys");
  G0("values");
  G0("entries");
  if (!qre && _re && ZD.name !== "values") try {
    Ere(ZD, "name", {
      value: "values"
    });
  } catch (_unused27) {}
});
var eB = v(function () {
  "use strict";

  var Cre = z(),
    Rre = Sr(),
    $D = il(),
    Nre = k(),
    wre = Nre(function () {
      $D(1);
    });
  Cre({
    target: "Object",
    stat: !0,
    forced: wre
  }, {
    keys: function keys(t) {
      return $D(Rre(t));
    }
  });
});
var aB = v(function (N1e, nB) {
  "use strict";

  var Mre = br(),
    Dre = kn(),
    tB = el().f,
    Bre = ll(),
    rB = (typeof window === "undefined" ? "undefined" : _typeof(window)) == "object" && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [],
    Ire = function Ire(e) {
      try {
        return tB(e);
      } catch (_unused28) {
        return Bre(rB);
      }
    };
  nB.exports.f = function (t) {
    return rB && Mre(t) === "Window" ? Ire(t) : tB(Dre(t));
  };
});
var oB = v(function (w1e, iB) {
  "use strict";

  var zre = k();
  iB.exports = zre(function () {
    if (typeof ArrayBuffer == "function") {
      var e = new ArrayBuffer(8);
      Object.isExtensible(e) && Object.defineProperty(e, "a", {
        value: 8
      });
    }
  });
});
var lB = v(function (M1e, sB) {
  "use strict";

  var Ure = k(),
    Pre = Oe(),
    jre = br(),
    uB = oB(),
    td = Object.isExtensible,
    Lre = Ure(function () {
      td(1);
    });
  sB.exports = Lre || uB ? function (t) {
    return !Pre(t) || uB && jre(t) === "ArrayBuffer" ? !1 : td ? td(t) : !0;
  } : td;
});
var K0 = v(function (D1e, cB) {
  "use strict";

  var Hre = k();
  cB.exports = !Hre(function () {
    return Object.isExtensible(Object.preventExtensions({}));
  });
});
var wl = v(function (B1e, dB) {
  "use strict";

  var Fre = z(),
    Gre = J(),
    Kre = ks(),
    Vre = Oe(),
    V0 = ft(),
    Yre = Wt().f,
    fB = el(),
    Xre = aB(),
    Y0 = lB(),
    Qre = au(),
    Zre = K0(),
    pB = !1,
    aa = Qre("meta"),
    Jre = 0,
    X0 = function X0(e) {
      Yre(e, aa, {
        value: {
          objectID: "O" + Jre++,
          weakData: {}
        }
      });
    },
    kre = function kre(e, t) {
      if (!Vre(e)) return _typeof(e) == "symbol" ? e : (typeof e == "string" ? "S" : "P") + e;
      if (!V0(e, aa)) {
        if (!Y0(e)) return "F";
        if (!t) return "E";
        X0(e);
      }
      return e[aa].objectID;
    },
    Wre = function Wre(e, t) {
      if (!V0(e, aa)) {
        if (!Y0(e)) return !0;
        if (!t) return !1;
        X0(e);
      }
      return e[aa].weakData;
    },
    $re = function $re(e) {
      return Zre && pB && Y0(e) && !V0(e, aa) && X0(e), e;
    },
    ene = function ene() {
      tne.enable = function () {}, pB = !0;
      var e = fB.f,
        t = Gre([].splice),
        a = {};
      a[aa] = 1, e(a).length && (fB.f = function (o) {
        for (var s = e(o), l = 0, f = s.length; l < f; l++) if (s[l] === aa) {
          t(s, l, 1);
          break;
        }
        return s;
      }, Fre({
        target: "Object",
        stat: !0,
        forced: !0
      }, {
        getOwnPropertyNames: Xre.f
      }));
    },
    tne = dB.exports = {
      enable: ene,
      fastKey: kre,
      getWeakData: Wre,
      onFreeze: $re
    };
  Kre[aa] = !0;
});
var Wr = v(function (I1e, gB) {
  "use strict";

  var rne = Ka(),
    nne = Me(),
    ane = Fe(),
    ine = nu(),
    one = Ly(),
    une = yn(),
    mB = Ga(),
    sne = Hy(),
    lne = wp(),
    vB = vu(),
    cne = TypeError,
    rd = function rd(e, t) {
      this.stopped = e, this.result = t;
    },
    hB = rd.prototype;
  gB.exports = function (e, t, a) {
    var o = a && a.that,
      s = !!(a && a.AS_ENTRIES),
      l = !!(a && a.IS_RECORD),
      f = !!(a && a.IS_ITERATOR),
      d = !!(a && a.INTERRUPTED),
      m = rne(t, o),
      g,
      y,
      x,
      b,
      S,
      O,
      C,
      _ = function _(M) {
        var B = g;
        return g = void 0, B && vB(B, "normal"), new rd(!0, M);
      },
      T = function T(M) {
        return s ? (ane(M), d ? m(M[0], M[1], _) : m(M[0], M[1])) : d ? m(M, _) : m(M);
      };
    if (l) g = e.iterator;else if (f) g = e;else {
      if (y = lne(e), !y) throw new cne(ine(e) + " is not iterable");
      if (one(y)) {
        for (x = 0, b = une(e); b > x; x++) if (S = T(e[x]), S && mB(hB, S)) return S;
        return new rd(!1);
      }
      g = sne(e, y);
    }
    for (O = l ? e.next : g.next; !(C = nne(O, g)).done;) {
      var q = C.value;
      try {
        S = T(q);
      } catch (M) {
        if (g) vB(g, "throw", M);else throw M;
      }
      if (_typeof(S) == "object" && S && mB(hB, S)) return S;
    }
    return new rd(!1);
  };
});
var Ml = v(function (z1e, xB) {
  "use strict";

  var fne = z(),
    pne = ie(),
    dne = J(),
    yB = rl(),
    mne = Gt(),
    vne = wl(),
    hne = Wr(),
    gne = Qa(),
    yne = Ne(),
    xne = Jn(),
    Q0 = Oe(),
    Z0 = k(),
    bne = Mp(),
    Sne = Za(),
    Ene = cl();
  xB.exports = function (e, t, a) {
    var o = e.indexOf("Map") !== -1,
      s = e.indexOf("Weak") !== -1,
      l = o ? "set" : "add",
      f = pne[e],
      d = f && f.prototype,
      m = f,
      g = {},
      y = function y(T) {
        var q = dne(d[T]);
        mne(d, T, T === "add" ? function (B) {
          return q(this, B === 0 ? 0 : B), this;
        } : T === "delete" ? function (M) {
          return s && !Q0(M) ? !1 : q(this, M === 0 ? 0 : M);
        } : T === "get" ? function (B) {
          return s && !Q0(B) ? void 0 : q(this, B === 0 ? 0 : B);
        } : T === "has" ? function (B) {
          return s && !Q0(B) ? !1 : q(this, B === 0 ? 0 : B);
        } : function (B, G) {
          return q(this, B === 0 ? 0 : B, G), this;
        });
      },
      x = yB(e, !yne(f) || !(s || d.forEach && !Z0(function () {
        new f().entries().next();
      })));
    if (x) m = a.getConstructor(t, e, o, l), vne.enable();else if (yB(e, !0)) {
      var b = new m(),
        S = b[l](s ? {} : -0, 1) !== b,
        O = Z0(function () {
          b.has(1);
        }),
        C = bne(function (T) {
          new f(T);
        }),
        _ = !s && Z0(function () {
          for (var T = new f(), q = 5; q--;) T[l](q, q);
          return !T.has(-0);
        });
      C || (m = t(function (T, q) {
        gne(T, d);
        var M = Ene(new f(), T, m);
        return xne(q) || hne(q, M[l], {
          that: M,
          AS_ENTRIES: o
        }), M;
      }), m.prototype = d, d.constructor = m), (O || _) && (y("delete"), y("has"), o && y("get")), (_ || S) && y(l), s && d.clear && delete d.clear;
    }
    return g[e] = m, fne({
      global: !0,
      constructor: !0,
      forced: m !== f
    }, g), Sne(m, e), s || a.setStrong(m, e, o), m;
  };
});
var k0 = v(function (U1e, _B) {
  "use strict";

  var bB = Ya(),
    Tne = Xa(),
    SB = ul(),
    qne = Ka(),
    _ne = Qa(),
    Ane = Jn(),
    One = Wr(),
    Cne = Np(),
    nd = xl(),
    Rne = gp(),
    Dl = Ue(),
    EB = wl().fastKey,
    qB = Er(),
    TB = qB.set,
    J0 = qB.getterFor;
  _B.exports = {
    getConstructor: function getConstructor(e, t, a, o) {
      var s = e(function (g, y) {
          _ne(g, l), TB(g, {
            type: t,
            index: bB(null),
            first: null,
            last: null,
            size: 0
          }), Dl || (g.size = 0), Ane(y) || One(y, g[o], {
            that: g,
            AS_ENTRIES: a
          });
        }),
        l = s.prototype,
        f = J0(t),
        d = function d(g, y, x) {
          var b = f(g),
            S = m(g, y),
            O,
            C;
          return S ? S.value = x : (b.last = S = {
            index: C = EB(y, !0),
            key: y,
            value: x,
            previous: O = b.last,
            next: null,
            removed: !1
          }, b.first || (b.first = S), O && (O.next = S), Dl ? b.size++ : g.size++, C !== "F" && (b.index[C] = S)), g;
        },
        m = function m(g, y) {
          var x = f(g),
            b = EB(y),
            S;
          if (b !== "F") return x.index[b];
          for (S = x.first; S; S = S.next) if (S.key === y) return S;
        };
      return SB(l, {
        clear: function clear() {
          for (var y = this, x = f(y), b = x.first; b;) b.removed = !0, b.previous && (b.previous = b.previous.next = null), b = b.next;
          x.first = x.last = null, x.index = bB(null), Dl ? x.size = 0 : y.size = 0;
        },
        delete: function _delete(g) {
          var y = this,
            x = f(y),
            b = m(y, g);
          if (b) {
            var S = b.next,
              O = b.previous;
            delete x.index[b.index], b.removed = !0, O && (O.next = S), S && (S.previous = O), x.first === b && (x.first = S), x.last === b && (x.last = O), Dl ? x.size-- : y.size--;
          }
          return !!b;
        },
        forEach: function forEach(y) {
          for (var x = f(this), b = qne(y, arguments.length > 1 ? arguments[1] : void 0), S; S = S ? S.next : x.first;) for (b(S.value, S.key, this); S && S.removed;) S = S.previous;
        },
        has: function has(y) {
          return !!m(this, y);
        }
      }), SB(l, a ? {
        get: function get(y) {
          var x = m(this, y);
          return x && x.value;
        },
        set: function set(y, x) {
          return d(this, y === 0 ? 0 : y, x);
        }
      } : {
        add: function add(y) {
          return d(this, y = y === 0 ? 0 : y, y);
        }
      }), Dl && Tne(l, "size", {
        configurable: !0,
        get: function get() {
          return f(this).size;
        }
      }), s;
    },
    setStrong: function setStrong(e, t, a) {
      var o = t + " Iterator",
        s = J0(t),
        l = J0(o);
      Cne(e, t, function (f, d) {
        TB(this, {
          type: o,
          target: f,
          state: s(f),
          kind: d,
          last: null
        });
      }, function () {
        for (var f = l(this), d = f.kind, m = f.last; m && m.removed;) m = m.previous;
        return !f.target || !(f.last = m = m ? m.next : f.state.first) ? (f.target = null, nd(void 0, !0)) : nd(d === "keys" ? m.key : d === "values" ? m.value : [m.key, m.value], !1);
      }, a ? "entries" : "values", !a, !0), Rne(t);
    }
  };
});
var AB = v(function () {
  "use strict";

  var Nne = Ml(),
    wne = k0();
  Nne("Map", function (e) {
    return function () {
      return e(this, arguments.length ? arguments[0] : void 0);
    };
  }, wne);
});
var W0 = v(function () {
  "use strict";

  AB();
});
var OB = v(function () {
  "use strict";

  var Mne = Ml(),
    Dne = k0();
  Mne("Set", function (e) {
    return function () {
      return e(this, arguments.length ? arguments[0] : void 0);
    };
  }, Dne);
});
var $0 = v(function () {
  "use strict";

  OB();
});
var ex = v(function (Y1e, CB) {
  "use strict";

  CB.exports = {
    IndexSizeError: {
      s: "INDEX_SIZE_ERR",
      c: 1,
      m: 1
    },
    DOMStringSizeError: {
      s: "DOMSTRING_SIZE_ERR",
      c: 2,
      m: 0
    },
    HierarchyRequestError: {
      s: "HIERARCHY_REQUEST_ERR",
      c: 3,
      m: 1
    },
    WrongDocumentError: {
      s: "WRONG_DOCUMENT_ERR",
      c: 4,
      m: 1
    },
    InvalidCharacterError: {
      s: "INVALID_CHARACTER_ERR",
      c: 5,
      m: 1
    },
    NoDataAllowedError: {
      s: "NO_DATA_ALLOWED_ERR",
      c: 6,
      m: 0
    },
    NoModificationAllowedError: {
      s: "NO_MODIFICATION_ALLOWED_ERR",
      c: 7,
      m: 1
    },
    NotFoundError: {
      s: "NOT_FOUND_ERR",
      c: 8,
      m: 1
    },
    NotSupportedError: {
      s: "NOT_SUPPORTED_ERR",
      c: 9,
      m: 1
    },
    InUseAttributeError: {
      s: "INUSE_ATTRIBUTE_ERR",
      c: 10,
      m: 1
    },
    InvalidStateError: {
      s: "INVALID_STATE_ERR",
      c: 11,
      m: 1
    },
    SyntaxError: {
      s: "SYNTAX_ERR",
      c: 12,
      m: 1
    },
    InvalidModificationError: {
      s: "INVALID_MODIFICATION_ERR",
      c: 13,
      m: 1
    },
    NamespaceError: {
      s: "NAMESPACE_ERR",
      c: 14,
      m: 1
    },
    InvalidAccessError: {
      s: "INVALID_ACCESS_ERR",
      c: 15,
      m: 1
    },
    ValidationError: {
      s: "VALIDATION_ERR",
      c: 16,
      m: 0
    },
    TypeMismatchError: {
      s: "TYPE_MISMATCH_ERR",
      c: 17,
      m: 1
    },
    SecurityError: {
      s: "SECURITY_ERR",
      c: 18,
      m: 1
    },
    NetworkError: {
      s: "NETWORK_ERR",
      c: 19,
      m: 1
    },
    AbortError: {
      s: "ABORT_ERR",
      c: 20,
      m: 1
    },
    URLMismatchError: {
      s: "URL_MISMATCH_ERR",
      c: 21,
      m: 1
    },
    QuotaExceededError: {
      s: "QUOTA_EXCEEDED_ERR",
      c: 22,
      m: 1
    },
    TimeoutError: {
      s: "TIMEOUT_ERR",
      c: 23,
      m: 1
    },
    InvalidNodeTypeError: {
      s: "INVALID_NODE_TYPE_ERR",
      c: 24,
      m: 1
    },
    DataCloneError: {
      s: "DATA_CLONE_ERR",
      c: 25,
      m: 1
    }
  };
});
var ad = v(function (X1e, wB) {
  "use strict";

  var Bne = J(),
    RB = Error,
    Ine = Bne("".replace),
    zne = function (e) {
      return String(new RB(e).stack);
    }("zxcasd"),
    NB = /\n\s*at [^:]*:[^\n]*/,
    Une = NB.test(zne);
  wB.exports = function (e, t) {
    if (Une && typeof e == "string" && !RB.prepareStackTrace) for (; t--;) e = Ine(e, NB, "");
    return e;
  };
});
var FB = v(function () {
  "use strict";

  var Pne = z(),
    ud = Ht(),
    jne = xy(),
    ox = k(),
    Lne = Ya(),
    ux = Zn(),
    sd = Wt().f,
    Hne = Gt(),
    id = Xa(),
    od = ft(),
    Fne = Qa(),
    Gne = Fe(),
    BB = F0(),
    MB = Nl(),
    _u = ex(),
    Kne = ad(),
    IB = Er(),
    sx = Ue(),
    zB = Je(),
    Au = "DOMException",
    ix = "DATA_CLONE_ERR",
    cd = ud("Error"),
    ia = ud(Au) || function () {
      try {
        var e = ud("MessageChannel") || jne("worker_threads").MessageChannel;
        new e().port1.postMessage(new WeakMap());
      } catch (t) {
        if (t.name === ix && t.code === 25) return t.constructor;
      }
    }(),
    Vne = ia && ia.prototype,
    UB = cd.prototype,
    Yne = IB.set,
    Xne = IB.getterFor(Au),
    Qne = "stack" in new cd(Au),
    PB = function PB(e) {
      return od(_u, e) && _u[e].m ? _u[e].c : 0;
    },
    lx = function lx() {
      Fne(this, Il);
      var t = arguments.length,
        a = MB(t < 1 ? void 0 : arguments[0]),
        o = MB(t < 2 ? void 0 : arguments[1], "Error"),
        s = PB(o);
      if (Yne(this, {
        type: Au,
        name: o,
        message: a,
        code: s
      }), sx || (this.name = o, this.message = a, this.code = s), Qne) {
        var l = new cd(a);
        l.name = Au, sd(this, "stack", ux(1, Kne(l.stack, 1)));
      }
    },
    Il = lx.prototype = Lne(UB),
    jB = function jB(e) {
      return {
        enumerable: !0,
        configurable: !0,
        get: e
      };
    },
    tx = function tx(e) {
      return jB(function () {
        return Xne(this)[e];
      });
    };
  sx && (id(Il, "code", tx("code")), id(Il, "message", tx("message")), id(Il, "name", tx("name")));
  sd(Il, "constructor", ux(1, lx));
  var fd = ox(function () {
      return !(new ia() instanceof cd);
    }),
    LB = fd || ox(function () {
      return UB.toString !== BB || String(new ia(1, 2)) !== "2: 1";
    }),
    HB = fd || ox(function () {
      return new ia(1, "DataCloneError").code !== 25;
    }),
    Zne = fd || ia[ix] !== 25 || Vne[ix] !== 25,
    DB = zB ? LB || HB || Zne : fd;
  Pne({
    global: !0,
    constructor: !0,
    forced: DB
  }, {
    DOMException: DB ? lx : ia
  });
  var zl = ud(Au),
    ld = zl.prototype;
  LB && (zB || ia === zl) && Hne(ld, "toString", BB);
  HB && sx && ia === zl && id(ld, "code", jB(function () {
    return PB(Gne(this).name);
  }));
  for (rx in _u) od(_u, rx) && (nx = _u[rx], Bl = nx.s, ax = ux(6, nx.c), od(zl, Bl) || sd(zl, Bl, ax), od(ld, Bl) || sd(ld, Bl, ax));
  var nx, Bl, ax, rx;
});
var ZB = v(function () {
  "use strict";

  var Jne = z(),
    kne = ie(),
    gx = Ht(),
    vx = Zn(),
    hx = Wt().f,
    GB = ft(),
    Wne = Qa(),
    $ne = cl(),
    KB = Nl(),
    cx = ex(),
    eae = ad(),
    tae = Ue(),
    XB = Je(),
    Pl = "DOMException",
    QB = gx("Error"),
    jl = gx(Pl),
    _yx = function yx() {
      Wne(this, rae);
      var t = arguments.length,
        a = KB(t < 1 ? void 0 : arguments[0]),
        o = KB(t < 2 ? void 0 : arguments[1], "Error"),
        s = new jl(a, o),
        l = new QB(a);
      return l.name = Pl, hx(s, "stack", vx(1, eae(l.stack, 1))), $ne(s, this, _yx), s;
    },
    rae = _yx.prototype = jl.prototype,
    nae = "stack" in new QB(Pl),
    aae = "stack" in new jl(1, 2),
    fx = jl && tae && Object.getOwnPropertyDescriptor(kne, Pl),
    iae = !!fx && !(fx.writable && fx.configurable),
    VB = nae && !iae && !aae;
  Jne({
    global: !0,
    constructor: !0,
    forced: XB || VB
  }, {
    DOMException: VB ? _yx : jl
  });
  var Ul = gx(Pl),
    YB = Ul.prototype;
  if (YB.constructor !== Ul) {
    XB || hx(YB, "constructor", vx(1, Ul));
    for (px in cx) GB(cx, px) && (dx = cx[px], mx = dx.s, GB(Ul, mx) || hx(Ul, mx, vx(6, dx.c)));
  }
  var dx, mx, px;
});
var kB = v(function () {
  "use strict";

  var oae = Ht(),
    uae = Za(),
    JB = "DOMException";
  uae(oae(JB), JB);
});
var xx = v(function (eTe, WB) {
  "use strict";

  var sae = TypeError;
  WB.exports = function (e, t) {
    if (e < t) throw new sae("Not enough arguments");
    return e;
  };
});
var Hl = v(function (tTe, $B) {
  "use strict";

  var pd = J(),
    Ll = Map.prototype;
  $B.exports = {
    Map: Map,
    set: pd(Ll.set),
    get: pd(Ll.get),
    has: pd(Ll.has),
    remove: pd(Ll.delete),
    proto: Ll
  };
});
var Dr = v(function (rTe, e3) {
  "use strict";

  var bx = J(),
    dd = Set.prototype;
  e3.exports = {
    Set: Set,
    add: bx(dd.add),
    has: bx(dd.has),
    remove: bx(dd.delete),
    proto: dd
  };
});
var ti = v(function (nTe, t3) {
  "use strict";

  var lae = Me();
  t3.exports = function (e, t, a) {
    for (var o = a ? e : e.iterator, s = e.next, l, f; !(l = lae(s, o)).done;) if (f = t(l.value), f !== void 0) return f;
  };
});
var Wi = v(function (aTe, o3) {
  "use strict";

  var r3 = J(),
    cae = ti(),
    n3 = Dr(),
    fae = n3.Set,
    a3 = n3.proto,
    pae = r3(a3.forEach),
    i3 = r3(a3.keys),
    dae = i3(new fae()).next;
  o3.exports = function (e, t, a) {
    return a ? cae({
      iterator: i3(e),
      next: dae
    }, t) : pae(e, t);
  };
});
var Sx = v(function (iTe, u3) {
  "use strict";

  var mae = k(),
    vae = Zn();
  u3.exports = !mae(function () {
    var e = new Error("a");
    return "stack" in e ? (Object.defineProperty(e, "stack", vae(1, 7)), e.stack !== 7) : !0;
  });
});
var y3 = v(function () {
  "use strict";

  var hae = Je(),
    gae = z(),
    Rt = ie(),
    Gl = Ht(),
    Vl = J(),
    Ox = k(),
    yae = au(),
    Ou = Ne(),
    xae = al(),
    bae = Jn(),
    yd = Oe(),
    Sae = Qs(),
    Eae = Wr(),
    c3 = Fe(),
    hd = su(),
    Tae = ft(),
    qae = op(),
    Ex = Mr(),
    md = yn(),
    _ae = xx(),
    Aae = Ji(),
    xd = Hl(),
    Cx = Dr(),
    Oae = Wi(),
    s3 = Ay(),
    Cae = Sx(),
    Rx = qp(),
    Fl = Rt.Object,
    Rae = Rt.Array,
    f3 = Rt.Date,
    p3 = Rt.Error,
    Nae = Rt.TypeError,
    wae = Rt.PerformanceMark,
    eo = Gl("DOMException"),
    _x = xd.Map,
    Nx = xd.has,
    d3 = xd.get,
    gd = xd.set,
    m3 = Cx.Set,
    v3 = Cx.add,
    Mae = Cx.has,
    Dae = Gl("Object", "keys"),
    Bae = Vl([].push),
    Iae = Vl((!0).valueOf),
    zae = Vl(1.1.valueOf),
    Uae = Vl("".valueOf),
    Pae = Vl(f3.prototype.getTime),
    Ax = yae("structuredClone"),
    Kl = "DataCloneError",
    vd = "Transferring",
    h3 = function h3(e) {
      return !Ox(function () {
        var t = new Rt.Set([7]),
          a = e(t),
          o = e(Fl(7));
        return a === t || !a.has(7) || !yd(o) || +o != 7;
      }) && e;
    },
    l3 = function l3(e, t) {
      return !Ox(function () {
        var a = new t(),
          o = e({
            a: a,
            b: a
          });
        return !(o && o.a === o.b && o.a instanceof t && o.a.stack === a.stack);
      });
    },
    jae = function jae(e) {
      return !Ox(function () {
        var t = e(new Rt.AggregateError([1], Ax, {
          cause: 3
        }));
        return t.name !== "AggregateError" || t.errors[0] !== 1 || t.message !== Ax || t.cause !== 3;
      });
    },
    $i = Rt.structuredClone,
    Lae = hae || !l3($i, p3) || !l3($i, eo) || !jae($i),
    Hae = !$i && h3(function (e) {
      return new wae(Ax, {
        detail: e
      }).detail;
    }),
    ri = h3($i) || Hae,
    Tx = function Tx(e) {
      throw new eo("Uncloneable type: " + e, Kl);
    },
    ar = function ar(e, t) {
      throw new eo((t || "Cloning") + " of " + e + " cannot be properly polyfilled in this engine", Kl);
    },
    qx = function qx(e, t) {
      return ri || ar(t), ri(e);
    },
    Fae = function Fae() {
      var e;
      try {
        e = new Rt.DataTransfer();
      } catch (_unused29) {
        try {
          e = new Rt.ClipboardEvent("").clipboardData;
        } catch (_unused30) {}
      }
      return e && e.items && e.files ? e : null;
    },
    g3 = function g3(e, t, a) {
      if (Nx(t, e)) return d3(t, e);
      var o = a || hd(e),
        s,
        l,
        f,
        d,
        m,
        g;
      if (o === "SharedArrayBuffer") ri ? s = ri(e) : s = e;else {
        var y = Rt.DataView;
        !y && !Ou(e.slice) && ar("ArrayBuffer");
        try {
          if (Ou(e.slice) && !e.resizable) s = e.slice(0);else for (l = e.byteLength, f = ("maxByteLength" in e) ? {
            maxByteLength: e.maxByteLength
          } : void 0, s = new ArrayBuffer(l, f), d = new y(e), m = new y(s), g = 0; g < l; g++) m.setUint8(g, d.getUint8(g));
        } catch (_unused31) {
          throw new eo("ArrayBuffer is detached", Kl);
        }
      }
      return gd(t, e, s), s;
    },
    Gae = function Gae(e, t, a, o, s) {
      var l = Rt[t];
      return yd(l) || ar(t), new l(g3(e.buffer, s), a, o);
    },
    _Ct = function Ct(e, t) {
      if (Sae(e) && Tx("Symbol"), !yd(e)) return e;
      if (t) {
        if (Nx(t, e)) return d3(t, e);
      } else t = new _x();
      var a = hd(e),
        o,
        s,
        l,
        f,
        d,
        m,
        g,
        y;
      switch (a) {
        case "Array":
          l = Rae(md(e));
          break;
        case "Object":
          l = {};
          break;
        case "Map":
          l = new _x();
          break;
        case "Set":
          l = new m3();
          break;
        case "RegExp":
          l = new RegExp(e.source, Aae(e));
          break;
        case "Error":
          switch (s = e.name, s) {
            case "AggregateError":
              l = new (Gl(s))([]);
              break;
            case "EvalError":
            case "RangeError":
            case "ReferenceError":
            case "SuppressedError":
            case "SyntaxError":
            case "TypeError":
            case "URIError":
              l = new (Gl(s))();
              break;
            case "CompileError":
            case "LinkError":
            case "RuntimeError":
              l = new (Gl("WebAssembly", s))();
              break;
            default:
              l = new p3();
          }
          break;
        case "DOMException":
          l = new eo(e.message, e.name);
          break;
        case "ArrayBuffer":
        case "SharedArrayBuffer":
          l = g3(e, t, a);
          break;
        case "DataView":
        case "Int8Array":
        case "Uint8Array":
        case "Uint8ClampedArray":
        case "Int16Array":
        case "Uint16Array":
        case "Int32Array":
        case "Uint32Array":
        case "Float16Array":
        case "Float32Array":
        case "Float64Array":
        case "BigInt64Array":
        case "BigUint64Array":
          m = a === "DataView" ? e.byteLength : e.length, l = Gae(e, a, e.byteOffset, m, t);
          break;
        case "DOMQuad":
          try {
            l = new DOMQuad(_Ct(e.p1, t), _Ct(e.p2, t), _Ct(e.p3, t), _Ct(e.p4, t));
          } catch (_unused32) {
            l = qx(e, a);
          }
          break;
        case "File":
          if (ri) try {
            l = ri(e), hd(l) !== a && (l = void 0);
          } catch (_unused33) {}
          if (!l) try {
            l = new File([e], e.name, e);
          } catch (_unused34) {}
          l || ar(a);
          break;
        case "FileList":
          if (f = Fae(), f) {
            for (d = 0, m = md(e); d < m; d++) f.items.add(_Ct(e[d], t));
            l = f.files;
          } else l = qx(e, a);
          break;
        case "ImageData":
          try {
            l = new ImageData(_Ct(e.data, t), e.width, e.height, {
              colorSpace: e.colorSpace
            });
          } catch (_unused35) {
            l = qx(e, a);
          }
          break;
        default:
          if (ri) l = ri(e);else switch (a) {
            case "BigInt":
              l = Fl(e.valueOf());
              break;
            case "Boolean":
              l = Fl(Iae(e));
              break;
            case "Number":
              l = Fl(zae(e));
              break;
            case "String":
              l = Fl(Uae(e));
              break;
            case "Date":
              l = new f3(Pae(e));
              break;
            case "Blob":
              try {
                l = e.slice(0, e.size, e.type);
              } catch (_unused36) {
                ar(a);
              }
              break;
            case "DOMPoint":
            case "DOMPointReadOnly":
              o = Rt[a];
              try {
                l = o.fromPoint ? o.fromPoint(e) : new o(e.x, e.y, e.z, e.w);
              } catch (_unused37) {
                ar(a);
              }
              break;
            case "DOMRect":
            case "DOMRectReadOnly":
              o = Rt[a];
              try {
                l = o.fromRect ? o.fromRect(e) : new o(e.x, e.y, e.width, e.height);
              } catch (_unused38) {
                ar(a);
              }
              break;
            case "DOMMatrix":
            case "DOMMatrixReadOnly":
              o = Rt[a];
              try {
                l = o.fromMatrix ? o.fromMatrix(e) : new o(e);
              } catch (_unused39) {
                ar(a);
              }
              break;
            case "AudioData":
            case "VideoFrame":
              Ou(e.clone) || ar(a);
              try {
                l = e.clone();
              } catch (_unused40) {
                Tx(a);
              }
              break;
            case "CropTarget":
            case "CryptoKey":
            case "FileSystemDirectoryHandle":
            case "FileSystemFileHandle":
            case "FileSystemHandle":
            case "GPUCompilationInfo":
            case "GPUCompilationMessage":
            case "ImageBitmap":
            case "RTCCertificate":
            case "WebAssembly.Module":
              ar(a);
            default:
              Tx(a);
          }
      }
      switch (gd(t, e, l), a) {
        case "Array":
        case "Object":
          for (g = Dae(e), d = 0, m = md(g); d < m; d++) y = g[d], qae(l, y, _Ct(e[y], t));
          break;
        case "Map":
          e.forEach(function (x, b) {
            gd(l, _Ct(b, t), _Ct(x, t));
          });
          break;
        case "Set":
          e.forEach(function (x) {
            v3(l, _Ct(x, t));
          });
          break;
        case "Error":
          Ex(l, "message", _Ct(e.message, t)), Tae(e, "cause") && Ex(l, "cause", _Ct(e.cause, t)), s === "AggregateError" ? l.errors = _Ct(e.errors, t) : s === "SuppressedError" && (l.error = _Ct(e.error, t), l.suppressed = _Ct(e.suppressed, t));
        case "DOMException":
          Cae && Ex(l, "stack", _Ct(e.stack, t));
      }
      return l;
    },
    Kae = function Kae(e, t) {
      if (!yd(e)) throw new Nae("Transfer option cannot be converted to a sequence");
      var a = [];
      Eae(e, function (b) {
        Bae(a, c3(b));
      });
      for (var o = 0, s = md(a), l = new m3(), f, d, m, g, y, x; o < s;) {
        if (f = a[o++], d = hd(f), g = void 0, d === "ArrayBuffer" ? Mae(l, f) : Nx(t, f)) throw new eo("Duplicate transferable", Kl);
        if (d === "ArrayBuffer") {
          v3(l, f);
          continue;
        }
        if (Rx) g = $i(f, {
          transfer: [f]
        });else switch (d) {
          case "ImageBitmap":
            m = Rt.OffscreenCanvas, xae(m) || ar(d, vd);
            try {
              y = new m(f.width, f.height), x = y.getContext("bitmaprenderer"), x.transferFromImageBitmap(f), g = y.transferToImageBitmap();
            } catch (_unused41) {}
            break;
          case "AudioData":
          case "VideoFrame":
            (!Ou(f.clone) || !Ou(f.close)) && ar(d, vd);
            try {
              g = f.clone(), f.close();
            } catch (_unused42) {}
            break;
          case "MediaSourceHandle":
          case "MessagePort":
          case "MIDIAccess":
          case "OffscreenCanvas":
          case "ReadableStream":
          case "RTCDataChannel":
          case "TransformStream":
          case "WebTransportReceiveStream":
          case "WebTransportSendStream":
          case "WritableStream":
            ar(d, vd);
        }
        if (g === void 0) throw new eo("This object cannot be transferred: " + d, Kl);
        gd(t, f, g);
      }
      return l;
    },
    Vae = function Vae(e) {
      Oae(e, function (t) {
        Rx ? $i(t, {
          transfer: [t]
        }) : Ou(t.transfer) ? t.transfer() : s3 ? s3(t) : ar("ArrayBuffer", vd);
      });
    };
  gae({
    global: !0,
    enumerable: !0,
    sham: !Rx,
    forced: Lae
  }, {
    structuredClone: function structuredClone(t) {
      var a = _ae(arguments.length, 1) > 1 && !bae(arguments[1]) ? c3(arguments[1]) : void 0,
        o = a ? a.transfer : void 0,
        s,
        l;
      o !== void 0 && (s = new _x(), l = Kae(o, s));
      var f = _Ct(t, s);
      return l && Vae(l), f;
    }
  });
});
var b3 = v(function (sTe, x3) {
  "use strict";

  XD();
  ei();
  eB();
  ra();
  W0();
  $0();
  FB();
  ZB();
  kB();
  y3();
  var Yae = pt();
  x3.exports = Yae.structuredClone;
});
var T3 = v(function () {
  "use strict";

  var Xae = z(),
    Cu = J(),
    Qae = Be(),
    Zae = Cu("".charAt),
    Jae = Cu("".charCodeAt),
    kae = Cu(/./.exec),
    Wae = Cu(1.1.toString),
    S3 = Cu("".toUpperCase),
    $ae = Cu([].join),
    eie = Array,
    tie = /[\w*+\-./@]/,
    E3 = function E3(e, t) {
      for (var a = Wae(e, 16); a.length < t;) a = "0" + a;
      return a;
    };
  Xae({
    global: !0
  }, {
    escape: function escape(t) {
      var a = Qae(t),
        o = a.length,
        s = eie(o),
        l,
        f,
        d;
      for (l = 0; l < o; l++) f = Zae(a, l), kae(tie, f) ? s[l] = f : (d = Jae(f, 0), d < 256 ? s[l] = "%" + S3(E3(d, 2)) : s[l] = "%u" + S3(E3(d, 4)));
      return $ae(s, "");
    }
  });
});
var _3 = v(function (fTe, q3) {
  "use strict";

  T3();
  var rie = pt();
  q3.exports = rie.escape;
});
var O3 = v(function (pTe, A3) {
  "use strict";

  var nie = _3();
  A3.exports = nie;
});
var M3 = v(function () {
  "use strict";

  var aie = z(),
    wx = J(),
    iie = Be(),
    C3 = String.fromCharCode,
    R3 = wx("".charAt),
    N3 = wx(/./.exec),
    w3 = wx("".slice),
    oie = /^[\da-f]{2}$/i,
    uie = /^[\da-f]{4}$/i;
  aie({
    global: !0
  }, {
    unescape: function unescape(t) {
      for (var a = iie(t), o = "", s = a.length, l = 0, f, d; l < s;) {
        if (f = R3(a, l++), f === "%") {
          if (R3(a, l) === "u") {
            if (d = w3(a, l + 1, l + 5), N3(uie, d)) {
              o += C3(parseInt(d, 16)), l += 5;
              continue;
            }
          } else if (d = w3(a, l, l + 2), N3(oie, d)) {
            o += C3(parseInt(d, 16)), l += 2;
            continue;
          }
        }
        o += f;
      }
      return o;
    }
  });
});
var B3 = v(function (vTe, D3) {
  "use strict";

  M3();
  var sie = pt();
  D3.exports = sie.unescape;
});
var z3 = v(function (hTe, I3) {
  "use strict";

  var lie = B3();
  I3.exports = lie;
});
var P3 = v(function (gTe, U3) {
  "use strict";

  var cie = Oe(),
    fie = Mr();
  U3.exports = function (e, t) {
    cie(t) && "cause" in t && fie(e, "cause", t.cause);
  };
});
var H3 = v(function (yTe, L3) {
  "use strict";

  var pie = Mr(),
    die = ad(),
    mie = Sx(),
    j3 = Error.captureStackTrace;
  L3.exports = function (e, t, a, o) {
    mie && (j3 ? j3(e, t) : pie(e, "stack", die(a, o)));
  };
});
var G3 = v(function () {
  "use strict";

  var vie = z(),
    hie = Ga(),
    gie = Yi(),
    bd = Xi(),
    yie = rp(),
    F3 = Ya(),
    Mx = Mr(),
    Dx = Zn(),
    xie = P3(),
    bie = H3(),
    Sie = Wr(),
    Eie = Nl(),
    Tie = He(),
    qie = Tie("toStringTag"),
    Sd = Error,
    _ie = [].push,
    _Ru = function Ru(t, a) {
      var o = hie(Bx, this),
        s;
      bd ? s = bd(new Sd(), o ? gie(this) : Bx) : (s = o ? this : F3(Bx), Mx(s, qie, "Error")), a !== void 0 && Mx(s, "message", Eie(a)), bie(s, _Ru, s.stack, 1), arguments.length > 2 && xie(s, arguments[2]);
      var l = [];
      return Sie(t, _ie, {
        that: l
      }), Mx(s, "errors", l), s;
    };
  bd ? bd(_Ru, Sd) : yie(_Ru, Sd, {
    name: !0
  });
  var Bx = _Ru.prototype = F3(Sd.prototype, {
    constructor: Dx(1, _Ru),
    message: Dx(1, ""),
    name: Dx(1, "AggregateError")
  });
  vie({
    global: !0,
    constructor: !0,
    arity: 2
  }, {
    AggregateError: _Ru
  });
});
var K3 = v(function () {
  "use strict";

  G3();
});
var Ix = v(function (TTe, Y3) {
  "use strict";

  var V3 = Gi();
  Y3.exports = /ipad|iphone|ipod/i.test(V3) && /applewebkit/i.test(V3);
});
var Kx = v(function (qTe, t4) {
  "use strict";

  var qr = ie(),
    Aie = Zp(),
    Oie = Ka(),
    X3 = Ne(),
    Cie = ft(),
    e4 = k(),
    Q3 = Fg(),
    Rie = ll(),
    Z3 = Zs(),
    Nie = xx(),
    wie = Ix(),
    Mie = vl(),
    Hx = qr.setImmediate,
    Fx = qr.clearImmediate,
    Die = qr.process,
    zx = qr.Dispatch,
    Bie = qr.Function,
    J3 = qr.MessageChannel,
    Iie = qr.String,
    Ux = 0,
    Yl = {},
    k3 = "onreadystatechange",
    Xl,
    to,
    Px,
    jx;
  e4(function () {
    Xl = qr.location;
  });
  var Gx = function Gx(e) {
      if (Cie(Yl, e)) {
        var t = Yl[e];
        delete Yl[e], t();
      }
    },
    Lx = function Lx(e) {
      return function () {
        Gx(e);
      };
    },
    W3 = function W3(e) {
      Gx(e.data);
    },
    $3 = function $3(e) {
      qr.postMessage(Iie(e), Xl.protocol + "//" + Xl.host);
    };
  (!Hx || !Fx) && (Hx = function Hx(t) {
    Nie(arguments.length, 1);
    var a = X3(t) ? t : Bie(t),
      o = Rie(arguments, 1);
    return Yl[++Ux] = function () {
      Aie(a, void 0, o);
    }, to(Ux), Ux;
  }, Fx = function Fx(t) {
    delete Yl[t];
  }, Mie ? to = function to(e) {
    Die.nextTick(Lx(e));
  } : zx && zx.now ? to = function to(e) {
    zx.now(Lx(e));
  } : J3 && !wie ? (Px = new J3(), jx = Px.port2, Px.port1.onmessage = W3, to = Oie(jx.postMessage, jx)) : qr.addEventListener && X3(qr.postMessage) && !qr.importScripts && Xl && Xl.protocol !== "file:" && !e4($3) ? (to = $3, qr.addEventListener("message", W3, !1)) : k3 in Z3("script") ? to = function to(e) {
    Q3.appendChild(Z3("script"))[k3] = function () {
      Q3.removeChild(this), Gx(e);
    };
  } : to = function to(e) {
    setTimeout(Lx(e), 0);
  });
  t4.exports = {
    set: Hx,
    clear: Fx
  };
});
var a4 = v(function (_Te, n4) {
  "use strict";

  var r4 = ie(),
    zie = Ue(),
    Uie = Object.getOwnPropertyDescriptor;
  n4.exports = function (e) {
    if (!zie) return r4[e];
    var t = Uie(r4, e);
    return t && t.value;
  };
});
var Vx = v(function (ATe, o4) {
  "use strict";

  var i4 = function i4() {
    this.head = null, this.tail = null;
  };
  i4.prototype = {
    add: function add(e) {
      var t = {
          item: e,
          next: null
        },
        a = this.tail;
      a ? a.next = t : this.head = t, this.tail = t;
    },
    get: function get() {
      var e = this.head;
      if (e) {
        var t = this.head = e.next;
        return t === null && (this.tail = null), e.item;
      }
    }
  };
  o4.exports = i4;
});
var s4 = v(function (OTe, u4) {
  "use strict";

  var Pie = Gi();
  u4.exports = /ipad|iphone|ipod/i.test(Pie) && (typeof Pebble === "undefined" ? "undefined" : _typeof(Pebble)) < "u";
});
var c4 = v(function (CTe, l4) {
  "use strict";

  var jie = Gi();
  l4.exports = /web0s(?!.*chrome)/i.test(jie);
});
var g4 = v(function (RTe, h4) {
  "use strict";

  var wu = ie(),
    Lie = a4(),
    f4 = Ka(),
    Yx = Kx().set,
    Hie = Vx(),
    Fie = Ix(),
    Gie = s4(),
    Kie = c4(),
    Xx = vl(),
    p4 = wu.MutationObserver || wu.WebKitMutationObserver,
    d4 = wu.document,
    m4 = wu.process,
    Ed = wu.Promise,
    Jx = Lie("queueMicrotask"),
    Nu,
    Qx,
    Zx,
    Td,
    v4;
  Jx || (Ql = new Hie(), Zl = function Zl() {
    var e, t;
    for (Xx && (e = m4.domain) && e.exit(); t = Ql.get();) try {
      t();
    } catch (a) {
      throw Ql.head && Nu(), a;
    }
    e && e.enter();
  }, !Fie && !Xx && !Kie && p4 && d4 ? (Qx = !0, Zx = d4.createTextNode(""), new p4(Zl).observe(Zx, {
    characterData: !0
  }), Nu = function Nu() {
    Zx.data = Qx = !Qx;
  }) : !Gie && Ed && Ed.resolve ? (Td = Ed.resolve(void 0), Td.constructor = Ed, v4 = f4(Td.then, Td), Nu = function Nu() {
    v4(Zl);
  }) : Xx ? Nu = function Nu() {
    m4.nextTick(Zl);
  } : (Yx = f4(Yx, wu), Nu = function Nu() {
    Yx(Zl);
  }), Jx = function Jx(e) {
    Ql.head || Nu(), Ql.add(e);
  });
  var Ql, Zl;
  h4.exports = Jx;
});
var x4 = v(function (NTe, y4) {
  "use strict";

  y4.exports = function (e, t) {
    try {
      arguments.length === 1 ? console.error(e) : console.error(e, t);
    } catch (_unused43) {}
  };
});
var ro = v(function (wTe, b4) {
  "use strict";

  b4.exports = function (e) {
    try {
      return {
        error: !1,
        value: e()
      };
    } catch (t) {
      return {
        error: !0,
        value: t
      };
    }
  };
});
var no = v(function (MTe, S4) {
  "use strict";

  var Vie = ie();
  S4.exports = Vie.Promise;
});
var Mu = v(function (DTe, _4) {
  "use strict";

  var Yie = ie(),
    Jl = no(),
    Xie = Ne(),
    Qie = rl(),
    Zie = Zf(),
    Jie = He(),
    E4 = Tp(),
    kie = Je(),
    kx = Kf(),
    T4 = Jl && Jl.prototype,
    Wie = Jie("species"),
    Wx = !1,
    q4 = Xie(Yie.PromiseRejectionEvent),
    $ie = Qie("Promise", function () {
      var e = Zie(Jl),
        t = e !== String(Jl);
      if (!t && kx === 66 || kie && !(T4.catch && T4.finally)) return !0;
      if (!kx || kx < 51 || !/native code/.test(e)) {
        var a = new Jl(function (l) {
            l(1);
          }),
          o = function o(l) {
            l(function () {}, function () {});
          },
          s = a.constructor = {};
        if (s[Wie] = o, Wx = a.then(function () {}) instanceof o, !Wx) return !0;
      }
      return !t && (E4 === "BROWSER" || E4 === "DENO") && !q4;
    });
  _4.exports = {
    CONSTRUCTOR: $ie,
    REJECTION_EVENT: q4,
    SUBCLASSING: Wx
  };
});
var En = v(function (BTe, O4) {
  "use strict";

  var A4 = Ft(),
    eoe = TypeError,
    toe = function toe(e) {
      var t, a;
      this.promise = new e(function (o, s) {
        if (t !== void 0 || a !== void 0) throw new eoe("Bad Promise constructor");
        t = o, a = s;
      }), this.resolve = A4(t), this.reject = A4(a);
    };
  O4.exports.f = function (e) {
    return new toe(e);
  };
});
var X4 = v(function () {
  "use strict";

  var roe = z(),
    noe = Je(),
    Od = vl(),
    ni = ie(),
    aoe = pt(),
    zu = Me(),
    C4 = Gt(),
    R4 = Xi(),
    ioe = Za(),
    ooe = gp(),
    uoe = Ft(),
    Ad = Ne(),
    soe = Oe(),
    loe = Qa(),
    coe = Cl(),
    B4 = Kx().set,
    nb = g4(),
    foe = x4(),
    poe = ro(),
    doe = Vx(),
    I4 = Er(),
    Cd = no(),
    ab = Mu(),
    z4 = En(),
    Rd = "Promise",
    U4 = ab.CONSTRUCTOR,
    moe = ab.REJECTION_EVENT,
    voe = ab.SUBCLASSING,
    $x = I4.getterFor(Rd),
    hoe = I4.set,
    Du = Cd && Cd.prototype,
    ao = Cd,
    qd = Du,
    P4 = ni.TypeError,
    eb = ni.document,
    ib = ni.process,
    tb = z4.f,
    goe = tb,
    yoe = !!(eb && eb.createEvent && ni.dispatchEvent),
    j4 = "unhandledrejection",
    xoe = "rejectionhandled",
    N4 = 0,
    L4 = 1,
    boe = 2,
    ob = 1,
    H4 = 2,
    _d,
    w4,
    F4,
    M4,
    G4 = function G4(e) {
      var t;
      return soe(e) && Ad(t = e.then) ? t : !1;
    },
    K4 = function K4(e, t) {
      var a = t.value,
        o = t.state === L4,
        s = o ? e.ok : e.fail,
        l = e.resolve,
        f = e.reject,
        d = e.domain,
        m,
        g,
        y;
      try {
        s ? (o || (t.rejection === H4 && Eoe(t), t.rejection = ob), s === !0 ? m = a : (d && d.enter(), m = s(a), d && (d.exit(), y = !0)), m === e.promise ? f(new P4("Promise-chain cycle")) : (g = G4(m)) ? zu(g, m, l, f) : l(m)) : f(a);
      } catch (x) {
        d && !y && d.exit(), f(x);
      }
    },
    V4 = function V4(e, t) {
      e.notified || (e.notified = !0, nb(function () {
        for (var a = e.reactions, o; o = a.get();) K4(o, e);
        e.notified = !1, t && !e.rejection && Soe(e);
      }));
    },
    Y4 = function Y4(e, t, a) {
      var o, s;
      yoe ? (o = eb.createEvent("Event"), o.promise = t, o.reason = a, o.initEvent(e, !1, !0), ni.dispatchEvent(o)) : o = {
        promise: t,
        reason: a
      }, !moe && (s = ni["on" + e]) ? s(o) : e === j4 && foe("Unhandled promise rejection", a);
    },
    Soe = function Soe(e) {
      zu(B4, ni, function () {
        var t = e.facade,
          a = e.value,
          o = D4(e),
          s;
        if (o && (s = poe(function () {
          Od ? ib.emit("unhandledRejection", a, t) : Y4(j4, t, a);
        }), e.rejection = Od || D4(e) ? H4 : ob, s.error)) throw s.value;
      });
    },
    D4 = function D4(e) {
      return e.rejection !== ob && !e.parent;
    },
    Eoe = function Eoe(e) {
      zu(B4, ni, function () {
        var t = e.facade;
        Od ? ib.emit("rejectionHandled", t) : Y4(xoe, t, e.value);
      });
    },
    Bu = function Bu(e, t, a) {
      return function (o) {
        e(t, o, a);
      };
    },
    Iu = function Iu(e, t, a) {
      e.done || (e.done = !0, a && (e = a), e.value = t, e.state = boe, V4(e, !0));
    },
    _rb = function rb(e, t, a) {
      if (!e.done) {
        e.done = !0, a && (e = a);
        try {
          if (e.facade === t) throw new P4("Promise can't be resolved itself");
          var o = G4(t);
          o ? nb(function () {
            var s = {
              done: !1
            };
            try {
              zu(o, t, Bu(_rb, s, e), Bu(Iu, s, e));
            } catch (l) {
              Iu(s, l, e);
            }
          }) : (e.value = t, e.state = L4, V4(e, !1));
        } catch (s) {
          Iu({
            done: !1
          }, s, e);
        }
      }
    };
  if (U4 && (ao = function ao(t) {
    loe(this, qd), uoe(t), zu(_d, this);
    var a = $x(this);
    try {
      t(Bu(_rb, a), Bu(Iu, a));
    } catch (o) {
      Iu(a, o);
    }
  }, qd = ao.prototype, _d = function _d(t) {
    hoe(this, {
      type: Rd,
      done: !1,
      notified: !1,
      parent: !1,
      reactions: new doe(),
      rejection: !1,
      state: N4,
      value: null
    });
  }, _d.prototype = C4(qd, "then", function (t, a) {
    var o = $x(this),
      s = tb(coe(this, ao));
    return o.parent = !0, s.ok = Ad(t) ? t : !0, s.fail = Ad(a) && a, s.domain = Od ? ib.domain : void 0, o.state === N4 ? o.reactions.add(s) : nb(function () {
      K4(s, o);
    }), s.promise;
  }), w4 = function w4() {
    var e = new _d(),
      t = $x(e);
    this.promise = e, this.resolve = Bu(_rb, t), this.reject = Bu(Iu, t);
  }, z4.f = tb = function tb(e) {
    return e === ao || e === F4 ? new w4(e) : goe(e);
  }, !noe && Ad(Cd) && Du !== Object.prototype)) {
    M4 = Du.then, voe || C4(Du, "then", function (t, a) {
      var o = this;
      return new ao(function (s, l) {
        zu(M4, o, s, l);
      }).then(t, a);
    }, {
      unsafe: !0
    });
    try {
      delete Du.constructor;
    } catch (_unused44) {}
    R4 && R4(Du, qd);
  }
  roe({
    global: !0,
    constructor: !0,
    wrap: !0,
    forced: U4
  }, {
    Promise: ao
  });
  F4 = aoe.Promise;
  ioe(ao, Rd, !1, !0);
  ooe(Rd);
});
var kl = v(function (UTe, Q4) {
  "use strict";

  var Toe = no(),
    qoe = Mp(),
    _oe = Mu().CONSTRUCTOR;
  Q4.exports = _oe || !qoe(function (e) {
    Toe.all(e).then(void 0, function () {});
  });
});
var Z4 = v(function () {
  "use strict";

  var Aoe = z(),
    Ooe = Me(),
    Coe = Ft(),
    Roe = En(),
    Noe = ro(),
    woe = Wr(),
    Moe = kl();
  Aoe({
    target: "Promise",
    stat: !0,
    forced: Moe
  }, {
    all: function all(t) {
      var a = this,
        o = Roe.f(a),
        s = o.resolve,
        l = o.reject,
        f = Noe(function () {
          var d = Coe(a.resolve),
            m = [],
            g = 0,
            y = 1;
          woe(t, function (x) {
            var b = g++,
              S = !1;
            y++, Ooe(d, a, x).then(function (O) {
              S || (S = !0, m[b] = O, --y || s(m));
            }, l);
          }), --y || s(m);
        });
      return f.error && l(f.value), o.promise;
    }
  });
});
var k4 = v(function () {
  "use strict";

  var Doe = z(),
    Boe = Je(),
    Ioe = Mu().CONSTRUCTOR,
    sb = no(),
    zoe = Ht(),
    Uoe = Ne(),
    Poe = Gt(),
    J4 = sb && sb.prototype;
  Doe({
    target: "Promise",
    proto: !0,
    forced: Ioe,
    real: !0
  }, {
    catch: function _catch(e) {
      return this.then(void 0, e);
    }
  });
  !Boe && Uoe(sb) && (ub = zoe("Promise").prototype.catch, J4.catch !== ub && Poe(J4, "catch", ub, {
    unsafe: !0
  }));
  var ub;
});
var W4 = v(function () {
  "use strict";

  var joe = z(),
    Loe = Me(),
    Hoe = Ft(),
    Foe = En(),
    Goe = ro(),
    Koe = Wr(),
    Voe = kl();
  joe({
    target: "Promise",
    stat: !0,
    forced: Voe
  }, {
    race: function race(t) {
      var a = this,
        o = Foe.f(a),
        s = o.reject,
        l = Goe(function () {
          var f = Hoe(a.resolve);
          Koe(t, function (d) {
            Loe(f, a, d).then(o.resolve, s);
          });
        });
      return l.error && s(l.value), o.promise;
    }
  });
});
var $4 = v(function () {
  "use strict";

  var Yoe = z(),
    Xoe = En(),
    Qoe = Mu().CONSTRUCTOR;
  Yoe({
    target: "Promise",
    stat: !0,
    forced: Qoe
  }, {
    reject: function reject(t) {
      var a = Xoe.f(this),
        o = a.reject;
      return o(t), a.promise;
    }
  });
});
var Nd = v(function (YTe, e8) {
  "use strict";

  var Zoe = Fe(),
    Joe = Oe(),
    koe = En();
  e8.exports = function (e, t) {
    if (Zoe(e), Joe(t) && t.constructor === e) return t;
    var a = koe.f(e),
      o = a.resolve;
    return o(t), a.promise;
  };
});
var n8 = v(function () {
  "use strict";

  var Woe = z(),
    $oe = Ht(),
    t8 = Je(),
    eue = no(),
    r8 = Mu().CONSTRUCTOR,
    tue = Nd(),
    rue = $oe("Promise"),
    nue = t8 && !r8;
  Woe({
    target: "Promise",
    stat: !0,
    forced: t8 || r8
  }, {
    resolve: function resolve(t) {
      return tue(nue && this === rue ? eue : this, t);
    }
  });
});
var a8 = v(function () {
  "use strict";

  X4();
  Z4();
  k4();
  W4();
  $4();
  n8();
});
var i8 = v(function () {
  "use strict";

  var aue = z(),
    iue = Me(),
    oue = Ft(),
    uue = En(),
    sue = ro(),
    lue = Wr(),
    cue = kl();
  aue({
    target: "Promise",
    stat: !0,
    forced: cue
  }, {
    allSettled: function allSettled(t) {
      var a = this,
        o = uue.f(a),
        s = o.resolve,
        l = o.reject,
        f = sue(function () {
          var d = oue(a.resolve),
            m = [],
            g = 0,
            y = 1;
          lue(t, function (x) {
            var b = g++,
              S = !1;
            y++, iue(d, a, x).then(function (O) {
              S || (S = !0, m[b] = {
                status: "fulfilled",
                value: O
              }, --y || s(m));
            }, function (O) {
              S || (S = !0, m[b] = {
                status: "rejected",
                reason: O
              }, --y || s(m));
            });
          }), --y || s(m);
        });
      return f.error && l(f.value), o.promise;
    }
  });
});
var u8 = v(function () {
  "use strict";

  var fue = z(),
    pue = Me(),
    due = Ft(),
    mue = Ht(),
    vue = En(),
    hue = ro(),
    gue = Wr(),
    yue = kl(),
    o8 = "No one promise resolved";
  fue({
    target: "Promise",
    stat: !0,
    forced: yue
  }, {
    any: function any(t) {
      var a = this,
        o = mue("AggregateError"),
        s = vue.f(a),
        l = s.resolve,
        f = s.reject,
        d = hue(function () {
          var m = due(a.resolve),
            g = [],
            y = 0,
            x = 1,
            b = !1;
          gue(t, function (S) {
            var O = y++,
              C = !1;
            x++, pue(m, a, S).then(function (_) {
              C || b || (b = !0, l(_));
            }, function (_) {
              C || b || (C = !0, g[O] = _, --x || f(new o(g, o8)));
            });
          }), --x || f(new o(g, o8));
        });
      return d.error && f(d.value), s.promise;
    }
  });
});
var l8 = v(function () {
  "use strict";

  var xue = z(),
    bue = ie(),
    Sue = Zp(),
    Eue = ll(),
    Tue = Nd(),
    que = En(),
    _ue = Ft(),
    Aue = ro(),
    Oue = k(),
    wd = bue.Promise,
    s8 = !1,
    Cue = !wd || !wd.try || Oue(function () {
      var e = wd.resolve();
      return wd.try(function (t) {
        return s8 = t === 8, e;
      }, 8) !== e;
    }) || !s8;
  xue({
    target: "Promise",
    stat: !0,
    forced: Cue
  }, {
    try: function _try(e) {
      var t = arguments.length > 1 ? Eue(arguments, 1) : [],
        a = Aue(function () {
          return Sue(_ue(e), void 0, t);
        });
      if (!a.error) return Tue(this, a.value);
      var o = que.f(this),
        s = o.reject;
      return s(a.value), o.promise;
    }
  });
});
var c8 = v(function () {
  "use strict";

  var Rue = z(),
    Nue = En();
  Rue({
    target: "Promise",
    stat: !0
  }, {
    withResolvers: function withResolvers() {
      var t = Nue.f(this);
      return {
        promise: t.promise,
        resolve: t.resolve,
        reject: t.reject
      };
    }
  });
});
var m8 = v(function () {
  "use strict";

  var wue = z(),
    Mue = Je(),
    Md = no(),
    Due = k(),
    p8 = Ht(),
    d8 = Ne(),
    Bue = Cl(),
    f8 = Nd(),
    Iue = Gt(),
    cb = Md && Md.prototype,
    zue = !!Md && Due(function () {
      cb.finally.call({
        then: function then() {}
      }, function () {});
    });
  wue({
    target: "Promise",
    proto: !0,
    real: !0,
    forced: zue
  }, {
    finally: function _finally(e) {
      var t = Bue(this, p8("Promise")),
        a = d8(e);
      return this.then(a ? function (o) {
        return f8(t, e()).then(function () {
          return o;
        });
      } : e, a ? function (o) {
        return f8(t, e()).then(function () {
          throw o;
        });
      } : e);
    }
  });
  !Mue && d8(Md) && (lb = p8("Promise").prototype.finally, cb.finally !== lb && Iue(cb, "finally", lb, {
    unsafe: !0
  }));
  var lb;
});
var h8 = v(function (uqe, v8) {
  "use strict";

  K3();
  ei();
  ra();
  a8();
  i8();
  u8();
  l8();
  c8();
  m8();
  mu();
  var Uue = pt();
  v8.exports = Uue.Promise;
});
var y8 = v(function (sqe, g8) {
  "use strict";

  g8.exports = {
    CSSRuleList: 0,
    CSSStyleDeclaration: 0,
    CSSValueList: 0,
    ClientRectList: 0,
    DOMRectList: 0,
    DOMStringList: 0,
    DOMTokenList: 1,
    DataTransferItemList: 0,
    FileList: 0,
    HTMLAllCollection: 0,
    HTMLCollection: 0,
    HTMLFormElement: 0,
    HTMLSelectElement: 0,
    MediaList: 0,
    MimeTypeArray: 0,
    NamedNodeMap: 0,
    NodeList: 1,
    PaintRequestList: 0,
    Plugin: 0,
    PluginArray: 0,
    SVGLengthList: 0,
    SVGNumberList: 0,
    SVGPathSegList: 0,
    SVGPointList: 0,
    SVGStringList: 0,
    SVGTransformList: 0,
    SourceBufferList: 0,
    StyleSheetList: 0,
    TextTrackCueList: 0,
    TextTrackList: 0,
    TouchList: 0
  };
});
var S8 = v(function (lqe, b8) {
  "use strict";

  var Pue = Zs(),
    fb = Pue("span").classList,
    x8 = fb && fb.constructor && fb.constructor.prototype;
  b8.exports = x8 === Object.prototype ? void 0 : x8;
});
var Uu = v(function () {
  "use strict";

  var E8 = ie(),
    q8 = y8(),
    jue = S8(),
    Wl = ei(),
    T8 = Mr(),
    Lue = Za(),
    Hue = He(),
    pb = Hue("iterator"),
    db = Wl.values,
    _8 = function _8(e, t) {
      if (e) {
        if (e[pb] !== db) try {
          T8(e, pb, db);
        } catch (_unused45) {
          e[pb] = db;
        }
        if (Lue(e, t, !0), q8[t]) {
          for (var a in Wl) if (e[a] !== Wl[a]) try {
            T8(e, a, Wl[a]);
          } catch (_unused46) {
            e[a] = Wl[a];
          }
        }
      }
    };
  for (Dd in q8) _8(E8[Dd] && E8[Dd].prototype, Dd);
  var Dd;
  _8(jue, "DOMTokenList");
});
var O8 = v(function (pqe, A8) {
  "use strict";

  var Fue = h8();
  Uu();
  A8.exports = Fue;
});
var ai = v(function (dqe, C8) {
  "use strict";

  var Gue = Dr().has;
  C8.exports = function (e) {
    return Gue(e), e;
  };
});
var Bd = v(function (mqe, N8) {
  "use strict";

  var R8 = Dr(),
    Kue = Wi(),
    Vue = R8.Set,
    Yue = R8.add;
  N8.exports = function (e) {
    var t = new Vue();
    return Kue(e, function (a) {
      Yue(t, a);
    }), t;
  };
});
var Pu = v(function (vqe, w8) {
  "use strict";

  var Xue = sl(),
    Que = Dr();
  w8.exports = Xue(Que.proto, "size", "get") || function (e) {
    return e.size;
  };
});
var D8 = v(function (hqe, M8) {
  "use strict";

  M8.exports = function (e) {
    return {
      iterator: e,
      next: e.next,
      done: !1
    };
  };
});
var ii = v(function (gqe, j8) {
  "use strict";

  var B8 = Ft(),
    U8 = Fe(),
    I8 = Me(),
    Zue = $t(),
    Jue = D8(),
    z8 = "Invalid size",
    kue = RangeError,
    Wue = TypeError,
    $ue = Math.max,
    P8 = function P8(e, t) {
      this.set = e, this.size = $ue(t, 0), this.has = B8(e.has), this.keys = B8(e.keys);
    };
  P8.prototype = {
    getIterator: function getIterator() {
      return Jue(U8(I8(this.keys, this.set)));
    },
    includes: function includes(e) {
      return I8(this.has, this.set, e);
    }
  };
  j8.exports = function (e) {
    U8(e);
    var t = +e.size;
    if (t !== t) throw new Wue(z8);
    var a = Zue(t);
    if (a < 0) throw new kue(z8);
    return new P8(e, a);
  };
});
var G8 = v(function (yqe, F8) {
  "use strict";

  var ese = ai(),
    H8 = Dr(),
    tse = Bd(),
    rse = Pu(),
    nse = ii(),
    ase = Wi(),
    ise = ti(),
    ose = H8.has,
    L8 = H8.remove;
  F8.exports = function (t) {
    var a = ese(this),
      o = nse(t),
      s = tse(a);
    return rse(s) <= o.size ? ase(s, function (l) {
      o.includes(l) && L8(s, l);
    }) : ise(o.getIterator(), function (l) {
      ose(s, l) && L8(s, l);
    }), s;
  };
});
var oi = v(function (xqe, Y8) {
  "use strict";

  var use = Ht(),
    K8 = function K8(e) {
      return {
        size: e,
        has: function has() {
          return !1;
        },
        keys: function keys() {
          return {
            next: function next() {
              return {
                done: !0
              };
            }
          };
        }
      };
    },
    V8 = function V8(e) {
      return {
        size: e,
        has: function has() {
          return !0;
        },
        keys: function keys() {
          throw new Error("e");
        }
      };
    };
  Y8.exports = function (e, t) {
    var a = use("Set");
    try {
      new a()[e](K8(0));
      try {
        return new a()[e](K8(-1)), !1;
      } catch (_unused47) {
        if (!t) return !0;
        try {
          return new a()[e](V8(-1 / 0)), !1;
        } catch (_unused48) {
          var o = new a([1, 2]);
          return t(o[e](V8(1 / 0)));
        }
      }
    } catch (_unused49) {
      return !1;
    }
  };
});
var X8 = v(function () {
  "use strict";

  var sse = z(),
    lse = G8(),
    cse = k(),
    fse = oi(),
    pse = !fse("difference", function (e) {
      return e.size === 0;
    }),
    dse = pse || cse(function () {
      var e = {
          size: 1,
          has: function has() {
            return !0;
          },
          keys: function keys() {
            var a = 0;
            return {
              next: function next() {
                var o = a++ > 1;
                return t.has(1) && t.clear(), {
                  done: o,
                  value: 2
                };
              }
            };
          }
        },
        t = new Set([1, 2, 3, 4]);
      return t.difference(e).size !== 3;
    });
  sse({
    target: "Set",
    proto: !0,
    real: !0,
    forced: dse
  }, {
    difference: lse
  });
});
var J8 = v(function (Eqe, Z8) {
  "use strict";

  var mse = ai(),
    mb = Dr(),
    vse = Pu(),
    hse = ii(),
    gse = Wi(),
    yse = ti(),
    xse = mb.Set,
    Q8 = mb.add,
    bse = mb.has;
  Z8.exports = function (t) {
    var a = mse(this),
      o = hse(t),
      s = new xse();
    return vse(a) > o.size ? yse(o.getIterator(), function (l) {
      bse(a, l) && Q8(s, l);
    }) : gse(a, function (l) {
      o.includes(l) && Q8(s, l);
    }), s;
  };
});
var k8 = v(function () {
  "use strict";

  var Sse = z(),
    Ese = k(),
    Tse = J8(),
    qse = oi(),
    _se = !qse("intersection", function (e) {
      return e.size === 2 && e.has(1) && e.has(2);
    }) || Ese(function () {
      return String(Array.from(new Set([1, 2, 3]).intersection(new Set([3, 2])))) !== "3,2";
    });
  Sse({
    target: "Set",
    proto: !0,
    real: !0,
    forced: _se
  }, {
    intersection: Tse
  });
});
var $8 = v(function (_qe, W8) {
  "use strict";

  var Ase = ai(),
    Ose = Dr().has,
    Cse = Pu(),
    Rse = ii(),
    Nse = Wi(),
    wse = ti(),
    Mse = vu();
  W8.exports = function (t) {
    var a = Ase(this),
      o = Rse(t);
    if (Cse(a) <= o.size) return Nse(a, function (l) {
      if (o.includes(l)) return !1;
    }, !0) !== !1;
    var s = o.getIterator();
    return wse(s, function (l) {
      if (Ose(a, l)) return Mse(s.iterator, "normal", !1);
    }) !== !1;
  };
});
var eI = v(function () {
  "use strict";

  var Dse = z(),
    Bse = $8(),
    Ise = oi(),
    zse = !Ise("isDisjointFrom", function (e) {
      return !e;
    });
  Dse({
    target: "Set",
    proto: !0,
    real: !0,
    forced: zse
  }, {
    isDisjointFrom: Bse
  });
});
var rI = v(function (Cqe, tI) {
  "use strict";

  var Use = ai(),
    Pse = Pu(),
    jse = Wi(),
    Lse = ii();
  tI.exports = function (t) {
    var a = Use(this),
      o = Lse(t);
    return Pse(a) > o.size ? !1 : jse(a, function (s) {
      if (!o.includes(s)) return !1;
    }, !0) !== !1;
  };
});
var nI = v(function () {
  "use strict";

  var Hse = z(),
    Fse = rI(),
    Gse = oi(),
    Kse = !Gse("isSubsetOf", function (e) {
      return e;
    });
  Hse({
    target: "Set",
    proto: !0,
    real: !0,
    forced: Kse
  }, {
    isSubsetOf: Fse
  });
});
var iI = v(function (wqe, aI) {
  "use strict";

  var Vse = ai(),
    Yse = Dr().has,
    Xse = Pu(),
    Qse = ii(),
    Zse = ti(),
    Jse = vu();
  aI.exports = function (t) {
    var a = Vse(this),
      o = Qse(t);
    if (Xse(a) < o.size) return !1;
    var s = o.getIterator();
    return Zse(s, function (l) {
      if (!Yse(a, l)) return Jse(s.iterator, "normal", !1);
    }) !== !1;
  };
});
var oI = v(function () {
  "use strict";

  var kse = z(),
    Wse = iI(),
    $se = oi(),
    ele = !$se("isSupersetOf", function (e) {
      return !e;
    });
  kse({
    target: "Set",
    proto: !0,
    real: !0,
    forced: ele
  }, {
    isSupersetOf: Wse
  });
});
var sI = v(function (Bqe, uI) {
  "use strict";

  var tle = ai(),
    vb = Dr(),
    rle = Bd(),
    nle = ii(),
    ale = ti(),
    ile = vb.add,
    ole = vb.has,
    ule = vb.remove;
  uI.exports = function (t) {
    var a = tle(this),
      o = nle(t).getIterator(),
      s = rle(a);
    return ale(o, function (l) {
      ole(a, l) ? ule(s, l) : ile(s, l);
    }), s;
  };
});
var hb = v(function (Iqe, lI) {
  "use strict";

  lI.exports = function (e) {
    try {
      var t = new Set(),
        a = {
          size: 0,
          has: function has() {
            return !0;
          },
          keys: function keys() {
            return Object.defineProperty({}, "next", {
              get: function get() {
                return t.clear(), t.add(4), function () {
                  return {
                    done: !0
                  };
                };
              }
            });
          }
        },
        o = t[e](a);
      return o.size === 1 && o.values().next().value === 4;
    } catch (_unused50) {
      return !1;
    }
  };
});
var cI = v(function () {
  "use strict";

  var sle = z(),
    lle = sI(),
    cle = hb(),
    fle = oi(),
    ple = !fle("symmetricDifference") || !cle("symmetricDifference");
  sle({
    target: "Set",
    proto: !0,
    real: !0,
    forced: ple
  }, {
    symmetricDifference: lle
  });
});
var pI = v(function (Pqe, fI) {
  "use strict";

  var dle = ai(),
    mle = Dr().add,
    vle = Bd(),
    hle = ii(),
    gle = ti();
  fI.exports = function (t) {
    var a = dle(this),
      o = hle(t).getIterator(),
      s = vle(a);
    return gle(o, function (l) {
      mle(s, l);
    }), s;
  };
});
var dI = v(function () {
  "use strict";

  var yle = z(),
    xle = pI(),
    ble = hb(),
    Sle = oi(),
    Ele = !Sle("union") || !ble("union");
  yle({
    target: "Set",
    proto: !0,
    real: !0,
    forced: Ele
  }, {
    union: xle
  });
});
var vI = v(function (Hqe, mI) {
  "use strict";

  ei();
  ra();
  $0();
  X8();
  k8();
  eI();
  nI();
  oI();
  cI();
  dI();
  mu();
  var Tle = pt();
  mI.exports = Tle.Set;
});
var gI = v(function (Fqe, hI) {
  "use strict";

  var qle = vI();
  Uu();
  hI.exports = qle;
});
var bI = v(function () {
  "use strict";

  var _le = z(),
    Ale = J(),
    Ole = Ft(),
    Cle = Le(),
    Rle = Wr(),
    Nle = Fy(),
    Id = Hl(),
    yI = Je(),
    wle = k(),
    xI = Id.Map,
    Mle = Id.has,
    Dle = Id.get,
    Ble = Id.set,
    Ile = Ale([].push),
    zle = yI || wle(function () {
      return xI.groupBy("ab", function (e) {
        return e;
      }).get("a").length !== 1;
    });
  _le({
    target: "Map",
    stat: !0,
    forced: yI || zle
  }, {
    groupBy: function groupBy(t, a) {
      Cle(t), Ole(a);
      var o = new xI(),
        s = 0;
      return Rle(t, function (l) {
        Nle(s);
        var f = a(l, s++);
        Mle(o, f) ? Ile(Dle(o, f), l) : Ble(o, f, [l]);
      }), o;
    }
  });
});
var SI = v(function () {
  "use strict";

  var Ule = z(),
    gb = Hl(),
    Ple = Je(),
    jle = gb.get,
    Lle = gb.has,
    Hle = gb.set;
  Ule({
    target: "Map",
    proto: !0,
    real: !0,
    forced: Ple
  }, {
    getOrInsert: function getOrInsert(t, a) {
      return Lle(this, t) ? jle(this, t) : (Hle(this, t, a), a);
    }
  });
});
var EI = v(function () {
  "use strict";

  var Fle = z(),
    Gle = Ft(),
    yb = Hl(),
    Kle = Je(),
    Vle = yb.get,
    Yle = yb.has,
    Xle = yb.set;
  Fle({
    target: "Map",
    proto: !0,
    real: !0,
    forced: Kle
  }, {
    getOrInsertComputed: function getOrInsertComputed(t, a) {
      var o = Yle(this, t);
      if (Gle(a), o) return Vle(this, t);
      t === 0 && 1 / t === -1 / 0 && (t = 0);
      var s = a(t);
      return Xle(this, t, s), s;
    }
  });
});
var qI = v(function (Zqe, TI) {
  "use strict";

  ei();
  W0();
  bI();
  SI();
  EI();
  ra();
  mu();
  var Qle = pt();
  TI.exports = Qle.Map;
});
var AI = v(function (Jqe, _I) {
  "use strict";

  var Zle = qI();
  Uu();
  _I.exports = Zle;
});
var Sb = v(function (kqe, MI) {
  "use strict";

  var Jle = J(),
    OI = ul(),
    zd = wl().getWeakData,
    kle = Qa(),
    Wle = Fe(),
    $le = Jn(),
    xb = Oe(),
    ece = Wr(),
    RI = Vi(),
    CI = ft(),
    NI = Er(),
    tce = NI.set,
    rce = NI.getterFor,
    nce = RI.find,
    ace = RI.findIndex,
    ice = Jle([].splice),
    oce = 0,
    Ud = function Ud(e) {
      return e.frozen || (e.frozen = new wI());
    },
    wI = function wI() {
      this.entries = [];
    },
    bb = function bb(e, t) {
      return nce(e.entries, function (a) {
        return a[0] === t;
      });
    };
  wI.prototype = {
    get: function get(e) {
      var t = bb(this, e);
      if (t) return t[1];
    },
    has: function has(e) {
      return !!bb(this, e);
    },
    set: function set(e, t) {
      var a = bb(this, e);
      a ? a[1] = t : this.entries.push([e, t]);
    },
    delete: function _delete(e) {
      var t = ace(this.entries, function (a) {
        return a[0] === e;
      });
      return ~t && ice(this.entries, t, 1), !!~t;
    }
  };
  MI.exports = {
    getConstructor: function getConstructor(e, t, a, o) {
      var s = e(function (m, g) {
          kle(m, l), tce(m, {
            type: t,
            id: oce++,
            frozen: null
          }), $le(g) || ece(g, m[o], {
            that: m,
            AS_ENTRIES: a
          });
        }),
        l = s.prototype,
        f = rce(t),
        d = function d(m, g, y) {
          var x = f(m),
            b = zd(Wle(g), !0);
          return b === !0 ? Ud(x).set(g, y) : b[x.id] = y, m;
        };
      return OI(l, {
        delete: function _delete(m) {
          var g = f(this);
          if (!xb(m)) return !1;
          var y = zd(m);
          return y === !0 ? Ud(g).delete(m) : y && CI(y, g.id) && delete y[g.id];
        },
        has: function has(g) {
          var y = f(this);
          if (!xb(g)) return !1;
          var x = zd(g);
          return x === !0 ? Ud(y).has(g) : x && CI(x, y.id);
        }
      }), OI(l, a ? {
        get: function get(g) {
          var y = f(this);
          if (xb(g)) {
            var x = zd(g);
            if (x === !0) return Ud(y).get(g);
            if (x) return x[y.id];
          }
        },
        set: function set(g, y) {
          return d(this, g, y);
        }
      } : {
        add: function add(g) {
          return d(this, g, !0);
        }
      }), s;
    }
  };
});
var LI = v(function () {
  "use strict";

  var uce = K0(),
    DI = ie(),
    Hd = J(),
    BI = ul(),
    sce = wl(),
    lce = Ml(),
    II = Sb(),
    Pd = Oe(),
    jd = Er().enforce,
    cce = k(),
    fce = Og(),
    tc = Object,
    pce = Array.isArray,
    Ld = tc.isExtensible,
    zI = tc.isFrozen,
    dce = tc.isSealed,
    UI = tc.freeze,
    mce = tc.seal,
    vce = !DI.ActiveXObject && "ActiveXObject" in DI,
    $l,
    PI = function PI(e) {
      return function () {
        return e(this, arguments.length ? arguments[0] : void 0);
      };
    },
    jI = lce("WeakMap", PI, II),
    ju = jI.prototype,
    Fd = Hd(ju.set),
    hce = function hce() {
      return uce && cce(function () {
        var e = UI([]);
        return Fd(new jI(), e, 1), !zI(e);
      });
    };
  fce && (vce ? ($l = II.getConstructor(PI, "WeakMap", !0), sce.enable(), Eb = Hd(ju.delete), ec = Hd(ju.has), Tb = Hd(ju.get), BI(ju, {
    delete: function _delete(e) {
      if (Pd(e) && !Ld(e)) {
        var t = jd(this);
        return t.frozen || (t.frozen = new $l()), Eb(this, e) || t.frozen.delete(e);
      }
      return Eb(this, e);
    },
    has: function has(t) {
      if (Pd(t) && !Ld(t)) {
        var a = jd(this);
        return a.frozen || (a.frozen = new $l()), ec(this, t) || a.frozen.has(t);
      }
      return ec(this, t);
    },
    get: function get(t) {
      if (Pd(t) && !Ld(t)) {
        var a = jd(this);
        return a.frozen || (a.frozen = new $l()), ec(this, t) ? Tb(this, t) : a.frozen.get(t);
      }
      return Tb(this, t);
    },
    set: function set(t, a) {
      if (Pd(t) && !Ld(t)) {
        var o = jd(this);
        o.frozen || (o.frozen = new $l()), ec(this, t) ? Fd(this, t, a) : o.frozen.set(t, a);
      } else Fd(this, t, a);
      return this;
    }
  })) : hce() && BI(ju, {
    set: function set(t, a) {
      var o;
      return pce(t) && (zI(t) ? o = UI : dce(t) && (o = mce)), Fd(this, t, a), o && o(t), this;
    }
  }));
  var Eb, ec, Tb;
});
var HI = v(function () {
  "use strict";

  LI();
});
var rc = v(function (r2e, FI) {
  "use strict";

  var Gd = J(),
    Kd = WeakMap.prototype;
  FI.exports = {
    WeakMap: WeakMap,
    set: Gd(Kd.set),
    get: Gd(Kd.get),
    has: Gd(Kd.has),
    remove: Gd(Kd.delete)
  };
});
var GI = v(function () {
  "use strict";

  var gce = z(),
    qb = rc(),
    yce = Je(),
    xce = qb.get,
    bce = qb.has,
    Sce = qb.set;
  gce({
    target: "WeakMap",
    proto: !0,
    real: !0,
    forced: yce
  }, {
    getOrInsert: function getOrInsert(t, a) {
      return bce(this, t) ? xce(this, t) : (Sce(this, t, a), a);
    }
  });
});
var VI = v(function (i2e, KI) {
  "use strict";

  var Ece = rc().has;
  KI.exports = function (e) {
    return Ece(e), e;
  };
});
var QI = v(function (o2e, XI) {
  "use strict";

  var _b = rc(),
    YI = new _b.WeakMap(),
    Tce = _b.set,
    qce = _b.remove;
  XI.exports = function (e) {
    return Tce(YI, e, 1), qce(YI, e), e;
  };
});
var JI = v(function () {
  "use strict";

  var _ce = z(),
    Ace = Ft(),
    Oce = VI(),
    Cce = QI(),
    Ab = rc(),
    ZI = Je(),
    Rce = Ab.get,
    Nce = Ab.has,
    wce = Ab.set,
    Mce = ZI || !function () {
      try {
        WeakMap.prototype.getOrInsertComputed && new WeakMap().getOrInsertComputed(1, function () {
          throw 1;
        });
      } catch (e) {
        return e instanceof TypeError;
      }
    }();
  _ce({
    target: "WeakMap",
    proto: !0,
    real: !0,
    forced: Mce
  }, {
    getOrInsertComputed: function getOrInsertComputed(t, a) {
      if (ZI || Oce(this), Cce(t), Ace(a), Nce(this, t)) return Rce(this, t);
      var o = a(t);
      return wce(this, t, o), o;
    }
  });
});
var WI = v(function (l2e, kI) {
  "use strict";

  ei();
  ra();
  HI();
  GI();
  JI();
  var Dce = pt();
  kI.exports = Dce.WeakMap;
});
var e6 = v(function (c2e, $I) {
  "use strict";

  var Bce = WI();
  Uu();
  $I.exports = Bce;
});
var t6 = v(function () {
  "use strict";

  var Ice = Ml(),
    zce = Sb();
  Ice("WeakSet", function (e) {
    return function () {
      return e(this, arguments.length ? arguments[0] : void 0);
    };
  }, zce);
});
var r6 = v(function () {
  "use strict";

  t6();
});
var a6 = v(function (v2e, n6) {
  "use strict";

  ei();
  ra();
  r6();
  var Uce = pt();
  n6.exports = Uce.WeakSet;
});
var o6 = v(function (h2e, i6) {
  "use strict";

  var Pce = a6();
  Uu();
  i6.exports = Pce;
});
var f6 = v(function (g2e, c6) {
  "use strict";

  var ui = {},
    l6 = Object.create,
    Ob = Object.defineProperties,
    Vd = Object.defineProperty,
    ut = function ut(e) {
      var t = arguments[1] === void 0 ? {} : arguments[1];
      return {
        value: e,
        configurable: !!t.c,
        writable: !!t.w,
        enumerable: !!t.e
      };
    },
    jce = function jce(e) {
      return e && e[dt.toStringTag] === "Symbol";
    },
    io = void 0;
  try {
    u6 = Vd({}, "y", {
      get: function get() {
        return 1;
      }
    }), io = u6.y === 1;
  } catch (_unused51) {
    io = !1;
  }
  var u6,
    s6 = {},
    Lce = function Lce(e) {
      e = String(e);
      for (var t = "", a = 0; s6[e + t];) t = a += 1;
      s6[e + t] = 1;
      var o = "Symbol(" + e + t + ")";
      return io && Vd(Object.prototype, o, {
        get: void 0,
        set: function set(s) {
          Vd(this, o, ut(s, {
            c: !0,
            w: !0
          }));
        },
        configurable: !0,
        enumerable: !1
      }), o;
    },
    Cb = l6(null);
  function dt(e) {
    if (this instanceof dt) throw new TypeError("Symbol is not a constructor");
    e = e === void 0 ? "" : String(e);
    var t = Lce(e);
    return io ? l6(Cb, {
      __description__: ut(e),
      __tag__: ut(t)
    }) : t;
  }
  Ob(dt, {
    for: ut(function (e) {
      var t = String(e);
      if (ui[t]) return ui[t];
      var a = dt(t);
      return ui[t] = a, a;
    }),
    keyFor: ut(function (e) {
      if (io && !jce(e)) throw new TypeError("" + e + " is not a symbol");
      for (var t in ui) if (ui[t] === e) return io ? ui[t].__description__ : ui[t].substr(7, ui[t].length - 8);
    })
  });
  Ob(dt, {
    hasInstance: ut(dt("hasInstance")),
    isConcatSpreadable: ut(dt("isConcatSpreadable")),
    iterator: ut(dt("iterator")),
    match: ut(dt("match")),
    replace: ut(dt("replace")),
    search: ut(dt("search")),
    species: ut(dt("species")),
    split: ut(dt("split")),
    toPrimitive: ut(dt("toPrimitive")),
    toStringTag: ut(dt("toStringTag")),
    unscopables: ut(dt("unscopables"))
  });
  Ob(Cb, {
    constructor: ut(dt),
    toString: ut(function () {
      return this.__tag__;
    }),
    valueOf: ut(function () {
      return "Symbol(" + this.__description__ + ")";
    })
  });
  io && Vd(Cb, dt.toStringTag, ut("Symbol", {
    c: !0
  }));
  c6.exports = typeof Symbol == "function" ? Symbol : dt;
});
var x6 = v(function (ne) {
  var Vce = 1e5,
    Ge = function () {
      var e = Object.prototype.toString,
        t = Object.prototype.hasOwnProperty;
      return {
        Class: function Class(a) {
          return e.call(a).replace(/^\[object *|\]$/g, "");
        },
        HasProperty: function HasProperty(a, o) {
          return o in a;
        },
        HasOwnProperty: function HasOwnProperty(a, o) {
          return t.call(a, o);
        },
        IsCallable: function IsCallable(a) {
          return typeof a == "function";
        },
        ToInt32: function ToInt32(a) {
          return a >> 0;
        },
        ToUint32: function ToUint32(a) {
          return a >>> 0;
        }
      };
    }(),
    Yce = Math.LN2,
    Xce = Math.abs,
    Jd = Math.floor,
    Qce = Math.log,
    Zce = Math.min,
    en = Math.pow,
    Jce = Math.round;
  function m6(e, t, a) {
    return e < t ? t : e > a ? a : e;
  }
  var v6 = Object.getOwnPropertyNames || function (e) {
      if (e !== Object(e)) throw new TypeError("Object.getOwnPropertyNames called on non-object");
      var t = [],
        a;
      for (a in e) Ge.HasOwnProperty(e, a) && t.push(a);
      return t;
    },
    Lu;
  Object.defineProperty && function () {
    try {
      return Object.defineProperty({}, "x", {}), !0;
    } catch (_unused52) {
      return !1;
    }
  }() ? Lu = Object.defineProperty : Lu = function Lu(e, t, a) {
    if (!e === Object(e)) throw new TypeError("Object.defineProperty called on non-object");
    return Ge.HasProperty(a, "get") && Object.prototype.__defineGetter__ && Object.prototype.__defineGetter__.call(e, t, a.get), Ge.HasProperty(a, "set") && Object.prototype.__defineSetter__ && Object.prototype.__defineSetter__.call(e, t, a.set), Ge.HasProperty(a, "value") && (e[t] = a.value), e;
  };
  function Rb(e) {
    if (v6 && Lu) {
      var t = v6(e),
        a;
      for (a = 0; a < t.length; a += 1) Lu(e, t[a], {
        value: e[t[a]],
        writable: !1,
        enumerable: !1,
        configurable: !1
      });
    }
  }
  function kce(e) {
    if (!Lu) return;
    if (e.length > Vce) throw new RangeError("Array too large for polyfill");
    function t(o) {
      Lu(e, o, {
        get: function get() {
          return e._getter(o);
        },
        set: function set(s) {
          e._setter(o, s);
        },
        enumerable: !0,
        configurable: !1
      });
    }
    var a;
    for (a = 0; a < e.length; a += 1) t(a);
  }
  function Nb(e, t) {
    var a = 32 - t;
    return e << a >> a;
  }
  function wb(e, t) {
    var a = 32 - t;
    return e << a >>> a;
  }
  function Wce(e) {
    return [e & 255];
  }
  function $ce(e) {
    return Nb(e[0], 8);
  }
  function efe(e) {
    return [e & 255];
  }
  function h6(e) {
    return wb(e[0], 8);
  }
  function tfe(e) {
    return e = Jce(Number(e)), [e < 0 ? 0 : e > 255 ? 255 : e & 255];
  }
  function rfe(e) {
    return [e >> 8 & 255, e & 255];
  }
  function nfe(e) {
    return Nb(e[0] << 8 | e[1], 16);
  }
  function afe(e) {
    return [e >> 8 & 255, e & 255];
  }
  function ife(e) {
    return wb(e[0] << 8 | e[1], 16);
  }
  function ofe(e) {
    return [e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, e & 255];
  }
  function ufe(e) {
    return Nb(e[0] << 24 | e[1] << 16 | e[2] << 8 | e[3], 32);
  }
  function sfe(e) {
    return [e >> 24 & 255, e >> 16 & 255, e >> 8 & 255, e & 255];
  }
  function lfe(e) {
    return wb(e[0] << 24 | e[1] << 16 | e[2] << 8 | e[3], 32);
  }
  function g6(e, t, a) {
    var o = (1 << t - 1) - 1,
      s,
      l,
      f,
      d,
      m,
      g,
      y;
    function x(b) {
      var S = Jd(b),
        O = b - S;
      return O < .5 ? S : O > .5 || S % 2 ? S + 1 : S;
    }
    for (e !== e ? (l = (1 << t) - 1, f = en(2, a - 1), s = 0) : e === 1 / 0 || e === -1 / 0 ? (l = (1 << t) - 1, f = 0, s = e < 0 ? 1 : 0) : e === 0 ? (l = 0, f = 0, s = 1 / e === -1 / 0 ? 1 : 0) : (s = e < 0, e = Xce(e), e >= en(2, 1 - o) ? (l = Zce(Jd(Qce(e) / Yce), 1023), f = x(e / en(2, l) * en(2, a)), f / en(2, a) >= 2 && (l = l + 1, f = 1), l > o ? (l = (1 << t) - 1, f = 0) : (l = l + o, f = f - en(2, a))) : (l = 0, f = x(e / en(2, 1 - o - a)))), m = [], d = a; d; d -= 1) m.push(f % 2 ? 1 : 0), f = Jd(f / 2);
    for (d = t; d; d -= 1) m.push(l % 2 ? 1 : 0), l = Jd(l / 2);
    for (m.push(s ? 1 : 0), m.reverse(), g = m.join(""), y = []; g.length;) y.push(parseInt(g.substring(0, 8), 2)), g = g.substring(8);
    return y;
  }
  function y6(e, t, a) {
    var o = [],
      s,
      l,
      f,
      d,
      m,
      g,
      y,
      x;
    for (s = e.length; s; s -= 1) for (f = e[s - 1], l = 8; l; l -= 1) o.push(f % 2 ? 1 : 0), f = f >> 1;
    return o.reverse(), d = o.join(""), m = (1 << t - 1) - 1, g = parseInt(d.substring(0, 1), 2) ? -1 : 1, y = parseInt(d.substring(1, 1 + t), 2), x = parseInt(d.substring(1 + t), 2), y === (1 << t) - 1 ? x === 0 ? g * (1 / 0) : NaN : y > 0 ? g * en(2, y - m) * (1 + x / en(2, a)) : x !== 0 ? g * en(2, -(m - 1)) * (x / en(2, a)) : g < 0 ? -0 : 0;
  }
  function cfe(e) {
    return y6(e, 11, 52);
  }
  function ffe(e) {
    return g6(e, 11, 52);
  }
  function pfe(e) {
    return y6(e, 8, 23);
  }
  function dfe(e) {
    return g6(e, 8, 23);
  }
  (function () {
    function e(b) {
      if (b = Ge.ToInt32(b), b < 0) throw new RangeError("ArrayBuffer size is not a small enough positive integer");
      this.byteLength = b, this._bytes = [], this._bytes.length = b;
      var S;
      for (S = 0; S < this.byteLength; S += 1) this._bytes[S] = 0;
      Rb(this);
    }
    ne.ArrayBuffer = ne.ArrayBuffer || e;
    function t() {}
    function a(b, S, O) {
      var _C2;
      return _C2 = function C(_, T, q) {
        var M, B, G, V;
        if (!arguments.length || typeof arguments[0] == "number") {
          if (this.length = Ge.ToInt32(arguments[0]), q < 0) throw new RangeError("ArrayBufferView size is not a small enough positive integer");
          this.byteLength = this.length * this.BYTES_PER_ELEMENT, this.buffer = new e(this.byteLength), this.byteOffset = 0;
        } else if (_typeof(arguments[0]) == "object" && arguments[0].constructor === _C2) for (M = arguments[0], this.length = M.length, this.byteLength = this.length * this.BYTES_PER_ELEMENT, this.buffer = new e(this.byteLength), this.byteOffset = 0, G = 0; G < this.length; G += 1) this._setter(G, M._getter(G));else if (_typeof(arguments[0]) == "object" && !(arguments[0] instanceof e || Ge.Class(arguments[0]) === "ArrayBuffer")) for (B = arguments[0], this.length = Ge.ToUint32(B.length), this.byteLength = this.length * this.BYTES_PER_ELEMENT, this.buffer = new e(this.byteLength), this.byteOffset = 0, G = 0; G < this.length; G += 1) V = B[G], this._setter(G, Number(V));else if (_typeof(arguments[0]) == "object" && (arguments[0] instanceof e || Ge.Class(arguments[0]) === "ArrayBuffer")) {
          if (this.buffer = _, this.byteOffset = Ge.ToUint32(T), this.byteOffset > this.buffer.byteLength) throw new RangeError("byteOffset out of range");
          if (this.byteOffset % this.BYTES_PER_ELEMENT) throw new RangeError("ArrayBuffer length minus the byteOffset is not a multiple of the element size.");
          if (arguments.length < 3) {
            if (this.byteLength = this.buffer.byteLength - this.byteOffset, this.byteLength % this.BYTES_PER_ELEMENT) throw new RangeError("length of buffer minus byteOffset not a multiple of the element size");
            this.length = this.byteLength / this.BYTES_PER_ELEMENT;
          } else this.length = Ge.ToUint32(q), this.byteLength = this.length * this.BYTES_PER_ELEMENT;
          if (this.byteOffset + this.byteLength > this.buffer.byteLength) throw new RangeError("byteOffset and length reference an area beyond the end of the buffer");
        } else throw new TypeError("Unexpected argument type(s)");
        this.constructor = _C2, Rb(this), kce(this);
      }, _C2.prototype = new t(), _C2.prototype.BYTES_PER_ELEMENT = b, _C2.prototype._pack = S, _C2.prototype._unpack = O, _C2.BYTES_PER_ELEMENT = b, _C2.prototype._getter = function (_) {
        if (arguments.length < 1) throw new SyntaxError("Not enough arguments");
        if (_ = Ge.ToUint32(_), !(_ >= this.length)) {
          for (var T = [], q = 0, M = this.byteOffset + _ * this.BYTES_PER_ELEMENT; q < this.BYTES_PER_ELEMENT; q += 1, M += 1) T.push(this.buffer._bytes[M]);
          return this._unpack(T);
        }
      }, _C2.prototype.get = _C2.prototype._getter, _C2.prototype._setter = function (_, T) {
        if (arguments.length < 2) throw new SyntaxError("Not enough arguments");
        if (_ = Ge.ToUint32(_), _ < this.length) {
          var q = this._pack(T),
            M,
            B;
          for (M = 0, B = this.byteOffset + _ * this.BYTES_PER_ELEMENT; M < this.BYTES_PER_ELEMENT; M += 1, B += 1) this.buffer._bytes[B] = q[M];
        }
      }, _C2.prototype.set = function (_, T) {
        if (arguments.length < 1) throw new SyntaxError("Not enough arguments");
        var q, M, B, G, V, te, oe, Q, Z, X;
        if (_typeof(arguments[0]) == "object" && arguments[0].constructor === this.constructor) {
          if (q = arguments[0], B = Ge.ToUint32(arguments[1]), B + q.length > this.length) throw new RangeError("Offset plus length of array is out of range");
          if (Q = this.byteOffset + B * this.BYTES_PER_ELEMENT, Z = q.length * this.BYTES_PER_ELEMENT, q.buffer === this.buffer) {
            for (X = [], V = 0, te = q.byteOffset; V < Z; V += 1, te += 1) X[V] = q.buffer._bytes[te];
            for (V = 0, oe = Q; V < Z; V += 1, oe += 1) this.buffer._bytes[oe] = X[V];
          } else for (V = 0, te = q.byteOffset, oe = Q; V < Z; V += 1, te += 1, oe += 1) this.buffer._bytes[oe] = q.buffer._bytes[te];
        } else if (_typeof(arguments[0]) == "object" && _typeof(arguments[0].length) < "u") {
          if (M = arguments[0], G = Ge.ToUint32(M.length), B = Ge.ToUint32(arguments[1]), B + G > this.length) throw new RangeError("Offset plus length of array is out of range");
          for (V = 0; V < G; V += 1) te = M[V], this._setter(B + V, Number(te));
        } else throw new TypeError("Unexpected argument type(s)");
      }, _C2.prototype.subarray = function (_, T) {
        _ = Ge.ToInt32(_), T = Ge.ToInt32(T), arguments.length < 1 && (_ = 0), arguments.length < 2 && (T = this.length), _ < 0 && (_ = this.length + _), T < 0 && (T = this.length + T), _ = m6(_, 0, this.length), T = m6(T, 0, this.length);
        var q = T - _;
        return q < 0 && (q = 0), new this.constructor(this.buffer, this.byteOffset + _ * this.BYTES_PER_ELEMENT, q);
      }, _C2;
    }
    var o = a(1, Wce, $ce),
      s = a(1, efe, h6),
      l = a(1, tfe, h6),
      f = a(2, rfe, nfe),
      d = a(2, afe, ife),
      m = a(4, ofe, ufe),
      g = a(4, sfe, lfe),
      y = a(4, dfe, pfe),
      x = a(8, ffe, cfe);
    ne.Int8Array = ne.Int8Array || o, ne.Uint8Array = ne.Uint8Array || s, ne.Uint8ClampedArray = ne.Uint8ClampedArray || l, ne.Int16Array = ne.Int16Array || f, ne.Uint16Array = ne.Uint16Array || d, ne.Int32Array = ne.Int32Array || m, ne.Uint32Array = ne.Uint32Array || g, ne.Float32Array = ne.Float32Array || y, ne.Float64Array = ne.Float64Array || x;
  })();
  (function () {
    function e(l, f) {
      return Ge.IsCallable(l.get) ? l.get(f) : l[f];
    }
    var t = function () {
      var l = new ne.Uint16Array([4660]),
        f = new ne.Uint8Array(l.buffer);
      return e(f, 0) === 18;
    }();
    function a(l, f, d) {
      if (arguments.length === 0) l = new ne.ArrayBuffer(0);else if (!(l instanceof ne.ArrayBuffer || Ge.Class(l) === "ArrayBuffer")) throw new TypeError("TypeError");
      if (this.buffer = l || new ne.ArrayBuffer(0), this.byteOffset = Ge.ToUint32(f), this.byteOffset > this.buffer.byteLength) throw new RangeError("byteOffset out of range");
      if (arguments.length < 3 ? this.byteLength = this.buffer.byteLength - this.byteOffset : this.byteLength = Ge.ToUint32(d), this.byteOffset + this.byteLength > this.buffer.byteLength) throw new RangeError("byteOffset and length reference an area beyond the end of the buffer");
      Rb(this);
    }
    function o(l) {
      return function (f, d) {
        if (f = Ge.ToUint32(f), f + l.BYTES_PER_ELEMENT > this.byteLength) throw new RangeError("Array index out of range");
        f += this.byteOffset;
        var m = new ne.Uint8Array(this.buffer, f, l.BYTES_PER_ELEMENT),
          g = [],
          y;
        for (y = 0; y < l.BYTES_PER_ELEMENT; y += 1) g.push(e(m, y));
        return !!d == !!t && g.reverse(), e(new l(new ne.Uint8Array(g).buffer), 0);
      };
    }
    a.prototype.getUint8 = o(ne.Uint8Array), a.prototype.getInt8 = o(ne.Int8Array), a.prototype.getUint16 = o(ne.Uint16Array), a.prototype.getInt16 = o(ne.Int16Array), a.prototype.getUint32 = o(ne.Uint32Array), a.prototype.getInt32 = o(ne.Int32Array), a.prototype.getFloat32 = o(ne.Float32Array), a.prototype.getFloat64 = o(ne.Float64Array);
    function s(l) {
      return function (f, d, m) {
        if (f = Ge.ToUint32(f), f + l.BYTES_PER_ELEMENT > this.byteLength) throw new RangeError("Array index out of range");
        var g = new l([d]),
          y = new ne.Uint8Array(g.buffer),
          x = [],
          b,
          S;
        for (b = 0; b < l.BYTES_PER_ELEMENT; b += 1) x.push(e(y, b));
        !!m == !!t && x.reverse(), S = new ne.Uint8Array(this.buffer, f, l.BYTES_PER_ELEMENT), S.set(x);
      };
    }
    a.prototype.setUint8 = s(ne.Uint8Array), a.prototype.setInt8 = s(ne.Int8Array), a.prototype.setUint16 = s(ne.Uint16Array), a.prototype.setInt16 = s(ne.Int16Array), a.prototype.setUint32 = s(ne.Uint32Array), a.prototype.setInt32 = s(ne.Int32Array), a.prototype.setFloat32 = s(ne.Float32Array), a.prototype.setFloat64 = s(ne.Float64Array), ne.DataView = ne.DataView || a;
  })();
});
var S6 = v(function (P2e, b6) {
  "use strict";

  b6.exports = function (t, a) {
    if (a = a.split(":")[0], t = +t, !t) return !1;
    switch (a) {
      case "http":
      case "ws":
        return t !== 80;
      case "https":
      case "wss":
        return t !== 443;
      case "ftp":
        return t !== 21;
      case "gopher":
        return t !== 70;
      case "file":
        return !1;
    }
    return t !== 0;
  };
});
var q6 = v(function (Db) {
  "use strict";

  var vfe = Object.prototype.hasOwnProperty,
    hfe;
  function E6(e) {
    try {
      return decodeURIComponent(e.replace(/\+/g, " "));
    } catch (_unused53) {
      return null;
    }
  }
  function T6(e) {
    try {
      return encodeURIComponent(e);
    } catch (_unused54) {
      return null;
    }
  }
  function gfe(e) {
    for (var t = /([^=?#&]+)=?([^&]*)/g, a = {}, o; o = t.exec(e);) {
      var s = E6(o[1]),
        l = E6(o[2]);
      s === null || l === null || s in a || (a[s] = l);
    }
    return a;
  }
  function yfe(e, t) {
    t = t || "";
    var a = [],
      o,
      s;
    typeof t != "string" && (t = "?");
    for (s in e) if (vfe.call(e, s)) {
      if (o = e[s], !o && (o === null || o === hfe || isNaN(o)) && (o = ""), s = T6(s), o = T6(o), s === null || o === null) continue;
      a.push(s + "=" + o);
    }
    return a.length ? t + a.join("&") : "";
  }
  Db.stringify = yfe;
  Db.parse = gfe;
});
var M6 = v(function (L2e, w6) {
  "use strict";

  var A6 = S6(),
    em = q6(),
    xfe = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/,
    O6 = /[\n\r\t]/g,
    bfe = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//,
    C6 = /:\d+$/,
    Sfe = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i,
    Efe = /^[a-zA-Z]:/;
  function Ib(e) {
    return (e || "").toString().replace(xfe, "");
  }
  var Bb = [["#", "hash"], ["?", "query"], function (t, a) {
      return Tn(a.protocol) ? t.replace(/\\/g, "/") : t;
    }, ["/", "pathname"], ["@", "auth", 1], [NaN, "host", void 0, 1, 1], [/:(\d*)$/, "port", void 0, 1], [NaN, "hostname", void 0, 1, 1]],
    _6 = {
      hash: 1,
      query: 1
    };
  function R6(e) {
    var t;
    (typeof window === "undefined" ? "undefined" : _typeof(window)) < "u" ? t = window : (typeof global === "undefined" ? "undefined" : _typeof(global)) < "u" ? t = global : (typeof self === "undefined" ? "undefined" : _typeof(self)) < "u" ? t = self : t = {};
    var a = t.location || {};
    e = e || a;
    var o = {},
      s = _typeof(e),
      l;
    if (e.protocol === "blob:") o = new qn(unescape(e.pathname), {});else if (s === "string") {
      o = new qn(e, {});
      for (l in _6) delete o[l];
    } else if (s === "object") {
      for (l in e) l in _6 || (o[l] = e[l]);
      o.slashes === void 0 && (o.slashes = bfe.test(e.href));
    }
    return o;
  }
  function Tn(e) {
    return e === "file:" || e === "ftp:" || e === "http:" || e === "https:" || e === "ws:" || e === "wss:";
  }
  function N6(e, t) {
    e = Ib(e), e = e.replace(O6, ""), t = t || {};
    var a = Sfe.exec(e),
      o = a[1] ? a[1].toLowerCase() : "",
      s = !!a[2],
      l = !!a[3],
      f = 0,
      d;
    return s ? l ? (d = a[2] + a[3] + a[4], f = a[2].length + a[3].length) : (d = a[2] + a[4], f = a[2].length) : l ? (d = a[3] + a[4], f = a[3].length) : d = a[4], o === "file:" ? f >= 2 && (d = d.slice(2)) : Tn(o) ? d = a[4] : o ? s && (d = d.slice(2)) : f >= 2 && Tn(t.protocol) && (d = a[4]), {
      protocol: o,
      slashes: s || Tn(o),
      slashesCount: f,
      rest: d
    };
  }
  function Tfe(e, t) {
    if (e === "") return t;
    for (var a = (t || "/").split("/").slice(0, -1).concat(e.split("/")), o = a.length, s = a[o - 1], l = !1, f = 0; o--;) a[o] === "." ? a.splice(o, 1) : a[o] === ".." ? (a.splice(o, 1), f++) : f && (o === 0 && (l = !0), a.splice(o, 1), f--);
    return l && a.unshift(""), (s === "." || s === "..") && a.push(""), a.join("/");
  }
  function qn(e, t, a) {
    if (e = Ib(e), e = e.replace(O6, ""), !(this instanceof qn)) return new qn(e, t, a);
    var o,
      s,
      l,
      f,
      d,
      m,
      g = Bb.slice(),
      y = _typeof(t),
      x = this,
      b = 0;
    for (y !== "object" && y !== "string" && (a = t, t = null), a && typeof a != "function" && (a = em.parse), t = R6(t), s = N6(e || "", t), o = !s.protocol && !s.slashes, x.slashes = s.slashes || o && t.slashes, x.protocol = s.protocol || t.protocol || "", e = s.rest, (s.protocol === "file:" && (s.slashesCount !== 2 || Efe.test(e)) || !s.slashes && (s.protocol || s.slashesCount < 2 || !Tn(x.protocol))) && (g[3] = [/(.*)/, "pathname"]); b < g.length; b++) {
      if (f = g[b], typeof f == "function") {
        e = f(e, x);
        continue;
      }
      l = f[0], m = f[1], l !== l ? x[m] = e : typeof l == "string" ? (d = l === "@" ? e.lastIndexOf(l) : e.indexOf(l), ~d && (typeof f[2] == "number" ? (x[m] = e.slice(0, d), e = e.slice(d + f[2])) : (x[m] = e.slice(d), e = e.slice(0, d)))) : (d = l.exec(e)) && (x[m] = d[1], e = e.slice(0, d.index)), x[m] = x[m] || o && f[3] && t[m] || "", f[4] && (x[m] = x[m].toLowerCase());
    }
    a && (x.query = a(x.query)), o && t.slashes && x.pathname.charAt(0) !== "/" && (x.pathname !== "" || t.pathname !== "") && (x.pathname = Tfe(x.pathname, t.pathname)), x.pathname.charAt(0) !== "/" && Tn(x.protocol) && (x.pathname = "/" + x.pathname), A6(x.port, x.protocol) || (x.host = x.hostname, x.port = ""), x.username = x.password = "", x.auth && (d = x.auth.indexOf(":"), ~d ? (x.username = x.auth.slice(0, d), x.username = encodeURIComponent(decodeURIComponent(x.username)), x.password = x.auth.slice(d + 1), x.password = encodeURIComponent(decodeURIComponent(x.password))) : x.username = encodeURIComponent(decodeURIComponent(x.auth)), x.auth = x.password ? x.username + ":" + x.password : x.username), x.origin = x.protocol !== "file:" && Tn(x.protocol) && x.host ? x.protocol + "//" + x.host : "null", x.href = x.toString();
  }
  function qfe(e, t, a) {
    var o = this;
    switch (e) {
      case "query":
        typeof t == "string" && t.length && (t = (a || em.parse)(t)), o[e] = t;
        break;
      case "port":
        o[e] = t, A6(t, o.protocol) ? t && (o.host = o.hostname + ":" + t) : (o.host = o.hostname, o[e] = "");
        break;
      case "hostname":
        o[e] = t, o.port && (t += ":" + o.port), o.host = t;
        break;
      case "host":
        o[e] = t, C6.test(t) ? (t = t.split(":"), o.port = t.pop(), o.hostname = t.join(":")) : (o.hostname = t, o.port = "");
        break;
      case "protocol":
        o.protocol = t.toLowerCase(), o.slashes = !a;
        break;
      case "pathname":
      case "hash":
        if (t) {
          var s = e === "pathname" ? "/" : "#";
          o[e] = t.charAt(0) !== s ? s + t : t;
        } else o[e] = t;
        break;
      case "username":
      case "password":
        o[e] = encodeURIComponent(t);
        break;
      case "auth":
        var l = t.indexOf(":");
        ~l ? (o.username = t.slice(0, l), o.username = encodeURIComponent(decodeURIComponent(o.username)), o.password = t.slice(l + 1), o.password = encodeURIComponent(decodeURIComponent(o.password))) : o.username = encodeURIComponent(decodeURIComponent(t));
    }
    for (var f = 0; f < Bb.length; f++) {
      var d = Bb[f];
      d[4] && (o[d[1]] = o[d[1]].toLowerCase());
    }
    return o.auth = o.password ? o.username + ":" + o.password : o.username, o.origin = o.protocol !== "file:" && Tn(o.protocol) && o.host ? o.protocol + "//" + o.host : "null", o.href = o.toString(), o;
  }
  function _fe(e) {
    (!e || typeof e != "function") && (e = em.stringify);
    var t,
      a = this,
      o = a.host,
      s = a.protocol;
    s && s.charAt(s.length - 1) !== ":" && (s += ":");
    var l = s + (a.protocol && a.slashes || Tn(a.protocol) ? "//" : "");
    return a.username ? (l += a.username, a.password && (l += ":" + a.password), l += "@") : a.password ? (l += ":" + a.password, l += "@") : a.protocol !== "file:" && Tn(a.protocol) && !o && a.pathname !== "/" && (l += "@"), (o[o.length - 1] === ":" || C6.test(a.hostname) && !a.port) && (o += ":"), l += o + a.pathname, t = _typeof(a.query) == "object" ? e(a.query) : a.query, t && (l += t.charAt(0) !== "?" ? "?" + t : t), a.hash && (l += a.hash), l;
  }
  qn.prototype = {
    set: qfe,
    toString: _fe
  };
  qn.extractProtocol = N6;
  qn.location = R6;
  qn.trimLeft = Ib;
  qn.qs = em;
  w6.exports = qn;
});
var U6 = v(function (tm) {
  "use strict";

  tm.byteLength = Ofe;
  tm.toByteArray = Rfe;
  tm.fromByteArray = Mfe;
  var _n = [],
    Br = [],
    Afe = (typeof Uint8Array === "undefined" ? "undefined" : _typeof(Uint8Array)) < "u" ? Uint8Array : Array,
    zb = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (oo = 0, I6 = zb.length; oo < I6; ++oo) _n[oo] = zb[oo], Br[zb.charCodeAt(oo)] = oo;
  var oo, I6;
  Br[45] = 62;
  Br[95] = 63;
  function z6(e) {
    var t = e.length;
    if (t % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var a = e.indexOf("=");
    a === -1 && (a = t);
    var o = a === t ? 0 : 4 - a % 4;
    return [a, o];
  }
  function Ofe(e) {
    var t = z6(e),
      a = t[0],
      o = t[1];
    return (a + o) * 3 / 4 - o;
  }
  function Cfe(e, t, a) {
    return (t + a) * 3 / 4 - a;
  }
  function Rfe(e) {
    var t,
      a = z6(e),
      o = a[0],
      s = a[1],
      l = new Afe(Cfe(e, o, s)),
      f = 0,
      d = s > 0 ? o - 4 : o,
      m;
    for (m = 0; m < d; m += 4) t = Br[e.charCodeAt(m)] << 18 | Br[e.charCodeAt(m + 1)] << 12 | Br[e.charCodeAt(m + 2)] << 6 | Br[e.charCodeAt(m + 3)], l[f++] = t >> 16 & 255, l[f++] = t >> 8 & 255, l[f++] = t & 255;
    return s === 2 && (t = Br[e.charCodeAt(m)] << 2 | Br[e.charCodeAt(m + 1)] >> 4, l[f++] = t & 255), s === 1 && (t = Br[e.charCodeAt(m)] << 10 | Br[e.charCodeAt(m + 1)] << 4 | Br[e.charCodeAt(m + 2)] >> 2, l[f++] = t >> 8 & 255, l[f++] = t & 255), l;
  }
  function Nfe(e) {
    return _n[e >> 18 & 63] + _n[e >> 12 & 63] + _n[e >> 6 & 63] + _n[e & 63];
  }
  function wfe(e, t, a) {
    for (var o, s = [], l = t; l < a; l += 3) o = (e[l] << 16 & 16711680) + (e[l + 1] << 8 & 65280) + (e[l + 2] & 255), s.push(Nfe(o));
    return s.join("");
  }
  function Mfe(e) {
    for (var t, a = e.length, o = a % 3, s = [], l = 16383, f = 0, d = a - o; f < d; f += l) s.push(wfe(e, f, f + l > d ? d : f + l));
    return o === 1 ? (t = e[a - 1], s.push(_n[t >> 2] + _n[t << 4 & 63] + "==")) : o === 2 && (t = (e[a - 2] << 8) + e[a - 1], s.push(_n[t >> 10] + _n[t >> 4 & 63] + _n[t << 2 & 63] + "=")), s.join("");
  }
});
var P6 = v(function (Ub) {
  Ub.read = function (e, t, a, o, s) {
    var l,
      f,
      d = s * 8 - o - 1,
      m = (1 << d) - 1,
      g = m >> 1,
      y = -7,
      x = a ? s - 1 : 0,
      b = a ? -1 : 1,
      S = e[t + x];
    for (x += b, l = S & (1 << -y) - 1, S >>= -y, y += d; y > 0; l = l * 256 + e[t + x], x += b, y -= 8);
    for (f = l & (1 << -y) - 1, l >>= -y, y += o; y > 0; f = f * 256 + e[t + x], x += b, y -= 8);
    if (l === 0) l = 1 - g;else {
      if (l === m) return f ? NaN : (S ? -1 : 1) * (1 / 0);
      f = f + Math.pow(2, o), l = l - g;
    }
    return (S ? -1 : 1) * f * Math.pow(2, l - o);
  };
  Ub.write = function (e, t, a, o, s, l) {
    var f,
      d,
      m,
      g = l * 8 - s - 1,
      y = (1 << g) - 1,
      x = y >> 1,
      b = s === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
      S = o ? 0 : l - 1,
      O = o ? 1 : -1,
      C = t < 0 || t === 0 && 1 / t < 0 ? 1 : 0;
    for (t = Math.abs(t), isNaN(t) || t === 1 / 0 ? (d = isNaN(t) ? 1 : 0, f = y) : (f = Math.floor(Math.log(t) / Math.LN2), t * (m = Math.pow(2, -f)) < 1 && (f--, m *= 2), f + x >= 1 ? t += b / m : t += b * Math.pow(2, 1 - x), t * m >= 2 && (f++, m /= 2), f + x >= y ? (d = 0, f = y) : f + x >= 1 ? (d = (t * m - 1) * Math.pow(2, s), f = f + x) : (d = t * Math.pow(2, x - 1) * Math.pow(2, s), f = 0)); s >= 8; e[a + S] = d & 255, S += O, d /= 256, s -= 8);
    for (f = f << s | d, g += s; g > 0; e[a + S] = f & 255, S += O, f /= 256, g -= 8);
    e[a + S - O] |= C * 128;
  };
});
var tz = v(function (Ku) {
  "use strict";

  var Pb = U6(),
    Fu = P6(),
    j6 = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
  Ku.Buffer = D;
  Ku.SlowBuffer = Pfe;
  Ku.INSPECT_MAX_BYTES = 50;
  var rm = 2147483647;
  Ku.kMaxLength = rm;
  D.TYPED_ARRAY_SUPPORT = Dfe();
  !D.TYPED_ARRAY_SUPPORT && (typeof console === "undefined" ? "undefined" : _typeof(console)) < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function Dfe() {
    try {
      var e = new Uint8Array(1),
        t = {
          foo: function foo() {
            return 42;
          }
        };
      return Object.setPrototypeOf(t, Uint8Array.prototype), Object.setPrototypeOf(e, t), e.foo() === 42;
    } catch (_unused55) {
      return !1;
    }
  }
  Object.defineProperty(D.prototype, "parent", {
    enumerable: !0,
    get: function get() {
      if (D.isBuffer(this)) return this.buffer;
    }
  });
  Object.defineProperty(D.prototype, "offset", {
    enumerable: !0,
    get: function get() {
      if (D.isBuffer(this)) return this.byteOffset;
    }
  });
  function oa(e) {
    if (e > rm) throw new RangeError('The value "' + e + '" is invalid for option "size"');
    var t = new Uint8Array(e);
    return Object.setPrototypeOf(t, D.prototype), t;
  }
  function D(e, t, a) {
    if (typeof e == "number") {
      if (typeof t == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
      return Fb(e);
    }
    return G6(e, t, a);
  }
  D.poolSize = 8192;
  function G6(e, t, a) {
    if (typeof e == "string") return Ife(e, t);
    if (ArrayBuffer.isView(e)) return zfe(e);
    if (e == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + _typeof(e));
    if (An(e, ArrayBuffer) || e && An(e.buffer, ArrayBuffer) || (typeof SharedArrayBuffer === "undefined" ? "undefined" : _typeof(SharedArrayBuffer)) < "u" && (An(e, SharedArrayBuffer) || e && An(e.buffer, SharedArrayBuffer))) return Lb(e, t, a);
    if (typeof e == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    var o = e.valueOf && e.valueOf();
    if (o != null && o !== e) return D.from(o, t, a);
    var s = Ufe(e);
    if (s) return s;
    if ((typeof Symbol === "undefined" ? "undefined" : _typeof(Symbol)) < "u" && Symbol.toPrimitive != null && typeof e[Symbol.toPrimitive] == "function") return D.from(e[Symbol.toPrimitive]("string"), t, a);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + _typeof(e));
  }
  D.from = function (e, t, a) {
    return G6(e, t, a);
  };
  Object.setPrototypeOf(D.prototype, Uint8Array.prototype);
  Object.setPrototypeOf(D, Uint8Array);
  function K6(e) {
    if (typeof e != "number") throw new TypeError('"size" argument must be of type number');
    if (e < 0) throw new RangeError('The value "' + e + '" is invalid for option "size"');
  }
  function Bfe(e, t, a) {
    return K6(e), e <= 0 ? oa(e) : t !== void 0 ? typeof a == "string" ? oa(e).fill(t, a) : oa(e).fill(t) : oa(e);
  }
  D.alloc = function (e, t, a) {
    return Bfe(e, t, a);
  };
  function Fb(e) {
    return K6(e), oa(e < 0 ? 0 : Gb(e) | 0);
  }
  D.allocUnsafe = function (e) {
    return Fb(e);
  };
  D.allocUnsafeSlow = function (e) {
    return Fb(e);
  };
  function Ife(e, t) {
    if ((typeof t != "string" || t === "") && (t = "utf8"), !D.isEncoding(t)) throw new TypeError("Unknown encoding: " + t);
    var a = V6(e, t) | 0,
      o = oa(a),
      s = o.write(e, t);
    return s !== a && (o = o.slice(0, s)), o;
  }
  function jb(e) {
    var t = e.length < 0 ? 0 : Gb(e.length) | 0,
      a = oa(t);
    for (var o = 0; o < t; o += 1) a[o] = e[o] & 255;
    return a;
  }
  function zfe(e) {
    if (An(e, Uint8Array)) {
      var t = new Uint8Array(e);
      return Lb(t.buffer, t.byteOffset, t.byteLength);
    }
    return jb(e);
  }
  function Lb(e, t, a) {
    if (t < 0 || e.byteLength < t) throw new RangeError('"offset" is outside of buffer bounds');
    if (e.byteLength < t + (a || 0)) throw new RangeError('"length" is outside of buffer bounds');
    var o;
    return t === void 0 && a === void 0 ? o = new Uint8Array(e) : a === void 0 ? o = new Uint8Array(e, t) : o = new Uint8Array(e, t, a), Object.setPrototypeOf(o, D.prototype), o;
  }
  function Ufe(e) {
    if (D.isBuffer(e)) {
      var t = Gb(e.length) | 0,
        a = oa(t);
      return a.length === 0 || e.copy(a, 0, 0, t), a;
    }
    if (e.length !== void 0) return typeof e.length != "number" || Vb(e.length) ? oa(0) : jb(e);
    if (e.type === "Buffer" && Array.isArray(e.data)) return jb(e.data);
  }
  function Gb(e) {
    if (e >= rm) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + rm.toString(16) + " bytes");
    return e | 0;
  }
  function Pfe(e) {
    return +e != e && (e = 0), D.alloc(+e);
  }
  D.isBuffer = function (t) {
    return t != null && t._isBuffer === !0 && t !== D.prototype;
  };
  D.compare = function (t, a) {
    if (An(t, Uint8Array) && (t = D.from(t, t.offset, t.byteLength)), An(a, Uint8Array) && (a = D.from(a, a.offset, a.byteLength)), !D.isBuffer(t) || !D.isBuffer(a)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (t === a) return 0;
    var o = t.length,
      s = a.length;
    for (var l = 0, f = Math.min(o, s); l < f; ++l) if (t[l] !== a[l]) {
      o = t[l], s = a[l];
      break;
    }
    return o < s ? -1 : s < o ? 1 : 0;
  };
  D.isEncoding = function (t) {
    switch (String(t).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return !0;
      default:
        return !1;
    }
  };
  D.concat = function (t, a) {
    if (!Array.isArray(t)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (t.length === 0) return D.alloc(0);
    var o;
    if (a === void 0) for (a = 0, o = 0; o < t.length; ++o) a += t[o].length;
    var s = D.allocUnsafe(a),
      l = 0;
    for (o = 0; o < t.length; ++o) {
      var f = t[o];
      if (An(f, Uint8Array)) l + f.length > s.length ? (D.isBuffer(f) || (f = D.from(f)), f.copy(s, l)) : Uint8Array.prototype.set.call(s, f, l);else if (D.isBuffer(f)) f.copy(s, l);else throw new TypeError('"list" argument must be an Array of Buffers');
      l += f.length;
    }
    return s;
  };
  function V6(e, t) {
    if (D.isBuffer(e)) return e.length;
    if (ArrayBuffer.isView(e) || An(e, ArrayBuffer)) return e.byteLength;
    if (typeof e != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + _typeof(e));
    var a = e.length,
      o = arguments.length > 2 && arguments[2] === !0;
    if (!o && a === 0) return 0;
    var s = !1;
    for (;;) switch (t) {
      case "ascii":
      case "latin1":
      case "binary":
        return a;
      case "utf8":
      case "utf-8":
        return Hb(e).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return a * 2;
      case "hex":
        return a >>> 1;
      case "base64":
        return ez(e).length;
      default:
        if (s) return o ? -1 : Hb(e).length;
        t = ("" + t).toLowerCase(), s = !0;
    }
  }
  D.byteLength = V6;
  function jfe(e, t, a) {
    var o = !1;
    if ((t === void 0 || t < 0) && (t = 0), t > this.length || ((a === void 0 || a > this.length) && (a = this.length), a <= 0) || (a >>>= 0, t >>>= 0, a <= t)) return "";
    for (e || (e = "utf8");;) switch (e) {
      case "hex":
        return Zfe(this, t, a);
      case "utf8":
      case "utf-8":
        return X6(this, t, a);
      case "ascii":
        return Xfe(this, t, a);
      case "latin1":
      case "binary":
        return Qfe(this, t, a);
      case "base64":
        return Vfe(this, t, a);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return Jfe(this, t, a);
      default:
        if (o) throw new TypeError("Unknown encoding: " + e);
        e = (e + "").toLowerCase(), o = !0;
    }
  }
  D.prototype._isBuffer = !0;
  function uo(e, t, a) {
    var o = e[t];
    e[t] = e[a], e[a] = o;
  }
  D.prototype.swap16 = function () {
    var t = this.length;
    if (t % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var a = 0; a < t; a += 2) uo(this, a, a + 1);
    return this;
  };
  D.prototype.swap32 = function () {
    var t = this.length;
    if (t % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var a = 0; a < t; a += 4) uo(this, a, a + 3), uo(this, a + 1, a + 2);
    return this;
  };
  D.prototype.swap64 = function () {
    var t = this.length;
    if (t % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var a = 0; a < t; a += 8) uo(this, a, a + 7), uo(this, a + 1, a + 6), uo(this, a + 2, a + 5), uo(this, a + 3, a + 4);
    return this;
  };
  D.prototype.toString = function () {
    var t = this.length;
    return t === 0 ? "" : arguments.length === 0 ? X6(this, 0, t) : jfe.apply(this, arguments);
  };
  D.prototype.toLocaleString = D.prototype.toString;
  D.prototype.equals = function (t) {
    if (!D.isBuffer(t)) throw new TypeError("Argument must be a Buffer");
    return this === t ? !0 : D.compare(this, t) === 0;
  };
  D.prototype.inspect = function () {
    var t = "",
      a = Ku.INSPECT_MAX_BYTES;
    return t = this.toString("hex", 0, a).replace(/(.{2})/g, "$1 ").trim(), this.length > a && (t += " ... "), "<Buffer " + t + ">";
  };
  j6 && (D.prototype[j6] = D.prototype.inspect);
  D.prototype.compare = function (t, a, o, s, l) {
    if (An(t, Uint8Array) && (t = D.from(t, t.offset, t.byteLength)), !D.isBuffer(t)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + _typeof(t));
    if (a === void 0 && (a = 0), o === void 0 && (o = t ? t.length : 0), s === void 0 && (s = 0), l === void 0 && (l = this.length), a < 0 || o > t.length || s < 0 || l > this.length) throw new RangeError("out of range index");
    if (s >= l && a >= o) return 0;
    if (s >= l) return -1;
    if (a >= o) return 1;
    if (a >>>= 0, o >>>= 0, s >>>= 0, l >>>= 0, this === t) return 0;
    var f = l - s,
      d = o - a,
      m = Math.min(f, d),
      g = this.slice(s, l),
      y = t.slice(a, o);
    for (var x = 0; x < m; ++x) if (g[x] !== y[x]) {
      f = g[x], d = y[x];
      break;
    }
    return f < d ? -1 : d < f ? 1 : 0;
  };
  function Y6(e, t, a, o, s) {
    if (e.length === 0) return -1;
    if (typeof a == "string" ? (o = a, a = 0) : a > 2147483647 ? a = 2147483647 : a < -2147483648 && (a = -2147483648), a = +a, Vb(a) && (a = s ? 0 : e.length - 1), a < 0 && (a = e.length + a), a >= e.length) {
      if (s) return -1;
      a = e.length - 1;
    } else if (a < 0) if (s) a = 0;else return -1;
    if (typeof t == "string" && (t = D.from(t, o)), D.isBuffer(t)) return t.length === 0 ? -1 : L6(e, t, a, o, s);
    if (typeof t == "number") return t = t & 255, typeof Uint8Array.prototype.indexOf == "function" ? s ? Uint8Array.prototype.indexOf.call(e, t, a) : Uint8Array.prototype.lastIndexOf.call(e, t, a) : L6(e, [t], a, o, s);
    throw new TypeError("val must be string, number or Buffer");
  }
  function L6(e, t, a, o, s) {
    var l = 1,
      f = e.length,
      d = t.length;
    if (o !== void 0 && (o = String(o).toLowerCase(), o === "ucs2" || o === "ucs-2" || o === "utf16le" || o === "utf-16le")) {
      if (e.length < 2 || t.length < 2) return -1;
      l = 2, f /= 2, d /= 2, a /= 2;
    }
    function m(y, x) {
      return l === 1 ? y[x] : y.readUInt16BE(x * l);
    }
    var g;
    if (s) {
      var y = -1;
      for (g = a; g < f; g++) if (m(e, g) === m(t, y === -1 ? 0 : g - y)) {
        if (y === -1 && (y = g), g - y + 1 === d) return y * l;
      } else y !== -1 && (g -= g - y), y = -1;
    } else for (a + d > f && (a = f - d), g = a; g >= 0; g--) {
      var _y2 = !0;
      for (var x = 0; x < d; x++) if (m(e, g + x) !== m(t, x)) {
        _y2 = !1;
        break;
      }
      if (_y2) return g;
    }
    return -1;
  }
  D.prototype.includes = function (t, a, o) {
    return this.indexOf(t, a, o) !== -1;
  };
  D.prototype.indexOf = function (t, a, o) {
    return Y6(this, t, a, o, !0);
  };
  D.prototype.lastIndexOf = function (t, a, o) {
    return Y6(this, t, a, o, !1);
  };
  function Lfe(e, t, a, o) {
    a = Number(a) || 0;
    var s = e.length - a;
    o ? (o = Number(o), o > s && (o = s)) : o = s;
    var l = t.length;
    o > l / 2 && (o = l / 2);
    var f;
    for (f = 0; f < o; ++f) {
      var d = parseInt(t.substr(f * 2, 2), 16);
      if (Vb(d)) return f;
      e[a + f] = d;
    }
    return f;
  }
  function Hfe(e, t, a, o) {
    return nm(Hb(t, e.length - a), e, a, o);
  }
  function Ffe(e, t, a, o) {
    return nm(epe(t), e, a, o);
  }
  function Gfe(e, t, a, o) {
    return nm(ez(t), e, a, o);
  }
  function Kfe(e, t, a, o) {
    return nm(tpe(t, e.length - a), e, a, o);
  }
  D.prototype.write = function (t, a, o, s) {
    if (a === void 0) s = "utf8", o = this.length, a = 0;else if (o === void 0 && typeof a == "string") s = a, o = this.length, a = 0;else if (isFinite(a)) a = a >>> 0, isFinite(o) ? (o = o >>> 0, s === void 0 && (s = "utf8")) : (s = o, o = void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    var l = this.length - a;
    if ((o === void 0 || o > l) && (o = l), t.length > 0 && (o < 0 || a < 0) || a > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    s || (s = "utf8");
    var f = !1;
    for (;;) switch (s) {
      case "hex":
        return Lfe(this, t, a, o);
      case "utf8":
      case "utf-8":
        return Hfe(this, t, a, o);
      case "ascii":
      case "latin1":
      case "binary":
        return Ffe(this, t, a, o);
      case "base64":
        return Gfe(this, t, a, o);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return Kfe(this, t, a, o);
      default:
        if (f) throw new TypeError("Unknown encoding: " + s);
        s = ("" + s).toLowerCase(), f = !0;
    }
  };
  D.prototype.toJSON = function () {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function Vfe(e, t, a) {
    return t === 0 && a === e.length ? Pb.fromByteArray(e) : Pb.fromByteArray(e.slice(t, a));
  }
  function X6(e, t, a) {
    a = Math.min(e.length, a);
    var o = [],
      s = t;
    for (; s < a;) {
      var l = e[s],
        f = null,
        d = l > 239 ? 4 : l > 223 ? 3 : l > 191 ? 2 : 1;
      if (s + d <= a) {
        var m = void 0,
          g = void 0,
          y = void 0,
          x = void 0;
        switch (d) {
          case 1:
            l < 128 && (f = l);
            break;
          case 2:
            m = e[s + 1], (m & 192) === 128 && (x = (l & 31) << 6 | m & 63, x > 127 && (f = x));
            break;
          case 3:
            m = e[s + 1], g = e[s + 2], (m & 192) === 128 && (g & 192) === 128 && (x = (l & 15) << 12 | (m & 63) << 6 | g & 63, x > 2047 && (x < 55296 || x > 57343) && (f = x));
            break;
          case 4:
            m = e[s + 1], g = e[s + 2], y = e[s + 3], (m & 192) === 128 && (g & 192) === 128 && (y & 192) === 128 && (x = (l & 15) << 18 | (m & 63) << 12 | (g & 63) << 6 | y & 63, x > 65535 && x < 1114112 && (f = x));
        }
      }
      f === null ? (f = 65533, d = 1) : f > 65535 && (f -= 65536, o.push(f >>> 10 & 1023 | 55296), f = 56320 | f & 1023), o.push(f), s += d;
    }
    return Yfe(o);
  }
  var H6 = 4096;
  function Yfe(e) {
    var t = e.length;
    if (t <= H6) return String.fromCharCode.apply(String, e);
    var a = "",
      o = 0;
    for (; o < t;) a += String.fromCharCode.apply(String, e.slice(o, o += H6));
    return a;
  }
  function Xfe(e, t, a) {
    var o = "";
    a = Math.min(e.length, a);
    for (var s = t; s < a; ++s) o += String.fromCharCode(e[s] & 127);
    return o;
  }
  function Qfe(e, t, a) {
    var o = "";
    a = Math.min(e.length, a);
    for (var s = t; s < a; ++s) o += String.fromCharCode(e[s]);
    return o;
  }
  function Zfe(e, t, a) {
    var o = e.length;
    (!t || t < 0) && (t = 0), (!a || a < 0 || a > o) && (a = o);
    var s = "";
    for (var l = t; l < a; ++l) s += rpe[e[l]];
    return s;
  }
  function Jfe(e, t, a) {
    var o = e.slice(t, a),
      s = "";
    for (var l = 0; l < o.length - 1; l += 2) s += String.fromCharCode(o[l] + o[l + 1] * 256);
    return s;
  }
  D.prototype.slice = function (t, a) {
    var o = this.length;
    t = ~~t, a = a === void 0 ? o : ~~a, t < 0 ? (t += o, t < 0 && (t = 0)) : t > o && (t = o), a < 0 ? (a += o, a < 0 && (a = 0)) : a > o && (a = o), a < t && (a = t);
    var s = this.subarray(t, a);
    return Object.setPrototypeOf(s, D.prototype), s;
  };
  function yt(e, t, a) {
    if (e % 1 !== 0 || e < 0) throw new RangeError("offset is not uint");
    if (e + t > a) throw new RangeError("Trying to access beyond buffer length");
  }
  D.prototype.readUintLE = D.prototype.readUIntLE = function (t, a, o) {
    t = t >>> 0, a = a >>> 0, o || yt(t, a, this.length);
    var s = this[t],
      l = 1,
      f = 0;
    for (; ++f < a && (l *= 256);) s += this[t + f] * l;
    return s;
  };
  D.prototype.readUintBE = D.prototype.readUIntBE = function (t, a, o) {
    t = t >>> 0, a = a >>> 0, o || yt(t, a, this.length);
    var s = this[t + --a],
      l = 1;
    for (; a > 0 && (l *= 256);) s += this[t + --a] * l;
    return s;
  };
  D.prototype.readUint8 = D.prototype.readUInt8 = function (t, a) {
    return t = t >>> 0, a || yt(t, 1, this.length), this[t];
  };
  D.prototype.readUint16LE = D.prototype.readUInt16LE = function (t, a) {
    return t = t >>> 0, a || yt(t, 2, this.length), this[t] | this[t + 1] << 8;
  };
  D.prototype.readUint16BE = D.prototype.readUInt16BE = function (t, a) {
    return t = t >>> 0, a || yt(t, 2, this.length), this[t] << 8 | this[t + 1];
  };
  D.prototype.readUint32LE = D.prototype.readUInt32LE = function (t, a) {
    return t = t >>> 0, a || yt(t, 4, this.length), (this[t] | this[t + 1] << 8 | this[t + 2] << 16) + this[t + 3] * 16777216;
  };
  D.prototype.readUint32BE = D.prototype.readUInt32BE = function (t, a) {
    return t = t >>> 0, a || yt(t, 4, this.length), this[t] * 16777216 + (this[t + 1] << 16 | this[t + 2] << 8 | this[t + 3]);
  };
  D.prototype.readBigUInt64LE = li(function (t) {
    t = t >>> 0, Gu(t, "offset");
    var a = this[t],
      o = this[t + 7];
    (a === void 0 || o === void 0) && ac(t, this.length - 8);
    var s = a + this[++t] * Math.pow(2, 8) + this[++t] * Math.pow(2, 16) + this[++t] * Math.pow(2, 24),
      l = this[++t] + this[++t] * Math.pow(2, 8) + this[++t] * Math.pow(2, 16) + o * Math.pow(2, 24);
    return BigInt(s) + (BigInt(l) << BigInt(32));
  });
  D.prototype.readBigUInt64BE = li(function (t) {
    t = t >>> 0, Gu(t, "offset");
    var a = this[t],
      o = this[t + 7];
    (a === void 0 || o === void 0) && ac(t, this.length - 8);
    var s = a * Math.pow(2, 24) + this[++t] * Math.pow(2, 16) + this[++t] * Math.pow(2, 8) + this[++t],
      l = this[++t] * Math.pow(2, 24) + this[++t] * Math.pow(2, 16) + this[++t] * Math.pow(2, 8) + o;
    return (BigInt(s) << BigInt(32)) + BigInt(l);
  });
  D.prototype.readIntLE = function (t, a, o) {
    t = t >>> 0, a = a >>> 0, o || yt(t, a, this.length);
    var s = this[t],
      l = 1,
      f = 0;
    for (; ++f < a && (l *= 256);) s += this[t + f] * l;
    return l *= 128, s >= l && (s -= Math.pow(2, 8 * a)), s;
  };
  D.prototype.readIntBE = function (t, a, o) {
    t = t >>> 0, a = a >>> 0, o || yt(t, a, this.length);
    var s = a,
      l = 1,
      f = this[t + --s];
    for (; s > 0 && (l *= 256);) f += this[t + --s] * l;
    return l *= 128, f >= l && (f -= Math.pow(2, 8 * a)), f;
  };
  D.prototype.readInt8 = function (t, a) {
    return t = t >>> 0, a || yt(t, 1, this.length), this[t] & 128 ? (255 - this[t] + 1) * -1 : this[t];
  };
  D.prototype.readInt16LE = function (t, a) {
    t = t >>> 0, a || yt(t, 2, this.length);
    var o = this[t] | this[t + 1] << 8;
    return o & 32768 ? o | 4294901760 : o;
  };
  D.prototype.readInt16BE = function (t, a) {
    t = t >>> 0, a || yt(t, 2, this.length);
    var o = this[t + 1] | this[t] << 8;
    return o & 32768 ? o | 4294901760 : o;
  };
  D.prototype.readInt32LE = function (t, a) {
    return t = t >>> 0, a || yt(t, 4, this.length), this[t] | this[t + 1] << 8 | this[t + 2] << 16 | this[t + 3] << 24;
  };
  D.prototype.readInt32BE = function (t, a) {
    return t = t >>> 0, a || yt(t, 4, this.length), this[t] << 24 | this[t + 1] << 16 | this[t + 2] << 8 | this[t + 3];
  };
  D.prototype.readBigInt64LE = li(function (t) {
    t = t >>> 0, Gu(t, "offset");
    var a = this[t],
      o = this[t + 7];
    (a === void 0 || o === void 0) && ac(t, this.length - 8);
    var s = this[t + 4] + this[t + 5] * Math.pow(2, 8) + this[t + 6] * Math.pow(2, 16) + (o << 24);
    return (BigInt(s) << BigInt(32)) + BigInt(a + this[++t] * Math.pow(2, 8) + this[++t] * Math.pow(2, 16) + this[++t] * Math.pow(2, 24));
  });
  D.prototype.readBigInt64BE = li(function (t) {
    t = t >>> 0, Gu(t, "offset");
    var a = this[t],
      o = this[t + 7];
    (a === void 0 || o === void 0) && ac(t, this.length - 8);
    var s = (a << 24) + this[++t] * Math.pow(2, 16) + this[++t] * Math.pow(2, 8) + this[++t];
    return (BigInt(s) << BigInt(32)) + BigInt(this[++t] * Math.pow(2, 24) + this[++t] * Math.pow(2, 16) + this[++t] * Math.pow(2, 8) + o);
  });
  D.prototype.readFloatLE = function (t, a) {
    return t = t >>> 0, a || yt(t, 4, this.length), Fu.read(this, t, !0, 23, 4);
  };
  D.prototype.readFloatBE = function (t, a) {
    return t = t >>> 0, a || yt(t, 4, this.length), Fu.read(this, t, !1, 23, 4);
  };
  D.prototype.readDoubleLE = function (t, a) {
    return t = t >>> 0, a || yt(t, 8, this.length), Fu.read(this, t, !0, 52, 8);
  };
  D.prototype.readDoubleBE = function (t, a) {
    return t = t >>> 0, a || yt(t, 8, this.length), Fu.read(this, t, !1, 52, 8);
  };
  function ir(e, t, a, o, s, l) {
    if (!D.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (t > s || t < l) throw new RangeError('"value" argument is out of bounds');
    if (a + o > e.length) throw new RangeError("Index out of range");
  }
  D.prototype.writeUintLE = D.prototype.writeUIntLE = function (t, a, o, s) {
    if (t = +t, a = a >>> 0, o = o >>> 0, !s) {
      var d = Math.pow(2, 8 * o) - 1;
      ir(this, t, a, o, d, 0);
    }
    var l = 1,
      f = 0;
    for (this[a] = t & 255; ++f < o && (l *= 256);) this[a + f] = t / l & 255;
    return a + o;
  };
  D.prototype.writeUintBE = D.prototype.writeUIntBE = function (t, a, o, s) {
    if (t = +t, a = a >>> 0, o = o >>> 0, !s) {
      var d = Math.pow(2, 8 * o) - 1;
      ir(this, t, a, o, d, 0);
    }
    var l = o - 1,
      f = 1;
    for (this[a + l] = t & 255; --l >= 0 && (f *= 256);) this[a + l] = t / f & 255;
    return a + o;
  };
  D.prototype.writeUint8 = D.prototype.writeUInt8 = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 1, 255, 0), this[a] = t & 255, a + 1;
  };
  D.prototype.writeUint16LE = D.prototype.writeUInt16LE = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 2, 65535, 0), this[a] = t & 255, this[a + 1] = t >>> 8, a + 2;
  };
  D.prototype.writeUint16BE = D.prototype.writeUInt16BE = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 2, 65535, 0), this[a] = t >>> 8, this[a + 1] = t & 255, a + 2;
  };
  D.prototype.writeUint32LE = D.prototype.writeUInt32LE = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 4, 4294967295, 0), this[a + 3] = t >>> 24, this[a + 2] = t >>> 16, this[a + 1] = t >>> 8, this[a] = t & 255, a + 4;
  };
  D.prototype.writeUint32BE = D.prototype.writeUInt32BE = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 4, 4294967295, 0), this[a] = t >>> 24, this[a + 1] = t >>> 16, this[a + 2] = t >>> 8, this[a + 3] = t & 255, a + 4;
  };
  function Q6(e, t, a, o, s) {
    $6(t, o, s, e, a, 7);
    var l = Number(t & BigInt(4294967295));
    e[a++] = l, l = l >> 8, e[a++] = l, l = l >> 8, e[a++] = l, l = l >> 8, e[a++] = l;
    var f = Number(t >> BigInt(32) & BigInt(4294967295));
    return e[a++] = f, f = f >> 8, e[a++] = f, f = f >> 8, e[a++] = f, f = f >> 8, e[a++] = f, a;
  }
  function Z6(e, t, a, o, s) {
    $6(t, o, s, e, a, 7);
    var l = Number(t & BigInt(4294967295));
    e[a + 7] = l, l = l >> 8, e[a + 6] = l, l = l >> 8, e[a + 5] = l, l = l >> 8, e[a + 4] = l;
    var f = Number(t >> BigInt(32) & BigInt(4294967295));
    return e[a + 3] = f, f = f >> 8, e[a + 2] = f, f = f >> 8, e[a + 1] = f, f = f >> 8, e[a] = f, a + 8;
  }
  D.prototype.writeBigUInt64LE = li(function (t) {
    var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return Q6(this, t, a, BigInt(0), BigInt("0xffffffffffffffff"));
  });
  D.prototype.writeBigUInt64BE = li(function (t) {
    var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return Z6(this, t, a, BigInt(0), BigInt("0xffffffffffffffff"));
  });
  D.prototype.writeIntLE = function (t, a, o, s) {
    if (t = +t, a = a >>> 0, !s) {
      var m = Math.pow(2, 8 * o - 1);
      ir(this, t, a, o, m - 1, -m);
    }
    var l = 0,
      f = 1,
      d = 0;
    for (this[a] = t & 255; ++l < o && (f *= 256);) t < 0 && d === 0 && this[a + l - 1] !== 0 && (d = 1), this[a + l] = (t / f >> 0) - d & 255;
    return a + o;
  };
  D.prototype.writeIntBE = function (t, a, o, s) {
    if (t = +t, a = a >>> 0, !s) {
      var m = Math.pow(2, 8 * o - 1);
      ir(this, t, a, o, m - 1, -m);
    }
    var l = o - 1,
      f = 1,
      d = 0;
    for (this[a + l] = t & 255; --l >= 0 && (f *= 256);) t < 0 && d === 0 && this[a + l + 1] !== 0 && (d = 1), this[a + l] = (t / f >> 0) - d & 255;
    return a + o;
  };
  D.prototype.writeInt8 = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 1, 127, -128), t < 0 && (t = 255 + t + 1), this[a] = t & 255, a + 1;
  };
  D.prototype.writeInt16LE = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 2, 32767, -32768), this[a] = t & 255, this[a + 1] = t >>> 8, a + 2;
  };
  D.prototype.writeInt16BE = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 2, 32767, -32768), this[a] = t >>> 8, this[a + 1] = t & 255, a + 2;
  };
  D.prototype.writeInt32LE = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 4, 2147483647, -2147483648), this[a] = t & 255, this[a + 1] = t >>> 8, this[a + 2] = t >>> 16, this[a + 3] = t >>> 24, a + 4;
  };
  D.prototype.writeInt32BE = function (t, a, o) {
    return t = +t, a = a >>> 0, o || ir(this, t, a, 4, 2147483647, -2147483648), t < 0 && (t = 4294967295 + t + 1), this[a] = t >>> 24, this[a + 1] = t >>> 16, this[a + 2] = t >>> 8, this[a + 3] = t & 255, a + 4;
  };
  D.prototype.writeBigInt64LE = li(function (t) {
    var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return Q6(this, t, a, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  });
  D.prototype.writeBigInt64BE = li(function (t) {
    var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return Z6(this, t, a, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  });
  function J6(e, t, a, o, s, l) {
    if (a + o > e.length) throw new RangeError("Index out of range");
    if (a < 0) throw new RangeError("Index out of range");
  }
  function k6(e, t, a, o, s) {
    return t = +t, a = a >>> 0, s || J6(e, t, a, 4, 34028234663852886e22, -34028234663852886e22), Fu.write(e, t, a, o, 23, 4), a + 4;
  }
  D.prototype.writeFloatLE = function (t, a, o) {
    return k6(this, t, a, !0, o);
  };
  D.prototype.writeFloatBE = function (t, a, o) {
    return k6(this, t, a, !1, o);
  };
  function W6(e, t, a, o, s) {
    return t = +t, a = a >>> 0, s || J6(e, t, a, 8, 17976931348623157e292, -17976931348623157e292), Fu.write(e, t, a, o, 52, 8), a + 8;
  }
  D.prototype.writeDoubleLE = function (t, a, o) {
    return W6(this, t, a, !0, o);
  };
  D.prototype.writeDoubleBE = function (t, a, o) {
    return W6(this, t, a, !1, o);
  };
  D.prototype.copy = function (t, a, o, s) {
    if (!D.isBuffer(t)) throw new TypeError("argument should be a Buffer");
    if (o || (o = 0), !s && s !== 0 && (s = this.length), a >= t.length && (a = t.length), a || (a = 0), s > 0 && s < o && (s = o), s === o || t.length === 0 || this.length === 0) return 0;
    if (a < 0) throw new RangeError("targetStart out of bounds");
    if (o < 0 || o >= this.length) throw new RangeError("Index out of range");
    if (s < 0) throw new RangeError("sourceEnd out of bounds");
    s > this.length && (s = this.length), t.length - a < s - o && (s = t.length - a + o);
    var l = s - o;
    return this === t && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(a, o, s) : Uint8Array.prototype.set.call(t, this.subarray(o, s), a), l;
  };
  D.prototype.fill = function (t, a, o, s) {
    if (typeof t == "string") {
      if (typeof a == "string" ? (s = a, a = 0, o = this.length) : typeof o == "string" && (s = o, o = this.length), s !== void 0 && typeof s != "string") throw new TypeError("encoding must be a string");
      if (typeof s == "string" && !D.isEncoding(s)) throw new TypeError("Unknown encoding: " + s);
      if (t.length === 1) {
        var f = t.charCodeAt(0);
        (s === "utf8" && f < 128 || s === "latin1") && (t = f);
      }
    } else typeof t == "number" ? t = t & 255 : typeof t == "boolean" && (t = Number(t));
    if (a < 0 || this.length < a || this.length < o) throw new RangeError("Out of range index");
    if (o <= a) return this;
    a = a >>> 0, o = o === void 0 ? this.length : o >>> 0, t || (t = 0);
    var l;
    if (typeof t == "number") for (l = a; l < o; ++l) this[l] = t;else {
      var _f2 = D.isBuffer(t) ? t : D.from(t, s),
        d = _f2.length;
      if (d === 0) throw new TypeError('The value "' + t + '" is invalid for argument "value"');
      for (l = 0; l < o - a; ++l) this[l + a] = _f2[l % d];
    }
    return this;
  };
  var Hu = {};
  function Kb(e, t, a) {
    Hu[e] = /*#__PURE__*/function (_a2) {
      function _class() {
        var _this;
        _classCallCheck(this, _class);
        _this = _callSuper(this, _class), Object.defineProperty(_assertThisInitialized(_this), "message", {
          value: t.apply(_assertThisInitialized(_this), arguments),
          writable: !0,
          configurable: !0
        }), _this.name = "".concat(_this.name, " [").concat(e, "]"), _this.stack, delete _this.name;
        return _this;
      }
      _inherits(_class, _a2);
      return _createClass(_class, [{
        key: "code",
        get: function get() {
          return e;
        },
        set: function set(s) {
          Object.defineProperty(this, "code", {
            configurable: !0,
            enumerable: !0,
            value: s,
            writable: !0
          });
        }
      }, {
        key: "toString",
        value: function toString() {
          return "".concat(this.name, " [").concat(e, "]: ").concat(this.message);
        }
      }]);
    }(a);
  }
  Kb("ERR_BUFFER_OUT_OF_BOUNDS", function (e) {
    return e ? "".concat(e, " is outside of buffer bounds") : "Attempt to access memory outside buffer bounds";
  }, RangeError);
  Kb("ERR_INVALID_ARG_TYPE", function (e, t) {
    return "The \"".concat(e, "\" argument must be of type number. Received type ").concat(_typeof(t));
  }, TypeError);
  Kb("ERR_OUT_OF_RANGE", function (e, t, a) {
    var o = "The value of \"".concat(e, "\" is out of range."),
      s = a;
    return Number.isInteger(a) && Math.abs(a) > Math.pow(2, 32) ? s = F6(String(a)) : typeof a == "bigint" && (s = String(a), (a > Math.pow(BigInt(2), BigInt(32)) || a < -Math.pow(BigInt(2), BigInt(32))) && (s = F6(s)), s += "n"), o += " It must be ".concat(t, ". Received ").concat(s), o;
  }, RangeError);
  function F6(e) {
    var t = "",
      a = e.length,
      o = e[0] === "-" ? 1 : 0;
    for (; a >= o + 4; a -= 3) t = "_".concat(e.slice(a - 3, a)).concat(t);
    return "".concat(e.slice(0, a)).concat(t);
  }
  function kfe(e, t, a) {
    Gu(t, "offset"), (e[t] === void 0 || e[t + a] === void 0) && ac(t, e.length - (a + 1));
  }
  function $6(e, t, a, o, s, l) {
    if (e > a || e < t) {
      var f = typeof t == "bigint" ? "n" : "",
        d;
      throw l > 3 ? t === 0 || t === BigInt(0) ? d = ">= 0".concat(f, " and < 2").concat(f, " ** ").concat((l + 1) * 8).concat(f) : d = ">= -(2".concat(f, " ** ").concat((l + 1) * 8 - 1).concat(f, ") and < 2 ** ").concat((l + 1) * 8 - 1).concat(f) : d = ">= ".concat(t).concat(f, " and <= ").concat(a).concat(f), new Hu.ERR_OUT_OF_RANGE("value", d, e);
    }
    kfe(o, s, l);
  }
  function Gu(e, t) {
    if (typeof e != "number") throw new Hu.ERR_INVALID_ARG_TYPE(t, "number", e);
  }
  function ac(e, t, a) {
    throw Math.floor(e) !== e ? (Gu(e, a), new Hu.ERR_OUT_OF_RANGE(a || "offset", "an integer", e)) : t < 0 ? new Hu.ERR_BUFFER_OUT_OF_BOUNDS() : new Hu.ERR_OUT_OF_RANGE(a || "offset", ">= ".concat(a ? 1 : 0, " and <= ").concat(t), e);
  }
  var Wfe = /[^+/0-9A-Za-z-_]/g;
  function $fe(e) {
    if (e = e.split("=")[0], e = e.trim().replace(Wfe, ""), e.length < 2) return "";
    for (; e.length % 4 !== 0;) e = e + "=";
    return e;
  }
  function Hb(e, t) {
    t = t || 1 / 0;
    var a,
      o = e.length,
      s = null,
      l = [];
    for (var f = 0; f < o; ++f) {
      if (a = e.charCodeAt(f), a > 55295 && a < 57344) {
        if (!s) {
          if (a > 56319) {
            (t -= 3) > -1 && l.push(239, 191, 189);
            continue;
          } else if (f + 1 === o) {
            (t -= 3) > -1 && l.push(239, 191, 189);
            continue;
          }
          s = a;
          continue;
        }
        if (a < 56320) {
          (t -= 3) > -1 && l.push(239, 191, 189), s = a;
          continue;
        }
        a = (s - 55296 << 10 | a - 56320) + 65536;
      } else s && (t -= 3) > -1 && l.push(239, 191, 189);
      if (s = null, a < 128) {
        if ((t -= 1) < 0) break;
        l.push(a);
      } else if (a < 2048) {
        if ((t -= 2) < 0) break;
        l.push(a >> 6 | 192, a & 63 | 128);
      } else if (a < 65536) {
        if ((t -= 3) < 0) break;
        l.push(a >> 12 | 224, a >> 6 & 63 | 128, a & 63 | 128);
      } else if (a < 1114112) {
        if ((t -= 4) < 0) break;
        l.push(a >> 18 | 240, a >> 12 & 63 | 128, a >> 6 & 63 | 128, a & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return l;
  }
  function epe(e) {
    var t = [];
    for (var a = 0; a < e.length; ++a) t.push(e.charCodeAt(a) & 255);
    return t;
  }
  function tpe(e, t) {
    var a,
      o,
      s,
      l = [];
    for (var f = 0; f < e.length && !((t -= 2) < 0); ++f) a = e.charCodeAt(f), o = a >> 8, s = a % 256, l.push(s), l.push(o);
    return l;
  }
  function ez(e) {
    return Pb.toByteArray($fe(e));
  }
  function nm(e, t, a, o) {
    var s;
    for (s = 0; s < o && !(s + a >= t.length || s >= e.length); ++s) t[s + a] = e[s];
    return s;
  }
  function An(e, t) {
    return e instanceof t || e != null && e.constructor != null && e.constructor.name != null && e.constructor.name === t.name;
  }
  function Vb(e) {
    return e !== e;
  }
  var rpe = function () {
    var e = "0123456789abcdef",
      t = new Array(256);
    for (var a = 0; a < 16; ++a) {
      var o = a * 16;
      for (var s = 0; s < 16; ++s) t[o + s] = e[a] + e[s];
    }
    return t;
  }();
  function li(e) {
    return (typeof BigInt === "undefined" ? "undefined" : _typeof(BigInt)) > "u" ? npe : e;
  }
  function npe() {
    throw new Error("BigInt not supported");
  }
});
var vz = v(function (ae) {
  "use strict";

  var Qb = Symbol.for("react.transitional.element"),
    ape = Symbol.for("react.portal"),
    ipe = Symbol.for("react.fragment"),
    ope = Symbol.for("react.strict_mode"),
    upe = Symbol.for("react.profiler"),
    spe = Symbol.for("react.consumer"),
    lpe = Symbol.for("react.context"),
    cpe = Symbol.for("react.forward_ref"),
    fpe = Symbol.for("react.suspense"),
    ppe = Symbol.for("react.memo"),
    uz = Symbol.for("react.lazy"),
    dpe = Symbol.for("react.activity"),
    mpe = Symbol.for("react.view_transition"),
    nz = Symbol.iterator;
  function vpe(e) {
    return e === null || _typeof(e) != "object" ? null : (e = nz && e[nz] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var sz = {
      isMounted: function isMounted() {
        return !1;
      },
      enqueueForceUpdate: function enqueueForceUpdate() {},
      enqueueReplaceState: function enqueueReplaceState() {},
      enqueueSetState: function enqueueSetState() {}
    },
    lz = Object.assign,
    cz = {};
  function Yu(e, t, a) {
    this.props = e, this.context = t, this.refs = cz, this.updater = a || sz;
  }
  Yu.prototype.isReactComponent = {};
  Yu.prototype.setState = function (e, t) {
    if (_typeof(e) != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState");
  };
  Yu.prototype.forceUpdate = function (e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate");
  };
  function fz() {}
  fz.prototype = Yu.prototype;
  function Zb(e, t, a) {
    this.props = e, this.context = t, this.refs = cz, this.updater = a || sz;
  }
  var Jb = Zb.prototype = new fz();
  Jb.constructor = Zb;
  lz(Jb, Yu.prototype);
  Jb.isPureReactComponent = !0;
  var az = Array.isArray;
  function Xb() {}
  var ze = {
      H: null,
      A: null,
      T: null,
      S: null
    },
    pz = Object.prototype.hasOwnProperty;
  function kb(e, t, a) {
    var o = a.ref;
    return {
      $$typeof: Qb,
      type: e,
      key: t,
      ref: o !== void 0 ? o : null,
      props: a
    };
  }
  function hpe(e, t) {
    return kb(e.type, t, e.props);
  }
  function Wb(e) {
    return _typeof(e) == "object" && e !== null && e.$$typeof === Qb;
  }
  function gpe(e) {
    var t = {
      "=": "=0",
      ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function (a) {
      return t[a];
    });
  }
  var iz = /\/+/g;
  function Yb(e, t) {
    return _typeof(e) == "object" && e !== null && e.key != null ? gpe("" + e.key) : t.toString(36);
  }
  function ype(e) {
    switch (e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw e.reason;
      default:
        switch (typeof e.status == "string" ? e.then(Xb, Xb) : (e.status = "pending", e.then(function (t) {
          e.status === "pending" && (e.status = "fulfilled", e.value = t);
        }, function (t) {
          e.status === "pending" && (e.status = "rejected", e.reason = t);
        })), e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw e.reason;
        }
    }
    throw e;
  }
  function Vu(e, t, a, o, s) {
    var l = _typeof(e);
    (l === "undefined" || l === "boolean") && (e = null);
    var f = !1;
    if (e === null) f = !0;else switch (l) {
      case "bigint":
      case "string":
      case "number":
        f = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Qb:
          case ape:
            f = !0;
            break;
          case uz:
            return f = e._init, Vu(f(e._payload), t, a, o, s);
        }
    }
    if (f) return s = s(e), f = o === "" ? "." + Yb(e, 0) : o, az(s) ? (a = "", f != null && (a = f.replace(iz, "$&/") + "/"), Vu(s, t, a, "", function (g) {
      return g;
    })) : s != null && (Wb(s) && (s = hpe(s, a + (s.key == null || e && e.key === s.key ? "" : ("" + s.key).replace(iz, "$&/") + "/") + f)), t.push(s)), 1;
    f = 0;
    var d = o === "" ? "." : o + ":";
    if (az(e)) for (var m = 0; m < e.length; m++) o = e[m], l = d + Yb(o, m), f += Vu(o, t, a, l, s);else if (m = vpe(e), typeof m == "function") for (e = m.call(e), m = 0; !(o = e.next()).done;) o = o.value, l = d + Yb(o, m++), f += Vu(o, t, a, l, s);else if (l === "object") {
      if (typeof e.then == "function") return Vu(ype(e), t, a, o, s);
      throw t = String(e), Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    }
    return f;
  }
  function am(e, t, a) {
    if (e == null) return e;
    var o = [],
      s = 0;
    return Vu(e, o, "", "", function (l) {
      return t.call(a, l, s++);
    }), o;
  }
  function xpe(e) {
    if (e._status === -1) {
      var t = e._result,
        a = t();
      a.then(function (o) {
        (e._status === 0 || e._status === -1) && (e._status = 1, e._result = o, a.status === void 0 && (a.status = "fulfilled", a.value = o));
      }, function (o) {
        (e._status === 0 || e._status === -1) && (e._status = 2, e._result = o, a.status === void 0 && (a.status = "rejected", a.reason = o));
      }), e._status === -1 && (e._status = 0, e._result = a);
    }
    if (e._status === 1) return e._result.default;
    throw e._result;
  }
  var oz = typeof reportError == "function" ? reportError : function (e) {
    if ((typeof window === "undefined" ? "undefined" : _typeof(window)) == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: _typeof(e) == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if ((typeof process === "undefined" ? "undefined" : _typeof(process)) == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  };
  function dz(e) {
    var t = ze.T,
      a = {};
    a.types = t !== null ? t.types : null, ze.T = a;
    try {
      var o = e(),
        s = ze.S;
      s !== null && s(a, o), _typeof(o) == "object" && o !== null && typeof o.then == "function" && o.then(Xb, oz);
    } catch (l) {
      oz(l);
    } finally {
      t !== null && a.types !== null && (t.types = a.types), ze.T = t;
    }
  }
  function mz(e) {
    var t = ze.T;
    if (t !== null) {
      var a = t.types;
      a === null ? t.types = [e] : a.indexOf(e) === -1 && a.push(e);
    } else dz(mz.bind(null, e));
  }
  var bpe = {
    map: am,
    forEach: function forEach(e, t, a) {
      am(e, function () {
        t.apply(this, arguments);
      }, a);
    },
    count: function count(e) {
      var t = 0;
      return am(e, function () {
        t++;
      }), t;
    },
    toArray: function toArray(e) {
      return am(e, function (t) {
        return t;
      }) || [];
    },
    only: function only(e) {
      if (!Wb(e)) throw Error("React.Children.only expected to receive a single React element child.");
      return e;
    }
  };
  ae.Activity = dpe;
  ae.Children = bpe;
  ae.Component = Yu;
  ae.Fragment = ipe;
  ae.Profiler = upe;
  ae.PureComponent = Zb;
  ae.StrictMode = ope;
  ae.Suspense = fpe;
  ae.ViewTransition = mpe;
  ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ze;
  ae.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function c(e) {
      return ze.H.useMemoCache(e);
    }
  };
  ae.addTransitionType = mz;
  ae.cache = function (e) {
    return function () {
      return e.apply(null, arguments);
    };
  };
  ae.cacheSignal = function () {
    return null;
  };
  ae.cloneElement = function (e, t, a) {
    if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
    var o = lz({}, e.props),
      s = e.key;
    if (t != null) for (l in t.key !== void 0 && (s = "" + t.key), t) !pz.call(t, l) || l === "key" || l === "__self" || l === "__source" || l === "ref" && t.ref === void 0 || (o[l] = t[l]);
    var l = arguments.length - 2;
    if (l === 1) o.children = a;else if (1 < l) {
      for (var f = Array(l), d = 0; d < l; d++) f[d] = arguments[d + 2];
      o.children = f;
    }
    return kb(e.type, s, o);
  };
  ae.createContext = function (e) {
    return e = {
      $$typeof: lpe,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, e.Provider = e, e.Consumer = {
      $$typeof: spe,
      _context: e
    }, e;
  };
  ae.createElement = function (e, t, a) {
    var o,
      s = {},
      l = null;
    if (t != null) for (o in t.key !== void 0 && (l = "" + t.key), t) pz.call(t, o) && o !== "key" && o !== "__self" && o !== "__source" && (s[o] = t[o]);
    var f = arguments.length - 2;
    if (f === 1) s.children = a;else if (1 < f) {
      for (var d = Array(f), m = 0; m < f; m++) d[m] = arguments[m + 2];
      s.children = d;
    }
    if (e && e.defaultProps) for (o in f = e.defaultProps, f) s[o] === void 0 && (s[o] = f[o]);
    return kb(e, l, s);
  };
  ae.createRef = function () {
    return {
      current: null
    };
  };
  ae.forwardRef = function (e) {
    return {
      $$typeof: cpe,
      render: e
    };
  };
  ae.isValidElement = Wb;
  ae.lazy = function (e) {
    return {
      $$typeof: uz,
      _payload: {
        _status: -1,
        _result: e
      },
      _init: xpe
    };
  };
  ae.memo = function (e, t) {
    return {
      $$typeof: ppe,
      type: e,
      compare: t === void 0 ? null : t
    };
  };
  ae.startTransition = dz;
  ae.unstable_useCacheRefresh = function () {
    return ze.H.useCacheRefresh();
  };
  ae.use = function (e) {
    return ze.H.use(e);
  };
  ae.useActionState = function (e, t, a) {
    return ze.H.useActionState(e, t, a);
  };
  ae.useCallback = function (e, t) {
    return ze.H.useCallback(e, t);
  };
  ae.useContext = function (e) {
    return ze.H.useContext(e);
  };
  ae.useDebugValue = function () {};
  ae.useDeferredValue = function (e, t) {
    return ze.H.useDeferredValue(e, t);
  };
  ae.useEffect = function (e, t) {
    return ze.H.useEffect(e, t);
  };
  ae.useEffectEvent = function (e) {
    return ze.H.useEffectEvent(e);
  };
  ae.useId = function () {
    return ze.H.useId();
  };
  ae.useImperativeHandle = function (e, t, a) {
    return ze.H.useImperativeHandle(e, t, a);
  };
  ae.useInsertionEffect = function (e, t) {
    return ze.H.useInsertionEffect(e, t);
  };
  ae.useLayoutEffect = function (e, t) {
    return ze.H.useLayoutEffect(e, t);
  };
  ae.useMemo = function (e, t) {
    return ze.H.useMemo(e, t);
  };
  ae.useOptimistic = function (e, t) {
    return ze.H.useOptimistic(e, t);
  };
  ae.useReducer = function (e, t, a) {
    return ze.H.useReducer(e, t, a);
  };
  ae.useRef = function (e) {
    return ze.H.useRef(e);
  };
  ae.useState = function (e) {
    return ze.H.useState(e);
  };
  ae.useSyncExternalStore = function (e, t, a) {
    return ze.H.useSyncExternalStore(e, t, a);
  };
  ae.useTransition = function () {
    return ze.H.useTransition();
  };
  ae.version = "19.3.1";
});
var wt = v(function (R_e, hz) {
  "use strict";

  hz.exports = vz();
});
var vP = v(function () {});
var gP = v(function (Pm, hP) {
  (function (e, t) {
    _typeof(Pm) == "object" ? hP.exports = Pm = t() : typeof define == "function" && define.amd ? define([], t) : e.CryptoJS = t();
  })(Pm, function () {
    var e = e || function (t, a) {
      var o;
      if ((typeof window === "undefined" ? "undefined" : _typeof(window)) < "u" && window.crypto && (o = window.crypto), (typeof self === "undefined" ? "undefined" : _typeof(self)) < "u" && self.crypto && (o = self.crypto), (typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) < "u" && globalThis.crypto && (o = globalThis.crypto), !o && (typeof window === "undefined" ? "undefined" : _typeof(window)) < "u" && window.msCrypto && (o = window.msCrypto), !o && (typeof global === "undefined" ? "undefined" : _typeof(global)) < "u" && global.crypto && (o = global.crypto), !o && typeof ZT == "function") try {
        o = vP();
      } catch (_unused56) {}
      var s = function s() {
          if (o) {
            if (typeof o.getRandomValues == "function") try {
              return o.getRandomValues(new Uint32Array(1))[0];
            } catch (_unused57) {}
            if (typeof o.randomBytes == "function") try {
              return o.randomBytes(4).readInt32LE();
            } catch (_unused58) {}
          }
          throw new Error("Native crypto module could not be used to get secure random number.");
        },
        l = Object.create || function () {
          function T() {}
          return function (q) {
            var M;
            return T.prototype = q, M = new T(), T.prototype = null, M;
          };
        }(),
        f = {},
        d = f.lib = {},
        m = d.Base = function () {
          return {
            extend: function extend(T) {
              var q = l(this);
              return T && q.mixIn(T), (!q.hasOwnProperty("init") || this.init === q.init) && (q.init = function () {
                q.$super.init.apply(this, arguments);
              }), q.init.prototype = q, q.$super = this, q;
            },
            create: function create() {
              var T = this.extend();
              return T.init.apply(T, arguments), T;
            },
            init: function init() {},
            mixIn: function mixIn(T) {
              for (var q in T) T.hasOwnProperty(q) && (this[q] = T[q]);
              T.hasOwnProperty("toString") && (this.toString = T.toString);
            },
            clone: function clone() {
              return this.init.prototype.extend(this);
            }
          };
        }(),
        g = d.WordArray = m.extend({
          init: function init(T, q) {
            T = this.words = T || [], q != a ? this.sigBytes = q : this.sigBytes = T.length * 4;
          },
          toString: function toString(T) {
            return (T || x).stringify(this);
          },
          concat: function concat(T) {
            var q = this.words,
              M = T.words,
              B = this.sigBytes,
              G = T.sigBytes;
            if (this.clamp(), B % 4) for (var V = 0; V < G; V++) {
              var te = M[V >>> 2] >>> 24 - V % 4 * 8 & 255;
              q[B + V >>> 2] |= te << 24 - (B + V) % 4 * 8;
            } else for (var oe = 0; oe < G; oe += 4) q[B + oe >>> 2] = M[oe >>> 2];
            return this.sigBytes += G, this;
          },
          clamp: function clamp() {
            var T = this.words,
              q = this.sigBytes;
            T[q >>> 2] &= 4294967295 << 32 - q % 4 * 8, T.length = t.ceil(q / 4);
          },
          clone: function clone() {
            var T = m.clone.call(this);
            return T.words = this.words.slice(0), T;
          },
          random: function random(T) {
            for (var q = [], M = 0; M < T; M += 4) q.push(s());
            return new g.init(q, T);
          }
        }),
        y = f.enc = {},
        x = y.Hex = {
          stringify: function stringify(T) {
            for (var q = T.words, M = T.sigBytes, B = [], G = 0; G < M; G++) {
              var V = q[G >>> 2] >>> 24 - G % 4 * 8 & 255;
              B.push((V >>> 4).toString(16)), B.push((V & 15).toString(16));
            }
            return B.join("");
          },
          parse: function parse(T) {
            for (var q = T.length, M = [], B = 0; B < q; B += 2) M[B >>> 3] |= parseInt(T.substr(B, 2), 16) << 24 - B % 8 * 4;
            return new g.init(M, q / 2);
          }
        },
        b = y.Latin1 = {
          stringify: function stringify(T) {
            for (var q = T.words, M = T.sigBytes, B = [], G = 0; G < M; G++) {
              var V = q[G >>> 2] >>> 24 - G % 4 * 8 & 255;
              B.push(String.fromCharCode(V));
            }
            return B.join("");
          },
          parse: function parse(T) {
            for (var q = T.length, M = [], B = 0; B < q; B++) M[B >>> 2] |= (T.charCodeAt(B) & 255) << 24 - B % 4 * 8;
            return new g.init(M, q);
          }
        },
        S = y.Utf8 = {
          stringify: function stringify(T) {
            try {
              return decodeURIComponent(escape(b.stringify(T)));
            } catch (_unused59) {
              throw new Error("Malformed UTF-8 data");
            }
          },
          parse: function parse(T) {
            return b.parse(unescape(encodeURIComponent(T)));
          }
        },
        O = d.BufferedBlockAlgorithm = m.extend({
          reset: function reset() {
            this._data = new g.init(), this._nDataBytes = 0;
          },
          _append: function _append(T) {
            typeof T == "string" && (T = S.parse(T)), this._data.concat(T), this._nDataBytes += T.sigBytes;
          },
          _process: function _process(T) {
            var q,
              M = this._data,
              B = M.words,
              G = M.sigBytes,
              V = this.blockSize,
              te = V * 4,
              oe = G / te;
            T ? oe = t.ceil(oe) : oe = t.max((oe | 0) - this._minBufferSize, 0);
            var Q = oe * V,
              Z = t.min(Q * 4, G);
            if (Q) {
              for (var X = 0; X < Q; X += V) this._doProcessBlock(B, X);
              q = B.splice(0, Q), M.sigBytes -= Z;
            }
            return new g.init(q, Z);
          },
          clone: function clone() {
            var T = m.clone.call(this);
            return T._data = this._data.clone(), T;
          },
          _minBufferSize: 0
        }),
        C = d.Hasher = O.extend({
          cfg: m.extend(),
          init: function init(T) {
            this.cfg = this.cfg.extend(T), this.reset();
          },
          reset: function reset() {
            O.reset.call(this), this._doReset();
          },
          update: function update(T) {
            return this._append(T), this._process(), this;
          },
          finalize: function finalize(T) {
            T && this._append(T);
            var q = this._doFinalize();
            return q;
          },
          blockSize: 512 / 32,
          _createHelper: function _createHelper(T) {
            return function (q, M) {
              return new T.init(M).finalize(q);
            };
          },
          _createHmacHelper: function _createHmacHelper(T) {
            return function (q, M) {
              return new _.HMAC.init(T, M).finalize(q);
            };
          }
        }),
        _ = f.algo = {};
      return f;
    }(Math);
    return e;
  });
});
var xP = v(function (jm, yP) {
  (function (e, t) {
    _typeof(jm) == "object" ? yP.exports = jm = t(gP()) : typeof define == "function" && define.amd ? define(["./core"], t) : t(e.CryptoJS);
  })(jm, function (e) {
    return function (t) {
      var a = e,
        o = a.lib,
        s = o.WordArray,
        l = o.Hasher,
        f = a.algo,
        d = [];
      (function () {
        for (var S = 0; S < 64; S++) d[S] = t.abs(t.sin(S + 1)) * 4294967296 | 0;
      })();
      var m = f.MD5 = l.extend({
        _doReset: function _doReset() {
          this._hash = new s.init([1732584193, 4023233417, 2562383102, 271733878]);
        },
        _doProcessBlock: function _doProcessBlock(S, O) {
          for (var C = 0; C < 16; C++) {
            var _ = O + C,
              T = S[_];
            S[_] = (T << 8 | T >>> 24) & 16711935 | (T << 24 | T >>> 8) & 4278255360;
          }
          var q = this._hash.words,
            M = S[O + 0],
            B = S[O + 1],
            G = S[O + 2],
            V = S[O + 3],
            te = S[O + 4],
            oe = S[O + 5],
            Q = S[O + 6],
            Z = S[O + 7],
            X = S[O + 8],
            he = S[O + 9],
            ue = S[O + 10],
            ye = S[O + 11],
            xe = S[O + 12],
            Ce = S[O + 13],
            It = S[O + 14],
            rt = S[O + 15],
            j = q[0],
            F = q[1],
            H = q[2],
            U = q[3];
          j = g(j, F, H, U, M, 7, d[0]), U = g(U, j, F, H, B, 12, d[1]), H = g(H, U, j, F, G, 17, d[2]), F = g(F, H, U, j, V, 22, d[3]), j = g(j, F, H, U, te, 7, d[4]), U = g(U, j, F, H, oe, 12, d[5]), H = g(H, U, j, F, Q, 17, d[6]), F = g(F, H, U, j, Z, 22, d[7]), j = g(j, F, H, U, X, 7, d[8]), U = g(U, j, F, H, he, 12, d[9]), H = g(H, U, j, F, ue, 17, d[10]), F = g(F, H, U, j, ye, 22, d[11]), j = g(j, F, H, U, xe, 7, d[12]), U = g(U, j, F, H, Ce, 12, d[13]), H = g(H, U, j, F, It, 17, d[14]), F = g(F, H, U, j, rt, 22, d[15]), j = y(j, F, H, U, B, 5, d[16]), U = y(U, j, F, H, Q, 9, d[17]), H = y(H, U, j, F, ye, 14, d[18]), F = y(F, H, U, j, M, 20, d[19]), j = y(j, F, H, U, oe, 5, d[20]), U = y(U, j, F, H, ue, 9, d[21]), H = y(H, U, j, F, rt, 14, d[22]), F = y(F, H, U, j, te, 20, d[23]), j = y(j, F, H, U, he, 5, d[24]), U = y(U, j, F, H, It, 9, d[25]), H = y(H, U, j, F, V, 14, d[26]), F = y(F, H, U, j, X, 20, d[27]), j = y(j, F, H, U, Ce, 5, d[28]), U = y(U, j, F, H, G, 9, d[29]), H = y(H, U, j, F, Z, 14, d[30]), F = y(F, H, U, j, xe, 20, d[31]), j = x(j, F, H, U, oe, 4, d[32]), U = x(U, j, F, H, X, 11, d[33]), H = x(H, U, j, F, ye, 16, d[34]), F = x(F, H, U, j, It, 23, d[35]), j = x(j, F, H, U, B, 4, d[36]), U = x(U, j, F, H, te, 11, d[37]), H = x(H, U, j, F, Z, 16, d[38]), F = x(F, H, U, j, ue, 23, d[39]), j = x(j, F, H, U, Ce, 4, d[40]), U = x(U, j, F, H, M, 11, d[41]), H = x(H, U, j, F, V, 16, d[42]), F = x(F, H, U, j, Q, 23, d[43]), j = x(j, F, H, U, he, 4, d[44]), U = x(U, j, F, H, xe, 11, d[45]), H = x(H, U, j, F, rt, 16, d[46]), F = x(F, H, U, j, G, 23, d[47]), j = b(j, F, H, U, M, 6, d[48]), U = b(U, j, F, H, Z, 10, d[49]), H = b(H, U, j, F, It, 15, d[50]), F = b(F, H, U, j, oe, 21, d[51]), j = b(j, F, H, U, xe, 6, d[52]), U = b(U, j, F, H, V, 10, d[53]), H = b(H, U, j, F, ue, 15, d[54]), F = b(F, H, U, j, B, 21, d[55]), j = b(j, F, H, U, X, 6, d[56]), U = b(U, j, F, H, rt, 10, d[57]), H = b(H, U, j, F, Q, 15, d[58]), F = b(F, H, U, j, Ce, 21, d[59]), j = b(j, F, H, U, te, 6, d[60]), U = b(U, j, F, H, ye, 10, d[61]), H = b(H, U, j, F, G, 15, d[62]), F = b(F, H, U, j, he, 21, d[63]), q[0] = q[0] + j | 0, q[1] = q[1] + F | 0, q[2] = q[2] + H | 0, q[3] = q[3] + U | 0;
        },
        _doFinalize: function _doFinalize() {
          var S = this._data,
            O = S.words,
            C = this._nDataBytes * 8,
            _ = S.sigBytes * 8;
          O[_ >>> 5] |= 128 << 24 - _ % 32;
          var T = t.floor(C / 4294967296),
            q = C;
          O[(_ + 64 >>> 9 << 4) + 15] = (T << 8 | T >>> 24) & 16711935 | (T << 24 | T >>> 8) & 4278255360, O[(_ + 64 >>> 9 << 4) + 14] = (q << 8 | q >>> 24) & 16711935 | (q << 24 | q >>> 8) & 4278255360, S.sigBytes = (O.length + 1) * 4, this._process();
          for (var M = this._hash, B = M.words, G = 0; G < 4; G++) {
            var V = B[G];
            B[G] = (V << 8 | V >>> 24) & 16711935 | (V << 24 | V >>> 8) & 4278255360;
          }
          return M;
        },
        clone: function clone() {
          var S = l.clone.call(this);
          return S._hash = this._hash.clone(), S;
        }
      });
      function g(S, O, C, _, T, q, M) {
        var B = S + (O & C | ~O & _) + T + M;
        return (B << q | B >>> 32 - q) + O;
      }
      function y(S, O, C, _, T, q, M) {
        var B = S + (O & _ | C & ~_) + T + M;
        return (B << q | B >>> 32 - q) + O;
      }
      function x(S, O, C, _, T, q, M) {
        var B = S + (O ^ C ^ _) + T + M;
        return (B << q | B >>> 32 - q) + O;
      }
      function b(S, O, C, _, T, q, M) {
        var B = S + (C ^ (O | ~_)) + T + M;
        return (B << q | B >>> 32 - q) + O;
      }
      a.MD5 = l._createHelper(m), a.HmacMD5 = l._createHmacHelper(m);
    }(Math), e.MD5;
  });
});
var rj = v(function (Ke) {
  "use strict";

  function US(e, t) {
    var a = e.length;
    e.push(t);
    e: for (; 0 < a;) {
      var o = a - 1 >>> 1,
        s = e[o];
      if (0 < Wm(s, t)) e[o] = t, e[a] = s, a = o;else break e;
    }
  }
  function Un(e) {
    return e.length === 0 ? null : e[0];
  }
  function ev(e) {
    if (e.length === 0) return null;
    var t = e[0],
      a = e.pop();
    if (a !== t) {
      e[0] = a;
      e: for (var o = 0, s = e.length, l = s >>> 1; o < l;) {
        var f = 2 * (o + 1) - 1,
          d = e[f],
          m = f + 1,
          g = e[m];
        if (0 > Wm(d, a)) m < s && 0 > Wm(g, d) ? (e[o] = g, e[m] = a, o = m) : (e[o] = d, e[f] = a, o = f);else if (m < s && 0 > Wm(g, a)) e[o] = g, e[m] = a, o = m;else break e;
      }
    }
    return t;
  }
  function Wm(e, t) {
    var a = e.sortIndex - t.sortIndex;
    return a !== 0 ? a : e.id - t.id;
  }
  Ke.unstable_now = void 0;
  (typeof performance === "undefined" ? "undefined" : _typeof(performance)) == "object" && typeof performance.now == "function" ? (XP = performance, Ke.unstable_now = function () {
    return XP.now();
  }) : (BS = Date, QP = BS.now(), Ke.unstable_now = function () {
    return BS.now() - QP;
  });
  var XP,
    BS,
    QP,
    ba = [],
    bi = [],
    zhe = 1,
    jr = null,
    jt = 3,
    PS = !1,
    qc = !1,
    _c = !1,
    jS = !1,
    kP = typeof setTimeout == "function" ? setTimeout : null,
    WP = typeof clearTimeout == "function" ? clearTimeout : null,
    ZP = (typeof setImmediate === "undefined" ? "undefined" : _typeof(setImmediate)) < "u" ? setImmediate : null;
  function $m(e) {
    for (var t = Un(bi); t !== null;) {
      if (t.callback === null) ev(bi);else if (t.startTime <= e) ev(bi), t.sortIndex = t.expirationTime, US(ba, t);else break;
      t = Un(bi);
    }
  }
  function LS(e) {
    if (_c = !1, $m(e), !qc) if (Un(ba) !== null) qc = !0, ps || (ps = !0, fs());else {
      var t = Un(bi);
      t !== null && HS(LS, t.startTime - e);
    }
  }
  var ps = !1,
    Ac = -1,
    $P = 5,
    ej = -1;
  function tj() {
    return jS ? !0 : !(Ke.unstable_now() - ej < $P);
  }
  function IS() {
    if (jS = !1, ps) {
      var e = Ke.unstable_now();
      ej = e;
      var t = !0;
      try {
        e: {
          qc = !1, _c && (_c = !1, WP(Ac), Ac = -1), PS = !0;
          var a = jt;
          try {
            t: {
              for ($m(e), jr = Un(ba); jr !== null && !(jr.expirationTime > e && tj());) {
                var o = jr.callback;
                if (typeof o == "function") {
                  jr.callback = null, jt = jr.priorityLevel;
                  var s = o(jr.expirationTime <= e);
                  if (e = Ke.unstable_now(), typeof s == "function") {
                    jr.callback = s, $m(e), t = !0;
                    break t;
                  }
                  jr === Un(ba) && ev(ba), $m(e);
                } else ev(ba);
                jr = Un(ba);
              }
              if (jr !== null) t = !0;else {
                var l = Un(bi);
                l !== null && HS(LS, l.startTime - e), t = !1;
              }
            }
            break e;
          } finally {
            jr = null, jt = a, PS = !1;
          }
          t = void 0;
        }
      } finally {
        t ? fs() : ps = !1;
      }
    }
  }
  var fs;
  typeof ZP == "function" ? fs = function fs() {
    ZP(IS);
  } : (typeof MessageChannel === "undefined" ? "undefined" : _typeof(MessageChannel)) < "u" ? (zS = new MessageChannel(), JP = zS.port2, zS.port1.onmessage = IS, fs = function fs() {
    JP.postMessage(null);
  }) : fs = function fs() {
    kP(IS, 0);
  };
  var zS, JP;
  function HS(e, t) {
    Ac = kP(function () {
      e(Ke.unstable_now());
    }, t);
  }
  Ke.unstable_IdlePriority = 5;
  Ke.unstable_ImmediatePriority = 1;
  Ke.unstable_LowPriority = 4;
  Ke.unstable_NormalPriority = 3;
  Ke.unstable_Profiling = null;
  Ke.unstable_UserBlockingPriority = 2;
  Ke.unstable_cancelCallback = function (e) {
    e.callback = null;
  };
  Ke.unstable_forceFrameRate = function (e) {
    0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : $P = 0 < e ? Math.floor(1e3 / e) : 5;
  };
  Ke.unstable_getCurrentPriorityLevel = function () {
    return jt;
  };
  Ke.unstable_next = function (e) {
    switch (jt) {
      case 1:
      case 2:
      case 3:
        var t = 3;
        break;
      default:
        t = jt;
    }
    var a = jt;
    jt = t;
    try {
      return e();
    } finally {
      jt = a;
    }
  };
  Ke.unstable_requestPaint = function () {
    jS = !0;
  };
  Ke.unstable_runWithPriority = function (e, t) {
    switch (e) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e = 3;
    }
    var a = jt;
    jt = e;
    try {
      return t();
    } finally {
      jt = a;
    }
  };
  Ke.unstable_scheduleCallback = function (e, t, a) {
    var o = Ke.unstable_now();
    switch (_typeof(a) == "object" && a !== null ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, e) {
      case 1:
        var s = -1;
        break;
      case 2:
        s = 250;
        break;
      case 5:
        s = 1073741823;
        break;
      case 4:
        s = 1e4;
        break;
      default:
        s = 5e3;
    }
    return s = a + s, e = {
      id: zhe++,
      callback: t,
      priorityLevel: e,
      startTime: a,
      expirationTime: s,
      sortIndex: -1
    }, a > o ? (e.sortIndex = a, US(bi, e), Un(ba) === null && e === Un(bi) && (_c ? (WP(Ac), Ac = -1) : _c = !0, HS(LS, a - o))) : (e.sortIndex = s, US(ba, e), qc || PS || (qc = !0, ps || (ps = !0, fs()))), e;
  };
  Ke.unstable_shouldYield = tj;
  Ke.unstable_wrapCallback = function (e) {
    var t = jt;
    return function () {
      var a = jt;
      jt = t;
      try {
        return e.apply(this, arguments);
      } finally {
        jt = a;
      }
    };
  };
});
var aj = v(function (KDe, nj) {
  "use strict";

  nj.exports = rj();
});
var ij = v(function (VDe, Oc) {
  "use strict";

  Oc.exports = function (e) {
    function t(r, n, i, u) {
      return new Wj(r, n, i, u);
    }
    function a() {}
    function o(r) {
      var n = "https://react.dev/errors/" + r;
      if (1 < arguments.length) {
        n += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var i = 2; i < arguments.length; i++) n += "&args[]=" + encodeURIComponent(arguments[i]);
      }
      return "Minified React error #" + r + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function s(r) {
      for (var n = r, i = n; i && !i.alternate;) n = i, (n.flags & 4098) !== 0 && (r = n.return), i = n.return;
      for (; n.return;) n = n.return;
      return n.tag === 3 ? r : null;
    }
    function l(r) {
      if (s(r) !== r) throw Error(o(188));
    }
    function f(r) {
      var n = r.alternate;
      if (!n) {
        if (n = s(r), n === null) throw Error(o(188));
        return n !== r ? null : r;
      }
      for (var i = r, u = n;;) {
        var c = i.return;
        if (c === null) break;
        var p = c.alternate;
        if (p === null) {
          if (u = c.return, u !== null) {
            i = u;
            continue;
          }
          break;
        }
        if (c.child === p.child) {
          for (p = c.child; p;) {
            if (p === i) return l(c), r;
            if (p === u) return l(c), n;
            p = p.sibling;
          }
          throw Error(o(188));
        }
        if (i.return !== u.return) i = c, u = p;else {
          for (var h = !1, E = c.child; E;) {
            if (E === i) {
              h = !0, i = c, u = p;
              break;
            }
            if (E === u) {
              h = !0, u = c, i = p;
              break;
            }
            E = E.sibling;
          }
          if (!h) {
            for (E = p.child; E;) {
              if (E === i) {
                h = !0, i = p, u = c;
                break;
              }
              if (E === u) {
                h = !0, u = p, i = c;
                break;
              }
              E = E.sibling;
            }
            if (!h) throw Error(o(189));
          }
        }
        if (i.alternate !== u) throw Error(o(190));
      }
      if (i.tag !== 3) throw Error(o(188));
      return i.stateNode.current === i ? r : n;
    }
    function d(r) {
      var n = r.tag;
      if (n === 5 || n === 26 || n === 27 || n === 6) return r;
      for (r = r.child; r !== null;) {
        if (n = d(r), n !== null) return n;
        r = r.sibling;
      }
      return null;
    }
    function m(r) {
      var n = r.tag;
      if (n === 5 || n === 26 || n === 27 || n === 6) return r;
      for (r = r.child; r !== null;) {
        if (r.tag !== 4 && (n = m(r), n !== null)) return n;
        r = r.sibling;
      }
      return null;
    }
    function g(r) {
      return r === null || _typeof(r) != "object" ? null : (r = cT && r[cT] || r["@@iterator"], typeof r == "function" ? r : null);
    }
    function y(r) {
      if (r == null) return null;
      if (typeof r == "function") return r.$$typeof === iL ? null : r.displayName || r.name || null;
      if (typeof r == "string") return r;
      switch (r) {
        case Uo:
          return "Fragment";
        case Eh:
          return "Profiler";
        case sT:
          return "StrictMode";
        case qh:
          return "Suspense";
        case _h:
          return "SuspenseList";
        case Oh:
          return "Activity";
        case Ch:
          return "ViewTransition";
      }
      if (_typeof(r) == "object") switch (r.$$typeof) {
        case zo:
          return "Portal";
        case Gn:
          return r.displayName || "Context";
        case lT:
          return (r._context.displayName || "Context") + ".Consumer";
        case Th:
          var n = r.render;
          return r = r.displayName, r || (r = n.displayName || n.name || "", r = r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef"), r;
        case Ah:
          return n = r.displayName || null, n !== null ? n : y(r.type) || "Memo";
        case Ma:
          n = r._payload, r = r._init;
          try {
            return y(r(n));
          } catch (_unused60) {}
      }
      return null;
    }
    function x(r) {
      return {
        current: r
      };
    }
    function b(r) {
      0 > Lo || (r.current = zh[Lo], zh[Lo] = null, Lo--);
    }
    function S(r, n) {
      Lo++, zh[Lo] = r.current, r.current = n;
    }
    function O(r) {
      return r >>>= 0, r === 0 ? 32 : 31 - (Y5(r) / X5 | 0) | 0;
    }
    function C(r) {
      var n = r & 42;
      if (n !== 0) return n;
      switch (r & -r) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return r & -r;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return r & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return r & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return r;
      }
    }
    function _(r, n, i) {
      var u = r.pendingLanes;
      if (u === 0) return 0;
      var c = 0,
        p = r.suspendedLanes,
        h = r.pingedLanes;
      r = r.warmLanes;
      var E = u & 134217727;
      return E !== 0 ? (u = E & ~p, u !== 0 ? c = C(u) : (h &= E, h !== 0 ? c = C(h) : i || (i = E & ~r, i !== 0 && (c = C(i))))) : (E = u & ~p, E !== 0 ? c = C(E) : h !== 0 ? c = C(h) : i || (i = u & ~r, i !== 0 && (c = C(i)))), c === 0 ? 0 : n !== 0 && n !== c && (n & p) === 0 && (p = c & -c, i = n & -n, p >= i || p === 32 && (i & 4194048) !== 0) ? n : c;
    }
    function T(r, n) {
      return (r.pendingLanes & ~(r.suspendedLanes & ~r.pingedLanes) & n) === 0;
    }
    function q(r, n) {
      (n & 8) !== 0 && (n |= n & 32);
      var i = r.entangledLanes;
      if (i !== 0) for (r = r.entanglements, i &= n; 0 < i;) {
        var u = 31 - mr(i),
          c = 1 << u;
        n |= r[u], i &= ~c;
      }
      return n;
    }
    function M(r, n) {
      switch (r) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return n + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return n + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function B() {
      var r = yf;
      return yf <<= 1, (yf & 62914560) === 0 && (yf = 4194304), r;
    }
    function G(r) {
      for (var n = [], i = 0; 31 > i; i++) n.push(r);
      return n;
    }
    function V(r, n) {
      r.pendingLanes |= n, n !== 268435456 && (r.suspendedLanes = 0, r.pingedLanes = 0, r.warmLanes = 0);
    }
    function te(r, n, i, u, c, p) {
      var h = r.pendingLanes;
      r.pendingLanes = i, r.suspendedLanes = 0, r.pingedLanes = 0, r.warmLanes = 0, r.expiredLanes &= i, r.entangledLanes &= i, r.errorRecoveryDisabledLanes &= i, r.shellSuspendCounter = 0;
      var E = r.entanglements,
        N = r.expirationTimes,
        I = r.hiddenUpdates;
      for (i = h & ~i; 0 < i;) {
        var P = 31 - mr(i),
          K = 1 << P;
        E[P] = 0, N[P] = -1;
        var Y = I[P];
        if (Y !== null) for (I[P] = null, P = 0; P < Y.length; P++) {
          var fe = Y[P];
          fe !== null && (fe.lane &= -536870913);
        }
        i &= ~K;
      }
      u !== 0 && oe(r, u, 0), p !== 0 && c === 0 && r.tag !== 0 && (r.suspendedLanes |= p & ~(h & ~n));
    }
    function oe(r, n, i) {
      r.pendingLanes |= n, r.suspendedLanes &= ~n;
      var u = 31 - mr(n);
      r.entangledLanes |= n, r.entanglements[u] = r.entanglements[u] | 1073741824 | i & 261930;
    }
    function Q(r, n) {
      var i = r.entangledLanes |= n;
      for (r = r.entanglements; i;) {
        var u = 31 - mr(i),
          c = 1 << u;
        c & n | r[u] & n && (r[u] |= n), i &= ~c;
      }
    }
    function Z(r, n) {
      var i = n & -n;
      return i = (i & 42) !== 0 ? 1 : X(i), (i & (r.suspendedLanes | n)) !== 0 ? 0 : i;
    }
    function X(r) {
      switch (r) {
        case 2:
          r = 1;
          break;
        case 8:
          r = 4;
          break;
        case 32:
          r = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          r = 128;
          break;
        case 268435456:
          r = 134217728;
          break;
        default:
          r = 0;
      }
      return r;
    }
    function he(r) {
      return r &= -r, 2 < r ? 8 < r ? (r & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function ue(r) {
      if (typeof W5 == "function" && $5(r), vr && typeof vr.setStrictMode == "function") try {
        vr.setStrictMode(Ds, r);
      } catch (_unused61) {}
    }
    function ye(r, n) {
      if (r.name != null && r.name !== "auto") return r.name;
      if (n.autoName !== null) return n.autoName;
      r = Yr.identifierPrefix;
      var i = eH++;
      return r = "_" + r + "t_" + i.toString(32) + "_", n.autoName = r;
    }
    function xe(r) {
      if (r == null || typeof r == "string") return r;
      var n = null,
        i = ru;
      if (i !== null) for (var u = 0; u < i.length; u++) {
        var c = r[i[u]];
        if (c != null) {
          if (c === "none") return "none";
          n = n == null ? c : n + (" " + c);
        }
      }
      return n !== null && n !== void 0 ? n : r.default;
    }
    function Ce(r, n) {
      return r = xe(r), n = xe(n), n == null ? r === "auto" ? null : r : n === "auto" ? null : n;
    }
    function It(r, n) {
      return r === n && (r !== 0 || 1 / r === 1 / n) || r !== r && n !== n;
    }
    function rt(r) {
      if (jh === void 0) try {
        throw Error();
      } catch (i) {
        var n = i.stack.trim().match(/\n( *(at )?)/);
        jh = n && n[1] || "", jT = -1 < i.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < i.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
      return "\n" + jh + r + jT;
    }
    function j(r, n) {
      if (!r || Lh) return "";
      Lh = !0;
      var i = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var u = {
          DetermineComponentFrameRoot: function DetermineComponentFrameRoot() {
            try {
              if (n) {
                var K = function K() {
                  throw Error();
                };
                if (Object.defineProperty(K.prototype, "props", {
                  set: function set() {
                    throw Error();
                  }
                }), (typeof Reflect === "undefined" ? "undefined" : _typeof(Reflect)) == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(K, []);
                  } catch (Ae) {
                    var Y = Ae;
                  }
                  Reflect.construct(r, [], K);
                } else {
                  try {
                    K.call();
                  } catch (Ae) {
                    Y = Ae;
                  }
                  K = !1;
                  try {
                    var fe = Object.getOwnPropertyDescriptor(r.prototype, "props");
                    Object.defineProperty(r.prototype, "props", {
                      configurable: !0,
                      set: function set() {
                        throw Error();
                      }
                    }), K = !0, new r();
                  } finally {
                    K && (fe !== void 0 ? Object.defineProperty(r.prototype, "props", fe) : delete r.prototype.props);
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (Ae) {
                  Y = Ae;
                }
                (K = r()) && typeof K.catch == "function" && K.catch(function () {});
              }
            } catch (Ae) {
              if (Ae && Y && typeof Ae.stack == "string") return [Ae.stack, Y.stack];
            }
            return [null, null];
          }
        };
        u.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var c = Object.getOwnPropertyDescriptor(u.DetermineComponentFrameRoot, "name");
        c && c.configurable && Object.defineProperty(u.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot"
        });
        var p = u.DetermineComponentFrameRoot(),
          h = p[0],
          E = p[1];
        if (h && E) {
          var N = h.split("\n"),
            I = E.split("\n");
          for (c = u = 0; u < N.length && !N[u].includes("DetermineComponentFrameRoot");) u++;
          for (; c < I.length && !I[c].includes("DetermineComponentFrameRoot");) c++;
          if (u === N.length || c === I.length) for (u = N.length - 1, c = I.length - 1; 1 <= u && 0 <= c && N[u] !== I[c];) c--;
          for (; 1 <= u && 0 <= c; u--, c--) if (N[u] !== I[c]) {
            if (u !== 1 || c !== 1) do if (u--, c--, 0 > c || N[u] !== I[c]) {
              var P = "\n" + N[u].replace(" at new ", " at ");
              return r.displayName && P.includes("<anonymous>") && (P = P.replace("<anonymous>", r.displayName)), P;
            } while (1 <= u && 0 <= c);
            break;
          }
        }
      } finally {
        Lh = !1, Error.prepareStackTrace = i;
      }
      return (i = r ? r.displayName || r.name : "") ? rt(i) : "";
    }
    function F(r, n) {
      switch (r.tag) {
        case 26:
        case 27:
        case 5:
          return rt(r.type);
        case 16:
          return rt("Lazy");
        case 13:
          return r.child !== n && n !== null ? rt("Suspense Fallback") : rt("Suspense");
        case 19:
          return rt("SuspenseList");
        case 0:
        case 15:
          return j(r.type, !1);
        case 11:
          return j(r.type.render, !1);
        case 1:
          return j(r.type, !0);
        case 31:
          return rt("Activity");
        case 30:
          return rt("ViewTransition");
        default:
          return "";
      }
    }
    function H(r) {
      try {
        var n = "",
          i = null;
        do n += F(r, i), i = r, r = r.return; while (r);
        return n;
      } catch (u) {
        return "\nError generating stack: " + u.message + "\n" + u.stack;
      }
    }
    function U(r, n) {
      if (_typeof(r) == "object" && r !== null) {
        var i = LT.get(r);
        return i !== void 0 ? i : (n = {
          value: r,
          source: n,
          stack: H(n)
        }, LT.set(r, n), n);
      }
      return {
        value: r,
        source: n,
        stack: H(n)
      };
    }
    function bt(r, n) {
      Fo[Go++] = Bs, Fo[Go++] = bf, bf = r, Bs = n;
    }
    function st(r, n, i) {
      Cr[Rr++] = fn, Cr[Rr++] = pn, Cr[Rr++] = Da, Da = r;
      var u = fn;
      r = pn;
      var c = 32 - mr(u) - 1;
      u &= ~(1 << c), i += 1;
      var p = 32 - mr(n) + c;
      if (30 < p) {
        var h = c - c % 5;
        p = (u & (1 << h) - 1).toString(32), u >>= h, c -= h, fn = 1 << 32 - mr(n) + c | i << c | u, pn = p + r;
      } else fn = 1 << p | i << c | u, pn = r;
    }
    function Lr(r) {
      r.return !== null && (bt(r, 1), st(r, 1, 0));
    }
    function Pn(r) {
      for (; r === bf;) bf = Fo[--Go], Fo[Go] = null, Bs = Fo[--Go], Fo[Go] = null;
      for (; r === Da;) Da = Cr[--Rr], Cr[Rr] = null, pn = Cr[--Rr], Cr[Rr] = null, fn = Cr[--Rr], Cr[Rr] = null;
    }
    function Sa(r, n) {
      Cr[Rr++] = fn, Cr[Rr++] = pn, Cr[Rr++] = Da, fn = n.id, pn = n.overflow, Da = r;
    }
    function Hr(r, n) {
      S(Ba, n), S(Is, r), S(_t, null), r = sL(n), b(_t), S(_t, r);
    }
    function Ea() {
      b(_t), b(Is), b(Ba);
    }
    function _o(r) {
      var n = r.memoizedState;
      n !== null && (n = n.memoizedState, ln ? Vn._currentValue = n : Vn._currentValue2 = n, S(Sf, r)), n = _t.current;
      var i = lL(n, r.type);
      n !== i && (S(Is, r), S(_t, i));
    }
    function Ei(r) {
      Is.current === r && (b(_t), b(Is)), Sf.current === r && (b(Sf), ln ? Vn._currentValue = Po : Vn._currentValue2 = Po);
    }
    function Fr(r) {
      var n = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
      throw qi(U(n, r)), Hh;
    }
    function Nc(r, n) {
      if (!qt) throw Error(o(175));
      T5(r.stateNode, r.type, r.memoizedProps, n, r) || Fr(r, !0);
    }
    function Ao(r) {
      for (vt = r.return; vt;) switch (vt.tag) {
        case 5:
        case 31:
        case 13:
          Nr = !1;
          return;
        case 27:
        case 3:
          Nr = !0;
          return;
        default:
          vt = vt.return;
      }
    }
    function nn(r) {
      if (!qt || r !== vt) return !1;
      if (!ce) return Ao(r), ce = !0, !1;
      var n = r.tag;
      if (Ye ? n !== 3 && n !== 27 && (n !== 5 || OT(r.type) && !df(r.type, r.memoizedProps)) && je && Fr(r) : n !== 3 && (n !== 5 || OT(r.type) && !df(r.type, r.memoizedProps)) && je && Fr(r), Ao(r), n === 13) {
        if (!qt) throw Error(o(316));
        if (r = r.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(o(317));
        je = C5(r);
      } else if (n === 31) {
        if (r = r.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(o(317));
        je = O5(r);
      } else je = Ye && n === 27 ? d5(r.type, je) : vt ? AT(r.stateNode) : null;
      return !0;
    }
    function jn() {
      qt && (je = vt = null, ce = !1);
    }
    function Ti() {
      var r = Ia;
      return r !== null && (kt === null ? kt = r : kt.push.apply(kt, r), Ia = null), r;
    }
    function qi(r) {
      Ia === null ? Ia = [r] : Ia.push(r);
    }
    function qe(r, n, i) {
      ln ? (S(Ef, n._currentValue), n._currentValue = i) : (S(Ef, n._currentValue2), n._currentValue2 = i);
    }
    function Te(r) {
      var n = Ef.current;
      ln ? r._currentValue = n : r._currentValue2 = n, b(Ef);
    }
    function lt(r, n, i) {
      for (; r !== null;) {
        var u = r.alternate;
        if ((r.childLanes & n) !== n ? (r.childLanes |= n, u !== null && (u.childLanes |= n)) : u !== null && (u.childLanes & n) !== n && (u.childLanes |= n), r === i) break;
        r = r.return;
      }
    }
    function av(r, n, i, u) {
      var c = r.child;
      for (c !== null && (c.return = r); c !== null;) {
        var p = c.dependencies;
        if (p !== null) {
          var h = c.child;
          p = p.firstContext;
          e: for (; p !== null;) {
            var E = p;
            p = c;
            for (var N = 0; N < n.length; N++) if (E.context === n[N]) {
              p.lanes |= i, E = p.alternate, E !== null && (E.lanes |= i), lt(p.return, i, r), u || (h = null);
              break e;
            }
            p = E.next;
          }
        } else if (c.tag === 18) {
          if (h = c.return, h === null) throw Error(o(341));
          h.lanes |= i, p = h.alternate, p !== null && (p.lanes |= i), lt(h, i, r), h = null;
        } else c.tag === 13 && c.memoizedState !== null && c.memoizedState.dehydrated === null ? (c.lanes |= i, h = c.alternate, h !== null && (h.lanes |= i), lt(c.return, i, r), h = c.child, h = h !== null ? h.sibling : null) : h = c.child;
        if (h !== null) h.return = c;else for (h = c; h !== null;) {
          if (h === r) {
            h = null;
            break;
          }
          if (c = h.sibling, c !== null) {
            c.return = h.return, h = c;
            break;
          }
          h = h.return;
        }
        c = h;
      }
    }
    function _i(r, n, i, u) {
      r = null;
      for (var c = n, p = !1; c !== null;) {
        if (!p) {
          if ((c.flags & 524288) !== 0) p = !0;else if ((c.flags & 262144) !== 0) break;
        }
        if (c.tag === 10) {
          var h = c.alternate;
          if (h === null) throw Error(o(387));
          if (h = h.memoizedProps, h !== null) {
            var E = c.type;
            hr(c.pendingProps.value, h.value) || (r !== null ? r.push(E) : r = [E]);
          }
        } else if (c === Sf.current) {
          if (h = c.alternate, h === null) throw Error(o(387));
          h.memoizedState.memoizedState !== c.memoizedState.memoizedState && (r !== null ? r.push(Vn) : r = [Vn]);
        }
        c = c.return;
      }
      return r !== null && av(n, r, i, u), n.flags |= 262144, r !== null;
    }
    function wc(r) {
      for (r = r.firstContext; r !== null;) {
        var n = r.context;
        if (!hr(ln ? n._currentValue : n._currentValue2, r.memoizedValue)) return !0;
        r = r.next;
      }
      return !1;
    }
    function Ai(r) {
      Mi = r, Yn = null, r = r.dependencies, r !== null && (r.firstContext = null);
    }
    function St(r) {
      return GS(Mi, r);
    }
    function Mc(r, n) {
      return Mi === null && Ai(r), GS(r, n);
    }
    function GS(r, n) {
      var i = ln ? n._currentValue : n._currentValue2;
      if (n = {
        context: n,
        memoizedValue: i,
        next: null
      }, Yn === null) {
        if (r === null) throw Error(o(308));
        Yn = n, r.dependencies = {
          lanes: 0,
          firstContext: n
        }, r.flags |= 524288;
      } else Yn = Yn.next = n;
      return i;
    }
    function iv() {
      return {
        controller: new rH(),
        data: new Map(),
        refCount: 0
      };
    }
    function vs(r) {
      r.refCount--, r.refCount === 0 && nH(aH, function () {
        r.controller.abort();
      });
    }
    function KS(r, n) {
      if ((r.pendingLanes & 4194048) !== 0) {
        var i = r.transitionTypes;
        for (i === null && (i = r.transitionTypes = []), r = 0; r < n.length; r++) {
          var u = n[r];
          i.indexOf(u) === -1 && i.push(u);
        }
      }
    }
    function Tj(r) {
      var n = r.transitionTypes;
      return r.transitionTypes = null, n;
    }
    function Dc() {}
    function an(r) {
      r !== Vo && r.next === null && (Vo === null ? Ko = Vo = r : Vo = Vo.next = r), Tf = !0, Fh || (Fh = !0, qj());
    }
    function Oo(r, n) {
      if (!Gh && Tf) {
        Gh = !0;
        do for (var i = !1, u = Ko; u !== null;) {
          if (!n) if (r !== 0) {
            var c = u.pendingLanes;
            if (c === 0) var p = 0;else {
              var h = u.suspendedLanes,
                E = u.pingedLanes;
              p = (1 << 31 - mr(42 | r) + 1) - 1, p &= c & ~(h & ~E), p = p & 201326741 ? p & 201326741 | 1 : p ? p | 2 : 0;
            }
            p !== 0 && (i = !0, ZS(u, p));
          } else p = ve, p = _(u, u === De ? p : 0, u.cancelPendingCommit !== null || u.timeoutHandle !== wi), (p & 3) === 0 || T(u, p) || (i = !0, ZS(u, p));
          u = u.next;
        } while (i);
        Gh = !1;
      }
    }
    function VS() {
      YS();
    }
    function YS() {
      Tf = Fh = !1;
      var r = 0;
      Di !== 0 && yL() && (r = Di);
      for (var n = Qt(), i = null, u = Ko; u !== null;) {
        var c = u.next,
          p = XS(u, n);
        p === 0 ? (u.next = null, i === null ? Ko = c : i.next = c, c === null && (Vo = i)) : (i = u, (r !== 0 || (p & 3) !== 0) && (Tf = !0)), u = c;
      }
      Qe !== 0 && Qe !== 5 || Oo(r, !1), Di !== 0 && (Di = 0);
    }
    function XS(r, n) {
      for (var i = r.suspendedLanes, u = r.pingedLanes, c = r.expirationTimes, p = r.pendingLanes & -62914561; 0 < p;) {
        var h = 31 - mr(p),
          E = 1 << h,
          N = c[h];
        N === -1 ? ((E & i) === 0 || (E & u) !== 0) && (c[h] = M(E, n)) : N <= n && (r.expiredLanes |= E), p &= ~E;
      }
      if (n = De, i = ve, i = _(r, r === n ? i : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== wi), u = r.callbackNode, i === 0 || r === n && (Re === 2 || Re === 9) || r.cancelPendingCommit !== null) return u !== null && u !== null && Uh(u), r.callbackNode = null, r.callbackPriority = 0;
      if ((i & 3) === 0 || T(r, i)) {
        if (n = i & -i, n === r.callbackPriority) return n;
        switch (u !== null && Uh(u), he(i)) {
          case 2:
          case 8:
            i = J5;
            break;
          case 32:
            i = Ph;
            break;
          case 268435456:
            i = k5;
            break;
          default:
            i = Ph;
        }
        return u = QS.bind(null, r), i = xf(i, u), r.callbackPriority = n, r.callbackNode = i, n;
      }
      return u !== null && u !== null && Uh(u), r.callbackPriority = 2, r.callbackNode = null, 2;
    }
    function QS(r, n) {
      if (Qe !== 0 && Qe !== 5) return r.callbackNode = null, r.callbackPriority = 0, null;
      var i = r.callbackNode;
      if (Rs() && r.callbackNode !== i) return null;
      var u = ve;
      return u = _(r, r === De ? u : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== wi), u === 0 ? null : (H1(r, u, n), XS(r, Qt()), r.callbackNode != null && r.callbackNode === i ? QS.bind(null, r) : null);
    }
    function ZS(r, n) {
      if (Rs()) return null;
      H1(r, n, !0);
    }
    function qj() {
      AL ? OL(function () {
        (de & 6) !== 0 ? xf(UT, VS) : YS();
      }) : xf(UT, VS);
    }
    function ov() {
      if (Di === 0) {
        var r = Bi;
        r === 0 && (r = hf, hf <<= 1, (hf & 261888) === 0 && (hf = 256)), Di = r;
      }
      return Di;
    }
    function _j(r, n) {
      if (Us === null) {
        var i = Us = [];
        Kh = 0, Bi = ov(), Yo = {
          status: "pending",
          value: void 0,
          then: function then(u) {
            i.push(u);
          }
        };
      }
      return Kh++, n.then(JS, JS), n;
    }
    function JS() {
      if (--Kh === 0 && (zs = null, Us !== null)) {
        Yo !== null && (Yo.status = "fulfilled");
        var r = Us;
        Us = null, Bi = 0, Yo = null;
        for (var n = 0; n < r.length; n++) (0, r[n])();
      }
    }
    function Aj(r, n) {
      var i = [],
        u = {
          status: "pending",
          value: null,
          reason: null,
          then: function then(c) {
            i.push(c);
          }
        };
      return r.then(function () {
        u.status = "fulfilled", u.value = n;
        for (var c = 0; c < i.length; c++) (0, i[c])(n);
      }, function (c) {
        for (u.status = "rejected", u.reason = c, c = 0; c < i.length; c++) (0, i[c])(void 0);
      }), u;
    }
    function uv() {
      var r = Ii.current;
      return r !== null ? r : De.pooledCache;
    }
    function Bc(r, n) {
      n === null ? S(Ii, Ii.current) : S(Ii, n.pool);
    }
    function kS() {
      var r = uv();
      return r === null ? null : {
        parent: ln ? Xe._currentValue : Xe._currentValue2,
        pool: r
      };
    }
    function Ic(r, n) {
      if (hr(r, n)) return !0;
      if (_typeof(r) != "object" || r === null || _typeof(n) != "object" || n === null) return !1;
      var i = Object.keys(r),
        u = Object.keys(n);
      if (i.length !== u.length) return !1;
      for (u = 0; u < i.length; u++) {
        var c = i[u];
        if (!tH.call(n, c) || !hr(r[c], n[c])) return !1;
      }
      return !0;
    }
    function WS(r) {
      return r = r.status, r === "fulfilled" || r === "rejected";
    }
    function $S(r, n, i) {
      switch (i = r[i], i === void 0 ? r.push(n) : i !== n && (n.then(Dc, Dc), n = i), n.status) {
        case "fulfilled":
          return n.value;
        case "rejected":
          throw r = n.reason, tE(r), r === void 0 && !("reason" in n) ? Error(o(600)) : r;
        default:
          if (typeof n.status == "string") n.then(Dc, Dc);else {
            if (r = De, r !== null && 100 < r.shellSuspendCounter) throw Error(o(482));
            r = n, r.status = "pending", r.then(function (u) {
              if (n.status === "pending") {
                var c = n;
                c.status = "fulfilled", c.value = u;
              }
            }, function (u) {
              if (n.status === "pending") {
                var c = n;
                c.status = "rejected", c.reason = u;
              }
            });
          }
          switch (n.status) {
            case "fulfilled":
              return n.value;
            case "rejected":
              throw r = n.reason, tE(r), r;
          }
          throw zi = n, Xo;
      }
    }
    function Oi(r) {
      try {
        var n = r._init;
        return n(r._payload);
      } catch (i) {
        throw i !== null && _typeof(i) == "object" && typeof i.then == "function" ? (zi = i, Xo) : i;
      }
    }
    function eE() {
      if (zi === null) throw Error(o(459));
      var r = zi;
      return zi = null, r;
    }
    function tE(r) {
      if (r === Xo || r === qf) throw Error(o(483));
    }
    function zc(r) {
      var n = Ps;
      return Ps += 1, Qo === null && (Qo = []), $S(Qo, r, n);
    }
    function Ta(r, n) {
      n = n.props.ref, r.ref = n !== void 0 ? n : null;
    }
    function Uc(r, n) {
      throw n.$$typeof === tL ? Error(o(525)) : (r = Object.prototype.toString.call(n), Error(o(31, r === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : r)));
    }
    function rE(r) {
      function n(R, A) {
        if (r) {
          var w = R.deletions;
          w === null ? (R.deletions = [A], R.flags |= 16) : w.push(A);
        }
      }
      function i(R, A) {
        if (!r) return null;
        for (; A !== null;) n(R, A), A = A.sibling;
        return null;
      }
      function u(R) {
        for (var A = new Map(); R !== null;) R.key === null ? A.set(R.index, R) : A.set(R.key, R), R = R.sibling;
        return A;
      }
      function c(R, A) {
        return R = Fn(R, A), R.index = 0, R.sibling = null, R;
      }
      function p(R, A, w) {
        return R.index = w, r ? (w = R.alternate, w !== null ? (w = w.index, w < A ? (R.flags |= 2, A) : w) : (R.flags |= 134217730, A)) : (R.flags |= 1048576, A);
      }
      function h(R) {
        return r && R.alternate === null && (R.flags |= 134217730), R;
      }
      function E(R, A, w, L) {
        return A === null || A.tag !== 6 ? (A = yh(w, R.mode, L), A.return = R, A) : (A = c(A, w), A.return = R, A);
      }
      function N(R, A, w, L) {
        var ee = w.type;
        return ee === Uo ? (R = P(R, A, w.props.children, L, w.key), Ta(R, w), R) : A !== null && (A.elementType === ee || _typeof(ee) == "object" && ee !== null && ee.$$typeof === Ma && Oi(ee) === A.type) ? (A = c(A, w.props), Ta(A, w), A.return = R, A) : (A = cf(w.type, w.key, w.props, null, R.mode, L), Ta(A, w), A.return = R, A);
      }
      function I(R, A, w, L) {
        return A === null || A.tag !== 4 || A.stateNode.containerInfo !== w.containerInfo || A.stateNode.implementation !== w.implementation ? (A = xh(w, R.mode, L), A.return = R, A) : (A = c(A, w.children || []), A.return = R, A);
      }
      function P(R, A, w, L, ee) {
        return A === null || A.tag !== 7 ? (A = Ni(w, R.mode, L, ee), A.return = R, A) : (A = c(A, w), A.return = R, A);
      }
      function K(R, A, w) {
        if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint") return A = yh("" + A, R.mode, w), A.return = R, A;
        if (_typeof(A) == "object" && A !== null) {
          switch (A.$$typeof) {
            case ff:
              return w = cf(A.type, A.key, A.props, null, R.mode, w), Ta(w, A), w.return = R, w;
            case zo:
              return A = xh(A, R.mode, w), A.return = R, A;
            case Ma:
              return A = Oi(A), K(R, A, w);
          }
          if (pf(A) || g(A)) return A = Ni(A, R.mode, w, null), A.return = R, A;
          if (typeof A.then == "function") return K(R, zc(A), w);
          if (A.$$typeof === Gn) return K(R, Mc(R, A), w);
          Uc(R, A);
        }
        return null;
      }
      function Y(R, A, w, L) {
        var ee = A !== null ? A.key : null;
        if (typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint") return ee !== null ? null : E(R, A, "" + w, L);
        if (_typeof(w) == "object" && w !== null) {
          switch (w.$$typeof) {
            case ff:
              return w.key === ee ? N(R, A, w, L) : null;
            case zo:
              return w.key === ee ? I(R, A, w, L) : null;
            case Ma:
              return w = Oi(w), Y(R, A, w, L);
          }
          if (pf(w) || g(w)) return ee !== null ? null : P(R, A, w, L, null);
          if (typeof w.then == "function") return Y(R, A, zc(w), L);
          if (w.$$typeof === Gn) return Y(R, A, Mc(R, w), L);
          Uc(R, w);
        }
        return null;
      }
      function fe(R, A, w, L, ee) {
        if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint") return R = R.get(w) || null, E(A, R, "" + L, ee);
        if (_typeof(L) == "object" && L !== null) {
          switch (L.$$typeof) {
            case ff:
              return R = R.get(L.key === null ? w : L.key) || null, N(A, R, L, ee);
            case zo:
              return R = R.get(L.key === null ? w : L.key) || null, I(A, R, L, ee);
            case Ma:
              return L = Oi(L), fe(R, A, w, L, ee);
          }
          if (pf(L) || g(L)) return R = R.get(w) || null, P(A, R, L, ee, null);
          if (typeof L.then == "function") return fe(R, A, w, zc(L), ee);
          if (L.$$typeof === Gn) return fe(R, A, w, Mc(A, L), ee);
          Uc(A, L);
        }
        return null;
      }
      function Ae(R, A, w, L) {
        for (var ee = null, Ze = null, re = A, Se = A = 0, ot = null; re !== null && Se < w.length; Se++) {
          re.index > Se ? (ot = re, re = null) : ot = re.sibling;
          var ge = Y(R, re, w[Se], L);
          if (ge === null) {
            re === null && (re = ot);
            break;
          }
          r && re && ge.alternate === null && n(R, re), A = p(ge, A, Se), Ze === null ? ee = ge : Ze.sibling = ge, Ze = ge, re = ot;
        }
        if (Se === w.length) return i(R, re), ce && bt(R, Se), ee;
        if (re === null) {
          for (; Se < w.length; Se++) re = K(R, w[Se], L), re !== null && (A = p(re, A, Se), Ze === null ? ee = re : Ze.sibling = re, Ze = re);
          return ce && bt(R, Se), ee;
        }
        for (re = u(re); Se < w.length; Se++) ot = fe(re, R, Se, w[Se], L), ot !== null && (r && (ge = ot.alternate, ge !== null && re.delete(ge.key === null ? Se : ge.key)), A = p(ot, A, Se), Ze === null ? ee = ot : Ze.sibling = ot, Ze = ot);
        return r && re.forEach(function (Fa) {
          return n(R, Fa);
        }), ce && bt(R, Se), ee;
      }
      function Ha(R, A, w, L) {
        if (w == null) throw Error(o(151));
        for (var ee = null, Ze = null, re = A, Se = A = 0, ot = null, ge = w.next(); re !== null && !ge.done; Se++, ge = w.next()) {
          re.index > Se ? (ot = re, re = null) : ot = re.sibling;
          var Fa = Y(R, re, ge.value, L);
          if (Fa === null) {
            re === null && (re = ot);
            break;
          }
          r && re && Fa.alternate === null && n(R, re), A = p(Fa, A, Se), Ze === null ? ee = Fa : Ze.sibling = Fa, Ze = Fa, re = ot;
        }
        if (ge.done) return i(R, re), ce && bt(R, Se), ee;
        if (re === null) {
          for (; !ge.done; Se++, ge = w.next()) ge = K(R, ge.value, L), ge !== null && (A = p(ge, A, Se), Ze === null ? ee = ge : Ze.sibling = ge, Ze = ge);
          return ce && bt(R, Se), ee;
        }
        for (re = u(re); !ge.done; Se++, ge = w.next()) ge = fe(re, R, Se, ge.value, L), ge !== null && (r && (ot = ge.alternate, ot !== null && re.delete(ot.key === null ? Se : ot.key)), A = p(ge, A, Se), Ze === null ? ee = ge : Ze.sibling = ge, Ze = ge);
        return r && re.forEach(function (lH) {
          return n(R, lH);
        }), ce && bt(R, Se), ee;
      }
      function Fi(R, A, w, L) {
        if (_typeof(w) == "object" && w !== null && w.type === Uo && w.key === null && w.props.ref === void 0 && (w = w.props.children), _typeof(w) == "object" && w !== null) {
          switch (w.$$typeof) {
            case ff:
              e: {
                for (var ee = w.key; A !== null;) {
                  if (A.key === ee) {
                    if (ee = w.type, ee === Uo) {
                      if (A.tag === 7) {
                        i(R, A.sibling), L = c(A, w.props.children), Ta(L, w), L.return = R, R = L;
                        break e;
                      }
                    } else if (A.elementType === ee || _typeof(ee) == "object" && ee !== null && ee.$$typeof === Ma && Oi(ee) === A.type) {
                      i(R, A.sibling), L = c(A, w.props), Ta(L, w), L.return = R, R = L;
                      break e;
                    }
                    i(R, A);
                    break;
                  } else n(R, A);
                  A = A.sibling;
                }
                w.type === Uo ? (L = Ni(w.props.children, R.mode, L, w.key), Ta(L, w), L.return = R, R = L) : (L = cf(w.type, w.key, w.props, null, R.mode, L), Ta(L, w), L.return = R, R = L);
              }
              return h(R);
            case zo:
              e: {
                for (ee = w.key; A !== null;) {
                  if (A.key === ee) {
                    if (A.tag === 4 && A.stateNode.containerInfo === w.containerInfo && A.stateNode.implementation === w.implementation) {
                      i(R, A.sibling), L = c(A, w.children || []), L.return = R, R = L;
                      break e;
                    } else {
                      i(R, A);
                      break;
                    }
                  } else n(R, A);
                  A = A.sibling;
                }
                L = xh(w, R.mode, L), L.return = R, R = L;
              }
              return h(R);
            case Ma:
              return w = Oi(w), Fi(R, A, w, L);
          }
          if (pf(w)) return Ae(R, A, w, L);
          if (g(w)) {
            if (ee = g(w), typeof ee != "function") throw Error(o(150));
            return w = ee.call(w), Ha(R, A, w, L);
          }
          if (typeof w.then == "function") return Fi(R, A, zc(w), L);
          if (w.$$typeof === Gn) return Fi(R, A, Mc(R, w), L);
          Uc(R, w);
        }
        return typeof w == "string" && w !== "" || typeof w == "number" || typeof w == "bigint" ? (w = "" + w, A !== null && A.tag === 6 ? (i(R, A.sibling), L = c(A, w), L.return = R, R = L) : (i(R, A), L = yh(w, R.mode, L), L.return = R, R = L), h(R)) : i(R, A);
      }
      return function (R, A, w, L) {
        try {
          Ps = 0;
          var ee = Fi(R, A, w, L);
          return Qo = null, ee;
        } catch (re) {
          if (re === Xo || re === qf) throw re;
          var Ze = t(29, re, null, R.mode);
          return Ze.lanes = L, Ze.return = R, Ze;
        }
      };
    }
    function Pc() {
      for (var r = Zo, n = Yh = Zo = 0; n < r;) {
        var i = wr[n];
        wr[n++] = null;
        var u = wr[n];
        wr[n++] = null;
        var c = wr[n];
        wr[n++] = null;
        var p = wr[n];
        if (wr[n++] = null, u !== null && c !== null) {
          var h = u.pending;
          h === null ? c.next = c : (c.next = h.next, h.next = c), u.pending = c;
        }
        p !== 0 && nE(i, c, p);
      }
    }
    function jc(r, n, i, u) {
      wr[Zo++] = r, wr[Zo++] = n, wr[Zo++] = i, wr[Zo++] = u, Yh |= u, r.lanes |= u, r = r.alternate, r !== null && (r.lanes |= u);
    }
    function sv(r, n, i, u) {
      return jc(r, n, i, u), Lc(r);
    }
    function Ci(r, n) {
      return jc(r, null, null, n), Lc(r);
    }
    function nE(r, n, i) {
      r.lanes |= i;
      var u = r.alternate;
      u !== null && (u.lanes |= i);
      for (var c = !1, p = r.return; p !== null;) p.childLanes |= i, u = p.alternate, u !== null && (u.childLanes |= i), p.tag === 22 && (r = p.stateNode, r === null || r._visibility & 1 || (c = !0)), r = p, p = p.return;
      return r.tag === 3 ? (p = r.stateNode, c && n !== null && (c = 31 - mr(i), r = p.hiddenUpdates, u = r[c], u === null ? r[c] = [n] : u.push(n), n.lane = i | 536870912), p) : null;
    }
    function Lc(r) {
      if (50 < Ks) throw Ks = 0, Lf = null, Error(o(185));
      for (var n = r.return; n !== null;) r = n, n = r.return;
      return r.tag === 3 ? r.stateNode : null;
    }
    function lv(r) {
      r.updateQueue = {
        baseState: r.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
          pending: null,
          lanes: 0,
          hiddenCallbacks: null
        },
        callbacks: null
      };
    }
    function cv(r, n) {
      r = r.updateQueue, n.updateQueue === r && (n.updateQueue = {
        baseState: r.baseState,
        firstBaseUpdate: r.firstBaseUpdate,
        lastBaseUpdate: r.lastBaseUpdate,
        shared: r.shared,
        callbacks: null
      });
    }
    function qa(r) {
      return {
        lane: r,
        tag: 0,
        payload: null,
        callback: null,
        next: null
      };
    }
    function _a(r, n, i) {
      var u = r.updateQueue;
      if (u === null) return null;
      if (u = u.shared, (de & 2) !== 0) {
        var c = u.pending;
        return c === null ? n.next = n : (n.next = c.next, c.next = n), u.pending = n, n = Lc(r), nE(r, null, i), n;
      }
      return jc(r, u, n, i), Lc(r);
    }
    function hs(r, n, i) {
      if (n = n.updateQueue, n !== null && (n = n.shared, (i & 4194048) !== 0)) {
        var u = n.lanes;
        u &= r.pendingLanes, i |= u, n.lanes = i, Q(r, i);
      }
    }
    function fv(r, n) {
      var i = r.updateQueue,
        u = r.alternate;
      if (u !== null && (u = u.updateQueue, i === u)) {
        var c = null,
          p = null;
        if (i = i.firstBaseUpdate, i !== null) {
          do {
            var h = {
              lane: i.lane,
              tag: i.tag,
              payload: i.payload,
              callback: null,
              next: null
            };
            p === null ? c = p = h : p = p.next = h, i = i.next;
          } while (i !== null);
          p === null ? c = p = n : p = p.next = n;
        } else c = p = n;
        i = {
          baseState: u.baseState,
          firstBaseUpdate: c,
          lastBaseUpdate: p,
          shared: u.shared,
          callbacks: u.callbacks
        }, r.updateQueue = i;
        return;
      }
      r = i.lastBaseUpdate, r === null ? i.firstBaseUpdate = n : r.next = n, i.lastBaseUpdate = n;
    }
    function gs() {
      if (Xh) {
        var r = Yo;
        if (r !== null) throw r;
      }
    }
    function ys(r, n, i, u) {
      Xh = !1;
      var c = r.updateQueue;
      za = !1;
      var p = c.firstBaseUpdate,
        h = c.lastBaseUpdate,
        E = c.shared.pending;
      if (E !== null) {
        c.shared.pending = null;
        var N = E,
          I = N.next;
        N.next = null, h === null ? p = I : h.next = I, h = N;
        var P = r.alternate;
        P !== null && (P = P.updateQueue, E = P.lastBaseUpdate, E !== h && (E === null ? P.firstBaseUpdate = I : E.next = I, P.lastBaseUpdate = N));
      }
      if (p !== null) {
        var K = c.baseState;
        h = 0, P = I = N = null, E = p;
        do {
          var Y = E.lane & -536870913,
            fe = Y !== E.lane;
          if (fe ? (ve & Y) === Y : (u & Y) === Y) {
            Y !== 0 && Y === Bi && (Xh = !0), P !== null && (P = P.next = {
              lane: 0,
              tag: E.tag,
              payload: E.payload,
              callback: null,
              next: null
            });
            e: {
              var Ae = r,
                Ha = E;
              Y = n;
              var Fi = i;
              switch (Ha.tag) {
                case 1:
                  if (Ae = Ha.payload, typeof Ae == "function") {
                    K = Ae.call(Fi, K, Y);
                    break e;
                  }
                  K = Ae;
                  break e;
                case 3:
                  Ae.flags = Ae.flags & -65537 | 128;
                case 0:
                  if (Ae = Ha.payload, Y = typeof Ae == "function" ? Ae.call(Fi, K, Y) : Ae, Y == null) break e;
                  K = Sh({}, K, Y);
                  break e;
                case 2:
                  za = !0;
              }
            }
            Y = E.callback, Y !== null && (r.flags |= 64, fe && (r.flags |= 8192), fe = c.callbacks, fe === null ? c.callbacks = [Y] : fe.push(Y));
          } else fe = {
            lane: Y,
            tag: E.tag,
            payload: E.payload,
            callback: E.callback,
            next: null
          }, P === null ? (I = P = fe, N = K) : P = P.next = fe, h |= Y;
          if (E = E.next, E === null) {
            if (E = c.shared.pending, E === null) break;
            fe = E, E = fe.next, fe.next = null, c.lastBaseUpdate = fe, c.shared.pending = null;
          }
        } while (!0);
        P === null && (N = K), c.baseState = N, c.firstBaseUpdate = I, c.lastBaseUpdate = P, p === null && (c.shared.lanes = 0), ja |= h, r.lanes = h, r.memoizedState = K;
      }
    }
    function aE(r, n) {
      if (typeof r != "function") throw Error(o(191, r));
      r.call(n);
    }
    function iE(r, n) {
      var i = r.callbacks;
      if (i !== null) for (r.callbacks = null, r = 0; r < i.length; r++) aE(i[r], n);
    }
    function oE(r, n) {
      r = Qn, S(Af, r), S(Ua, n), Qn = r | n.baseLanes;
    }
    function pv() {
      S(Af, Qn), S(Ua, Ua.current);
    }
    function dv() {
      Qn = Af.current, b(Ua), b(Af);
    }
    function Aa(r) {
      var n = r.alternate;
      S(Ot, Ot.current & 1), S(At, r), Ut === null && (n === null || Ua.current !== null || n.memoizedState !== null) && (Ut = r);
    }
    function mv(r) {
      S(Ot, Ot.current), S(At, r), Ut === null && (Ut = r);
    }
    function uE(r) {
      r.tag === 22 ? (S(Ot, Ot.current), S(At, r), Ut === null && (Ut = r)) : Oa();
    }
    function Oa() {
      S(Ot, Ot.current), S(At, At.current);
    }
    function cr(r) {
      b(At), Ut === r && (Ut = null), b(Ot);
    }
    function xs(r, n) {
      S(At, At.current), S(Ot, n);
    }
    function vv(r) {
      b(Ot), b(At), Ut === r && (Ut = null);
    }
    function Hc(r) {
      for (var n = r; n !== null;) {
        if (n.tag === 13) {
          var i = n.memoizedState;
          if (i !== null && (i = i.dehydrated, i === null || Mh(i) || Dh(i))) return n;
        } else if (n.tag === 19 && n.memoizedProps.revealOrder !== "independent") {
          if ((n.flags & 128) !== 0) return n;
        } else if (n.child !== null) {
          n.child.return = n, n = n.child;
          continue;
        }
        if (n === r) break;
        for (; n.sibling === null;) {
          if (n.return === null || n.return === r) return null;
          n = n.return;
        }
        n.sibling.return = n.return, n = n.sibling;
      }
      return null;
    }
    function We() {
      throw Error(o(321));
    }
    function hv(r, n) {
      if (n === null) return !1;
      for (var i = 0; i < n.length && i < r.length; i++) if (!hr(r[i], n[i])) return !1;
      return !0;
    }
    function gv(r, n, i, u, c, p) {
      return Xn = p, se = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, $.H = r === null || r.memoizedState === null ? GT : KT, Pi = !1, p = i(u, c), Pi = !1, Jo && (p = lE(n, i, u, c)), sE(r), p;
    }
    function sE(r) {
      $.H = Rf;
      var n = we !== null && we.next !== null;
      if (Xn = 0, nt = we = se = null, Of = !1, js = 0, ko = null, n) throw Error(o(300));
      r === null || at || (r = r.dependencies, r !== null && wc(r) && (at = !0));
    }
    function lE(r, n, i, u) {
      se = r;
      var c = 0;
      do {
        if (Jo && (ko = null), js = 0, Jo = !1, 25 <= c) throw Error(o(301));
        if (c += 1, nt = we = null, r.updateQueue != null) {
          var p = r.updateQueue;
          p.lastEffect = null, p.events = null, p.stores = null, p.memoCache != null && (p.memoCache.index = 0);
        }
        $.H = oH, p = n(i, u);
      } while (Jo);
      return p;
    }
    function Oj() {
      var r = $.H,
        n = r.useState()[0];
      return n = typeof n.then == "function" ? bs(n) : n, r = r.useState()[0], (we !== null ? we.memoizedState : null) !== r && (se.flags |= 1024), n;
    }
    function yv() {
      var r = Cf !== 0;
      return Cf = 0, r;
    }
    function xv(r, n, i) {
      n.updateQueue = r.updateQueue, n.flags &= -2053, r.lanes &= ~i;
    }
    function bv(r) {
      if (Of) {
        for (r = r.memoizedState; r !== null;) {
          var n = r.queue;
          n !== null && (n.pending = null), r = r.next;
        }
        Of = !1;
      }
      Xn = 0, nt = we = se = null, Jo = !1, js = Cf = 0, ko = null;
    }
    function Lt() {
      var r = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return nt === null ? se.memoizedState = nt = r : nt = nt.next = r, nt;
    }
    function tt() {
      if (we === null) {
        var r = se.alternate;
        r = r !== null ? r.memoizedState : null;
      } else r = we.next;
      var n = nt === null ? se.memoizedState : nt.next;
      if (n !== null) nt = n, we = r;else {
        if (r === null) throw se.alternate === null ? Error(o(467)) : Error(o(310));
        we = r, r = {
          memoizedState: we.memoizedState,
          baseState: we.baseState,
          baseQueue: we.baseQueue,
          queue: we.queue,
          next: null
        }, nt === null ? se.memoizedState = nt = r : nt = nt.next = r;
      }
      return nt;
    }
    function Fc() {
      return {
        lastEffect: null,
        events: null,
        stores: null,
        memoCache: null
      };
    }
    function bs(r) {
      var n = js;
      return js += 1, ko === null && (ko = []), r = $S(ko, r, n), n = se, (nt === null ? n.memoizedState : nt.next) === null && (n = n.alternate, $.H = n === null || n.memoizedState === null ? GT : KT), r;
    }
    function Gc(r) {
      if (r !== null && _typeof(r) == "object") {
        if (typeof r.then == "function") return bs(r);
        if (r.$$typeof === aL) return;
        if (r.$$typeof === Gn) return St(r);
      }
      throw Error(o(438, String(r)));
    }
    function Sv(r) {
      var n = null,
        i = se.updateQueue;
      if (i !== null && (n = i.memoCache), n == null) {
        var u = se.alternate;
        u !== null && (u = u.updateQueue, u !== null && (u = u.memoCache, u != null && (n = {
          data: u.data.map(function (c) {
            return c.slice();
          }),
          index: 0
        })));
      }
      if (n == null && (n = {
        data: [],
        index: 0
      }), i === null && (i = Fc(), se.updateQueue = i), i.memoCache = n, i = n.data[n.index], i === void 0) for (i = n.data[n.index] = Array(r), u = 0; u < r; u++) i[u] = nL;
      return n.index++, i;
    }
    function Ln(r, n) {
      return typeof n == "function" ? n(r) : n;
    }
    function Kc(r) {
      var n = tt();
      return Ev(n, we, r);
    }
    function Ev(r, n, i) {
      var u = r.queue;
      if (u === null) throw Error(o(311));
      u.lastRenderedReducer = i;
      var c = r.baseQueue,
        p = u.pending;
      if (p !== null) {
        if (c !== null) {
          var h = c.next;
          c.next = p.next, p.next = h;
        }
        n.baseQueue = c = p, u.pending = null;
      }
      if (p = r.baseState, c === null) r.memoizedState = p;else {
        n = c.next;
        var E = h = null,
          N = null,
          I = n,
          P = !1;
        do {
          var K = I.lane & -536870913;
          if (K !== I.lane ? (ve & K) === K : (Xn & K) === K) {
            var Y = I.revertLane;
            if (Y === 0) N !== null && (N = N.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: I.action,
              hasEagerState: I.hasEagerState,
              eagerState: I.eagerState,
              next: null
            }), K === Bi && (P = !0);else if ((Xn & Y) === Y) {
              I = I.next, Y === Bi && (P = !0);
              continue;
            } else K = {
              lane: 0,
              revertLane: I.revertLane,
              gesture: null,
              action: I.action,
              hasEagerState: I.hasEagerState,
              eagerState: I.eagerState,
              next: null
            }, N === null ? (E = N = K, h = p) : N = N.next = K, se.lanes |= Y, ja |= Y;
            K = I.action, Pi && i(p, K), p = I.hasEagerState ? I.eagerState : i(p, K);
          } else Y = {
            lane: K,
            revertLane: I.revertLane,
            gesture: I.gesture,
            action: I.action,
            hasEagerState: I.hasEagerState,
            eagerState: I.eagerState,
            next: null
          }, N === null ? (E = N = Y, h = p) : N = N.next = Y, se.lanes |= K, ja |= K;
          I = I.next;
        } while (I !== null && I !== n);
        if (N === null ? h = p : N.next = E, !hr(p, r.memoizedState) && (at = !0, P && (i = Yo, i !== null))) throw i;
        r.memoizedState = p, r.baseState = h, r.baseQueue = N, u.lastRenderedState = p;
      }
      return c === null && (u.lanes = 0), [r.memoizedState, u.dispatch];
    }
    function Tv(r) {
      var n = tt(),
        i = n.queue;
      if (i === null) throw Error(o(311));
      i.lastRenderedReducer = r;
      var u = i.dispatch,
        c = i.pending,
        p = n.memoizedState;
      if (c !== null) {
        i.pending = null;
        var h = c = c.next;
        do p = r(p, h.action), h = h.next; while (h !== c);
        hr(p, n.memoizedState) || (at = !0), n.memoizedState = p, n.baseQueue === null && (n.baseState = p), i.lastRenderedState = p;
      }
      return [p, u];
    }
    function cE(r, n, i) {
      var u = se,
        c = tt(),
        p = ce;
      if (p) {
        if (i === void 0) throw Error(o(407));
        i = i();
      } else i = n();
      var h = !hr((we || c).memoizedState, i);
      if (h && (c.memoizedState = i, at = !0), c = c.queue, Av(dE.bind(null, u, c, r), [r]), r = c.getSnapshot !== n || h || nt !== null && (nt.memoizedState.tag & 1) !== 0, Co(r ? 9 : 8, {
        destroy: void 0
      }, pE.bind(null, u, c, i, n), null), r) {
        if (u.flags |= 2048, De === null) throw Error(o(349));
        p || (Xn & 127) !== 0 || fE(u, n, i);
      }
      return i;
    }
    function fE(r, n, i) {
      r.flags |= 16384, r = {
        getSnapshot: n,
        value: i
      }, n = se.updateQueue, n === null ? (n = Fc(), se.updateQueue = n, n.stores = [r]) : (i = n.stores, i === null ? n.stores = [r] : i.push(r));
    }
    function pE(r, n, i, u) {
      n.value = i, n.getSnapshot = u, mE(n) && vE(r);
    }
    function dE(r, n, i) {
      return i(function () {
        mE(n) && vE(r);
      });
    }
    function mE(r) {
      var n = r.getSnapshot;
      r = r.value;
      try {
        var i = n();
        return !hr(r, i);
      } catch (_unused62) {
        return !0;
      }
    }
    function vE(r) {
      var n = Ci(r, 2);
      n !== null && Xt(n, r, 2);
    }
    function qv(r) {
      var n = Lt();
      if (typeof r == "function") {
        var i = r;
        if (r = i(), Pi) {
          ue(!0);
          try {
            i();
          } finally {
            ue(!1);
          }
        }
      }
      return n.memoizedState = n.baseState = r, n.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ln,
        lastRenderedState: r
      }, n;
    }
    function hE(r, n, i, u) {
      return r.baseState = i, Ev(r, we, typeof u == "function" ? u : Ln);
    }
    function Cj(r, n, i, u, c) {
      if (Xc(r)) throw Error(o(485));
      if (r = n.action, r !== null) {
        var p = {
          payload: c,
          action: r,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function then(h) {
            p.listeners.push(h);
          }
        };
        $.T !== null ? i(!0) : p.isTransition = !1, u(p), i = n.pending, i === null ? (p.next = n.pending = p, gE(n, p)) : (p.next = i.next, n.pending = i.next = p);
      }
    }
    function gE(r, n) {
      var i = n.action,
        u = n.payload,
        c = r.state;
      if (n.isTransition) {
        var p = $.T,
          h = {};
        h.types = p !== null ? p.types : null, $.T = h;
        try {
          var E = i(c, u),
            N = $.S;
          N !== null && N(h, E), yE(r, n, E);
        } catch (I) {
          _v(r, n, I);
        } finally {
          p !== null && h.types !== null && (p.types = h.types), $.T = p;
        }
      } else try {
        p = i(c, u), yE(r, n, p);
      } catch (I) {
        _v(r, n, I);
      }
    }
    function yE(r, n, i) {
      i !== null && _typeof(i) == "object" && typeof i.then == "function" ? i.then(function (u) {
        xE(r, n, u);
      }, function (u) {
        return _v(r, n, u);
      }) : xE(r, n, i);
    }
    function xE(r, n, i) {
      n.status = "fulfilled", n.value = i, bE(n), r.state = i, n = r.pending, n !== null && (i = n.next, i === n ? r.pending = null : (i = i.next, n.next = i, gE(r, i)));
    }
    function _v(r, n, i) {
      var u = r.pending;
      if (r.pending = null, u !== null) {
        u = u.next;
        do n.status = "rejected", n.reason = i, bE(n), n = n.next; while (n !== u);
      }
      r.action = null;
    }
    function bE(r) {
      r = r.listeners;
      for (var n = 0; n < r.length; n++) (0, r[n])();
    }
    function SE(r, n) {
      return n;
    }
    function EE(r, n) {
      if (ce) {
        var i = De.formState;
        if (i !== null) {
          e: {
            var u = se;
            if (ce) {
              if (je) {
                var c = f5(je, Nr);
                if (c) {
                  je = AT(c), u = p5(c);
                  break e;
                }
              }
              Fr(u);
            }
            u = !1;
          }
          u && (n = i[0]);
        }
      }
      i = Lt(), i.memoizedState = i.baseState = n, u = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: SE,
        lastRenderedState: n
      }, i.queue = u, i = LE.bind(null, se, u), u.dispatch = i, u = qv(!1);
      var p = Nv.bind(null, se, !1, u.queue);
      return u = Lt(), c = {
        state: n,
        dispatch: null,
        action: r,
        pending: null
      }, u.queue = c, i = Cj.bind(null, se, c, p, i), c.dispatch = i, u.memoizedState = r, [n, i, !1];
    }
    function TE(r) {
      var n = tt();
      return qE(n, we, r);
    }
    function qE(r, n, i) {
      if (n = Ev(r, n, SE)[0], r = Kc(Ln)[0], _typeof(n) == "object" && n !== null && typeof n.then == "function") try {
        var u = bs(n);
      } catch (h) {
        throw h === Xo ? qf : h;
      } else u = n;
      n = tt();
      var c = n.queue,
        p = c.dispatch;
      return i !== n.memoizedState && (se.flags |= 2048, Co(9, {
        destroy: void 0
      }, Rj.bind(null, c, i), null)), [u, p, r];
    }
    function Rj(r, n) {
      r.action = n;
    }
    function _E(r) {
      var n = tt(),
        i = we;
      if (i !== null) return qE(n, i, r);
      tt(), n = n.memoizedState, i = tt();
      var u = i.queue.dispatch;
      return i.memoizedState = r, [n, u, !1];
    }
    function Co(r, n, i, u) {
      return r = {
        tag: r,
        create: i,
        deps: u,
        inst: n,
        next: null
      }, n = se.updateQueue, n === null && (n = Fc(), se.updateQueue = n), i = n.lastEffect, i === null ? n.lastEffect = r.next = r : (u = i.next, i.next = r, r.next = u, n.lastEffect = r), r;
    }
    function AE() {
      return tt().memoizedState;
    }
    function Vc(r, n, i, u) {
      var c = Lt();
      se.flags |= r, c.memoizedState = Co(1 | n, {
        destroy: void 0
      }, i, u === void 0 ? null : u);
    }
    function Yc(r, n, i, u) {
      var c = tt();
      u = u === void 0 ? null : u;
      var p = c.memoizedState.inst;
      we !== null && u !== null && hv(u, we.memoizedState.deps) ? c.memoizedState = Co(n, p, i, u) : (se.flags |= r, c.memoizedState = Co(1 | n, p, i, u));
    }
    function OE(r, n) {
      Vc(8390656, 8, r, n);
    }
    function Av(r, n) {
      Yc(2048, 8, r, n);
    }
    function Nj(r) {
      se.flags |= 4;
      var n = se.updateQueue;
      if (n === null) n = Fc(), se.updateQueue = n, n.events = [r];else {
        var i = n.events;
        i === null ? n.events = [r] : i.push(r);
      }
    }
    function CE(r) {
      var n = tt().memoizedState;
      return Nj({
        ref: n,
        nextImpl: r
      }), function () {
        if ((de & 2) !== 0) throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
    function RE(r, n) {
      return Yc(4, 2, r, n);
    }
    function NE(r, n) {
      return Yc(4, 4, r, n);
    }
    function wE(r, n) {
      if (typeof n == "function") {
        r = r();
        var i = n(r);
        return function () {
          typeof i == "function" ? i() : n(null);
        };
      }
      if (n != null) return r = r(), n.current = r, function () {
        n.current = null;
      };
    }
    function ME(r, n, i) {
      i = i != null ? i.concat([r]) : null, Yc(4, 4, wE.bind(null, n, r), i);
    }
    function Ov() {}
    function DE(r, n) {
      var i = tt();
      n = n === void 0 ? null : n;
      var u = i.memoizedState;
      return n !== null && hv(n, u[1]) ? u[0] : (i.memoizedState = [r, n], r);
    }
    function BE(r, n) {
      var i = tt();
      n = n === void 0 ? null : n;
      var u = i.memoizedState;
      if (n !== null && hv(n, u[1])) return u[0];
      if (u = r(), Pi) {
        ue(!0);
        try {
          r();
        } finally {
          ue(!1);
        }
      }
      return i.memoizedState = [u, n], u;
    }
    function Cv(r, n, i) {
      return i === void 0 || (Xn & 1073741824) !== 0 && (ve & 261930) === 0 ? r.memoizedState = n : (r.memoizedState = i, r = L1(), se.lanes |= r, ja |= r, i);
    }
    function IE(r, n, i, u) {
      return hr(i, n) ? i : Ua.current !== null ? (r = Cv(r, i, u), hr(r, n) || (at = !0), r) : (Xn & 106) === 0 || (Xn & 1073741824) !== 0 && (ve & 261930) === 0 ? (at = !0, r.memoizedState = i) : (r = L1(), se.lanes |= r, ja |= r, n);
    }
    function zE(r, n, i, u, c) {
      var p = Kn();
      mt(p !== 0 && 8 > p ? p : 8);
      var h = $.T,
        E = {};
      E.types = h !== null ? h.types : null, $.T = E, Nv(r, !1, n, i);
      try {
        var N = c(),
          I = $.S;
        if (I !== null && I(E, N), N !== null && _typeof(N) == "object" && typeof N.then == "function") {
          var P = Aj(N, u);
          Ss(r, n, P, pr(r));
        } else Ss(r, n, u, pr(r));
      } catch (K) {
        Ss(r, n, {
          then: function then() {},
          status: "rejected",
          reason: K
        }, pr());
      } finally {
        mt(p), h !== null && E.types !== null && (h.types = E.types), $.T = h;
      }
    }
    function UE(r) {
      var n = r.memoizedState;
      if (n !== null) return n;
      n = {
        memoizedState: Po,
        baseState: Po,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ln,
          lastRenderedState: Po
        },
        next: null
      };
      var i = {};
      return n.next = {
        memoizedState: i,
        baseState: i,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: Ln,
          lastRenderedState: i
        },
        next: null
      }, r.memoizedState = n, r = r.alternate, r !== null && (r.memoizedState = n), n;
    }
    function Rv() {
      return St(Vn);
    }
    function PE() {
      return tt().memoizedState;
    }
    function jE() {
      return tt().memoizedState;
    }
    function wj(r) {
      for (var n = r.return; n !== null;) {
        switch (n.tag) {
          case 24:
          case 3:
            var i = pr();
            r = qa(i);
            var u = _a(n, r, i);
            u !== null && (Xt(u, n, i), hs(u, n, i)), n = {
              cache: iv()
            }, r.payload = n;
            return;
        }
        n = n.return;
      }
    }
    function Mj(r, n, i) {
      var u = pr();
      i = {
        lane: u,
        revertLane: 0,
        gesture: null,
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Xc(r) ? HE(n, i) : (i = sv(r, n, i, u), i !== null && (Xt(i, r, u), FE(i, n, u)));
    }
    function LE(r, n, i) {
      var u = pr();
      Ss(r, n, i, u);
    }
    function Ss(r, n, i, u) {
      var c = {
        lane: u,
        revertLane: 0,
        gesture: null,
        action: i,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (Xc(r)) HE(n, c);else {
        var p = r.alternate;
        if (r.lanes === 0 && (p === null || p.lanes === 0) && (p = n.lastRenderedReducer, p !== null)) try {
          var h = n.lastRenderedState,
            E = p(h, i);
          if (c.hasEagerState = !0, c.eagerState = E, hr(E, h)) return jc(r, n, c, 0), De === null && Pc(), !1;
        } catch (_unused63) {}
        if (i = sv(r, n, c, u), i !== null) return Xt(i, r, u), FE(i, n, u), !0;
      }
      return !1;
    }
    function Nv(r, n, i, u) {
      if (u = {
        lane: 2,
        revertLane: ov(),
        gesture: null,
        action: u,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, Xc(r)) {
        if (n) throw Error(o(479));
      } else n = sv(r, i, u, 2), n !== null && Xt(n, r, 2);
    }
    function Xc(r) {
      var n = r.alternate;
      return r === se || n !== null && n === se;
    }
    function HE(r, n) {
      Jo = Of = !0;
      var i = r.pending;
      i === null ? n.next = n : (n.next = i.next, i.next = n), r.pending = n;
    }
    function FE(r, n, i) {
      if ((i & 4194048) !== 0) {
        var u = n.lanes;
        u &= r.pendingLanes, i |= u, n.lanes = i, Q(r, i);
      }
    }
    function wv(r, n, i, u) {
      n = r.memoizedState, i = i(u, n), i = i == null ? n : Sh({}, n, i), r.memoizedState = i, r.lanes === 0 && (r.updateQueue.baseState = i);
    }
    function GE(r, n, i, u, c, p, h) {
      return r = r.stateNode, typeof r.shouldComponentUpdate == "function" ? r.shouldComponentUpdate(u, p, h) : n.prototype && n.prototype.isPureReactComponent ? !Ic(i, u) || !Ic(c, p) : !0;
    }
    function KE(r, n, i, u) {
      r = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(i, u), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(i, u), n.state !== r && Qh.enqueueReplaceState(n, n.state, null);
    }
    function Ri(r, n) {
      var i = n;
      if ("ref" in n) {
        i = {};
        for (var u in n) u !== "ref" && (i[u] = n[u]);
      }
      if (r = r.defaultProps) {
        i === n && (i = Sh({}, i));
        for (var c in r) i[c] === void 0 && (i[c] = r[c]);
      }
      return i;
    }
    function Qc(r, n) {
      try {
        var i = r.onUncaughtError;
        i(n.value, {
          componentStack: n.stack
        });
      } catch (u) {
        setTimeout(function () {
          throw u;
        });
      }
    }
    function VE(r, n, i) {
      try {
        var u = r.onCaughtError;
        u(i.value, {
          componentStack: i.stack,
          errorBoundary: n.tag === 1 ? n.stateNode : null
        });
      } catch (c) {
        setTimeout(function () {
          throw c;
        });
      }
    }
    function Mv(r, n, i) {
      return i = qa(i), i.tag = 3, i.payload = {
        element: null
      }, i.callback = function () {
        Qc(r, n);
      }, i;
    }
    function YE(r) {
      return r = qa(r), r.tag = 3, r;
    }
    function XE(r, n, i, u) {
      var c = i.type.getDerivedStateFromError;
      if (typeof c == "function") {
        var p = u.value;
        r.payload = function () {
          return c(p);
        }, r.callback = function () {
          VE(n, i, u);
        };
      }
      var h = i.stateNode;
      h !== null && typeof h.componentDidCatch == "function" && (r.callback = function () {
        VE(n, i, u), typeof c != "function" && (La === null ? La = new Set([this]) : La.add(this));
        var E = u.stack;
        this.componentDidCatch(u.value, {
          componentStack: E !== null ? E : ""
        });
      });
    }
    function Dj(r, n, i, u, c) {
      if (i.flags |= 32768, u !== null && _typeof(u) == "object" && typeof u.then == "function") {
        if (n = i.alternate, n !== null && _i(n, i, c, !0), i = At.current, i !== null) {
          switch (i.tag) {
            case 31:
            case 13:
            case 19:
              return Ut === null ? sf() : i.alternate === null && $e === 0 && ($e = 3), i.flags &= -257, i.flags |= 65536, i.lanes = c, u === _f ? i.flags |= 16384 : (n = i.updateQueue, n === null ? i.updateQueue = new Set([u]) : n.add(u), hh(r, u, c)), !1;
            case 22:
              return i.flags |= 65536, u === _f ? i.flags |= 16384 : (n = i.updateQueue, n === null ? (n = {
                transitions: null,
                markerInstances: null,
                retryQueue: new Set([u])
              }, i.updateQueue = n) : (i = n.retryQueue, i === null ? n.retryQueue = new Set([u]) : i.add(u)), hh(r, u, c)), !1;
          }
          throw Error(o(435, i.tag));
        }
        return hh(r, u, c), sf(), !1;
      }
      if (ce) return n = At.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = c, u !== Hh && (r = Error(o(422), {
        cause: u
      }), qi(U(r, i)))) : (u !== Hh && (n = Error(o(423), {
        cause: u
      }), qi(U(n, i))), r = r.current.alternate, r.flags |= 65536, c &= -c, r.lanes |= c, u = U(u, i), c = Mv(r.stateNode, u, c), fv(r, c), $e !== 4 && ($e = 2)), !1;
      var p = Error(o(520), {
        cause: u
      });
      if (p = U(p, i), Fs === null ? Fs = [p] : Fs.push(p), $e !== 4 && ($e = 2), n === null) return !0;
      u = U(u, i), i = n;
      do {
        switch (i.tag) {
          case 3:
            return i.flags |= 65536, r = c & -c, i.lanes |= r, r = Mv(i.stateNode, u, r), fv(i, r), !1;
          case 1:
            if (n = i.type, p = i.stateNode, (i.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (La === null || !La.has(p)))) return i.flags |= 65536, c &= -c, i.lanes |= c, c = YE(c), XE(c, r, i, u), fv(i, c), !1;
            break;
          case 22:
            if (i.memoizedState !== null) return i.flags |= 65536, !1;
        }
        i = i.return;
      } while (i !== null);
      return !1;
    }
    function ct(r, n, i, u) {
      n.child = r === null ? FT(n, null, i, u) : Ui(n, r.child, i, u);
    }
    function QE(r, n, i, u, c) {
      i = i.render;
      var p = n.ref;
      if ("ref" in u) {
        var h = {};
        for (var E in u) E !== "ref" && (h[E] = u[E]);
      } else h = u;
      return Ai(n), u = gv(r, n, i, h, p, c), E = yv(), r !== null && !at ? (xv(r, n, c), Hn(r, n, c)) : (ce && E && Lr(n), n.flags |= 1, ct(r, n, u, c), n.child);
    }
    function ZE(r, n, i, u, c) {
      if (r === null) {
        var p = i.type;
        return typeof p == "function" && !gh(p) && p.defaultProps === void 0 && i.compare === null ? (n.tag = 15, n.type = p, JE(r, n, p, u, c)) : (r = cf(i.type, null, u, n, n.mode, c), r.ref = n.ref, r.return = n, n.child = r);
      }
      if (p = r.child, !jv(r, c)) {
        var h = p.memoizedProps;
        if (i = i.compare, i = i !== null ? i : Ic, i(h, u) && r.ref === n.ref) return Hn(r, n, c);
      }
      return n.flags |= 1, r = Fn(p, u), r.ref = n.ref, r.return = n, n.child = r;
    }
    function JE(r, n, i, u, c) {
      if (r !== null) {
        var p = r.memoizedProps;
        if (Ic(p, u) && r.ref === n.ref) if (at = !1, n.pendingProps = u = p, jv(r, c)) (r.flags & 131072) !== 0 && (at = !0);else return n.lanes = r.lanes, Hn(r, n, c);
      }
      return Dv(r, n, i, u, c);
    }
    function kE(r, n, i, u) {
      var c = u.children,
        p = r !== null ? r.memoizedState : null;
      if (r === null && n.stateNode === null && (n.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), u.mode === "hidden") {
        if ((n.flags & 128) !== 0) {
          if (p = p !== null ? p.baseLanes | i : i, r !== null) {
            for (u = n.child = r.child, c = 0; u !== null;) c = c | u.lanes | u.childLanes, u = u.sibling;
            u = c & ~p;
          } else u = 0, n.child = null;
          return WE(r, n, p, i, u);
        }
        if ((i & 536870912) !== 0) n.memoizedState = {
          baseLanes: 0,
          cachePool: null
        }, r !== null && Bc(n, p !== null ? p.cachePool : null), p !== null ? oE(n, p) : pv(), uE(n);else return u = n.lanes = 536870912, WE(r, n, p !== null ? p.baseLanes | i : i, i, u);
      } else p !== null ? (Bc(n, p.cachePool), oE(n, p), Oa(), n.memoizedState = null) : (r !== null && Bc(n, null), pv(), Oa());
      return ct(r, n, c, i), n.child;
    }
    function Es(r, n) {
      return r !== null && r.tag === 22 || n.stateNode !== null || (n.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), n.sibling;
    }
    function WE(r, n, i, u, c) {
      var p = uv();
      return p = p === null ? null : {
        parent: ln ? Xe._currentValue : Xe._currentValue2,
        pool: p
      }, n.memoizedState = {
        baseLanes: i,
        cachePool: p
      }, r !== null && Bc(n, null), pv(), uE(n), r !== null && _i(r, n, u, !0), n.childLanes = c, null;
    }
    function Zc(r, n) {
      return n = Jc({
        mode: n.mode,
        children: n.children
      }, r.mode), n.ref = r.ref, r.child = n, n.return = r, n;
    }
    function $E(r, n, i) {
      return Ui(n, r.child, null, i), r = Zc(n, n.pendingProps), r.flags |= 2, cr(n), n.memoizedState = null, r;
    }
    function Bj(r, n, i) {
      var u = n.pendingProps,
        c = (n.flags & 128) !== 0;
      if (n.flags &= -129, r === null) {
        if (ce) {
          if (u.mode === "hidden") return r = Zc(n, u), n.lanes = 536870912, r.memoizedState = {
            baseLanes: 0,
            cachePool: null
          }, Es(null, r);
          if (mv(n), (r = je) ? (r = S5(r, Nr), r !== null && (n.memoizedState = {
            dehydrated: r,
            treeContext: Da !== null ? {
              id: fn,
              overflow: pn
            } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, i = rT(r), i.return = n, n.child = i, vt = n, je = null)) : r = null, r === null) throw Fr(n);
          return n.lanes = 536870912, null;
        }
        return Zc(n, u);
      }
      var p = r.memoizedState;
      if (p !== null) {
        var h = p.dehydrated;
        if (mv(n), c) {
          if (n.flags & 256) n.flags &= -257, n = $E(r, n, i);else if (n.memoizedState !== null) n.child = r.child, n.flags |= 128, n = null;else throw Error(o(558));
        } else if (at || _i(r, n, i, !1), c = (i & r.childLanes) !== 0, at || c) {
          if (Ua.current === null) {
            if (u = De, u !== null && (h = Z(u, i), h !== 0 && h !== p.retryLane)) throw p.retryLane = h, Ci(r, h), Xt(u, r, h), Zh;
            sf();
          }
          n = $E(r, n, i);
        } else r = p.treeContext, qt && (je = h5(h), vt = n, ce = !0, Ia = null, Nr = !1, r !== null && Sa(n, r)), n = Zc(n, u), n.flags |= 134221824;
        return n;
      }
      return r = Fn(r.child, {
        mode: u.mode,
        children: u.children
      }), r.ref = n.ref, n.child = r, r.return = n, r;
    }
    function Ro(r, n) {
      var i = n.ref;
      if (i === null) r !== null && r.ref !== null && (n.flags |= 4194816);else {
        if (typeof i != "function" && _typeof(i) != "object") throw Error(o(284));
        (r === null || r.ref !== i) && (n.flags |= 4194816);
      }
    }
    function Dv(r, n, i, u, c) {
      return Ai(n), i = gv(r, n, i, u, void 0, c), u = yv(), r !== null && !at ? (xv(r, n, c), Hn(r, n, c)) : (ce && u && Lr(n), n.flags |= 1, ct(r, n, i, c), n.child);
    }
    function e1(r, n, i, u, c, p) {
      return Ai(n), n.updateQueue = null, i = lE(n, u, i, c), sE(r), u = yv(), r !== null && !at ? (xv(r, n, p), Hn(r, n, p)) : (ce && u && Lr(n), n.flags |= 1, ct(r, n, i, p), n.child);
    }
    function t1(r, n, i, u, c) {
      if (Ai(n), n.stateNode === null) {
        var p = Ho,
          h = i.contextType;
        _typeof(h) == "object" && h !== null && (p = St(h)), p = new i(u, p), n.memoizedState = p.state !== null && p.state !== void 0 ? p.state : null, p.updater = Qh, n.stateNode = p, p._reactInternals = n, p = n.stateNode, p.props = u, p.state = n.memoizedState, p.refs = {}, lv(n), h = i.contextType, p.context = _typeof(h) == "object" && h !== null ? St(h) : Ho, p.state = n.memoizedState, h = i.getDerivedStateFromProps, typeof h == "function" && (wv(n, i, h, u), p.state = n.memoizedState), typeof i.getDerivedStateFromProps == "function" || typeof p.getSnapshotBeforeUpdate == "function" || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (h = p.state, typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount(), h !== p.state && Qh.enqueueReplaceState(p, p.state, null), ys(n, u, p, c), gs(), p.state = n.memoizedState), typeof p.componentDidMount == "function" && (n.flags |= 4194308), u = !0;
      } else if (r === null) {
        p = n.stateNode;
        var E = n.memoizedProps,
          N = Ri(i, E);
        p.props = N;
        var I = p.context,
          P = i.contextType;
        h = Ho, _typeof(P) == "object" && P !== null && (h = St(P));
        var K = i.getDerivedStateFromProps;
        P = typeof K == "function" || typeof p.getSnapshotBeforeUpdate == "function", E = n.pendingProps !== E, P || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (E || I !== h) && KE(n, p, u, h), za = !1;
        var Y = n.memoizedState;
        p.state = Y, ys(n, u, p, c), gs(), I = n.memoizedState, E || Y !== I || za ? (typeof K == "function" && (wv(n, i, K, u), I = n.memoizedState), (N = za || GE(n, i, N, u, Y, I, h)) ? (P || typeof p.UNSAFE_componentWillMount != "function" && typeof p.componentWillMount != "function" || (typeof p.componentWillMount == "function" && p.componentWillMount(), typeof p.UNSAFE_componentWillMount == "function" && p.UNSAFE_componentWillMount()), typeof p.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof p.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = u, n.memoizedState = I), p.props = u, p.state = I, p.context = h, u = N) : (typeof p.componentDidMount == "function" && (n.flags |= 4194308), u = !1);
      } else {
        p = n.stateNode, cv(r, n), h = n.memoizedProps, P = Ri(i, h), p.props = P, K = n.pendingProps, Y = p.context, I = i.contextType, N = Ho, _typeof(I) == "object" && I !== null && (N = St(I)), E = i.getDerivedStateFromProps, (I = typeof E == "function" || typeof p.getSnapshotBeforeUpdate == "function") || typeof p.UNSAFE_componentWillReceiveProps != "function" && typeof p.componentWillReceiveProps != "function" || (h !== K || Y !== N) && KE(n, p, u, N), za = !1, Y = n.memoizedState, p.state = Y, ys(n, u, p, c), gs();
        var fe = n.memoizedState;
        h !== K || Y !== fe || za || r !== null && r.dependencies !== null && wc(r.dependencies) ? (typeof E == "function" && (wv(n, i, E, u), fe = n.memoizedState), (P = za || GE(n, i, P, u, Y, fe, N) || r !== null && r.dependencies !== null && wc(r.dependencies)) ? (I || typeof p.UNSAFE_componentWillUpdate != "function" && typeof p.componentWillUpdate != "function" || (typeof p.componentWillUpdate == "function" && p.componentWillUpdate(u, fe, N), typeof p.UNSAFE_componentWillUpdate == "function" && p.UNSAFE_componentWillUpdate(u, fe, N)), typeof p.componentDidUpdate == "function" && (n.flags |= 4), typeof p.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof p.componentDidUpdate != "function" || h === r.memoizedProps && Y === r.memoizedState || (n.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || h === r.memoizedProps && Y === r.memoizedState || (n.flags |= 1024), n.memoizedProps = u, n.memoizedState = fe), p.props = u, p.state = fe, p.context = N, u = P) : (typeof p.componentDidUpdate != "function" || h === r.memoizedProps && Y === r.memoizedState || (n.flags |= 4), typeof p.getSnapshotBeforeUpdate != "function" || h === r.memoizedProps && Y === r.memoizedState || (n.flags |= 1024), u = !1);
      }
      return p = u, Ro(r, n), u = (n.flags & 128) !== 0, p || u ? (p = n.stateNode, i = u && typeof i.getDerivedStateFromError != "function" ? null : p.render(), n.flags |= 1, r !== null && u ? (n.child = Ui(n, r.child, null, c), n.child = Ui(n, null, i, c)) : ct(r, n, i, c), n.memoizedState = p.state, r = n.child) : r = Hn(r, n, c), r;
    }
    function r1(r, n, i, u) {
      return jn(), n.flags |= 256, ct(r, n, i, u), n.child;
    }
    function Bv(r) {
      return {
        baseLanes: r,
        cachePool: kS()
      };
    }
    function Iv(r, n, i) {
      return r = r !== null ? r.childLanes & ~i : 0, n && (r |= xr), r;
    }
    function n1(r, n, i) {
      var u = n.pendingProps,
        c = !1,
        p = (n.flags & 128) !== 0,
        h;
      if ((h = p) || (h = r !== null && r.memoizedState === null ? !1 : (Ot.current & 2) !== 0), h && (c = !0, n.flags &= -129), h = (n.flags & 32) !== 0, n.flags &= -33, r === null) {
        if (ce) {
          if (c ? Aa(n) : Oa(), (r = je) ? (r = E5(r, Nr), r !== null && (n.memoizedState = {
            dehydrated: r,
            treeContext: Da !== null ? {
              id: fn,
              overflow: pn
            } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, i = rT(r), i.return = n, n.child = i, vt = n, je = null)) : r = null, r === null) throw Fr(n);
          return Dh(r) ? n.lanes = 32 : n.lanes = 536870912, null;
        }
        return p = u.children, u = u.fallback, c ? (Oa(), c = n.mode, p = Jc({
          mode: "hidden",
          children: p
        }, c), u = Ni(u, c, i, null), p.return = n, u.return = n, p.sibling = u, n.child = p, u = n.child, u.memoizedState = Bv(i), u.childLanes = Iv(r, h, i), n.memoizedState = Jh, Es(null, u)) : (Aa(n), zv(n, p));
      }
      var E = r.memoizedState;
      if (E !== null) {
        var N = E.dehydrated;
        if (N !== null) return Ij(r, n, p, h, u, N, E, i);
      }
      return c ? (Oa(), c = u.fallback, p = n.mode, E = r.child, N = E.sibling, u = Fn(E, {
        mode: "hidden",
        children: u.children
      }), u.subtreeFlags = E.subtreeFlags & 1206910976, N !== null ? c = Fn(N, c) : (c = Ni(c, p, i, null), c.flags |= 2), c.return = n, u.return = n, u.sibling = c, n.child = u, Es(null, u), u = n.child, c = r.child.memoizedState, c === null ? c = Bv(i) : (p = c.cachePool, p !== null ? (E = ln ? Xe._currentValue : Xe._currentValue2, p = p.parent !== E ? {
        parent: E,
        pool: E
      } : p) : p = kS(), c = {
        baseLanes: c.baseLanes | i,
        cachePool: p
      }), u.memoizedState = c, u.childLanes = Iv(r, h, i), n.memoizedState = Jh, Es(r.child, u)) : (Aa(n), i = r.child, r = i.sibling, i = Fn(i, {
        mode: "visible",
        children: u.children
      }), i.return = n, i.sibling = null, r !== null && (h = n.deletions, h === null ? (n.deletions = [r], n.flags |= 16) : h.push(r)), n.child = i, n.memoizedState = null, i);
    }
    function zv(r, n) {
      return n = Jc({
        mode: "visible",
        children: n
      }, r.mode), n.return = r, r.child = n;
    }
    function Jc(r, n) {
      return r = t(22, r, null, n), r.lanes = 0, r;
    }
    function kc(r, n, i) {
      return Ui(n, r.child, null, i), r = zv(n, n.pendingProps.children), r.flags |= 2, n.memoizedState = null, r;
    }
    function Ij(r, n, i, u, c, p, h, E) {
      if (i) return n.flags & 256 ? (Aa(n), n.flags &= -257, kc(r, n, E)) : n.memoizedState !== null ? (Oa(), n.child = r.child, n.flags |= 128, null) : (Oa(), p = c.fallback, h = n.mode, c = Jc({
        mode: "visible",
        children: c.children
      }, h), p = Ni(p, h, E, null), p.flags |= 2, c.return = n, p.return = n, c.sibling = p, n.child = c, Ui(n, r.child, null, E), c = n.child, c.memoizedState = Bv(E), c.childLanes = Iv(r, u, E), n.memoizedState = Jh, Es(null, c));
      if (Aa(n), Dh(p)) return u = l5(p).digest, u !== "" && (c = Error(o(419)), c.stack = "", c.digest = u, qi({
        value: c,
        source: null,
        stack: null
      })), kc(r, n, E);
      if (at || _i(r, n, E, !1), u = (E & r.childLanes) !== 0, at || u) {
        if (Ua.current !== null) return kc(r, n, E);
        if (u = De, u !== null && (c = Z(u, E), c !== 0 && c !== h.retryLane)) throw h.retryLane = c, Ci(r, c), Xt(u, r, c), Zh;
        return Mh(p) || sf(), kc(r, n, E);
      }
      return Mh(p) ? (n.flags |= 192, n.child = r.child, null) : (r = h.treeContext, qt && (je = g5(p), vt = n, ce = !0, Ia = null, Nr = !1, r !== null && Sa(n, r)), n = zv(n, c.children), n.flags |= 134221824, n);
    }
    function a1(r, n, i) {
      r.lanes |= n;
      var u = r.alternate;
      u !== null && (u.lanes |= n), lt(r.return, n, i);
    }
    function i1(r) {
      for (var n = null; r !== null;) {
        var i = r.alternate;
        i !== null && Hc(i) === null && (n = r), r = r.sibling;
      }
      return n;
    }
    function Wc(r, n, i, u, c, p) {
      var h = r.memoizedState;
      h === null ? r.memoizedState = {
        isBackwards: n,
        rendering: null,
        renderingStartTime: 0,
        last: u,
        tail: i,
        tailMode: c,
        treeForkCount: p
      } : (h.isBackwards = n, h.rendering = null, h.renderingStartTime = 0, h.last = u, h.tail = i, h.tailMode = c, h.treeForkCount = p);
    }
    function Uv(r) {
      var n = r.child;
      for (r.child = null; n !== null;) {
        var i = n.sibling;
        n.sibling = r.child, r.child = n, n = i;
      }
    }
    function Pv(r, n, i) {
      var u = n.pendingProps,
        c = u.revealOrder,
        p = u.tail;
      u = u.children;
      var h = Ot.current;
      if (n.flags & 128) return xs(n, h), null;
      var E = (h & 2) !== 0;
      if (E ? (h = h & 1 | 2, n.flags |= 128) : h &= 1, xs(n, h), c === "backwards" && r !== null ? (Uv(r), ct(r, n, u, i), Uv(r)) : ct(r, n, u, i), u = ce ? Bs : 0, !E && r !== null && (r.flags & 128) !== 0) e: for (r = n.child; r !== null;) {
        if (r.tag === 13) r.memoizedState !== null && a1(r, i, n);else if (r.tag === 19) a1(r, i, n);else if (r.child !== null) {
          r.child.return = r, r = r.child;
          continue;
        }
        if (r === n) break e;
        for (; r.sibling === null;) {
          if (r.return === null || r.return === n) break e;
          r = r.return;
        }
        r.sibling.return = r.return, r = r.sibling;
      }
      switch (c) {
        case "backwards":
          i = i1(n.child), i === null ? (c = n.child, n.child = null) : (c = i.sibling, i.sibling = null, Uv(n)), Wc(n, !0, c, null, p, u);
          break;
        case "unstable_legacy-backwards":
          for (i = null, c = n.child, n.child = null; c !== null;) {
            if (r = c.alternate, r !== null && Hc(r) === null) {
              n.child = c;
              break;
            }
            r = c.sibling, c.sibling = i, i = c, c = r;
          }
          Wc(n, !0, i, null, p, u);
          break;
        case "together":
          Wc(n, !1, null, null, void 0, u);
          break;
        case "independent":
          n.memoizedState = null;
          break;
        default:
          i = i1(n.child), i === null ? (c = n.child, n.child = null) : (c = i.sibling, i.sibling = null), Wc(n, !1, c, i, p, u);
      }
      return n.child;
    }
    function o1(r, n, i) {
      var u = n.pendingProps;
      return qe(n, n.type, u.value), ct(r, n, u.children, i), n.child;
    }
    function Hn(r, n, i) {
      if (r !== null && (n.dependencies = r.dependencies), ja |= n.lanes, (i & n.childLanes) === 0) if (r !== null) {
        if (_i(r, n, i, !1), (i & n.childLanes) === 0) return null;
      } else return null;
      if (r !== null && n.child !== r.child) throw Error(o(153));
      if (n.child !== null) {
        for (r = n.child, i = Fn(r, r.pendingProps), n.child = i, i.return = n; r.sibling !== null;) r = r.sibling, i = i.sibling = Fn(r, r.pendingProps), i.return = n;
        i.sibling = null;
      }
      return n.child;
    }
    function jv(r, n) {
      return (r.lanes & n) !== 0 ? !0 : (r = r.dependencies, !!(r !== null && wc(r)));
    }
    function zj(r, n, i) {
      switch (n.tag) {
        case 3:
          Hr(n, n.stateNode.containerInfo), qe(n, Xe, r.memoizedState.cache), jn();
          break;
        case 27:
        case 5:
          _o(n);
          break;
        case 4:
          Hr(n, n.stateNode.containerInfo);
          break;
        case 10:
          qe(n, n.type, n.memoizedProps.value);
          break;
        case 31:
          if (n.memoizedState !== null) return n.flags |= 128, mv(n), null;
          break;
        case 13:
          var u = n.memoizedState;
          if (u !== null) {
            if (u.dehydrated !== null) return Aa(n), n.flags |= 128, null;
            u = _i(r, n, i, !1);
            var c = n.child.childLanes;
            return u || (i & c) !== 0 ? n1(r, n, i) : (Aa(n), r = Hn(r, n, i), r !== null ? r.sibling : null);
          }
          Aa(n);
          break;
        case 19:
          if (n.flags & 128) return Pv(r, n, i);
          if (c = (r.flags & 128) !== 0, u = (i & n.childLanes) !== 0, u || (_i(r, n, i, !1), u = (i & n.childLanes) !== 0), c) {
            if (u) return Pv(r, n, i);
            n.flags |= 128;
          }
          if (c = n.memoizedState, c !== null && (c.rendering = null, c.tail = null, c.lastEffect = null), xs(n, Ot.current), u) break;
          return null;
        case 22:
          return n.lanes = 0, kE(r, n, i, n.pendingProps);
        case 24:
          qe(n, Xe, r.memoizedState.cache);
      }
      return Hn(r, n, i);
    }
    function u1(r, n, i) {
      if (r !== null) {
        if (r.memoizedProps !== n.pendingProps) at = !0;else {
          if (!jv(r, i) && (n.flags & 128) === 0) return at = !1, zj(r, n, i);
          at = (r.flags & 131072) !== 0;
        }
      } else at = !1, ce && (n.flags & 1048576) !== 0 && st(n, Bs, n.index);
      switch (n.lanes = 0, n.tag) {
        case 16:
          e: {
            var u = n.pendingProps;
            if (r = Oi(n.elementType), n.type = r, typeof r == "function") gh(r) ? (u = Ri(r, u), n.tag = 1, n = t1(null, n, r, u, i)) : (n.tag = 0, n = Dv(null, n, r, u, i));else {
              if (r != null) {
                var c = r.$$typeof;
                if (c === Th) {
                  n.tag = 11, n = QE(null, n, r, u, i);
                  break e;
                } else if (c === Ah) {
                  n.tag = 14, n = ZE(null, n, r, u, i);
                  break e;
                } else if (c === Gn) {
                  n.tag = 10, n.type = r, n = o1(null, n, i);
                  break e;
                }
              }
              throw n = y(r) || r, Error(o(306, n, ""));
            }
          }
          return n;
        case 0:
          return Dv(r, n, n.type, n.pendingProps, i);
        case 1:
          return u = n.type, c = Ri(u, n.pendingProps), t1(r, n, u, c, i);
        case 3:
          e: {
            if (Hr(n, n.stateNode.containerInfo), r === null) throw Error(o(387));
            var p = n.pendingProps;
            c = n.memoizedState, u = c.element, cv(r, n), ys(n, p, null, i);
            var h = n.memoizedState;
            if (p = h.cache, qe(n, Xe, p), p !== c.cache && av(n, [Xe], i, !0), gs(), p = h.element, qt && c.isDehydrated) {
              if (c = {
                element: p,
                isDehydrated: !1,
                cache: h.cache
              }, n.updateQueue.baseState = c, n.memoizedState = c, n.flags & 256) {
                n = r1(r, n, p, i);
                break e;
              } else if (p !== u) {
                u = U(Error(o(424)), n), qi(u), n = r1(r, n, p, i);
                break e;
              } else for (qt && (je = v5(n.stateNode.containerInfo), vt = n, ce = !0, Ia = null, Nr = !0), i = FT(n, null, p, i), n.child = i; i;) i.flags = i.flags & -3 | 134221824, i = i.sibling;
            } else {
              if (jn(), p === u) {
                n = Hn(r, n, i);
                break e;
              }
              ct(r, n, p, i);
            }
            n = n.child;
          }
          return n;
        case 26:
          if (Or) return Ro(r, n), r === null ? (i = RT(n.type, null, n.pendingProps, null)) ? n.memoizedState = i : ce || (n.stateNode = MT(n.type, n.pendingProps, Ba.current, n)) : n.memoizedState = RT(n.type, r.memoizedProps, n.pendingProps, r.memoizedState), null;
        case 27:
          if (Ye) return _o(n), r === null && Ye && ce && (u = n.stateNode = BT(n.type, n.pendingProps, Ba.current, _t.current, !1), vt = n, Nr = !0, je = y5(n.type, u, je)), ct(r, n, n.pendingProps.children, i), Ro(r, n), r === null && (n.flags |= 4194304), n.child;
        case 5:
          return r === null && ce && (j5(n.type, n.pendingProps, _t.current), (c = u = je) && (u = x5(u, n.type, n.pendingProps, Nr), u !== null ? (n.stateNode = u, vt = n, je = m5(u), Nr = !1, c = !0) : c = !1), c || Fr(n)), _o(n), c = n.type, p = n.pendingProps, h = r !== null ? r.memoizedProps : null, u = p.children, df(c, p) ? u = null : h !== null && df(c, h) && (n.flags |= 32), n.memoizedState !== null && (c = gv(r, n, Oj, null, null, i), ln ? Vn._currentValue = c : Vn._currentValue2 = c), Ro(r, n), ct(r, n, u, i), n.child;
        case 6:
          return r === null && ce && (L5(n.pendingProps, _t.current), (r = i = je) && (i = b5(i, n.pendingProps, Nr), i !== null ? (n.stateNode = i, vt = n, je = null, r = !0) : r = !1), r || Fr(n)), null;
        case 13:
          return n1(r, n, i);
        case 4:
          return Hr(n, n.stateNode.containerInfo), u = n.pendingProps, r === null ? n.child = Ui(n, null, u, i) : ct(r, n, u, i), n.child;
        case 11:
          return QE(r, n, n.type, n.pendingProps, i);
        case 7:
          return u = n.pendingProps, Ro(r, n), ct(r, n, u, i), n.child;
        case 8:
          return ct(r, n, n.pendingProps.children, i), n.child;
        case 12:
          return ct(r, n, n.pendingProps.children, i), n.child;
        case 10:
          return o1(r, n, i);
        case 9:
          return c = n.type._context, u = n.pendingProps.children, Ai(n), c = St(c), u = u(c), n.flags |= 1, ct(r, n, u, i), n.child;
        case 14:
          return ZE(r, n, n.type, n.pendingProps, i);
        case 15:
          return JE(r, n, n.type, n.pendingProps, i);
        case 19:
          return Pv(r, n, i);
        case 31:
          return Bj(r, n, i);
        case 22:
          return kE(r, n, i, n.pendingProps);
        case 24:
          return Ai(n), u = St(Xe), r === null ? (c = uv(), c === null && (c = De, p = iv(), c.pooledCache = p, p.refCount++, p !== null && (c.pooledCacheLanes |= i), c = p), n.memoizedState = {
            parent: u,
            cache: c
          }, lv(n), qe(n, Xe, c)) : ((r.lanes & i) !== 0 && (cv(r, n), ys(n, null, null, i), gs()), c = r.memoizedState, p = n.memoizedState, c.parent !== u ? (c = {
            parent: u,
            cache: u
          }, n.memoizedState = c, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = c), qe(n, Xe, u)) : (u = p.cache, qe(n, Xe, u), u !== c.cache && av(n, [Xe], i, !0))), ct(r, n, n.pendingProps.children, i), n.child;
        case 30:
          return n.stateNode === null && (n.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }), u = n.pendingProps, u.name != null && u.name !== "auto" ? n.flags |= r === null ? 18882560 : 18874368 : ce && Lr(n), r !== null && r.memoizedProps.name !== u.name ? n.flags |= 4194816 : Ro(r, n), ct(r, n, u.children, i), n.child;
        case 29:
          throw n.pendingProps;
      }
      throw Error(o(156, n.tag));
    }
    function Gr(r) {
      r.flags |= 4;
    }
    function $c(r) {
      cn && (r.flags |= 8);
    }
    function s1(r, n) {
      if (r !== null && r.child === n.child) return !1;
      if ((n.flags & 16) !== 0) return !0;
      for (r = n.child; r !== null;) {
        if ((r.flags & 8218) !== 0 || (r.subtreeFlags & 8218) !== 0) return !0;
        r = r.sibling;
      }
      return !1;
    }
    function Lv(r, n, i, u) {
      if (Ve) for (i = n.child; i !== null;) {
        if (i.tag === 5 || i.tag === 6) Rh(r, i.stateNode);else if (!(i.tag === 4 || Ye && i.tag === 27) && i.child !== null) {
          i.child.return = i, i = i.child;
          continue;
        }
        if (i === n) break;
        for (; i.sibling === null;) {
          if (i.return === null || i.return === n) return;
          i = i.return;
        }
        i.sibling.return = i.return, i = i.sibling;
      } else if (cn) for (var c = n.child; c !== null;) {
        if (c.tag === 5) {
          var p = c.stateNode;
          i && u && (p = qT(p, c.type, c.memoizedProps)), Rh(r, p);
        } else if (c.tag === 6) p = c.stateNode, i && u && (p = _T(p, c.memoizedProps)), Rh(r, p);else if (c.tag !== 4) {
          if (c.tag === 22 && c.memoizedState !== null) p = c.child, p !== null && (p.return = c), Lv(r, c, !0, !0);else if (c.child !== null) {
            c.child.return = c, c = c.child;
            continue;
          }
        }
        if (c === n) break;
        for (; c.sibling === null;) {
          if (c.return === null || c.return === n) return;
          c = c.return;
        }
        c.sibling.return = c.return, c = c.sibling;
      }
    }
    function l1(r, n, i, u) {
      var c = !1;
      if (cn) for (var p = n.child; p !== null;) {
        if (p.tag === 5) {
          var h = p.stateNode;
          i && u && (h = qT(h, p.type, p.memoizedProps)), ET(r, h);
        } else if (p.tag === 6) h = p.stateNode, i && u && (h = _T(h, p.memoizedProps)), ET(r, h);else if (p.tag !== 4) {
          if (p.tag === 22 && p.memoizedState !== null) c = p.child, c !== null && (c.return = p), l1(r, p, !0, !0), c = !0;else if (p.child !== null) {
            p.child.return = p, p = p.child;
            continue;
          }
        }
        if (p === n) break;
        for (; p.sibling === null;) {
          if (p.return === null || p.return === n) return c;
          p = p.return;
        }
        p.sibling.return = p.return, p = p.sibling;
      }
      return c;
    }
    function c1(r, n) {
      if (cn && s1(r, n)) {
        r = n.stateNode;
        var i = r.containerInfo,
          u = ST();
        l1(u, n, !1, !1), r.pendingChildren = u, Gr(n), s5(i, u);
      }
    }
    function Hv(r, n, i, u) {
      if (Ve) r.memoizedProps !== u && Gr(n);else if (cn) {
        var c = r.stateNode,
          p = r.memoizedProps;
        if ((r = s1(r, n)) || p !== u) {
          var h = _t.current;
          p = u5(c, i, p, u, !r, null), p === c ? n.stateNode = c : ($c(n), dT(p, i, u, h) && Gr(n), n.stateNode = p, r && Lv(p, n, !1, !1));
        } else n.stateNode = c;
      }
    }
    function Fv(r, n, i, u, c) {
      if ((r.mode & 32) !== 0 && (i === null ? bL(n, u) : SL(n, i, u))) {
        if (r.flags |= 16777216, (c & 335544128) === c || Nh(n, u)) if (vT(r.stateNode, n, u)) r.flags |= 8192;else if (V1()) r.flags |= 8192;else throw zi = _f, Vh;
      } else r.flags &= -16777217;
    }
    function f1(r, n) {
      if (G5(n)) {
        if (r.flags |= 16777216, !DT(n)) if (V1()) r.flags |= 8192;else throw zi = _f, Vh;
      } else r.flags &= -16777217;
    }
    function ef(r, n) {
      n !== null && (r.flags |= 4), r.flags & 16384 && (n = r.tag !== 22 ? B() : 536870912, r.lanes |= n, $o |= n);
    }
    function Ts(r, n) {
      if (!ce) switch (r.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var i = r.tail, u = null; i !== null;) i.alternate !== null && (u = i), i = i.sibling;
          u === null ? n || r.tail === null ? r.tail = null : r.tail.sibling = null : u.sibling = null;
          break;
        default:
          for (n = r.tail, i = null; n !== null;) n.alternate !== null && (i = n), n = n.sibling;
          i === null ? r.tail = null : i.sibling = null;
      }
    }
    function Ie(r) {
      var n = r.alternate !== null && r.alternate.child === r.child,
        i = 0,
        u = 0;
      if (n) for (var c = r.child; c !== null;) i |= c.lanes | c.childLanes, u |= c.subtreeFlags & 1206910976, u |= c.flags & 1206910976, c.return = r, c = c.sibling;else for (c = r.child; c !== null;) i |= c.lanes | c.childLanes, u |= c.subtreeFlags, u |= c.flags, c.return = r, c = c.sibling;
      return r.subtreeFlags |= u, r.childLanes = i, n;
    }
    function Uj(r, n, i) {
      var u = n.pendingProps;
      switch (Pn(n), n.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return Ie(n), null;
        case 1:
          return Ie(n), null;
        case 3:
          return i = n.stateNode, u = null, r !== null && (u = r.memoizedState.cache), n.memoizedState.cache !== u && (n.flags |= 2048), Te(Xe), Ea(), i.pendingContext && (i.context = i.pendingContext, i.pendingContext = null), (r === null || r.child === null) && (nn(n) ? Gr(n) : r === null || r.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, Ti())), c1(r, n), Ie(n), null;
        case 26:
          if (Or) {
            var c = n.type,
              p = n.memoizedState;
            return r === null ? (Gr(n), p !== null ? (Ie(n), f1(n, p)) : (Ie(n), Fv(n, c, null, u, i))) : p ? p !== r.memoizedState ? (Gr(n), Ie(n), f1(n, p)) : (Ie(n), n.flags &= -16777217) : (p = r.memoizedProps, Ve ? p !== u && Gr(n) : Hv(r, n, c, u), Ie(n), Fv(n, c, p, u, i)), null;
          }
        case 27:
          if (Ye) {
            if (Ei(n), i = Ba.current, c = n.type, r !== null && n.stateNode != null) Ve ? r.memoizedProps !== u && Gr(n) : Hv(r, n, c, u);else {
              if (!u) {
                if (n.stateNode === null) throw Error(o(166));
                return Ie(n), n.subtreeFlags &= -33554433, null;
              }
              r = _t.current, nn(n) ? Nc(n, r) : (r = BT(c, u, i, r, !0), n.stateNode = r, Gr(n));
            }
            return Ie(n), n.subtreeFlags &= -33554433, null;
          }
        case 5:
          if (Ei(n), c = n.type, r !== null && n.stateNode != null) Hv(r, n, c, u);else {
            if (!u) {
              if (n.stateNode === null) throw Error(o(166));
              return Ie(n), n.subtreeFlags &= -33554433, null;
            }
            if (p = _t.current, nn(n)) Nc(n, p), D5(n.stateNode, c, u, p) && (n.flags |= 64);else {
              var h = pL(c, u, Ba.current, p, n);
              $c(n), Lv(h, n, !1, !1), n.stateNode = h, dT(h, c, u, p) && Gr(n);
            }
          }
          return Ie(n), n.subtreeFlags &= -33554433, Fv(n, n.type, r === null ? null : r.memoizedProps, n.pendingProps, i), null;
        case 6:
          if (r && n.stateNode != null) i = r.memoizedProps, Ve ? i !== u && Gr(n) : cn && (i !== u ? (r = Ba.current, i = _t.current, $c(n), n.stateNode = mT(u, r, i, n)) : n.stateNode = r.stateNode);else {
            if (typeof u != "string" && n.stateNode === null) throw Error(o(166));
            if (r = Ba.current, i = _t.current, nn(n)) {
              if (!qt) throw Error(o(176));
              if (r = n.stateNode, i = n.memoizedProps, u = null, c = vt, c !== null) switch (c.tag) {
                case 27:
                case 5:
                  u = c.memoizedProps;
              }
              q5(r, i, n, u) || Fr(n, !0);
            } else $c(n), n.stateNode = mT(u, r, i, n);
          }
          return Ie(n), null;
        case 31:
          if (i = n.memoizedState, r === null || r.memoizedState !== null) {
            if (u = nn(n), i !== null) {
              if (r === null) {
                if (!u) throw Error(o(318));
                if (!qt) throw Error(o(556));
                if (r = n.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(o(557));
                _5(r, n);
              } else jn(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
              Ie(n), r = !1;
            } else i = Ti(), r !== null && r.memoizedState !== null && (r.memoizedState.hydrationErrors = i), r = !0;
            if (!r) return n.flags & 256 ? (cr(n), n) : (cr(n), null);
            if ((n.flags & 128) !== 0) throw Error(o(558));
          }
          return Ie(n), null;
        case 13:
          if (u = n.memoizedState, r === null || r.memoizedState !== null && r.memoizedState.dehydrated !== null) {
            if (c = nn(n), u !== null && u.dehydrated !== null) {
              if (r === null) {
                if (!c) throw Error(o(318));
                if (!qt) throw Error(o(344));
                if (c = n.memoizedState, c = c !== null ? c.dehydrated : null, !c) throw Error(o(317));
                A5(c, n);
              } else jn(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
              Ie(n), c = !1;
            } else c = Ti(), r !== null && r.memoizedState !== null && (r.memoizedState.hydrationErrors = c), c = !0;
            if (!c) return n.flags & 256 ? (cr(n), n) : (cr(n), null);
          }
          return cr(n), (n.flags & 128) !== 0 ? (n.lanes = i, n) : (i = u !== null, r = r !== null && r.memoizedState !== null, i && (u = n.child, c = null, u.alternate !== null && u.alternate.memoizedState !== null && u.alternate.memoizedState.cachePool !== null && (c = u.alternate.memoizedState.cachePool.pool), p = null, u.memoizedState !== null && u.memoizedState.cachePool !== null && (p = u.memoizedState.cachePool.pool), p !== c && (u.flags |= 2048)), i !== r && i && (n.child.flags |= 8192), ef(n, n.updateQueue), Ie(n), null);
        case 4:
          return Ea(), c1(r, n), r === null && hL(n.stateNode.containerInfo), n.flags |= 67108864, Ie(n), null;
        case 10:
          return Te(n.type), Ie(n), null;
        case 19:
          if (vv(n), u = n.memoizedState, u === null) return Ie(n), null;
          if (c = (n.flags & 128) !== 0, p = u.rendering, p === null) {
            if (c) Ts(u, !1);else {
              if ($e !== 0 || r !== null && (r.flags & 128) !== 0) for (r = n.child; r !== null;) {
                if (p = Hc(r), p !== null) {
                  for (n.flags |= 128, Ts(u, !1), r = p.updateQueue, n.updateQueue = r, ef(n, r), n.subtreeFlags = 0, r = i, i = n.child; i !== null;) tT(i, r), i = i.sibling;
                  return xs(n, Ot.current & 1 | 2), ce && bt(n, u.treeForkCount), n.child;
                }
                r = r.sibling;
              }
              u.tail !== null && Qt() > Gs && (n.flags |= 128, c = !0, Ts(u, !1), n.lanes = 4194304);
            }
          } else {
            if (!c) if (r = Hc(p), r !== null) {
              if (n.flags |= 128, c = !0, r = r.updateQueue, n.updateQueue = r, ef(n, r), Ts(u, !0), u.tail === null && u.tailMode !== "collapsed" && u.tailMode !== "visible" && !p.alternate && !ce) return Ie(n), null;
            } else 2 * Qt() - u.renderingStartTime > Gs && i !== 536870912 && (n.flags |= 128, c = !0, Ts(u, !1), n.lanes = 4194304);
            u.isBackwards ? (p.sibling = n.child, n.child = p) : (r = u.last, r !== null ? r.sibling = p : n.child = p, u.last = p);
          }
          if (u.tail !== null) {
            r = u.tail;
            e: {
              for (i = r; i !== null;) {
                if (i.alternate !== null) {
                  i = !1;
                  break e;
                }
                i = i.sibling;
              }
              i = !0;
            }
            return u.rendering = r, u.tail = r.sibling, u.renderingStartTime = Qt(), r.sibling = null, p = Ot.current, p = c ? p & 1 | 2 : p & 1, u.tailMode === "visible" || u.tailMode === "collapsed" || !i || ce ? xs(n, p) : (i = p, S(At, n), S(Ot, i), Ut === null && (Ut = n)), ce && bt(n, u.treeForkCount), r;
          }
          return Ie(n), null;
        case 22:
        case 23:
          return cr(n), dv(), u = n.memoizedState !== null, r !== null ? r.memoizedState !== null !== u && (n.flags |= 8192) : u && (n.flags |= 8192), u ? (i & 536870912) !== 0 && (n.flags & 128) === 0 && (Ie(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : Ie(n), i = n.updateQueue, i !== null && ef(n, i.retryQueue), i = null, r !== null && r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool), u = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (u = n.memoizedState.cachePool.pool), u !== i && (n.flags |= 2048), r !== null && b(Ii), null;
        case 24:
          return i = null, r !== null && (i = r.memoizedState.cache), n.memoizedState.cache !== i && (n.flags |= 2048), Te(Xe), Ie(n), null;
        case 25:
          return null;
        case 30:
          return n.flags |= 33554432, Ie(n), null;
      }
      throw Error(o(156, n.tag));
    }
    function Pj(r, n) {
      switch (Pn(n), n.tag) {
        case 1:
          return r = n.flags, r & 65536 ? (n.flags = r & -65537 | 128, n) : null;
        case 3:
          return Te(Xe), Ea(), r = n.flags, (r & 65536) !== 0 && (r & 128) === 0 ? (n.flags = r & -65537 | 128, n) : null;
        case 26:
        case 27:
        case 5:
          return Ei(n), null;
        case 31:
          if (n.memoizedState !== null) {
            if (cr(n), n.alternate === null) throw Error(o(340));
            jn();
          }
          return r = n.flags, r & 65536 ? (n.flags = r & -65537 | 128, n) : null;
        case 13:
          if (cr(n), r = n.memoizedState, r !== null && r.dehydrated !== null) {
            if (n.alternate === null) throw Error(o(340));
            jn();
          }
          return r = n.flags, r & 65536 ? (n.flags = r & -65537 | 128, n) : null;
        case 19:
          return vv(n), r = n.flags, r & 65536 ? (n.flags = r & -65537 | 128, r = n.memoizedState, r !== null && (r.rendering = null, r.tail = null), n.flags |= 4, n) : null;
        case 4:
          return Ea(), null;
        case 10:
          return Te(n.type), null;
        case 22:
        case 23:
          return cr(n), dv(), r !== null && b(Ii), r = n.flags, r & 65536 ? (n.flags = r & -65537 | 128, n) : null;
        case 24:
          return Te(Xe), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function p1(r, n) {
      switch (Pn(n), n.tag) {
        case 3:
          Te(Xe), Ea();
          break;
        case 26:
        case 27:
        case 5:
          Ei(n);
          break;
        case 4:
          Ea();
          break;
        case 31:
          n.memoizedState !== null && cr(n);
          break;
        case 13:
          cr(n);
          break;
        case 19:
          vv(n);
          break;
        case 10:
          Te(n.type);
          break;
        case 22:
        case 23:
          cr(n), dv(), r !== null && b(Ii);
          break;
        case 24:
          Te(Xe);
      }
    }
    function qs(r, n) {
      try {
        var i = n.updateQueue,
          u = i !== null ? i.lastEffect : null;
        if (u !== null) {
          var c = u.next;
          i = c;
          do {
            if ((i.tag & r) === r) {
              u = void 0;
              var p = i.create,
                h = i.inst;
              u = p(), h.destroy = u;
            }
            i = i.next;
          } while (i !== c);
        }
      } catch (E) {
        be(n, n.return, E);
      }
    }
    function Ca(r, n, i) {
      try {
        var u = n.updateQueue,
          c = u !== null ? u.lastEffect : null;
        if (c !== null) {
          var p = c.next;
          u = p;
          do {
            if ((u.tag & r) === r) {
              var h = u.inst,
                E = h.destroy;
              if (E !== void 0) {
                h.destroy = void 0, c = n;
                var N = i,
                  I = E;
                try {
                  I();
                } catch (P) {
                  be(c, N, P);
                }
              }
            }
            u = u.next;
          } while (u !== p);
        }
      } catch (P) {
        be(n, n.return, P);
      }
    }
    function d1(r) {
      var n = r.updateQueue;
      if (n !== null) {
        var i = r.stateNode;
        try {
          iE(n, i);
        } catch (u) {
          be(r, r.return, u);
        }
      }
    }
    function m1(r, n, i) {
      i.props = Ri(r.type, r.memoizedProps), i.state = r.memoizedState;
      try {
        i.componentWillUnmount();
      } catch (u) {
        be(r, n, u);
      }
    }
    function on(r, n) {
      try {
        var i = r.ref;
        if (i !== null) {
          switch (r.tag) {
            case 26:
            case 27:
            case 5:
              var u = Ns(r.stateNode);
              break;
            case 30:
              var c = r.stateNode,
                p = ye(r.memoizedProps, c);
              (c.ref === null || c.ref.name !== p) && (c.ref = xT(p)), u = c.ref;
              break;
            case 7:
              r.stateNode === null && (r.stateNode = a5(r)), u = r.stateNode;
              break;
            default:
              u = r.stateNode;
          }
          typeof i == "function" ? r.refCleanup = i(u) : i.current = u;
        }
      } catch (h) {
        be(r, n, h);
      }
    }
    function Et(r, n) {
      var i = r.ref,
        u = r.refCleanup;
      if (i !== null) if (typeof u == "function") try {
        u();
      } catch (c) {
        be(r, n, c);
      } finally {
        r.refCleanup = null, r = r.alternate, r != null && (r.refCleanup = null);
      } else if (typeof i == "function") try {
        i(null);
      } catch (c) {
        be(r, n, c);
      } else i.current = null;
    }
    function v1() {
      var r = Pt;
      return Pt = !1, r;
    }
    function _s(r, n) {
      if ((r.tag === 5 || r.tag === 27 || r.tag === 6) && r.alternate === null && n !== null) for (var i = 0; i < n.length; i++) bT(r.stateNode, n[i]);
    }
    function h1(r) {
      for (var n = r.return; n !== null && (Kv(n) && bT(r.stateNode, n.stateNode), !Gv(n));) n = n.return;
    }
    function As(r) {
      for (var n = r.return; n !== null && (Kv(n) && o5(r.stateNode, n.stateNode), !Gv(n));) n = n.return;
    }
    function Gv(r) {
      return r.tag === 5 || r.tag === 3 || (Ye ? r.tag === 27 : !1);
    }
    function Kv(r) {
      return r && r.tag === 7 && r.stateNode !== null;
    }
    function Vv(r) {
      var n = r.type,
        i = r.memoizedProps,
        u = r.stateNode;
      try {
        UL(u, n, i, r);
      } catch (c) {
        be(r, r.return, c);
      }
    }
    function Yv(r, n, i) {
      try {
        PL(r.stateNode, r.type, i, n, r);
      } catch (u) {
        be(r, r.return, u);
      }
    }
    function g1(r) {
      return r.tag === 5 || r.tag === 3 || (Or ? r.tag === 26 : !1) || (Ye ? r.tag === 27 && jo(r.type) : !1) || r.tag === 4;
    }
    function Xv(r) {
      e: for (;;) {
        for (; r.sibling === null;) {
          if (r.return === null || g1(r.return)) return null;
          r = r.return;
        }
        for (r.sibling.return = r.return, r = r.sibling; r.tag !== 5 && r.tag !== 6 && r.tag !== 18;) {
          if (Ye && r.tag === 27 && jo(r.type) || r.flags & 2 || r.child === null || r.tag === 4) continue e;
          r.child.return = r, r = r.child;
        }
        if (!(r.flags & 2)) return r.stateNode;
      }
    }
    function Qv(r, n, i, u) {
      var c = r.tag;
      if (c === 5 || c === 6) c = r.stateNode, n ? LL(i, c, n) : IL(i, c), _s(r, u), Pt = !0;else if (c !== 4 && (Ye && c === 27 && (_s(r, u), u = null, jo(r.type) && (i = r.stateNode, n = null)), r = r.child, r !== null)) for (Qv(r, n, i, u), r = r.sibling; r !== null;) Qv(r, n, i, u), r = r.sibling;
    }
    function tf(r, n, i, u) {
      var c = r.tag;
      if (c === 5 || c === 6) c = r.stateNode, n ? jL(i, c, n) : BL(i, c), _s(r, u), Pt = !0;else if (c !== 4 && (Ye && c === 27 && (_s(r, u), u = null, jo(r.type) && (i = r.stateNode)), r = r.child, r !== null)) for (tf(r, n, i, u), r = r.sibling; r !== null;) tf(r, n, i, u), r = r.sibling;
    }
    function Zv(r, n) {
      if (r.tag === 5 || Ye && r.tag === 27) _s(r, n);else if (r.tag !== 4 && (r = r.child, r !== null)) for (Zv(r, n), r = r.sibling; r !== null;) Zv(r, n), r = r.sibling;
    }
    function y1(r, n, i) {
      r = r.containerInfo;
      try {
        TT(r, i);
      } catch (u) {
        be(n, n.return, u);
      }
    }
    function x1(r) {
      var n = r.stateNode,
        i = r.memoizedProps;
      try {
        V5(r.type, i, n, r);
      } catch (u) {
        be(r, r.return, u);
      }
    }
    function b1(r) {
      (r.tag === 30 || (r.subtreeFlags & 33554432) !== 0) && (Nf = !0);
    }
    function S1() {
      var r = dn;
      return dn = null, r;
    }
    function No(r, n, i, u, c) {
      return Zt = 0, E1(r.child, n, i, u, c);
    }
    function E1(r, n, i, u, c) {
      if (!Ve) return !1;
      for (var p = !1; r !== null;) {
        if (r.tag === 5) {
          var h = r.stateNode;
          if (u !== null) {
            var E = wh(h);
            u.push(E), mf(E) && (p = !0);
          } else p || mf(wh(h)) && (p = !0);
          Nf = !0, yT(h, Zt === 0 ? n : n + "_" + Zt, i), Zt++;
        } else (r.tag !== 22 || r.memoizedState === null) && (r.tag === 30 && c || E1(r.child, n, i, u, c) && (p = !0));
        r = r.sibling;
      }
      return p;
    }
    function un(r, n) {
      if (Ve) for (; r !== null;) r.tag === 5 ? XL(r.stateNode, r.memoizedProps) : (r.tag !== 22 || r.memoizedState === null) && (r.tag === 30 && n || un(r.child, n)), r = r.sibling;
    }
    function rf(r) {
      if ((r.subtreeFlags & 18874368) !== 0) for (r = r.child; r !== null;) {
        if ((r.tag !== 22 || r.memoizedState === null) && (rf(r), r.tag === 30 && (r.flags & 18874368) !== 0 && r.stateNode.paired)) {
          var n = r.memoizedProps;
          if (n.name == null || n.name === "auto") throw Error(o(544));
          var i = n.name;
          n = Ce(n.default, n.share), n !== "none" && (No(r, i, n, null, !1) || un(r.child, !1));
        }
        r = r.sibling;
      }
    }
    function Jv(r, n) {
      if (r.tag === 30) {
        var i = r.stateNode,
          u = r.memoizedProps,
          c = ye(u, i),
          p = Ce(u.default, i.paired ? u.share : u.enter);
        p !== "none" ? No(r, c, p, null, !1) ? (rf(r), i.paired || n || Do(r, u.onEnter)) : un(r.child, !1) : rf(r);
      } else if ((r.subtreeFlags & 33554432) !== 0) for (r = r.child; r !== null;) Jv(r, n), r = r.sibling;else rf(r);
    }
    function kv(r) {
      if (gr !== null && gr.size !== 0) {
        var n = gr;
        if ((r.subtreeFlags & 18874368) !== 0) for (r = r.child; r !== null;) {
          if (r.tag !== 22 || r.memoizedState === null) {
            if (r.tag === 30 && (r.flags & 18874368) !== 0) {
              var i = r.memoizedProps,
                u = i.name;
              if (u != null && u !== "auto") {
                var c = n.get(u);
                if (c !== void 0) {
                  var p = Ce(i.default, i.share);
                  if (p !== "none" && (No(r, u, p, null, !1) ? (p = r.stateNode, c.paired = p, p.paired = c, Do(r, i.onShare)) : un(r.child, !1)), n.delete(u), n.size === 0) break;
                }
              }
            }
            kv(r);
          }
          r = r.sibling;
        }
      }
    }
    function Wv(r) {
      if (r.tag === 30) {
        var n = r.memoizedProps,
          i = ye(n, r.stateNode),
          u = gr !== null ? gr.get(i) : void 0,
          c = Ce(n.default, u !== void 0 ? n.share : n.exit);
        c !== "none" && (No(r, i, c, null, !1) ? u !== void 0 ? (c = r.stateNode, u.paired = c, c.paired = u, gr.delete(i), Do(r, n.onShare)) : Do(r, n.onExit) : un(r.child, !1)), gr !== null && kv(r);
      } else if ((r.subtreeFlags & 33554432) !== 0) for (r = r.child; r !== null;) Wv(r), r = r.sibling;else gr !== null && kv(r);
    }
    function T1(r) {
      for (r = r.child; r !== null;) {
        if (r.tag === 30) {
          var n = r.memoizedProps,
            i = ye(n, r.stateNode);
          n = Ce(n.default, n.update), r.flags &= -5, n !== "none" && No(r, i, n, r.memoizedState = [], !1);
        } else (r.subtreeFlags & 33554432) !== 0 && T1(r);
        r = r.sibling;
      }
    }
    function $v(r) {
      if ((r.subtreeFlags & 18874368) !== 0) for (r = r.child; r !== null;) {
        if (r.tag !== 22 || r.memoizedState === null) {
          if (r.tag === 30 && (r.flags & 18874368) !== 0) {
            var n = r.stateNode;
            n.paired !== null && (n.paired = null, un(r.child, !1));
          }
          $v(r);
        }
        r = r.sibling;
      }
    }
    function nf(r) {
      if (r.tag === 30) r.stateNode.paired = null, un(r.child, !1), $v(r);else if ((r.subtreeFlags & 33554432) !== 0) for (r = r.child; r !== null;) nf(r), r = r.sibling;else $v(r);
    }
    function q1(r) {
      for (r = r.child; r !== null;) r.tag === 30 ? un(r.child, !1) : (r.subtreeFlags & 33554432) !== 0 && q1(r), r = r.sibling;
    }
    function eh(r, n, i, u, c, p, h) {
      if (!Ve) return !1;
      for (var E = !1; n !== null;) {
        if (n.tag === 5) {
          var N = n.stateNode;
          if (p !== null && Zt < p.length) {
            var I = p[Zt],
              P = wh(N);
            (mf(I) || mf(P)) && (E = !0), (r.flags & 4) === 0 && WL(I, P) && (r.flags |= 4), $L(I, P) && (r.flags |= 32);
          } else r.flags |= 32;
          (r.flags & 4) !== 0 && yT(N, Zt === 0 ? i : i + "_" + Zt, c), E && (r.flags & 4) !== 0 || (dn === null && (dn = []), dn.push(N, Zt === 0 ? u : u + "_" + Zt, n.memoizedProps)), Zt++;
        } else (n.tag !== 22 || n.memoizedState === null) && (n.tag === 30 && h ? r.flags |= n.flags & 32 : eh(r, n.child, i, u, c, p, h) && (E = !0));
        n = n.sibling;
      }
      return E;
    }
    function _1(r, n) {
      for (r = r.child; r !== null;) {
        if (r.tag === 30) {
          var i = r.memoizedProps,
            u = r.stateNode,
            c = ye(i, u),
            p = Ce(i.default, i.update);
          if (n) {
            u = u.clones;
            var h = u === null ? null : u.map(kL);
          } else h = r.memoizedState, r.memoizedState = null;
          u = r;
          var E = r.child;
          Zt = 0, c = eh(u, E, c, c, p, h, !1), (r.flags & 4) !== 0 && c && (n || Do(r, i.onUpdate));
        } else (r.subtreeFlags & 33554432) !== 0 && _1(r, n);
        r = r.sibling;
      }
    }
    function jj(r, n, i) {
      for (cL(r.containerInfo), r = (i & 335544064) === i, gt = n, n = r ? 9270 : 1024; gt !== null;) {
        if (i = gt, r) {
          var u = i.deletions;
          if (u !== null) for (var c = 0; c < u.length; c++) r && Wv(u[c]);
        }
        if (i.alternate === null && (i.flags & 2) !== 0) r && b1(i), af(r);else {
          if (i.tag === 22) {
            if (u = i.alternate, i.memoizedState !== null) {
              u !== null && u.memoizedState === null && r && Wv(u), af(r);
              continue;
            } else if (u !== null && u.memoizedState !== null) {
              r && b1(i), af(r);
              continue;
            }
          }
          u = i.child, (i.subtreeFlags & n) !== 0 && u !== null ? (u.return = i, gt = u) : (r && T1(i), af(r));
        }
      }
      gr = null;
    }
    function af(r) {
      for (; gt !== null;) {
        var n = gt,
          i = r,
          u = n.alternate,
          c = n.flags;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((c & 1024) !== 0 && u !== null) {
              i = void 0, c = u.memoizedProps, u = u.memoizedState;
              var p = n.stateNode;
              try {
                var h = Ri(n.type, c);
                i = p.getSnapshotBeforeUpdate(h, u), p.__reactInternalSnapshotBeforeUpdate = i;
              } catch (E) {
                be(n, n.return, E);
              }
            }
            break;
          case 3:
            (c & 1024) !== 0 && Ve && n5(n.stateNode.containerInfo);
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            i && u !== null && (i = ye(u.memoizedProps, u.stateNode), c = n.memoizedProps, c = Ce(c.default, c.update), c !== "none" && No(u, i, c, u.memoizedState = [], !0));
            break;
          default:
            if ((c & 1024) !== 0) throw Error(o(163));
        }
        if (u = n.sibling, u !== null) {
          u.return = n.return, gt = u;
          break;
        }
        gt = n.return;
      }
    }
    function A1(r, n, i) {
      var u = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          sn(r, i), u & 4 && qs(5, i);
          break;
        case 1:
          if (sn(r, i), u & 4) if (r = i.stateNode, n === null) try {
            r.componentDidMount();
          } catch (h) {
            be(i, i.return, h);
          } else {
            var c = Ri(i.type, n.memoizedProps);
            n = n.memoizedState;
            try {
              r.componentDidUpdate(c, n, r.__reactInternalSnapshotBeforeUpdate);
            } catch (h) {
              be(i, i.return, h);
            }
          }
          u & 64 && d1(i), u & 512 && on(i, i.return);
          break;
        case 3:
          if (sn(r, i), u & 64 && (u = i.updateQueue, u !== null)) {
            if (r = null, i.child !== null) switch (i.child.tag) {
              case 27:
              case 5:
                r = Ns(i.child.stateNode);
                break;
              case 1:
                r = i.child.stateNode;
            }
            try {
              iE(u, r);
            } catch (h) {
              be(i, i.return, h);
            }
          }
          break;
        case 27:
          Ye && n === null && u & 4 && x1(i);
        case 26:
        case 5:
          if (sn(r, i), n === null) {
            if (u & 4) Vv(i);else if (u & 64) {
              r = i.type, n = i.memoizedProps, c = i.stateNode;
              try {
                R5(c, r, n, i);
              } catch (h) {
                be(i, i.return, h);
              }
            }
          }
          u & 512 && on(i, i.return);
          break;
        case 12:
          sn(r, i);
          break;
        case 31:
          sn(r, i), u & 4 && R1(r, i);
          break;
        case 13:
          sn(r, i), u & 4 && N1(r, i), u & 64 && (u = i.memoizedState, u !== null && (u = u.dehydrated, u !== null && (i = Zj.bind(null, i), c5(u, i))));
          break;
        case 22:
          if (u = i.memoizedState !== null || ht, !u) {
            var p = n !== null && n.memoizedState !== null || _e;
            n = ht, c = _e, ht = u, (_e = p) && !c ? (u = Ye ? 2 : 0, (i.subtreeFlags & 8772) !== 0 && (u |= 1), Kr(r, i, u)) : sn(r, i), ht = n, _e = c;
          }
          break;
        case 30:
          sn(r, i), u & 512 && on(i, i.return);
          break;
        case 7:
          u & 512 && on(i, i.return);
        default:
          sn(r, i);
      }
    }
    function th(r, n) {
      if (Ve) for (r = r.child; r !== null;) O1(r, n), r = r.sibling;
    }
    function O1(r, n) {
      if (Ve) switch (r.tag) {
        case 5:
        case 26:
          try {
            var i = r.stateNode;
            n ? GL(i) : VL(r.stateNode, r.memoizedProps);
          } catch (p) {
            be(r, r.return, p);
          }
          rh(r, n);
          break;
        case 6:
          try {
            var u = r.stateNode;
            n ? KL(u) : YL(u, r.memoizedProps), Pt = !0;
          } catch (p) {
            be(r, r.return, p);
          }
          break;
        case 18:
          try {
            var c = r.stateNode;
            n ? U5(c) : P5(r.stateNode);
          } catch (p) {
            be(r, r.return, p);
          }
          break;
        case 22:
        case 23:
          r.memoizedState === null && th(r, n);
          break;
        default:
          th(r, n);
      }
    }
    function rh(r, n) {
      if (Ve && r.subtreeFlags & 67108864) for (r = r.child; r !== null;) {
        var i = r,
          u = n;
        if (Ve) switch (i.tag) {
          case 4:
            O1(i, u);
            break;
          case 22:
            i.memoizedState === null && rh(i, u);
            break;
          default:
            rh(i, u);
        }
        r = r.sibling;
      }
    }
    function C1(r) {
      var n = r.alternate;
      n !== null && (r.alternate = null, C1(n)), r.child = null, r.deletions = null, r.sibling = null, r.tag === 5 && (n = r.stateNode, n !== null && xL(n)), r.stateNode = null, r.return = null, r.dependencies = null, r.memoizedProps = null, r.memoizedState = null, r.pendingProps = null, r.stateNode = null, r.updateQueue = null;
    }
    function fr(r, n, i) {
      for (i = i.child; i !== null;) nh(r, n, i), i = i.sibling;
    }
    function nh(r, n, i) {
      if (vr && typeof vr.onCommitFiberUnmount == "function") try {
        vr.onCommitFiberUnmount(Ds, i);
      } catch (_unused64) {}
      switch (i.tag) {
        case 26:
          if (Or) {
            _e || Et(i, n), fr(r, n, i), i.memoizedState ? wT(i.memoizedState) : i.stateNode && (_e || Ih(i.stateNode));
            break;
          }
        case 27:
          if (Ye) {
            _e || Et(i, n), As(i);
            var u = it,
              c = Jt;
            jo(i.type) && (it = i.stateNode, Jt = !1), fr(r, n, i), IT(i.stateNode, i.type, i.memoizedProps), it = u, Jt = c;
            break;
          }
        case 5:
          _e || Et(i, n), As(i);
        case 6:
          if (i.tag === 6 && As(i), Ve) {
            if (u = it, c = Jt, it = null, fr(r, n, i), it = u, Jt = c, it !== null) if (Jt) try {
              FL(it, i.stateNode), Pt = !0;
            } catch (p) {
              be(i, n, p);
            } else try {
              HL(it, i.stateNode), Pt = !0;
            } catch (p) {
              be(i, n, p);
            }
          } else fr(r, n, i);
          break;
        case 18:
          Ve && it !== null && (Jt ? z5(it, i.stateNode) : I5(it, i.stateNode));
          break;
        case 4:
          Ve ? (u = it, c = Jt, it = i.stateNode.containerInfo, Jt = !0, fr(r, n, i), it = u, Jt = c) : (cn && y1(i.stateNode, i, ST()), fr(r, n, i));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          Ca(2, i, n), _e || Ca(4, i, n), fr(r, n, i);
          break;
        case 1:
          _e || (Et(i, n), u = i.stateNode, typeof u.componentWillUnmount == "function" && m1(i, n, u)), fr(r, n, i);
          break;
        case 21:
          fr(r, n, i);
          break;
        case 22:
          _e = (u = _e) || i.memoizedState !== null, fr(r, n, i), _e = u;
          break;
        case 30:
          Et(i, n), fr(r, n, i);
          break;
        case 7:
          _e || Et(i, n), fr(r, n, i);
          break;
        default:
          fr(r, n, i);
      }
    }
    function R1(r, n) {
      if (qt && n.memoizedState === null && (r = n.alternate, r !== null && (r = r.memoizedState, r !== null))) {
        r = r.dehydrated;
        try {
          w5(r);
        } catch (i) {
          be(n, n.return, i);
        }
      }
    }
    function N1(r, n) {
      if (qt && n.memoizedState === null && (r = n.alternate, r !== null && (r = r.memoizedState, r !== null && (r = r.dehydrated, r !== null)))) try {
        M5(r);
      } catch (i) {
        be(n, n.return, i);
      }
    }
    function Lj(r) {
      switch (r.tag) {
        case 31:
        case 13:
        case 19:
          var n = r.stateNode;
          return n === null && (n = r.stateNode = new VT()), n;
        case 22:
          return r = r.stateNode, n = r._retryCache, n === null && (n = r._retryCache = new VT()), n;
        default:
          throw Error(o(435, r.tag));
      }
    }
    function of(r, n) {
      var i = Lj(r);
      n.forEach(function (u) {
        if (!i.has(u)) {
          i.add(u);
          var c = Jj.bind(null, r, u);
          u.then(c, c);
        }
      });
    }
    function Tt(r, n, i) {
      var u = n.deletions;
      if (u !== null) for (var c = 0; c < u.length; c++) {
        var p = u[c],
          h = r,
          E = n;
        if (Ve) {
          var N = E;
          e: for (; N !== null;) {
            switch (N.tag) {
              case 27:
                if (Ye) {
                  if (jo(N.type)) {
                    it = N.stateNode, Jt = !1;
                    break e;
                  }
                  break;
                }
              case 5:
                it = N.stateNode, Jt = !1;
                break e;
              case 3:
              case 4:
                it = N.stateNode.containerInfo, Jt = !0;
                break e;
            }
            N = N.return;
          }
          if (it === null) throw Error(o(160));
          nh(h, E, p), it = null, Jt = !1;
        } else nh(h, E, p);
        h = p.alternate, h !== null && (h.return = null), p.return = null;
      }
      if (n.subtreeFlags & 13886) for (n = n.child; n !== null;) w1(n, r, i), n = n.sibling;
    }
    function w1(r, n, i) {
      var u = r.alternate,
        c = r.flags;
      switch (r.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (c & 4 && (u = r.updateQueue, u = u !== null ? u.events : null, u !== null)) for (var p = 0; p < u.length; p++) {
            var h = u[p];
            h.ref.impl = h.nextImpl;
          }
          Tt(n, r, i), zt(r), c & 4 && (Ca(3, r, r.return), qs(3, r), Ca(5, r, r.return));
          break;
        case 1:
          Tt(n, r, i), zt(r), c & 512 && (_e || u === null || Et(u, u.return)), c & 64 && ht && (r = r.updateQueue, r !== null && (n = r.callbacks, n !== null && (c = r.shared.hiddenCallbacks, r.shared.hiddenCallbacks = c === null ? n : c.concat(n))));
          break;
        case 26:
          if (Or) {
            p = Vr, Tt(n, r, i), zt(r), c & 512 && (_e || u === null || Et(u, u.return)), c & 4 && (i = u !== null ? u.memoizedState : null, c = r.memoizedState, u === null ? c === null ? r.stateNode === null ? r.stateNode = ht ? MT(r.type, r.memoizedProps, n.containerInfo, r) : H5(p, r.type, r.memoizedProps, r) : ht || Bh(p, r.type, r.stateNode) : r.stateNode = NT(p, c, r.memoizedProps) : i !== c ? (i === null ? (n = u.stateNode, n === null || _e || Ih(n)) : wT(i), c === null ? ht || Bh(p, r.type, r.stateNode) : NT(p, c, r.memoizedProps)) : c === null && r.stateNode !== null && Yv(r, r.memoizedProps, u.memoizedProps));
            break;
          }
        case 27:
          if (Ye) {
            Tt(n, r, i), zt(r), c & 512 && (_e || u === null || Et(u, u.return)), u !== null && c & 4 && Yv(r, r.memoizedProps, u.memoizedProps);
            break;
          }
        case 5:
          if (p = mn, mn = !1, Tt(n, r, i), mn = p, zt(r), c & 512 && (_e || u === null || Et(u, u.return)), Ve) {
            if (r.flags & 32) {
              n = r.stateNode;
              try {
                gT(n), Pt = !0;
              } catch (P) {
                be(r, r.return, P);
              }
            }
            c & 4 && r.stateNode != null && (n = r.memoizedProps, Yv(r, n, u !== null ? u.memoizedProps : n)), c & 1024 && (kh = !0);
          } else cn && r.alternate !== null && (r.alternate.stateNode = r.stateNode);
          break;
        case 6:
          if (Tt(n, r, i), zt(r), c & 4 && Ve) {
            if (r.stateNode === null) throw Error(o(162));
            n = r.memoizedProps, c = u !== null ? u.memoizedProps : n, i = r.stateNode;
            try {
              zL(i, c, n), Pt = !0;
            } catch (P) {
              be(r, r.return, P);
            }
          }
          break;
        case 3:
          if (Pt = !1, Or ? (F5(), p = Vr, Vr = vf(n.containerInfo), Tt(n, r, i), Vr = p) : Tt(n, r, i), zt(r), c & 4) {
            if (Ve && qt && u !== null && u.memoizedState.isDehydrated) try {
              N5(n.containerInfo);
            } catch (P) {
              be(r, r.return, P);
            }
            if (cn) {
              c = n.containerInfo, n = n.pendingChildren;
              try {
                TT(c, n), Pt = !0;
              } catch (P) {
                be(r, r.return, P);
              }
            }
          }
          kh && (kh = !1, M1(r)), Pt = !1;
          break;
        case 4:
          u = mn, mn = ht, p = v1(), Or ? (h = Vr, Vr = vf(r.stateNode.containerInfo), Tt(n, r, i), zt(r), Vr = h) : (Tt(n, r, i), zt(r)), Pt && Ls && (wf = !0), Pt = p, mn = u, c & 4 && cn && y1(r.stateNode, r, r.stateNode.pendingChildren);
          break;
        case 12:
          Tt(n, r, i), zt(r);
          break;
        case 31:
          Tt(n, r, i), zt(r), c & 4 && (n = r.updateQueue, n !== null && (r.updateQueue = null, of(r, n)));
          break;
        case 13:
          Tt(n, r, i), zt(r), r.child.flags & 8192 && r.memoizedState !== null != (u !== null && u.memoizedState !== null) && (Pf = Qt()), c & 4 && (n = r.updateQueue, n !== null && (r.updateQueue = null, of(r, n)));
          break;
        case 22:
          p = r.memoizedState !== null, h = u !== null && u.memoizedState !== null;
          var E = ht,
            N = _e,
            I = mn;
          ht = E || p, mn = I || p, _e = N || h, Tt(n, r, i), _e = N, mn = I, ht = E, zt(r), c & 8192 && (n = r.stateNode, n._visibility = p ? n._visibility & -2 : n._visibility | 1, !p || u === null || h || ht || _e || (n = Ye ? 2 : 0, i = h || _e, u = ht, h = _e, ht = p || ht, _e = i, Ra(r, n), ht = u, _e = h), Ve && (p || !mn) && th(r, p)), c & 4 && (n = r.updateQueue, n !== null && (c = n.retryQueue, c !== null && (n.retryQueue = null, of(r, c))));
          break;
        case 19:
          Tt(n, r, i), zt(r), c & 4 && (n = r.updateQueue, n !== null && (r.updateQueue = null, of(r, n)));
          break;
        case 30:
          c & 512 && (_e || u === null || Et(u, u.return)), c = v1(), p = Ls, h = (i & 335544064) === i, E = r.memoizedProps, Ls = h && Ce(E.default, E.update) !== "none", Tt(n, r, i), zt(r), h && u !== null && Pt && (r.flags |= 4), Ls = p, Pt = c;
          break;
        case 21:
          break;
        case 7:
          c & 512 && (_e || u === null || Et(u, u.return)), u && u.stateNode !== null && i5(r, u.stateNode);
        default:
          Tt(n, r, i), zt(r);
      }
    }
    function zt(r) {
      var n = r.flags;
      if (n & 2) {
        try {
          for (var i, u = r.return; u !== null;) {
            if (g1(u)) {
              i = u;
              break;
            }
            u = u.return;
          }
          u = null;
          for (var c = r.return; c !== null;) {
            if (Kv(c)) {
              var p = c.stateNode;
              u === null ? u = [p] : u.push(p);
            }
            if (Gv(c)) break;
            c = c.return;
          }
          var h = u;
          if (Ve) {
            if (i == null) throw Error(o(160));
            switch (i.tag) {
              case 27:
                if (Ye) {
                  var E = i.stateNode,
                    N = Xv(r);
                  tf(r, N, E, h);
                  break;
                }
              case 5:
                var I = i.stateNode;
                i.flags & 32 && (gT(I), i.flags &= -33);
                var P = Xv(r);
                tf(r, P, I, h);
                break;
              case 3:
              case 4:
                var K = i.stateNode.containerInfo,
                  Y = Xv(r);
                Qv(r, Y, K, h);
                break;
              default:
                throw Error(o(161));
            }
          } else Zv(r, h);
        } catch (fe) {
          be(r, r.return, fe);
        }
        r.flags &= -3;
      }
      n & 4096 && (r.flags &= -4097);
    }
    function M1(r) {
      if (r.subtreeFlags & 1024) for (r = r.child; r !== null;) {
        var n = r;
        M1(n), n.tag === 5 && n.flags & 1024 && _L(n.stateNode), r = r.sibling;
      }
    }
    function wo(r, n) {
      if (n.subtreeFlags & 9270) for (n = n.child; n !== null;) D1(n, r), n = n.sibling;else _1(n, !1);
    }
    function D1(r, n) {
      var i = r.alternate;
      if (i === null) Jv(r, !1);else switch (r.tag) {
        case 3:
          if (Wh = vn = !1, S1(), wo(n, r), !vn && !wf) {
            if (r = dn, r !== null) for (var u = 0; u < r.length; u += 3) QL(r[u], r[u + 1], r[u + 2]);
            ZL(n.containerInfo), Wh = !0;
          }
          dn = null;
          break;
        case 5:
          wo(n, r);
          break;
        case 4:
          u = vn, vn = !1, wo(n, r), vn && (wf = !0), vn = u;
          break;
        case 22:
          r.memoizedState === null && (i.memoizedState !== null ? Jv(r, !1) : wo(n, r));
          break;
        case 30:
          u = vn;
          var c = S1();
          vn = !1, wo(n, r), vn && (r.flags |= 4);
          var p = r.memoizedProps,
            h = r.stateNode;
          n = ye(p, h), h = ye(i.memoizedProps, h);
          var E = Ce(p.default, p.update);
          E === "none" ? i = !1 : (p = i.memoizedState, i.memoizedState = null, i = r.child, Zt = 0, i = eh(r, i, n, h, E, p, !0), Zt !== (p === null ? 0 : p.length) && (r.flags |= 32)), (r.flags & 4) !== 0 && i ? (Do(r, r.memoizedProps.onUpdate), dn = c) : c !== null && (c.push.apply(c, dn), dn = c), vn = (r.flags & 32) !== 0 ? !0 : u;
          break;
        default:
          wo(n, r);
      }
    }
    function sn(r, n) {
      if (n.subtreeFlags & 8772) for (n = n.child; n !== null;) A1(r, n.alternate, n), n = n.sibling;
    }
    function Ra(r, n) {
      for (r = r.child; r !== null;) {
        var i = r,
          u = n;
        switch (i.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            Ca(4, i, i.return), Ra(i, u);
            break;
          case 1:
            Et(i, i.return);
            var c = i.stateNode;
            typeof c.componentWillUnmount == "function" && m1(i, i.return, c), Ra(i, u);
            break;
          case 27:
            Ye && (u & 2) !== 0 && IT(i.stateNode, i.type, i.memoizedProps);
          case 5:
            Et(i, i.return), i.tag !== 5 && i.tag !== 27 || As(i), Ra(i, u);
            break;
          case 6:
            As(i);
            break;
          case 26:
            Et(i, i.return), Or && (c = i.stateNode, i.memoizedState !== null || c === null || _e || Ih(c)), Ra(i, u);
            break;
          case 22:
            i.memoizedState === null && Ra(i, u);
            break;
          case 30:
            Et(i, i.return), Ra(i, u);
            break;
          case 7:
            Et(i, i.return);
          default:
            Ra(i, u);
        }
        r = r.sibling;
      }
    }
    function Kr(r, n, i) {
      for (i = (n.subtreeFlags & 8772) !== 0 ? i : i & -2, n = n.child; n !== null;) {
        var u = n.alternate,
          c = r,
          p = n,
          h = p.flags,
          E = (i & 1) !== 0;
        switch (p.tag) {
          case 0:
          case 11:
          case 15:
            Kr(c, p, i), qs(4, p);
            break;
          case 1:
            if (Kr(c, p, i), u = p, c = u.stateNode, typeof c.componentDidMount == "function") try {
              c.componentDidMount();
            } catch (P) {
              be(u, u.return, P);
            }
            if (u = p, c = u.updateQueue, c !== null) {
              var N = u.stateNode;
              try {
                var I = c.shared.hiddenCallbacks;
                if (I !== null) for (c.shared.hiddenCallbacks = null, c = 0; c < I.length; c++) aE(I[c], N);
              } catch (P) {
                be(u, u.return, P);
              }
            }
            E && h & 64 && d1(p), on(p, p.return);
            break;
          case 27:
            Ye && (i & 2) !== 0 && x1(p);
          case 5:
            p.tag !== 5 && p.tag !== 27 || h1(p), Kr(c, p, i), E && u === null && h & 4 && Vv(p), on(p, p.return);
            break;
          case 6:
            h1(p);
            break;
          case 26:
            Or && (N = p.stateNode, p.memoizedState !== null || N === null || ht || Bh(vf(N.ownerDocument), p.type, N)), Kr(c, p, i), E && u === null && h & 4 && Vv(p), on(p, p.return);
            break;
          case 12:
            Kr(c, p, i);
            break;
          case 31:
            Kr(c, p, i), E && h & 4 && R1(c, p);
            break;
          case 13:
            Kr(c, p, i), E && h & 4 && N1(c, p);
            break;
          case 22:
            p.memoizedState === null && Kr(c, p, i), on(p, p.return);
            break;
          case 30:
            Kr(c, p, i), on(p, p.return);
            break;
          case 7:
            on(p, p.return);
          default:
            Kr(c, p, i);
        }
        n = n.sibling;
      }
    }
    function ah(r, n) {
      var i = null;
      r !== null && r.memoizedState !== null && r.memoizedState.cachePool !== null && (i = r.memoizedState.cachePool.pool), r = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (r = n.memoizedState.cachePool.pool), r !== i && (r != null && r.refCount++, i != null && vs(i));
    }
    function ih(r, n) {
      r = null, n.alternate !== null && (r = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== r && (n.refCount++, r != null && vs(r));
    }
    function Ar(r, n, i, u) {
      var c = (i & 335544064) === i;
      if (n.subtreeFlags & (c ? 10262 : 10256)) for (n = n.child; n !== null;) B1(r, n, i, u), n = n.sibling;else c && q1(n);
    }
    function B1(r, n, i, u) {
      var c = (i & 335544064) === i;
      c && n.alternate === null && n.return !== null && n.return.alternate !== null && nf(n);
      var p = n.flags;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Ar(r, n, i, u), p & 2048 && qs(9, n);
          break;
        case 1:
          Ar(r, n, i, u);
          break;
        case 3:
          Ar(r, n, i, u), c && Ve && Wh && JL(r.containerInfo), p & 2048 && (r = null, n.alternate !== null && (r = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== r && (n.refCount++, r != null && vs(r)));
          break;
        case 12:
          if (p & 2048) {
            Ar(r, n, i, u), r = n.stateNode;
            try {
              var h = n.memoizedProps,
                E = h.id,
                N = h.onPostCommit;
              typeof N == "function" && N(E, n.alternate === null ? "mount" : "update", r.passiveEffectDuration, -0);
            } catch (I) {
              be(n, n.return, I);
            }
          } else Ar(r, n, i, u);
          break;
        case 31:
          Ar(r, n, i, u);
          break;
        case 13:
          Ar(r, n, i, u);
          break;
        case 23:
          break;
        case 22:
          h = n.stateNode, E = n.alternate, n.memoizedState !== null ? (c && E !== null && E.memoizedState === null && nf(E), h._visibility & 2 ? Ar(r, n, i, u) : Os(r, n)) : (c && E !== null && E.memoizedState !== null && nf(n), h._visibility & 2 ? Ar(r, n, i, u) : (h._visibility |= 2, Mo(r, n, i, u, (n.subtreeFlags & 10256) !== 0 || !1))), p & 2048 && ah(E, n);
          break;
        case 24:
          Ar(r, n, i, u), p & 2048 && ih(n.alternate, n);
          break;
        case 30:
          c && (c = n.alternate, c !== null && (un(c.child, !0), un(n.child, !0))), Ar(r, n, i, u);
          break;
        default:
          Ar(r, n, i, u);
      }
    }
    function Mo(r, n, i, u, c) {
      for (c = c && ((n.subtreeFlags & 10256) !== 0 || !1), n = n.child; n !== null;) {
        var p = r,
          h = n,
          E = i,
          N = u,
          I = h.flags;
        switch (h.tag) {
          case 0:
          case 11:
          case 15:
            Mo(p, h, E, N, c), qs(8, h);
            break;
          case 23:
            break;
          case 22:
            var P = h.stateNode;
            h.memoizedState !== null ? P._visibility & 2 ? Mo(p, h, E, N, c) : Os(p, h) : (P._visibility |= 2, Mo(p, h, E, N, c)), c && I & 2048 && ah(h.alternate, h);
            break;
          case 24:
            Mo(p, h, E, N, c), c && I & 2048 && ih(h.alternate, h);
            break;
          default:
            Mo(p, h, E, N, c);
        }
        n = n.sibling;
      }
    }
    function Os(r, n) {
      if (n.subtreeFlags & 10256) for (n = n.child; n !== null;) {
        var i = r,
          u = n,
          c = u.flags;
        switch (u.tag) {
          case 22:
            Os(i, u), c & 2048 && ah(u.alternate, u);
            break;
          case 24:
            Os(i, u), c & 2048 && ih(u.alternate, u);
            break;
          default:
            Os(i, u);
        }
        n = n.sibling;
      }
    }
    function Na(r, n, i) {
      if (r.subtreeFlags & ji) for (r = r.child; r !== null;) I1(r, n, i), r = r.sibling;
    }
    function I1(r, n, i) {
      switch (r.tag) {
        case 26:
          if (Na(r, n, i), r.flags & ji) if (r.memoizedState !== null) K5(i, Vr, r.memoizedState, r.memoizedProps);else {
            var u = r.stateNode,
              c = r.type;
            r = r.memoizedProps, ((n & 335544128) === n || Nh(c, r)) && hT(i, u, c, r);
          }
          break;
        case 5:
          Na(r, n, i), r.flags & ji && (u = r.stateNode, c = r.type, r = r.memoizedProps, ((n & 335544128) === n || Nh(c, r)) && hT(i, u, c, r));
          break;
        case 3:
        case 4:
          Or ? (u = Vr, Vr = vf(r.stateNode.containerInfo), Na(r, n, i), Vr = u) : Na(r, n, i);
          break;
        case 22:
          r.memoizedState === null && (u = r.alternate, u !== null && u.memoizedState !== null ? (u = ji, ji = 16777216, Na(r, n, i), ji = u) : Na(r, n, i));
          break;
        case 30:
          (r.flags & ji) !== 0 && (u = r.memoizedProps.name, u != null && u !== "auto" && (c = r.stateNode, c.paired = null, gr === null && (gr = new Map()), gr.set(u, c))), Na(r, n, i);
          break;
        default:
          Na(r, n, i);
      }
    }
    function z1(r) {
      var n = r.alternate;
      if (n !== null && (r = n.child, r !== null)) {
        n.child = null;
        do n = r.sibling, r.sibling = null, r = n; while (r !== null);
      }
    }
    function Cs(r) {
      var n = r.deletions;
      if ((r.flags & 16) !== 0) {
        if (n !== null) for (var i = 0; i < n.length; i++) {
          var u = n[i];
          gt = u, P1(u, r);
        }
        z1(r);
      }
      if (r.subtreeFlags & 10256) for (r = r.child; r !== null;) U1(r), r = r.sibling;
    }
    function U1(r) {
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          Cs(r), r.flags & 2048 && Ca(9, r, r.return);
          break;
        case 3:
          Cs(r);
          break;
        case 12:
          Cs(r);
          break;
        case 22:
          var n = r.stateNode;
          r.memoizedState !== null && n._visibility & 2 && (r.return === null || r.return.tag !== 13) ? (n._visibility &= -3, uf(r)) : Cs(r);
          break;
        default:
          Cs(r);
      }
    }
    function uf(r) {
      var n = r.deletions;
      if ((r.flags & 16) !== 0) {
        if (n !== null) for (var i = 0; i < n.length; i++) {
          var u = n[i];
          gt = u, P1(u, r);
        }
        z1(r);
      }
      for (r = r.child; r !== null;) {
        switch (n = r, n.tag) {
          case 0:
          case 11:
          case 15:
            Ca(8, n, n.return), uf(n);
            break;
          case 22:
            i = n.stateNode, i._visibility & 2 && (i._visibility &= -3, uf(n));
            break;
          default:
            uf(n);
        }
        r = r.sibling;
      }
    }
    function P1(r, n) {
      for (; gt !== null;) {
        var i = gt;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            Ca(8, i, n);
            break;
          case 23:
          case 22:
            if (i.memoizedState !== null && i.memoizedState.cachePool !== null) {
              var u = i.memoizedState.cachePool.pool;
              u != null && u.refCount++;
            }
            break;
          case 24:
            vs(i.memoizedState.cache);
        }
        if (u = i.child, u !== null) u.return = i, gt = u;else e: for (i = r; gt !== null;) {
          u = gt;
          var c = u.sibling,
            p = u.return;
          if (C1(u), u === i) {
            gt = null;
            break e;
          }
          if (c !== null) {
            c.return = p, gt = c;
            break e;
          }
          gt = p;
        }
      }
    }
    function oh(r) {
      var n = vL(r);
      if (n != null) {
        if (typeof n.memoizedProps["data-testname"] != "string") throw Error(o(364));
        return n;
      }
      if (r = CL(r), r === null) throw Error(o(362));
      return r.stateNode.current;
    }
    function uh(r, n) {
      var i = r.tag;
      switch (n.$$typeof) {
        case Mf:
          if (r.type === n.value) return !0;
          break;
        case Df:
          e: {
            for (n = n.value, r = [r, 0], i = 0; i < r.length;) {
              var u = r[i++],
                c = u.tag,
                p = r[i++],
                h = n[p];
              if (c !== 5 && c !== 26 && c !== 27 || !Ms(u)) {
                for (; h != null && uh(u, h);) p++, h = n[p];
                if (p === n.length) {
                  n = !0;
                  break e;
                } else for (u = u.child; u !== null;) r.push(u, p), u = u.sibling;
              }
            }
            n = !1;
          }
          return n;
        case Bf:
          if ((i === 5 || i === 26 || i === 27) && wL(r.stateNode, n.value)) return !0;
          break;
        case zf:
          if ((i === 5 || i === 6 || i === 26 || i === 27) && (r = NL(r), r !== null && 0 <= r.indexOf(n.value))) return !0;
          break;
        case If:
          if ((i === 5 || i === 26 || i === 27) && (r = r.memoizedProps["data-testname"], typeof r == "string" && r.toLowerCase() === n.value.toLowerCase())) return !0;
          break;
        default:
          throw Error(o(365));
      }
      return !1;
    }
    function sh(r) {
      switch (r.$$typeof) {
        case Mf:
          return "<" + (y(r.value) || "Unknown") + ">";
        case Df:
          return ":has(" + (sh(r) || "") + ")";
        case Bf:
          return '[role="' + r.value + '"]';
        case zf:
          return '"' + r.value + '"';
        case If:
          return '[data-testname="' + r.value + '"]';
        default:
          throw Error(o(365));
      }
    }
    function j1(r, n) {
      var i = [];
      r = [r, 0];
      for (var u = 0; u < r.length;) {
        var c = r[u++],
          p = c.tag,
          h = r[u++],
          E = n[h];
        if (p !== 5 && p !== 26 && p !== 27 || !Ms(c)) {
          for (; E != null && uh(c, E);) h++, E = n[h];
          if (h === n.length) i.push(c);else for (c = c.child; c !== null;) r.push(c, h), c = c.sibling;
        }
      }
      return i;
    }
    function lh(r, n) {
      if (!ws) throw Error(o(363));
      r = oh(r), r = j1(r, n), n = [], r = Array.from(r);
      for (var i = 0; i < r.length;) {
        var u = r[i++],
          c = u.tag;
        if (c === 5 || c === 26 || c === 27) Ms(u) || n.push(u.stateNode);else for (u = u.child; u !== null;) r.push(u), u = u.sibling;
      }
      return n;
    }
    function pr() {
      return (de & 2) !== 0 && ve !== 0 ? ve & -ve : $.T !== null ? ov() : gL();
    }
    function L1() {
      if (xr === 0) if ((ve & 536870912) === 0 || ce) {
        var r = gf;
        gf <<= 1, (gf & 3932160) === 0 && (gf = 262144), xr = r;
      } else xr = 536870912;
      return r = At.current, r !== null && (r.flags |= 32), xr;
    }
    function Do(r, n) {
      if (n != null) {
        var i = r.stateNode,
          u = i.ref;
        u === null && (u = i.ref = xT(ye(r.memoizedProps, i))), tu === null && (tu = []), tu.push(n.bind(null, u));
      }
    }
    function Xt(r, n, i) {
      (r === De && (Re === 2 || Re === 9) || r.cancelPendingCommit !== null) && (Bo(r, 0), wa(r, ve, xr, !1)), V(r, i), ((de & 2) === 0 || r !== De) && (r === De && ((de & 2) === 0 && (Li |= i), $e === 4 && wa(r, ve, xr, !1)), an(r));
    }
    function H1(r, n, i) {
      if ((de & 6) !== 0) throw Error(o(327));
      var u = !i && (n & 127) === 0 && (n & r.expiredLanes) === 0 || T(r, n),
        c = u ? Gj(r, n) : fh(r, n, !0),
        p = u;
      do {
        if (c === 0) {
          Wo && !u && wa(r, n, 0, !1);
          break;
        } else {
          if (i = r.current.alternate, p && !Hj(i)) {
            c = fh(r, n, !1), p = !1;
            continue;
          }
          if (c === 2) {
            if (p = n, r.errorRecoveryDisabledLanes & p) var h = 0;else h = r.pendingLanes & -536870913, h = h !== 0 ? h : h & 536870912 ? 536870912 : 0;
            if (h !== 0) {
              n = h;
              e: {
                var E = r;
                c = Fs;
                var N = qt && E.current.memoizedState.isDehydrated;
                if (N && (Bo(E, h).flags |= 256), h = fh(E, h, !1), h !== 2 && h !== 6) {
                  if ($h && !N) {
                    E.errorRecoveryDisabledLanes |= p, Li |= p, c = 4;
                    break e;
                  }
                  p = kt, kt = c, p !== null && (kt === null ? kt = p : kt.push.apply(kt, p));
                }
                c = h;
              }
              if (p = !1, c !== 2) continue;
            }
          }
          if (c === 1) {
            Bo(r, 0), wa(r, n, 0, !0);
            break;
          }
          e: {
            switch (u = r, p = c, p) {
              case 0:
              case 1:
                throw Error(o(345));
              case 4:
                if ((n & 4194048) !== n && (n & 62914560) !== n) break;
              case 6:
                wa(u, n, xr, !Pa);
                break e;
              case 2:
                kt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(o(329));
            }
            if ((n & 62914560) === n && (c = Pf + 300 - Qt(), 10 < c)) {
              if (wa(u, n, xr, !Pa), _(u, 0, !0) !== 0) break e;
              hn = n, u.timeoutHandle = dL(F1.bind(null, u, i, kt, jf, eg, n, xr, Li, $o, Pa, p, "Throttled", -0, 0), c);
              break e;
            }
            F1(u, i, kt, jf, eg, n, xr, Li, $o, Pa, p, null, -0, 0);
          }
        }
        break;
      } while (!0);
      an(r);
    }
    function F1(r, n, i, u, c, p, h, E, N, I, P, K, Y, fe) {
      r.timeoutHandle = wi;
      var Ae = n.subtreeFlags,
        Ha = (p & 335544064) === p;
      if (K = null, (Ha || Ae & 8192 || (Ae & 16785408) === 16785408) && (K = EL(), gr = null, I1(n, p, K), Ha && TL(K, r.containerInfo), Ae = (p & 62914560) === p ? Pf - Qt() : (p & 4194048) === p ? YT - Qt() : 0, Ae = qL(K, Ae), Ae !== null)) {
        hn = p, r.cancelPendingCommit = Ae(k1.bind(null, r, n, p, i, u, c, h, E, N, I, P, K, null, Y, fe)), wa(r, p, h, !I);
        return;
      }
      k1(r, n, p, i, u, c, h, E, N, I, P, K);
    }
    function Hj(r) {
      for (var n = r;;) {
        var i = n.tag;
        if ((i === 0 || i === 11 || i === 15) && n.flags & 16384 && (i = n.updateQueue, i !== null && (i = i.stores, i !== null))) for (var u = 0; u < i.length; u++) {
          var c = i[u],
            p = c.getSnapshot;
          c = c.value;
          try {
            if (!hr(p(), c)) return !1;
          } catch (_unused65) {
            return !1;
          }
        }
        if (i = n.child, n.subtreeFlags & 16384 && i !== null) i.return = n, n = i;else {
          if (n === r) break;
          for (; n.sibling === null;) {
            if (n.return === null || n.return === r) return !0;
            n = n.return;
          }
          n.sibling.return = n.return, n = n.sibling;
        }
      }
      return !0;
    }
    function wa(r, n, i, u) {
      n = q(r, n), n &= ~Uf, n &= ~Li, r.suspendedLanes |= n, r.pingedLanes &= ~n, u && (r.warmLanes |= n), u = r.expirationTimes;
      for (var c = n; 0 < c;) {
        var p = 31 - mr(c),
          h = 1 << p;
        u[p] = -1, c &= ~h;
      }
      i !== 0 && oe(r, i, n);
    }
    function G1() {
      return (de & 6) === 0 ? (Oo(0, !1), !1) : !0;
    }
    function ch() {
      if (me !== null) {
        if (Re === 0) var r = me.return;else r = me, Yn = Mi = null, bv(r), Qo = null, Ps = 0, r = me;
        for (; r !== null;) p1(r.alternate, r), r = r.return;
        me = null;
      }
    }
    function Bo(r, n) {
      var i = r.timeoutHandle;
      return i !== wi && (r.timeoutHandle = wi, mL(i)), i = r.cancelPendingCommit, i !== null && (r.cancelPendingCommit = null, i()), hn = 0, ch(), De = r, me = i = Fn(r.current, null), ve = n, Re = 0, yr = null, Pa = !1, Wo = T(r, n), $h = !1, $o = xr = Uf = Li = ja = $e = 0, kt = Fs = null, eg = !1, Qn = q(r, n), Pc(), i;
    }
    function K1(r, n) {
      se = null, $.H = Rf, n === Xo || n === qf ? (n = eE(), Re = 3) : n === Vh ? (n = eE(), Re = 4) : Re = n === Zh ? 8 : n !== null && _typeof(n) == "object" && typeof n.then == "function" ? 6 : 1, yr = n, me === null && ($e = 1, Qc(r, U(n, r.current)));
    }
    function V1() {
      var r = At.current;
      return r === null ? !0 : (ve & 4194048) === ve ? Ut === null : (ve & 62914560) === ve || (ve & 536870912) !== 0 ? r === Ut : !1;
    }
    function Y1() {
      var r = $.H;
      return $.H = Rf, r === null ? Rf : r;
    }
    function X1() {
      var r = $.A;
      return $.A = uH, r;
    }
    function sf() {
      $e = 4, Pa || (ve & 4194048) !== ve && At.current !== null || (Wo = !0), (ja & 134217727) === 0 && (Li & 134217727) === 0 || De === null || wa(De, ve, xr, !1);
    }
    function fh(r, n, i) {
      var u = de;
      de |= 2;
      var c = Y1(),
        p = X1();
      (De !== r || ve !== n) && (jf = null, Bo(r, n)), n = !1;
      var h = $e;
      e: do try {
        if (Re !== 0 && me !== null) {
          var E = me,
            N = yr;
          switch (Re) {
            case 8:
              ch(), h = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              At.current === null && (n = !0);
              var I = Re;
              if (Re = 0, yr = null, Io(r, E, N, I), i && Wo) {
                h = 0;
                break e;
              }
              break;
            default:
              I = Re, Re = 0, yr = null, Io(r, E, N, I);
          }
        }
        Fj(), h = $e;
        break;
      } catch (P) {
        K1(r, P);
      } while (!0);
      return n && r.shellSuspendCounter++, Yn = Mi = null, de = u, $.H = c, $.A = p, me === null && (De = null, ve = 0, Pc()), h;
    }
    function Fj() {
      for (; me !== null;) Q1(me);
    }
    function Gj(r, n) {
      var i = de;
      de |= 2;
      var u = Y1(),
        c = X1();
      De !== r || ve !== n ? (jf = null, Gs = Qt() + 500, Bo(r, n)) : Wo = T(r, n);
      e: do try {
        if (Re !== 0 && me !== null) {
          n = me;
          var p = yr;
          t: switch (Re) {
            case 1:
              Re = 0, yr = null, Io(r, n, p, 1);
              break;
            case 2:
            case 9:
              if (WS(p)) {
                Re = 0, yr = null, Z1(n);
                break;
              }
              n = function n() {
                Re !== 2 && Re !== 9 || De !== r || (Re = 7), an(r);
              }, p.then(n, n);
              break e;
            case 3:
              Re = 7;
              break e;
            case 4:
              Re = 5;
              break e;
            case 7:
              WS(p) ? (Re = 0, yr = null, Z1(n)) : (Re = 0, yr = null, Io(r, n, p, 7));
              break;
            case 5:
              var h = null;
              switch (me.tag) {
                case 26:
                  h = me.memoizedState;
                case 5:
                case 27:
                  var E = me,
                    N = E.type,
                    I = E.pendingProps;
                  if (h ? DT(h) : vT(E.stateNode, N, I)) {
                    Re = 0, yr = null;
                    var P = E.sibling;
                    if (P !== null) me = P;else {
                      var K = E.return;
                      K !== null ? (me = K, lf(K)) : me = null;
                    }
                    break t;
                  }
              }
              Re = 0, yr = null, Io(r, n, p, 5);
              break;
            case 6:
              Re = 0, yr = null, Io(r, n, p, 6);
              break;
            case 8:
              ch(), $e = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        Kj();
        break;
      } catch (Y) {
        K1(r, Y);
      } while (!0);
      return Yn = Mi = null, $.H = u, $.A = c, de = i, me !== null ? 0 : (De = null, ve = 0, Pc(), $e);
    }
    function Kj() {
      for (; me !== null && !Q5();) Q1(me);
    }
    function Q1(r) {
      var n = u1(r.alternate, r, Qn);
      r.memoizedProps = r.pendingProps, n === null ? lf(r) : me = n;
    }
    function Z1(r) {
      var n = r,
        i = n.alternate;
      switch (n.tag) {
        case 15:
        case 0:
          n = e1(i, n, n.pendingProps, n.type, void 0, ve);
          break;
        case 11:
          n = e1(i, n, n.pendingProps, n.type.render, n.ref, ve);
          break;
        case 5:
          bv(n);
          var u = n;
          qt && u === vt && (ce ? (Ao(u), u.tag === 5 && u.stateNode != null && (je = u.stateNode)) : (Ao(u), ce = !0));
        default:
          p1(i, n), n = me = tT(n, Qn), n = u1(i, n, Qn);
      }
      r.memoizedProps = r.pendingProps, n === null ? lf(r) : me = n;
    }
    function Io(r, n, i, u) {
      Yn = Mi = null, bv(n), Qo = null, Ps = 0;
      var c = n.return;
      try {
        if (Dj(r, c, n, i, ve)) {
          $e = 1, Qc(r, U(i, r.current)), me = null;
          return;
        }
      } catch (p) {
        if (c !== null) throw me = c, p;
        $e = 1, Qc(r, U(i, r.current)), me = null;
        return;
      }
      n.flags & 32768 ? (ce || u === 1 ? r = !0 : Wo || (ve & 536870912) !== 0 ? r = !1 : (Pa = r = !0, (u === 2 || u === 9 || u === 3 || u === 6) && (u = At.current, u !== null && u.tag === 13 && (u.flags |= 16384))), J1(n, r)) : lf(n);
    }
    function lf(r) {
      var n = r;
      do {
        if ((n.flags & 32768) !== 0) {
          J1(n, Pa);
          return;
        }
        r = n.return;
        var i = Uj(n.alternate, n, Qn);
        if (i !== null) {
          me = i;
          return;
        }
        if (n = n.sibling, n !== null) {
          me = n;
          return;
        }
        me = n = r;
      } while (n !== null);
      $e === 0 && ($e = 5);
    }
    function J1(r, n) {
      do {
        var i = Pj(r.alternate, r);
        if (i !== null) {
          i.flags &= 32767, me = i;
          return;
        }
        if (i = r.return, i !== null && (i.flags |= 32768, i.subtreeFlags = 0, i.deletions = null), !n && (r = r.sibling, r !== null)) {
          me = r;
          return;
        }
        me = r = i;
      } while (r !== null);
      $e = 6, me = null;
    }
    function k1(r, n, i, u, c, p, h, E, N, I, P, K) {
      r.cancelPendingCommit = null;
      do Rs(); while (Qe !== 0);
      if ((de & 6) !== 0) throw Error(o(327));
      if (n !== null) {
        if (n === r.current) throw Error(o(177));
        r === De && (me = De = null, ve = 0), Hi = n, Yr = r, hn = i, rg = c, XT = u, Vj(r, n, i, h, E, N, K);
      }
    }
    function Vj(r, n, i, u, c, p, h) {
      var E = n.lanes | n.childLanes;
      if (tg = E, E |= Yh, te(r, i, E, u, c, p), tu = null, (i & 335544064) === i ? (ru = Tj(r), u = 10262) : (ru = null, u = 10256), (n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? (r.callbackNode = null, r.callbackPriority = 0, kj(Ph, function () {
        return vh(), null;
      })) : (r.callbackNode = null, r.callbackPriority = 0), Nf = !1, u = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || u) {
        u = $.T, $.T = null, c = Kn(), mt(2), p = de, de |= 4;
        try {
          jj(r, n, i);
        } finally {
          de = p, mt(c), $.T = u;
        }
      }
      Qe = 1, Nf ? eu = e5(h, r.containerInfo, ru, ph, dh, Xj, mh, vh, Yj, null, null) : (ph(), dh(), mh());
    }
    function Yj(r) {
      if (Qe !== 0) {
        var n = Yr.onRecoverableError;
        n(r, {
          componentStack: null
        });
      }
    }
    function Xj() {
      Qe === 3 && (Qe = 0, D1(Hi, Yr), Qe = 4);
    }
    function ph() {
      if (Qe === 1) {
        Qe = 0;
        var r = Yr,
          n = Hi,
          i = hn,
          u = (n.flags & 13878) !== 0;
        if ((n.subtreeFlags & 13878) !== 0 || u) {
          u = $.T, $.T = null;
          var c = Kn();
          mt(2);
          var p = de;
          de |= 4;
          try {
            Ls = wf = !1, w1(n, r, i), fL(r.containerInfo);
          } finally {
            de = p, mt(c), $.T = u;
          }
        }
        r.current = n, Qe = 2;
      }
    }
    function dh() {
      if (Qe === 2) {
        Qe = 0;
        var r = Yr,
          n = Hi,
          i = (n.flags & 8772) !== 0;
        if ((n.subtreeFlags & 8772) !== 0 || i) {
          i = $.T, $.T = null;
          var u = Kn();
          mt(2);
          var c = de;
          de |= 4;
          try {
            A1(r, n.alternate, n);
          } finally {
            de = c, mt(u), $.T = i;
          }
        }
        Qe = 3;
      }
    }
    function mh() {
      if (Qe === 4 || Qe === 3) {
        Qe = 0;
        var r = eu;
        eu = null, Z5();
        var n = Yr,
          i = Hi,
          u = hn,
          c = XT,
          p = (u & 335544064) === u ? 10262 : 10256;
        if ((i.subtreeFlags & p) !== 0 || (i.flags & p) !== 0 ? Qe = 5 : (Qe = 0, Hi = Yr = null, W1(n, n.pendingLanes)), p = n.pendingLanes, p === 0 && (La = null), he(u), i = i.stateNode, vr && typeof vr.onCommitFiberRoot == "function") try {
          vr.onCommitFiberRoot(Ds, i, void 0, (i.current.flags & 128) === 128);
        } catch (_unused66) {}
        if (c !== null) {
          i = $.T, p = Kn(), mt(2), $.T = null;
          try {
            for (var h = n.onRecoverableError, E = 0; E < c.length; E++) {
              var N = c[E];
              h(N.value, {
                componentStack: N.stack
              });
            }
          } finally {
            $.T = i, mt(p);
          }
        }
        if (c = tu, h = ru, ru = null, c !== null && (tu = null, h === null && (h = []), r !== null)) for (N = 0; N < c.length; N++) i = (0, c[N])(h), i !== void 0 && r5(r, i);
        (hn & 3) !== 0 && Rs(), an(n), p = n.pendingLanes, (u & 261930) !== 0 && (p & 42) !== 0 ? n === Lf ? Ks++ : (Ks = 0, Lf = n) : (Ks = 0, Lf = null), qt && B5(), Oo(0, !1);
      }
    }
    function W1(r, n) {
      (r.pooledCacheLanes &= n) === 0 && (n = r.pooledCache, n != null && (r.pooledCache = null, vs(n)));
    }
    function Rs() {
      return eu !== null && (t5(eu), eu = null), ph(), dh(), mh(), vh();
    }
    function vh() {
      if (Qe !== 5) return !1;
      var r = Yr,
        n = tg;
      tg = 0;
      var i = he(hn),
        u = 32 > i ? 32 : i;
      i = $.T;
      var c = Kn();
      try {
        mt(u), $.T = null, u = rg, rg = null;
        var p = Yr,
          h = hn;
        if (Qe = 0, Hi = Yr = null, hn = 0, (de & 6) !== 0) throw Error(o(331));
        var E = de;
        if (de |= 4, U1(p.current), B1(p, p.current, h, u), de = E, Oo(0, !1), vr && typeof vr.onPostCommitFiberRoot == "function") try {
          vr.onPostCommitFiberRoot(Ds, p);
        } catch (_unused67) {}
        return !0;
      } finally {
        mt(c), $.T = i, W1(r, n);
      }
    }
    function $1(r, n, i) {
      n = U(i, n), n = Mv(r.stateNode, n, 2), r = _a(r, n, 2), r !== null && (V(r, 2), an(r));
    }
    function be(r, n, i) {
      if (r.tag === 3) $1(r, r, i);else for (; n !== null;) {
        if (n.tag === 3) {
          $1(n, r, i);
          break;
        } else if (n.tag === 1) {
          var u = n.stateNode;
          if (typeof n.type.getDerivedStateFromError == "function" || typeof u.componentDidCatch == "function" && (La === null || !La.has(u))) {
            r = U(i, r), i = YE(2), u = _a(n, i, 2), u !== null && (XE(i, u, n, r), V(u, 2), an(u));
            break;
          }
        }
        n = n.return;
      }
    }
    function hh(r, n, i) {
      var u = r.pingCache;
      if (u === null) {
        u = r.pingCache = new sH();
        var c = new Set();
        u.set(n, c);
      } else c = u.get(n), c === void 0 && (c = new Set(), u.set(n, c));
      c.has(i) || ($h = !0, c.add(i), r = Qj.bind(null, r, n, i), n.then(r, r));
    }
    function Qj(r, n, i) {
      var u = r.pingCache;
      u !== null && u.delete(n), r.pingedLanes |= r.suspendedLanes & i, r.warmLanes &= ~i, De === r && (ve & i) === i && (($e === 4 || $e === 3 && (ve & 62914560) === ve && 300 > Qt() - Pf) && (de & 2) === 0 ? Bo(r, 0) : Uf |= i, $o === ve && ($o = 0)), an(r);
    }
    function eT(r, n) {
      n === 0 && (n = B()), r = Ci(r, n), r !== null && (V(r, n), an(r));
    }
    function Zj(r) {
      var n = r.memoizedState,
        i = 0;
      n !== null && (i = n.retryLane), eT(r, i);
    }
    function Jj(r, n) {
      var i = 0;
      switch (r.tag) {
        case 31:
        case 13:
          var u = r.stateNode,
            c = r.memoizedState;
          c !== null && (i = c.retryLane);
          break;
        case 19:
          u = r.stateNode;
          break;
        case 22:
          u = r.stateNode._retryCache;
          break;
        default:
          throw Error(o(314));
      }
      u !== null && u.delete(n), eT(r, i);
    }
    function kj(r, n) {
      return xf(r, n);
    }
    function Wj(r, n, i, u) {
      this.tag = r, this.key = i, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = u, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function gh(r) {
      return r = r.prototype, !(!r || !r.isReactComponent);
    }
    function Fn(r, n) {
      var i = r.alternate;
      return i === null ? (i = t(r.tag, n, r.key, r.mode), i.elementType = r.elementType, i.type = r.type, i.stateNode = r.stateNode, i.alternate = r, r.alternate = i) : (i.pendingProps = n, i.type = r.type, i.flags = 0, i.subtreeFlags = 0, i.deletions = null), i.flags = r.flags & 1206910976, i.childLanes = r.childLanes, i.lanes = r.lanes, i.child = r.child, i.memoizedProps = r.memoizedProps, i.memoizedState = r.memoizedState, i.updateQueue = r.updateQueue, n = r.dependencies, i.dependencies = n === null ? null : {
        lanes: n.lanes,
        firstContext: n.firstContext
      }, i.sibling = r.sibling, i.index = r.index, i.ref = r.ref, i.refCleanup = r.refCleanup, i;
    }
    function tT(r, n) {
      r.flags &= 1206910978;
      var i = r.alternate;
      return i === null ? (r.childLanes = 0, r.lanes = n, r.child = null, r.subtreeFlags = 0, r.memoizedProps = null, r.memoizedState = null, r.updateQueue = null, r.dependencies = null, r.stateNode = null) : (r.childLanes = i.childLanes, r.lanes = i.lanes, r.child = i.child, r.subtreeFlags = 0, r.deletions = null, r.memoizedProps = i.memoizedProps, r.memoizedState = i.memoizedState, r.updateQueue = i.updateQueue, r.type = i.type, n = i.dependencies, r.dependencies = n === null ? null : {
        lanes: n.lanes,
        firstContext: n.firstContext
      }), r;
    }
    function cf(r, n, i, u, c, p) {
      var h = 0;
      if (u = r, typeof u == "function") gh(u) && (h = 1);else if (typeof u == "string") h = Or && Ye ? CT(r, i, _t.current) ? 26 : zT(r) ? 27 : 5 : Or ? CT(r, i, _t.current) ? 26 : 5 : Ye && zT(r) ? 27 : 5;else e: switch (u) {
        case Oh:
          return r = t(31, i, n, c), r.elementType = Oh, r.lanes = p, r;
        case Uo:
          return Ni(i.children, c, p, n);
        case sT:
          h = 8, c |= 24;
          break;
        case Eh:
          return r = t(12, i, n, c | 2), r.elementType = Eh, r.lanes = p, r;
        case qh:
          return r = t(13, i, n, c), r.elementType = qh, r.lanes = p, r;
        case _h:
          return r = t(19, i, n, c), r.elementType = _h, r.lanes = p, r;
        case rL:
        case Ch:
          return r = c | 32, r = t(30, i, n, r), r.elementType = Ch, r.lanes = p, r.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, r;
        default:
          if (_typeof(u) == "object" && u !== null) switch (u.$$typeof) {
            case Gn:
              h = 10;
              break e;
            case lT:
              h = 9;
              break e;
            case Th:
              h = 11;
              break e;
            case Ah:
              h = 14;
              break e;
            case Ma:
              h = 16, u = null;
              break e;
          }
          h = 29, i = Error(o(130, r === null ? "null" : _typeof(r), "")), u = null;
      }
      return n = t(h, i, n, c), n.elementType = r, n.type = u, n.lanes = p, n;
    }
    function Ni(r, n, i, u) {
      return r = t(7, r, u, n), r.lanes = i, r;
    }
    function yh(r, n, i) {
      return r = t(6, r, null, n), r.lanes = i, r;
    }
    function rT(r) {
      var n = t(18, null, null, 0);
      return n.stateNode = r, n;
    }
    function xh(r, n, i) {
      return n = t(4, r.children !== null ? r.children : [], r.key, n), n.lanes = i, n.stateNode = {
        containerInfo: r.containerInfo,
        pendingChildren: null,
        implementation: r.implementation
      }, n;
    }
    function $j(r, n, i, u, c, p, h, E, N) {
      this.tag = 1, this.containerInfo = r, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = wi, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = G(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = G(0), this.hiddenUpdates = G(null), this.identifierPrefix = u, this.onUncaughtError = c, this.onCaughtError = p, this.onRecoverableError = h, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = N, this.transitionTypes = null, this.incompleteTransitions = new Map();
    }
    function nT(r, n, i, u, c, p, h, E, N, I, P, K) {
      return r = new $j(r, n, i, h, N, I, P, K, E), n = 1, p === !0 && (n |= 24), p = t(3, null, null, n), r.current = p, p.stateNode = r, n = iv(), n.refCount++, r.pooledCache = n, n.refCount++, p.memoizedState = {
        element: u,
        isDehydrated: i,
        cache: n
      }, lv(p), r;
    }
    function aT(r) {
      return r ? (r = Ho, r) : Ho;
    }
    function iT(r) {
      var n = r._reactInternals;
      if (n === void 0) throw typeof r.render == "function" ? Error(o(188)) : (r = Object.keys(r).join(","), Error(o(268, r)));
      return r = f(n), r = r !== null ? d(r) : null, r === null ? null : Ns(r.stateNode);
    }
    function oT(r, n, i, u, c, p) {
      c = aT(c), u.context === null ? u.context = c : u.pendingContext = c, u = qa(n), u.payload = {
        element: i
      }, p = p === void 0 ? null : p, p !== null && (u.callback = p), i = _a(r, u, n), i !== null && (Xt(i, r, n), hs(i, r, n));
    }
    function uT(r, n) {
      if (r = r.memoizedState, r !== null && r.dehydrated !== null) {
        var i = r.retryLane;
        r.retryLane = i !== 0 && i < n ? i : n;
      }
    }
    function bh(r, n) {
      uT(r, n), (r = r.alternate) && uT(r, n);
    }
    var pe = {},
      eL = wt(),
      dr = aj(),
      Sh = Object.assign,
      tL = Symbol.for("react.element"),
      ff = Symbol.for("react.transitional.element"),
      zo = Symbol.for("react.portal"),
      Uo = Symbol.for("react.fragment"),
      sT = Symbol.for("react.strict_mode"),
      Eh = Symbol.for("react.profiler"),
      lT = Symbol.for("react.consumer"),
      Gn = Symbol.for("react.context"),
      Th = Symbol.for("react.forward_ref"),
      qh = Symbol.for("react.suspense"),
      _h = Symbol.for("react.suspense_list"),
      Ah = Symbol.for("react.memo"),
      Ma = Symbol.for("react.lazy"),
      Oh = Symbol.for("react.activity"),
      rL = Symbol.for("react.legacy_hidden"),
      nL = Symbol.for("react.memo_cache_sentinel"),
      Ch = Symbol.for("react.view_transition"),
      aL = Symbol.for("react.recoverable"),
      cT = Symbol.iterator,
      fT = Symbol.for("react.optimistic_key"),
      iL = Symbol.for("react.client.reference"),
      pf = Array.isArray,
      $ = eL.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      oL = e.rendererVersion,
      uL = e.rendererPackageName,
      pT = e.extraDevToolsConfig,
      Ns = e.getPublicInstance,
      sL = e.getRootHostContext,
      lL = e.getChildHostContext,
      cL = e.prepareForCommit,
      fL = e.resetAfterCommit,
      pL = e.createInstance;
    e.cloneMutableInstance;
    var Rh = e.appendInitialChild,
      dT = e.finalizeInitialChildren,
      df = e.shouldSetTextContent,
      mT = e.createTextInstance;
    e.cloneMutableTextInstance;
    var dL = e.scheduleTimeout,
      mL = e.cancelTimeout,
      wi = e.noTimeout,
      ln = e.isPrimaryRenderer;
    e.warnsIfNotActing;
    var Ve = e.supportsMutation,
      cn = e.supportsPersistence,
      qt = e.supportsHydration,
      vL = e.getInstanceFromNode;
    e.beforeActiveInstanceBlur;
    var hL = e.preparePortalMount;
    e.prepareScopeUpdate, e.getInstanceFromScope;
    var mt = e.setCurrentUpdatePriority,
      Kn = e.getCurrentUpdatePriority,
      gL = e.resolveUpdatePriority;
    e.trackSchedulerEvent, e.resolveEventType, e.resolveEventTimeStamp;
    var yL = e.shouldAttemptEagerTransition,
      xL = e.detachDeletedInstance;
    e.requestPostPaintCallback;
    var bL = e.maySuspendCommit,
      SL = e.maySuspendCommitOnUpdate,
      Nh = e.maySuspendCommitInSyncRender,
      vT = e.preloadInstance,
      EL = e.startSuspendingCommit,
      hT = e.suspendInstance,
      TL = e.suspendOnActiveViewTransition,
      qL = e.waitForCommitToBeReady;
    e.getSuspendedCommitReason;
    var Po = e.NotPendingTransition,
      Vn = e.HostTransitionContext,
      _L = e.resetFormInstance;
    e.bindToConsole;
    var AL = e.supportsMicrotasks,
      OL = e.scheduleMicrotask,
      ws = e.supportsTestSelectors,
      CL = e.findFiberRoot,
      RL = e.getBoundingRect,
      NL = e.getTextContent,
      Ms = e.isHiddenSubtree,
      wL = e.matchAccessibilityRole,
      ML = e.setFocusIfFocusable,
      DL = e.setupIntersectionObserver,
      BL = e.appendChild,
      IL = e.appendChildToContainer,
      zL = e.commitTextUpdate,
      UL = e.commitMount,
      PL = e.commitUpdate,
      jL = e.insertBefore,
      LL = e.insertInContainerBefore,
      HL = e.removeChild,
      FL = e.removeChildFromContainer,
      gT = e.resetTextContent,
      GL = e.hideInstance,
      KL = e.hideTextInstance,
      VL = e.unhideInstance,
      YL = e.unhideTextInstance,
      yT = e.applyViewTransitionName,
      XL = e.restoreViewTransitionName,
      QL = e.cancelViewTransitionName,
      ZL = e.cancelRootViewTransitionName,
      JL = e.restoreRootViewTransitionName;
    e.cloneRootViewTransitionContainer, e.removeRootViewTransitionClone;
    var wh = e.measureInstance,
      kL = e.measureClonedInstance,
      mf = e.wasInstanceInViewport,
      WL = e.hasInstanceChanged,
      $L = e.hasInstanceAffectedParent,
      e5 = e.startViewTransition;
    e.startGestureTransition;
    var t5 = e.stopViewTransition,
      r5 = e.addViewTransitionFinishedListener;
    e.getCurrentGestureOffset;
    var xT = e.createViewTransitionInstance,
      n5 = e.clearContainer,
      a5 = e.createFragmentInstance,
      i5 = e.updateFragmentInstanceFiber,
      bT = e.commitNewChildToFragmentInstance,
      o5 = e.deleteChildFromFragmentInstance,
      u5 = e.cloneInstance,
      ST = e.createContainerChildSet,
      ET = e.appendChildToContainerChildSet,
      s5 = e.finalizeContainerChildren,
      TT = e.replaceContainerChildren,
      qT = e.cloneHiddenInstance,
      _T = e.cloneHiddenTextInstance,
      Mh = e.isSuspenseInstancePending,
      Dh = e.isSuspenseInstanceFallback,
      l5 = e.getSuspenseInstanceFallbackErrorDetails,
      c5 = e.registerSuspenseInstanceRetry,
      f5 = e.canHydrateFormStateMarker,
      p5 = e.isFormStateMarkerMatching,
      AT = e.getNextHydratableSibling,
      d5 = e.getNextHydratableSiblingAfterSingleton,
      m5 = e.getFirstHydratableChild,
      v5 = e.getFirstHydratableChildWithinContainer,
      h5 = e.getFirstHydratableChildWithinActivityInstance,
      g5 = e.getFirstHydratableChildWithinSuspenseInstance,
      y5 = e.getFirstHydratableChildWithinSingleton,
      x5 = e.canHydrateInstance,
      b5 = e.canHydrateTextInstance,
      S5 = e.canHydrateActivityInstance,
      E5 = e.canHydrateSuspenseInstance,
      T5 = e.hydrateInstance,
      q5 = e.hydrateTextInstance,
      _5 = e.hydrateActivityInstance,
      A5 = e.hydrateSuspenseInstance,
      O5 = e.getNextHydratableInstanceAfterActivityInstance,
      C5 = e.getNextHydratableInstanceAfterSuspenseInstance,
      R5 = e.commitHydratedInstance,
      N5 = e.commitHydratedContainer,
      w5 = e.commitHydratedActivityInstance,
      M5 = e.commitHydratedSuspenseInstance,
      D5 = e.finalizeHydratedChildren,
      B5 = e.flushHydrationEvents;
    e.clearActivityBoundary;
    var I5 = e.clearSuspenseBoundary;
    e.clearActivityBoundaryFromContainer;
    var z5 = e.clearSuspenseBoundaryFromContainer,
      U5 = e.hideDehydratedBoundary,
      P5 = e.unhideDehydratedBoundary,
      OT = e.shouldDeleteUnhydratedTailInstances;
    e.diffHydratedPropsForDevWarnings, e.diffHydratedTextForDevWarnings, e.describeHydratableInstanceForDevWarnings;
    var j5 = e.validateHydratableInstance,
      L5 = e.validateHydratableTextInstance,
      Or = e.supportsResources,
      CT = e.isHostHoistableType,
      vf = e.getHoistableRoot,
      RT = e.getResource,
      NT = e.acquireResource,
      wT = e.releaseResource,
      H5 = e.hydrateHoistable,
      Bh = e.mountHoistable,
      Ih = e.unmountHoistable,
      MT = e.createHoistableInstance,
      F5 = e.prepareToCommitHoistables,
      G5 = e.mayResourceSuspendCommit,
      DT = e.preloadResource,
      K5 = e.suspendResource,
      Ye = e.supportsSingletons,
      BT = e.resolveSingletonInstance,
      V5 = e.acquireSingletonInstance,
      IT = e.releaseSingletonInstance,
      zT = e.isHostSingletonType,
      jo = e.isSingletonScope,
      zh = [],
      Lo = -1,
      Ho = {},
      mr = Math.clz32 ? Math.clz32 : O,
      Y5 = Math.log,
      X5 = Math.LN2,
      hf = 256,
      gf = 262144,
      yf = 4194304,
      xf = dr.unstable_scheduleCallback,
      Uh = dr.unstable_cancelCallback,
      Q5 = dr.unstable_shouldYield,
      Z5 = dr.unstable_requestPaint,
      Qt = dr.unstable_now,
      UT = dr.unstable_ImmediatePriority,
      J5 = dr.unstable_UserBlockingPriority,
      Ph = dr.unstable_NormalPriority,
      k5 = dr.unstable_IdlePriority,
      W5 = dr.log,
      $5 = dr.unstable_setDisableYieldValue,
      Ds = null,
      vr = null,
      eH = 0,
      hr = typeof Object.is == "function" ? Object.is : It,
      PT = typeof reportError == "function" ? reportError : function (r) {
        if ((typeof window === "undefined" ? "undefined" : _typeof(window)) == "object" && typeof window.ErrorEvent == "function") {
          var n = new window.ErrorEvent("error", {
            bubbles: !0,
            cancelable: !0,
            message: _typeof(r) == "object" && r !== null && typeof r.message == "string" ? String(r.message) : String(r),
            error: r
          });
          if (!window.dispatchEvent(n)) return;
        } else if ((typeof process === "undefined" ? "undefined" : _typeof(process)) == "object" && typeof process.emit == "function") {
          process.emit("uncaughtException", r);
          return;
        }
        console.error(r);
      },
      tH = Object.prototype.hasOwnProperty,
      jh,
      jT,
      Lh = !1,
      LT = new WeakMap(),
      Fo = [],
      Go = 0,
      bf = null,
      Bs = 0,
      Cr = [],
      Rr = 0,
      Da = null,
      fn = 1,
      pn = "",
      _t = x(null),
      Is = x(null),
      Ba = x(null),
      Sf = x(null),
      vt = null,
      je = null,
      ce = !1,
      Ia = null,
      Nr = !1,
      Hh = Error(o(519)),
      Ef = x(null),
      Mi = null,
      Yn = null,
      rH = (typeof AbortController === "undefined" ? "undefined" : _typeof(AbortController)) < "u" ? AbortController : function () {
        var r = [],
          n = this.signal = {
            aborted: !1,
            addEventListener: function addEventListener(i, u) {
              r.push(u);
            }
          };
        this.abort = function () {
          n.aborted = !0, r.forEach(function (i) {
            return i();
          });
        };
      },
      nH = dr.unstable_scheduleCallback,
      aH = dr.unstable_NormalPriority,
      Xe = {
        $$typeof: Gn,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
      },
      zs = null,
      Ko = null,
      Vo = null,
      Fh = !1,
      Tf = !1,
      Gh = !1,
      Di = 0,
      Us = null,
      Kh = 0,
      Bi = 0,
      Yo = null,
      HT = $.S;
    $.S = function (r, n) {
      if (YT = Qt(), _typeof(n) == "object" && n !== null && typeof n.then == "function" && _j(r, n), zs !== null) for (var i = Ko; i !== null;) KS(i, zs), i = i.next;
      if (i = r.types, i !== null) {
        for (var u = Ko; u !== null;) KS(u, i), u = u.next;
        if (Bi !== 0) {
          u = zs, u === null && (u = zs = []);
          for (var c = 0; c < i.length; c++) {
            var p = i[c];
            u.indexOf(p) === -1 && u.push(p);
          }
        }
      }
      HT !== null && HT(r, n);
    };
    var Ii = x(null),
      Xo = Error(o(460)),
      Vh = Error(o(474)),
      qf = Error(o(542)),
      _f = {
        then: function then() {}
      },
      zi = null,
      Qo = null,
      Ps = 0,
      Ui = rE(!0),
      FT = rE(!1),
      wr = [],
      Zo = 0,
      Yh = 0,
      za = !1,
      Xh = !1,
      Ua = x(null),
      Af = x(0),
      At = x(null),
      Ut = null,
      Ot = x(0),
      Xn = 0,
      se = null,
      we = null,
      nt = null,
      Of = !1,
      Jo = !1,
      Pi = !1,
      Cf = 0,
      js = 0,
      ko = null,
      iH = 0,
      Rf = {
        readContext: St,
        use: Gc,
        useCallback: We,
        useContext: We,
        useEffect: We,
        useImperativeHandle: We,
        useLayoutEffect: We,
        useInsertionEffect: We,
        useMemo: We,
        useReducer: We,
        useRef: We,
        useState: We,
        useDebugValue: We,
        useDeferredValue: We,
        useTransition: We,
        useSyncExternalStore: We,
        useId: We,
        useHostTransitionStatus: We,
        useFormState: We,
        useActionState: We,
        useOptimistic: We,
        useMemoCache: We,
        useCacheRefresh: We,
        useEffectEvent: We
      },
      GT = {
        readContext: St,
        use: Gc,
        useCallback: function useCallback(r, n) {
          return Lt().memoizedState = [r, n === void 0 ? null : n], r;
        },
        useContext: St,
        useEffect: OE,
        useImperativeHandle: function useImperativeHandle(r, n, i) {
          i = i != null ? i.concat([r]) : null, Vc(4194308, 4, wE.bind(null, n, r), i);
        },
        useLayoutEffect: function useLayoutEffect(r, n) {
          return Vc(4194308, 4, r, n);
        },
        useInsertionEffect: function useInsertionEffect(r, n) {
          Vc(4, 2, r, n);
        },
        useMemo: function useMemo(r, n) {
          var i = Lt();
          n = n === void 0 ? null : n;
          var u = r();
          if (Pi) {
            ue(!0);
            try {
              r();
            } finally {
              ue(!1);
            }
          }
          return i.memoizedState = [u, n], u;
        },
        useReducer: function useReducer(r, n, i) {
          var u = Lt();
          if (i !== void 0) {
            var c = i(n);
            if (Pi) {
              ue(!0);
              try {
                i(n);
              } finally {
                ue(!1);
              }
            }
          } else c = n;
          return u.memoizedState = u.baseState = c, r = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: r,
            lastRenderedState: c
          }, u.queue = r, r = r.dispatch = Mj.bind(null, se, r), [u.memoizedState, r];
        },
        useRef: function useRef(r) {
          var n = Lt();
          return r = {
            current: r
          }, n.memoizedState = r;
        },
        useState: function useState(r) {
          r = qv(r);
          var n = r.queue,
            i = LE.bind(null, se, n);
          return n.dispatch = i, [r.memoizedState, i];
        },
        useDebugValue: Ov,
        useDeferredValue: function useDeferredValue(r, n) {
          var i = Lt();
          return Cv(i, r, n);
        },
        useTransition: function useTransition() {
          var r = qv(!1);
          return r = zE.bind(null, se, r.queue, !0, !1), Lt().memoizedState = r, [!1, r];
        },
        useSyncExternalStore: function useSyncExternalStore(r, n, i) {
          var u = se,
            c = Lt();
          if (ce) {
            if (i === void 0) throw Error(o(407));
            i = i();
          } else {
            if (i = n(), De === null) throw Error(o(349));
            (ve & 127) !== 0 || fE(u, n, i);
          }
          c.memoizedState = i;
          var p = {
            value: i,
            getSnapshot: n
          };
          return c.queue = p, OE(dE.bind(null, u, p, r), [r]), u.flags |= 2048, Co(9, {
            destroy: void 0
          }, pE.bind(null, u, p, i, n), null), i;
        },
        useId: function useId() {
          var r = Lt(),
            n = De.identifierPrefix;
          if (ce) {
            var i = pn,
              u = fn;
            i = (u & ~(1 << 32 - mr(u) - 1)).toString(32) + i, n = "_" + n + "R_" + i, i = Cf++, 0 < i && (n += "H" + i.toString(32)), n += "_";
          } else i = iH++, n = "_" + n + "r_" + i.toString(32) + "_";
          return r.memoizedState = n;
        },
        useHostTransitionStatus: Rv,
        useFormState: EE,
        useActionState: EE,
        useOptimistic: function useOptimistic(r) {
          var n = Lt();
          n.memoizedState = n.baseState = r;
          var i = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null
          };
          return n.queue = i, n = Nv.bind(null, se, !0, i), i.dispatch = n, [r, n];
        },
        useMemoCache: Sv,
        useCacheRefresh: function useCacheRefresh() {
          return Lt().memoizedState = wj.bind(null, se);
        },
        useEffectEvent: function useEffectEvent(r) {
          var n = Lt(),
            i = {
              impl: r
            };
          return n.memoizedState = i, function () {
            if ((de & 2) !== 0) throw Error(o(440));
            return i.impl.apply(void 0, arguments);
          };
        }
      },
      KT = {
        readContext: St,
        use: Gc,
        useCallback: DE,
        useContext: St,
        useEffect: Av,
        useImperativeHandle: ME,
        useInsertionEffect: RE,
        useLayoutEffect: NE,
        useMemo: BE,
        useReducer: Kc,
        useRef: AE,
        useState: function useState() {
          return Kc(Ln);
        },
        useDebugValue: Ov,
        useDeferredValue: function useDeferredValue(r, n) {
          var i = tt();
          return IE(i, we.memoizedState, r, n);
        },
        useTransition: function useTransition() {
          var r = Kc(Ln)[0],
            n = tt().memoizedState;
          return [typeof r == "boolean" ? r : bs(r), n];
        },
        useSyncExternalStore: cE,
        useId: PE,
        useHostTransitionStatus: Rv,
        useFormState: TE,
        useActionState: TE,
        useOptimistic: function useOptimistic(r, n) {
          var i = tt();
          return hE(i, we, r, n);
        },
        useMemoCache: Sv,
        useCacheRefresh: jE,
        useEffectEvent: CE
      },
      oH = {
        readContext: St,
        use: Gc,
        useCallback: DE,
        useContext: St,
        useEffect: Av,
        useImperativeHandle: ME,
        useInsertionEffect: RE,
        useLayoutEffect: NE,
        useMemo: BE,
        useReducer: Tv,
        useRef: AE,
        useState: function useState() {
          return Tv(Ln);
        },
        useDebugValue: Ov,
        useDeferredValue: function useDeferredValue(r, n) {
          var i = tt();
          return we === null ? Cv(i, r, n) : IE(i, we.memoizedState, r, n);
        },
        useTransition: function useTransition() {
          var r = Tv(Ln)[0],
            n = tt().memoizedState;
          return [typeof r == "boolean" ? r : bs(r), n];
        },
        useSyncExternalStore: cE,
        useId: PE,
        useHostTransitionStatus: Rv,
        useFormState: _E,
        useActionState: _E,
        useOptimistic: function useOptimistic(r, n) {
          var i = tt();
          return we !== null ? hE(i, we, r, n) : (i.baseState = r, [r, i.queue.dispatch]);
        },
        useMemoCache: Sv,
        useCacheRefresh: jE,
        useEffectEvent: CE
      },
      Qh = {
        enqueueSetState: function enqueueSetState(r, n, i) {
          r = r._reactInternals;
          var u = pr(),
            c = qa(u);
          c.payload = n, i != null && (c.callback = i), n = _a(r, c, u), n !== null && (Xt(n, r, u), hs(n, r, u));
        },
        enqueueReplaceState: function enqueueReplaceState(r, n, i) {
          r = r._reactInternals;
          var u = pr(),
            c = qa(u);
          c.tag = 1, c.payload = n, i != null && (c.callback = i), n = _a(r, c, u), n !== null && (Xt(n, r, u), hs(n, r, u));
        },
        enqueueForceUpdate: function enqueueForceUpdate(r, n) {
          r = r._reactInternals;
          var i = pr(),
            u = qa(i);
          u.tag = 2, n != null && (u.callback = n), n = _a(r, u, i), n !== null && (Xt(n, r, i), hs(n, r, i));
        }
      },
      Zh = Error(o(461)),
      at = !1,
      Jh = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
      },
      Pt = !1,
      Nf = !1,
      gr = null,
      dn = null,
      Zt = 0,
      ht = !1,
      _e = !1,
      mn = !1,
      kh = !1,
      VT = typeof WeakSet == "function" ? WeakSet : Set,
      gt = null,
      vn = !1,
      Ls = !1,
      wf = !1,
      Wh = !1,
      it = null,
      Jt = !1,
      Vr = null,
      ji = 8192,
      uH = {
        getCacheForType: function getCacheForType(r) {
          var n = St(Xe),
            i = n.data.get(r);
          return i === void 0 && (i = r(), n.data.set(r, i)), i;
        },
        cacheSignal: function cacheSignal() {
          return St(Xe).controller.signal;
        }
      },
      Mf = 0,
      Df = 1,
      Bf = 2,
      If = 3,
      zf = 4;
    if (typeof Symbol == "function" && Symbol.for) {
      var Hs = Symbol.for;
      Mf = Hs("selector.component"), Df = Hs("selector.has_pseudo_class"), Bf = Hs("selector.role"), If = Hs("selector.test_id"), zf = Hs("selector.text");
    }
    var sH = typeof WeakMap == "function" ? WeakMap : Map,
      de = 0,
      De = null,
      me = null,
      ve = 0,
      Re = 0,
      yr = null,
      Pa = !1,
      Wo = !1,
      $h = !1,
      Qn = 0,
      $e = 0,
      ja = 0,
      Li = 0,
      Uf = 0,
      xr = 0,
      $o = 0,
      Fs = null,
      kt = null,
      eg = !1,
      Pf = 0,
      YT = 0,
      Gs = 1 / 0,
      jf = null,
      La = null,
      Qe = 0,
      Yr = null,
      Hi = null,
      hn = 0,
      tg = 0,
      rg = null,
      XT = null,
      eu = null,
      tu = null,
      ru = null,
      Ks = 0,
      Lf = null;
    return pe.attemptContinuousHydration = function (r) {
      if (r.tag === 13 || r.tag === 31) {
        var n = Ci(r, 67108864);
        n !== null && Xt(n, r, 67108864), bh(r, 67108864);
      }
    }, pe.attemptHydrationAtCurrentPriority = function (r) {
      if (r.tag === 13 || r.tag === 31) {
        var n = pr();
        n = X(n);
        var i = Ci(r, n);
        i !== null && Xt(i, r, n), bh(r, n);
      }
    }, pe.attemptSynchronousHydration = function (r) {
      switch (r.tag) {
        case 3:
          if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
            var n = C(r.pendingLanes);
            if (n !== 0) {
              for (r.pendingLanes |= 2, r.entangledLanes |= 2; n;) {
                var i = 1 << 31 - mr(n);
                r.entanglements[1] |= i, n &= ~i;
              }
              an(r), (de & 6) === 0 && (Gs = Qt() + 500, Oo(0, !1));
            }
          }
          break;
        case 31:
        case 13:
          n = Ci(r, 2), n !== null && Xt(n, r, 2), G1(), bh(r, 2);
      }
    }, pe.batchedUpdates = function (r, n) {
      return r(n);
    }, pe.createComponentSelector = function (r) {
      return {
        $$typeof: Mf,
        value: r
      };
    }, pe.createContainer = function (r, n, i, u, c, p, h, E, N, I) {
      return nT(r, n, !1, null, i, u, p, null, h, E, N, I);
    }, pe.createHasPseudoClassSelector = function (r) {
      return {
        $$typeof: Df,
        value: r
      };
    }, pe.createHydrationContainer = function (r, n, i, u, c, p, h, E, N, I, P, K, Y, fe) {
      return r = nT(i, u, !0, r, c, p, E, fe, N, I, P, K), r.context = aT(null), i = r.current, u = pr(), u = X(u), c = qa(u), c.callback = n !== null && n !== void 0 ? n : null, _a(i, c, u), n = u, r.current.lanes = n, V(r, n), an(r), r;
    }, pe.createPortal = function (r, n, i) {
      var u = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: zo,
        key: u == null ? null : u === fT ? fT : "" + u,
        children: r,
        containerInfo: n,
        implementation: i
      };
    }, pe.createRoleSelector = function (r) {
      return {
        $$typeof: Bf,
        value: r
      };
    }, pe.createTestNameSelector = function (r) {
      return {
        $$typeof: If,
        value: r
      };
    }, pe.createTextSelector = function (r) {
      return {
        $$typeof: zf,
        value: r
      };
    }, pe.defaultOnCaughtError = function (r) {
      console.error(r);
    }, pe.defaultOnRecoverableError = function (r) {
      PT(r);
    }, pe.defaultOnUncaughtError = function (r) {
      PT(r);
    }, pe.deferredUpdates = function (r) {
      var n = $.T,
        i = Kn();
      try {
        return mt(32), $.T = null, r();
      } finally {
        mt(i), $.T = n;
      }
    }, pe.discreteUpdates = function (r, n, i, u, c) {
      var p = $.T,
        h = Kn();
      try {
        return mt(2), $.T = null, r(n, i, u, c);
      } finally {
        mt(h), $.T = p, de === 0 && (Gs = Qt() + 500);
      }
    }, pe.findAllNodes = lh, pe.findBoundingRects = function (r, n) {
      if (!ws) throw Error(o(363));
      n = lh(r, n), r = [];
      for (var i = 0; i < n.length; i++) r.push(RL(n[i]));
      for (n = r.length - 1; 0 < n; n--) {
        i = r[n];
        for (var u = i.x, c = u + i.width, p = i.y, h = p + i.height, E = n - 1; 0 <= E; E--) if (n !== E) {
          var N = r[E],
            I = N.x,
            P = I + N.width,
            K = N.y,
            Y = K + N.height;
          if (u >= I && p >= K && c <= P && h <= Y) {
            r.splice(n, 1);
            break;
          } else if (u !== I || i.width !== N.width || Y < p || K > h) {
            if (!(p !== K || i.height !== N.height || P < u || I > c)) {
              I > u && (N.width += I - u, N.x = u), P < c && (N.width = c - I), r.splice(n, 1);
              break;
            }
          } else {
            K > p && (N.height += K - p, N.y = p), Y < h && (N.height = h - K), r.splice(n, 1);
            break;
          }
        }
      }
      return r;
    }, pe.findHostInstance = iT, pe.findHostInstanceWithNoPortals = function (r) {
      return r = f(r), r = r !== null ? m(r) : null, r === null ? null : Ns(r.stateNode);
    }, pe.findHostInstanceWithWarning = function (r) {
      return iT(r);
    }, pe.flushPassiveEffects = Rs, pe.flushSyncFromReconciler = function (r) {
      var n = de;
      de |= 1;
      var i = $.T,
        u = Kn();
      try {
        if (mt(2), $.T = null, r) return r();
      } finally {
        mt(u), $.T = i, de = n, (de & 6) === 0 && Oo(0, !1);
      }
    }, pe.flushSyncWork = G1, pe.focusWithin = function (r, n) {
      if (!ws) throw Error(o(363));
      for (r = oh(r), n = j1(r, n), n = Array.from(n), r = 0; r < n.length;) {
        var i = n[r++],
          u = i.tag;
        if (!Ms(i)) {
          if ((u === 5 || u === 26 || u === 27) && ML(i.stateNode)) return !0;
          for (i = i.child; i !== null;) n.push(i), i = i.sibling;
        }
      }
      return !1;
    }, pe.getFindAllNodesFailureDescription = function (r, n) {
      if (!ws) throw Error(o(363));
      var i = 0,
        u = [];
      r = [oh(r), 0];
      for (var c = 0; c < r.length;) {
        var p = r[c++],
          h = p.tag,
          E = r[c++],
          N = n[E];
        if ((h !== 5 && h !== 26 && h !== 27 || !Ms(p)) && (uh(p, N) && (u.push(sh(N)), E++, E > i && (i = E)), E < n.length)) for (p = p.child; p !== null;) r.push(p, E), p = p.sibling;
      }
      if (i < n.length) {
        for (r = []; i < n.length; i++) r.push(sh(n[i]));
        return "findAllNodes was able to match part of the selector:\n  " + (u.join(" > ") + "\n\nNo matching component was found for:\n  ") + r.join(" > ");
      }
      return null;
    }, pe.getPublicRootInstance = function (r) {
      if (r = r.current, !r.child) return null;
      switch (r.child.tag) {
        case 27:
        case 5:
          return Ns(r.child.stateNode);
        default:
          return r.child.stateNode;
      }
    }, pe.injectIntoDevTools = function () {
      var r = {
        bundleType: 0,
        version: oL,
        rendererPackageName: uL,
        currentDispatcherRef: $,
        reconcilerVersion: "19.3.0"
      };
      if (pT !== null && (r.rendererConfig = pT), (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" ? "undefined" : _typeof(__REACT_DEVTOOLS_GLOBAL_HOOK__)) > "u") r = !1;else {
        var n = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (n.isDisabled || !n.supportsFiber) r = !0;else {
          try {
            Ds = n.inject(r), vr = n;
          } catch (_unused68) {}
          r = !!n.checkDCE;
        }
      }
      return r;
    }, pe.isAlreadyRendering = function () {
      return (de & 6) !== 0;
    }, pe.observeVisibleRects = function (r, n, i, u) {
      if (!ws) throw Error(o(363));
      r = lh(r, n);
      var c = DL(r, i, u).disconnect;
      return {
        disconnect: function disconnect() {
          c();
        }
      };
    }, pe.shouldError = function () {
      return null;
    }, pe.shouldSuspend = function () {
      return !1;
    }, pe.startHostTransition = function (r, n, i, u) {
      if (r.tag !== 5) throw Error(o(476));
      var c = UE(r).queue;
      zE(r, c, n, Po, i === null ? a : function () {
        var p = UE(r);
        return p.next === null && (p = r.alternate.memoizedState), Ss(r, p.next.queue, {}, pr()), i(u);
      });
    }, pe.updateContainer = function (r, n, i, u) {
      var c = n.current,
        p = pr();
      return oT(c, p, r, n, i, u), p;
    }, pe.updateContainerSync = function (r, n, i, u) {
      return oT(n.current, 2, r, n, i, u), 2;
    }, pe;
  };
  Oc.exports.default = Oc.exports;
  Object.defineProperty(Oc.exports, "__esModule", {
    value: !0
  });
});
var uj = v(function (YDe, oj) {
  "use strict";

  oj.exports = ij();
});
var sj = v(function (Si) {
  "use strict";

  Si.ConcurrentRoot = 1;
  Si.ContinuousEventPriority = 8;
  Si.DefaultEventPriority = 32;
  Si.DiscreteEventPriority = 2;
  Si.IdleEventPriority = 268435456;
  Si.LegacyRoot = 0;
  Si.NoEventPriority = 0;
});
var cj = v(function (QDe, lj) {
  "use strict";

  lj.exports = sj();
});
function hH(e, t) {
  return e.__proto__ = t, e;
}
function gH(e, t) {
  for (var a in t) Object.prototype.hasOwnProperty.call(e, a) || (e[a] = t[a]);
  return e;
}
typeof Object.setPrototypeOf != "function" && (Object.setPrototypeOf = {
  __proto__: []
} instanceof Array ? hH : gH);
var H2e = W(h_()),
  F2e = W(I_()),
  G2e = W(H_()),
  K2e = W(X_()),
  V2e = W(eA()),
  Y2e = W($O()),
  X2e = W(aC()),
  Q2e = W(pC()),
  Z2e = W(uR()),
  J2e = W(pR()),
  k2e = W(yR()),
  W2e = W(TR()),
  $2e = W(AN()),
  e_e = W(zN()),
  t_e = W(KN()),
  r_e = W(ew()),
  n_e = W(ow()),
  a_e = W(fw()),
  i_e = W(bw()),
  o_e = W(qw()),
  u_e = W(Cw()),
  s_e = W(HD()),
  l_e = W(b3()),
  c_e = W(O3()),
  f_e = W(z3()),
  p_e = W(O8()),
  d_e = W(gI()),
  m_e = W(AI()),
  v_e = W(e6()),
  h_e = W(o6()),
  D6 = W(f6());
function Hce(e) {
  var t = e.codePointAt(0);
  if (t < 128) return [t];
  if (t < 2048) {
    var a = 192 | t >> 6,
      o = 128 | t & 63;
    return [a, o];
  }
  if (t < 65536) {
    var _a3 = 224 | t >> 12,
      _o2 = 128 | t >> 6 & 63,
      s = 128 | t & 63;
    return [_a3, _o2, s];
  }
  if (t <= 1114111) {
    var _a4 = 240 | t >> 18,
      _o3 = 128 | t >> 12 & 63,
      _s2 = 128 | t >> 6 & 63,
      l = 128 | t & 63;
    return [_a4, _o3, _s2, l];
  }
  return [];
}
var Yd = /*#__PURE__*/function () {
  function Yd() {
    _classCallCheck(this, Yd);
  }
  return _createClass(Yd, [{
    key: "encode",
    value: function encode(t) {
      var a = [];
      var _iterator2 = _createForOfIteratorHelper(t),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var o = _step2.value;
          a.push.apply(a, _toConsumableArray(Hce(o)));
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return new Uint8Array(a);
    }
  }]);
}();
function $r() {
  var e = typeof URIError != "function" ? Error : URIError;
  throw new e("Invalid UTF-8 sequence");
}
function Xd(e) {
  var t = [];
  for (var a = 0; a < e.length;) if (e[a] < 128) t.push(String.fromCharCode(e[a])), a++;else if (e[a] > 191 && e[a] < 224) t.push(String.fromCharCode((e[a] & 31) << 6 | e[a + 1] & 63)), a += 2;else if (e[a] > 223 && e[a] < 240) t.push(String.fromCharCode((e[a] & 15) << 12 | (e[a + 1] & 63) << 6 | e[a + 2] & 63)), a += 3;else {
    var o = (e[a] & 7) << 18 | (e[a + 1] & 63) << 12 | (e[a + 2] & 63) << 6 | e[a + 3] & 63;
    t.push(String.fromCodePoint(o)), a += 4;
  }
  return t.join("");
}
function Fce(e) {
  var t = [],
    a = e.length,
    o = 0;
  for (; o < a;) {
    var s = e[o];
    if (s < 128) t.push(String.fromCharCode(s)), o++;else if (s >> 5 === 6) {
      o + 2 > a && $r();
      var l = e[o + 1];
      l >> 6 !== 2 && $r(), t.push(Xd([s, l])), o += 2;
    } else if (s >> 4 === 14) {
      o + 3 > a && $r();
      var _l2 = e[o + 1];
      _l2 >> 6 !== 2 && $r();
      var f = e[o + 2];
      f >> 6 !== 2 && $r(), t.push(Xd([s, _l2, f])), o += 3;
    } else if (s >> 3 === 30) {
      o + 4 > a && $r();
      var _l3 = e[o + 1];
      _l3 >> 6 !== 2 && $r();
      var _f3 = e[o + 2];
      _f3 >> 6 !== 2 && $r();
      var d = e[o + 3];
      d >> 6 !== 2 && $r(), t.push(Xd([s, _l3, _f3, d])), o += 4;
    } else $r();
  }
  return t.join("");
}
var Qd = /*#__PURE__*/function () {
  function Qd() {
    _classCallCheck(this, Qd);
  }
  return _createClass(Qd, [{
    key: "decode",
    value: function decode(t) {
      return Fce(t);
    }
  }]);
}();
var Zd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.!~*'()";
function Nt() {
  var e = typeof URIError != "function" ? Error : URIError;
  throw new e("URI malformed");
}
function Gce(e) {
  return Number.parseInt(e, 16);
}
function nc(e) {
  var t = [];
  for (var a = 0; a < e.length;) if (e[a] < 128) t.push(String.fromCharCode(e[a])), a++;else if (e[a] > 191 && e[a] < 224) t.push(String.fromCharCode((e[a] & 31) << 6 | e[a + 1] & 63)), a += 2;else if (e[a] > 223 && e[a] < 240) t.push(String.fromCharCode((e[a] & 15) << 12 | (e[a + 1] & 63) << 6 | e[a + 2] & 63)), a += 3;else {
    var o = (e[a] & 7) << 18 | (e[a + 1] & 63) << 12 | (e[a + 2] & 63) << 6 | e[a + 3] & 63;
    t.push(String.fromCodePoint(o)), a += 4;
  }
  return t.join("");
}
function si(e, t) {
  t + 2 > e.length && Nt();
  var a = e.slice(t, t + 2);
  return /^[0-9A-Fa-f]{2}$/.test(a) || Nt(), Gce(a);
}
function p6(e) {
  var t = [],
    a = e.length,
    o = 0;
  for (; o < a;) {
    var s = e[o];
    if (Zd.includes(s)) t.push(s), o++;else if (s === "%") {
      var l = si(e, o + 1);
      if (l < 128) t.push(nc([l])), o += 3;else if (l >> 5 === 6) {
        (o + 6 > a || e[o + 3] !== "%") && Nt();
        var f = si(e, o + 4);
        f >> 6 !== 2 && Nt(), t.push(nc([l, f])), o += 6;
      } else if (l >> 4 === 14) {
        (o + 9 > a || e[o + 3] !== "%" || e[o + 6] !== "%") && Nt();
        var _f4 = si(e, o + 4);
        _f4 >> 6 !== 2 && Nt();
        var d = si(e, o + 7);
        d >> 6 !== 2 && Nt(), t.push(nc([l, _f4, d])), o += 9;
      } else if (l >> 3 === 30) {
        (o + 12 > a || e[o + 3] !== "%" || e[o + 6] !== "%" || e[o + 9] !== "%") && Nt();
        var _f5 = si(e, o + 4);
        _f5 >> 6 !== 2 && Nt();
        var _d2 = si(e, o + 7);
        _d2 >> 6 !== 2 && Nt();
        var m = si(e, o + 10);
        m >> 6 !== 2 && Nt(), t.push(nc([l, _f5, _d2, m])), o += 12;
      } else Nt();
    } else Nt();
  }
  return t.join("");
}
function Kce(e) {
  var t = e.codePointAt(0);
  if (t >= 55296 && t <= 57343 && Nt(), t < 128) return [t];
  if (t < 2048) {
    var a = 192 | t >> 6,
      o = 128 | t & 63;
    return [a, o];
  }
  if (t < 65536) {
    var _a5 = 224 | t >> 12,
      _o4 = 128 | t >> 6 & 63,
      s = 128 | t & 63;
    return [_a5, _o4, s];
  }
  if (t <= 1114111) {
    var _a6 = 240 | t >> 18,
      _o5 = 128 | t >> 12 & 63,
      _s3 = 128 | t >> 6 & 63,
      l = 128 | t & 63;
    return [_a6, _o5, _s3, l];
  }
  Nt();
}
function d6(e) {
  var t = [];
  var _iterator3 = _createForOfIteratorHelper(e),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var a = _step3.value;
      if (Zd.indexOf(a) !== -1) t.push(a);else {
        var o = Kce(a).map(function (s) {
          return "%".concat(s.toString(16).padStart(2, "0").toUpperCase());
        }).join("");
        t.push(o);
      }
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return t.join("");
}
var et = W(x6());
var kd = /*#__PURE__*/function () {
    function kd() {
      _classCallCheck(this, kd);
      _defineProperty(this, "_otherPort", void 0);
      _defineProperty(this, "onmessage", null);
      _defineProperty(this, "_closed", !1);
      this._otherPort = null, this.onmessage = null;
    }
    return _createClass(kd, [{
      key: "connect",
      value: function connect(t) {
        this._otherPort = t;
      }
    }, {
      key: "postMessage",
      value: function postMessage(t) {
        var _this2 = this;
        if (this._closed) throw new Error("Cannot post message through a closed port");
        if (!this._otherPort) throw new Error("Port is not connected");
        setTimeout(function () {
          var _this2$_otherPort;
          ((_this2$_otherPort = _this2._otherPort) === null || _this2$_otherPort === void 0 ? void 0 : _this2$_otherPort.onmessage) && !_this2._otherPort._closed && _this2._otherPort.onmessage(t);
        }, 0);
      }
    }, {
      key: "close",
      value: function close() {
        this._closed = !0, this._otherPort = null;
      }
    }]);
  }(),
  Wd = /*#__PURE__*/_createClass(function Wd() {
    _classCallCheck(this, Wd);
    _defineProperty(this, "port1", void 0);
    _defineProperty(this, "port2", void 0);
    var t = new kd(),
      a = new kd();
    t.connect(a), a.connect(t), this.port1 = t, this.port2 = a;
  });
var Vt;
function Mb() {
  return Vt || (Vt = Function("return this")(), Vt);
}
Vt = Mb();
for (var _i2 = 0, _arr = ["globalThis", "global", "self"]; _i2 < _arr.length; _i2++) {
  var e = _arr[_i2];
  _typeof(Vt[e]) != "object" && (Vt[e] = Vt);
}
var mfe = (_Vt$console = Vt.console) === null || _Vt$console === void 0 ? void 0 : _Vt$console.log;
typeof mfe != "function" && (Vt.console = {
  log: Vt.print,
  error: Vt.print,
  info: Vt.print,
  debug: Vt.print,
  warn: Vt.print
});
function $d(e) {
  var t = Mb();
  for (var _i3 = 0, _Object$keys = Object.keys(e); _i3 < _Object$keys.length; _i3++) {
    var a = _Object$keys[_i3];
    t[a] || (t[a] = e[a]);
  }
}
var B6 = W(M6());
$d({
  TextEncoder: Yd,
  TextDecoder: Qd,
  Symbol: D6.default,
  encodeURIComponent: d6,
  decodeURIComponent: p6,
  ArrayBuffer: et.ArrayBuffer,
  DataView: et.DataView,
  Float32Array: et.Float32Array,
  Float64Array: et.Float64Array,
  Int8Array: et.Int8Array,
  Int16Array: et.Int16Array,
  Int32Array: et.Int32Array,
  Uint8Array: et.Uint8Array,
  Uint8ClampedArray: et.Uint8ClampedArray,
  Uint16Array: et.Uint16Array,
  Uint32Array: et.Uint32Array,
  MessageChannel: Wd,
  URL: B6.default
});
var rz = W(tz());
$d({
  Buffer: rz.Buffer,
  performance: {
    now: function now() {
      return Date.now();
    }
  }
});
var gz = W(wt()),
  yz = W(wt()),
  On = (0, yz.forwardRef)(function (e, t) {
    return e.display !== "none" && gz.default.createElement("mpv-box", _objectSpread({
      ref: t
    }, e));
  });
var xz = ["!", "@", "$", "%", "^", "&", "*", "(", ")", "-", "_", "=", "+", "[", "]", "{", "}", "\\", "|", ";", ":", '"', ",", ".", "<", ">", "/", "?", "`", "~"],
  bz = ["ESC", "ENTER", "BS", "SPACE"],
  Sz = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
  Ez = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
function Tz() {
  var _mp;
  for (var _len = arguments.length, e = new Array(_len), _key = 0; _key < _len; _key++) {
    e[_key] = arguments[_key];
  }
  return (_mp = mp).commandv.apply(_mp, ["quit"].concat(e));
}
function ic() {
  for (var _len2 = arguments.length, e = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
    e[_key2] = arguments[_key2];
  }
  return mp.command_native(["expand-path"].concat(e));
}
function im() {
  for (var _len3 = arguments.length, e = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
    e[_key3] = arguments[_key3];
  }
  return mp.command_native(["normalize-path"].concat(e));
}
function $b() {
  var _mp2;
  for (var _len4 = arguments.length, e = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
    e[_key4] = arguments[_key4];
  }
  return (_mp2 = mp).commandv.apply(_mp2, ["sub-add"].concat(e));
}
function oc() {
  var _mp3;
  for (var _len5 = arguments.length, e = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
    e[_key5] = arguments[_key5];
  }
  return (_mp3 = mp).commandv.apply(_mp3, ["sub-remove"].concat(e));
}
function qz() {
  var _mp4;
  for (var _len6 = arguments.length, e = new Array(_len6), _key6 = 0; _key6 < _len6; _key6++) {
    e[_key6] = arguments[_key6];
  }
  return (_mp4 = mp).commandv.apply(_mp4, ["overlay-add"].concat(e));
}
function _z() {
  var _mp5;
  for (var _len7 = arguments.length, e = new Array(_len7), _key7 = 0; _key7 < _len7; _key7++) {
    e[_key7] = arguments[_key7];
  }
  return (_mp5 = mp).commandv.apply(_mp5, ["overlay-remove"].concat(e));
}
function Ir(e) {
  return e.replaceAll("\\\\", "//").replaceAll("\\", "/");
}
function eS(e) {
  var _Ir$split$at;
  return (_Ir$split$at = Ir(e).split("/").at(-1)) === null || _Ir$split$at === void 0 ? void 0 : _Ir$split$at.split("?").at(0);
}
var Az = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  PATCH: "PATCH",
  DELETE: "DELETE",
  HEAD: "HEAD",
  OPTIONS: "OPTIONS"
};
var Spe = (typeof global === "undefined" ? "undefined" : _typeof(global)) == "object" && global && global.Object === Object && global,
  om = Spe;
var Epe = (typeof self === "undefined" ? "undefined" : _typeof(self)) == "object" && self && self.Object === Object && self,
  Tpe = om || Epe || Function("return this")(),
  xt = Tpe;
var qpe = xt.Symbol,
  ua = qpe;
var Oz = Object.prototype,
  _pe = Oz.hasOwnProperty,
  Ape = Oz.toString,
  uc = ua ? ua.toStringTag : void 0;
function Ope(e) {
  var t = _pe.call(e, uc),
    a = e[uc];
  try {
    e[uc] = void 0;
    var o = !0;
  } catch (_unused69) {}
  var s = Ape.call(e);
  return o && (t ? e[uc] = a : delete e[uc]), s;
}
var Cz = Ope;
var Cpe = Object.prototype,
  Rpe = Cpe.toString;
function Npe(e) {
  return Rpe.call(e);
}
var Rz = Npe;
var wpe = "[object Null]",
  Mpe = "[object Undefined]",
  Nz = ua ? ua.toStringTag : void 0;
function Dpe(e) {
  return e == null ? e === void 0 ? Mpe : wpe : Nz && Nz in Object(e) ? Cz(e) : Rz(e);
}
var sa = Dpe;
function Bpe(e) {
  return e != null && _typeof(e) == "object";
}
var la = Bpe;
var Ipe = Array.isArray,
  so = Ipe;
function zpe(e) {
  var t = _typeof(e);
  return e != null && (t == "object" || t == "function");
}
var um = zpe;
var Upe = "[object AsyncFunction]",
  Ppe = "[object Function]",
  jpe = "[object GeneratorFunction]",
  Lpe = "[object Proxy]";
function Hpe(e) {
  if (!um(e)) return !1;
  var t = sa(e);
  return t == Ppe || t == jpe || t == Upe || t == Lpe;
}
var sm = Hpe;
var Fpe = xt["__core-js_shared__"],
  lm = Fpe;
var wz = function () {
  var e = /[^.]+$/.exec(lm && lm.keys && lm.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
}();
function Gpe(e) {
  return !!wz && wz in e;
}
var Mz = Gpe;
var Kpe = Function.prototype,
  Vpe = Kpe.toString;
function Ype(e) {
  if (e != null) {
    try {
      return Vpe.call(e);
    } catch (_unused70) {}
    try {
      return e + "";
    } catch (_unused71) {}
  }
  return "";
}
var ca = Ype;
var Xpe = /[\\^$.*+?()[\]{}|]/g,
  Qpe = /^\[object .+?Constructor\]$/,
  Zpe = Function.prototype,
  Jpe = Object.prototype,
  kpe = Zpe.toString,
  Wpe = Jpe.hasOwnProperty,
  $pe = RegExp("^" + kpe.call(Wpe).replace(Xpe, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function ede(e) {
  if (!um(e) || Mz(e)) return !1;
  var t = sm(e) ? $pe : Qpe;
  return t.test(ca(e));
}
var Dz = ede;
function tde(e, t) {
  return e === null || e === void 0 ? void 0 : e[t];
}
var Bz = tde;
function rde(e, t) {
  var a = Bz(e, t);
  return Dz(a) ? a : void 0;
}
var zr = rde;
var nde = zr(xt, "WeakMap"),
  cm = nde;
var ade = 9007199254740991,
  ide = /^(?:0|[1-9]\d*)$/;
function ode(e, t) {
  var a = _typeof(e);
  return t = t !== null && t !== void 0 ? t : ade, !!t && (a == "number" || a != "symbol" && ide.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var Iz = ode;
function ude(e, t) {
  return e === t || e !== e && t !== t;
}
var fm = ude;
var sde = 9007199254740991;
function lde(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= sde;
}
var pm = lde;
function cde(e) {
  return e != null && pm(e.length) && !sm(e);
}
var zz = cde;
var fde = Object.prototype;
function pde(e) {
  var t = e && e.constructor,
    a = typeof t == "function" && t.prototype || fde;
  return e === a;
}
var Uz = pde;
function dde(e, t) {
  for (var a = -1, o = Array(e); ++a < e;) o[a] = t(a);
  return o;
}
var Pz = dde;
var mde = "[object Arguments]";
function vde(e) {
  return la(e) && sa(e) == mde;
}
var tS = vde;
var jz = Object.prototype,
  hde = jz.hasOwnProperty,
  gde = jz.propertyIsEnumerable,
  yde = tS(function () {
    return arguments;
  }()) ? tS : function (e) {
    return la(e) && hde.call(e, "callee") && !gde.call(e, "callee");
  },
  Lz = yde;
function xde() {
  return !1;
}
var Hz = xde;
var Kz = (typeof exports === "undefined" ? "undefined" : _typeof(exports)) == "object" && exports && !exports.nodeType && exports,
  Fz = Kz && (typeof module === "undefined" ? "undefined" : _typeof(module)) == "object" && module && !module.nodeType && module,
  bde = Fz && Fz.exports === Kz,
  Gz = bde ? xt.Buffer : void 0,
  Sde = Gz ? Gz.isBuffer : void 0,
  Ede = Sde || Hz,
  sc = Ede;
var Tde = "[object Arguments]",
  qde = "[object Array]",
  _de = "[object Boolean]",
  Ade = "[object Date]",
  Ode = "[object Error]",
  Cde = "[object Function]",
  Rde = "[object Map]",
  Nde = "[object Number]",
  wde = "[object Object]",
  Mde = "[object RegExp]",
  Dde = "[object Set]",
  Bde = "[object String]",
  Ide = "[object WeakMap]",
  zde = "[object ArrayBuffer]",
  Ude = "[object DataView]",
  Pde = "[object Float32Array]",
  jde = "[object Float64Array]",
  Lde = "[object Int8Array]",
  Hde = "[object Int16Array]",
  Fde = "[object Int32Array]",
  Gde = "[object Uint8Array]",
  Kde = "[object Uint8ClampedArray]",
  Vde = "[object Uint16Array]",
  Yde = "[object Uint32Array]",
  Pe = {};
Pe[Pde] = Pe[jde] = Pe[Lde] = Pe[Hde] = Pe[Fde] = Pe[Gde] = Pe[Kde] = Pe[Vde] = Pe[Yde] = !0;
Pe[Tde] = Pe[qde] = Pe[zde] = Pe[_de] = Pe[Ude] = Pe[Ade] = Pe[Ode] = Pe[Cde] = Pe[Rde] = Pe[Nde] = Pe[wde] = Pe[Mde] = Pe[Dde] = Pe[Bde] = Pe[Ide] = !1;
function Xde(e) {
  return la(e) && pm(e.length) && !!Pe[sa(e)];
}
var Vz = Xde;
function Qde(e) {
  return function (t) {
    return e(t);
  };
}
var Yz = Qde;
var Xz = (typeof exports === "undefined" ? "undefined" : _typeof(exports)) == "object" && exports && !exports.nodeType && exports,
  lc = Xz && (typeof module === "undefined" ? "undefined" : _typeof(module)) == "object" && module && !module.nodeType && module,
  Zde = lc && lc.exports === Xz,
  rS = Zde && om.process,
  Jde = function () {
    try {
      var e = lc && lc.require && lc.require("util").types;
      return e || rS && rS.binding && rS.binding("util");
    } catch (_unused72) {}
  }(),
  nS = Jde;
var Qz = nS && nS.isTypedArray,
  kde = Qz ? Yz(Qz) : Vz,
  dm = kde;
var Wde = Object.prototype,
  $de = Wde.hasOwnProperty;
function eme(e, t) {
  var a = so(e),
    o = !a && Lz(e),
    s = !a && !o && sc(e),
    l = !a && !o && !s && dm(e),
    f = a || o || s || l,
    d = f ? Pz(e.length, String) : [],
    m = d.length;
  for (var g in e) (t || $de.call(e, g)) && !(f && (g == "length" || s && (g == "offset" || g == "parent") || l && (g == "buffer" || g == "byteLength" || g == "byteOffset") || Iz(g, m))) && d.push(g);
  return d;
}
var Zz = eme;
function tme(e, t) {
  return function (a) {
    return e(t(a));
  };
}
var Jz = tme;
var rme = Jz(Object.keys, Object),
  kz = rme;
var nme = Object.prototype,
  ame = nme.hasOwnProperty;
function ime(e) {
  if (!Uz(e)) return kz(e);
  var t = [];
  for (var a in Object(e)) ame.call(e, a) && a != "constructor" && t.push(a);
  return t;
}
var Wz = ime;
function ome(e) {
  return zz(e) ? Zz(e) : Wz(e);
}
var $z = ome;
var ume = zr(Object, "create"),
  fa = ume;
function sme() {
  this.__data__ = fa ? fa(null) : {}, this.size = 0;
}
var eU = sme;
function lme(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}
var tU = lme;
var cme = "__lodash_hash_undefined__",
  fme = Object.prototype,
  pme = fme.hasOwnProperty;
function dme(e) {
  var t = this.__data__;
  if (fa) {
    var a = t[e];
    return a === cme ? void 0 : a;
  }
  return pme.call(t, e) ? t[e] : void 0;
}
var rU = dme;
var mme = Object.prototype,
  vme = mme.hasOwnProperty;
function hme(e) {
  var t = this.__data__;
  return fa ? t[e] !== void 0 : vme.call(t, e);
}
var nU = hme;
var gme = "__lodash_hash_undefined__";
function yme(e, t) {
  var a = this.__data__;
  return this.size += this.has(e) ? 0 : 1, a[e] = fa && t === void 0 ? gme : t, this;
}
var aU = yme;
function Xu(e) {
  var t = -1,
    a = e == null ? 0 : e.length;
  for (this.clear(); ++t < a;) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
Xu.prototype.clear = eU;
Xu.prototype.delete = tU;
Xu.prototype.get = rU;
Xu.prototype.has = nU;
Xu.prototype.set = aU;
var aS = Xu;
function xme() {
  this.__data__ = [], this.size = 0;
}
var iU = xme;
function bme(e, t) {
  for (var a = e.length; a--;) if (fm(e[a][0], t)) return a;
  return -1;
}
var ci = bme;
var Sme = Array.prototype,
  Eme = Sme.splice;
function Tme(e) {
  var t = this.__data__,
    a = ci(t, e);
  if (a < 0) return !1;
  var o = t.length - 1;
  return a == o ? t.pop() : Eme.call(t, a, 1), --this.size, !0;
}
var oU = Tme;
function qme(e) {
  var t = this.__data__,
    a = ci(t, e);
  return a < 0 ? void 0 : t[a][1];
}
var uU = qme;
function _me(e) {
  return ci(this.__data__, e) > -1;
}
var sU = _me;
function Ame(e, t) {
  var a = this.__data__,
    o = ci(a, e);
  return o < 0 ? (++this.size, a.push([e, t])) : a[o][1] = t, this;
}
var lU = Ame;
function Qu(e) {
  var t = -1,
    a = e == null ? 0 : e.length;
  for (this.clear(); ++t < a;) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
Qu.prototype.clear = iU;
Qu.prototype.delete = oU;
Qu.prototype.get = uU;
Qu.prototype.has = sU;
Qu.prototype.set = lU;
var fi = Qu;
var Ome = zr(xt, "Map"),
  pi = Ome;
function Cme() {
  this.size = 0, this.__data__ = {
    hash: new aS(),
    map: new (pi || fi)(),
    string: new aS()
  };
}
var cU = Cme;
function Rme(e) {
  var t = _typeof(e);
  return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
var fU = Rme;
function Nme(e, t) {
  var a = e.__data__;
  return fU(t) ? a[typeof t == "string" ? "string" : "hash"] : a.map;
}
var di = Nme;
function wme(e) {
  var t = di(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}
var pU = wme;
function Mme(e) {
  return di(this, e).get(e);
}
var dU = Mme;
function Dme(e) {
  return di(this, e).has(e);
}
var mU = Dme;
function Bme(e, t) {
  var a = di(this, e),
    o = a.size;
  return a.set(e, t), this.size += a.size == o ? 0 : 1, this;
}
var vU = Bme;
function Zu(e) {
  var t = -1,
    a = e == null ? 0 : e.length;
  for (this.clear(); ++t < a;) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
Zu.prototype.clear = cU;
Zu.prototype.delete = pU;
Zu.prototype.get = dU;
Zu.prototype.has = mU;
Zu.prototype.set = vU;
var mm = Zu;
function Ime(e, t) {
  for (var a = -1, o = t.length, s = e.length; ++a < o;) e[s + a] = t[a];
  return e;
}
var hU = Ime;
function zme() {
  this.__data__ = new fi(), this.size = 0;
}
var gU = zme;
function Ume(e) {
  var t = this.__data__,
    a = t.delete(e);
  return this.size = t.size, a;
}
var yU = Ume;
function Pme(e) {
  return this.__data__.get(e);
}
var xU = Pme;
function jme(e) {
  return this.__data__.has(e);
}
var bU = jme;
var Lme = 200;
function Hme(e, t) {
  var a = this.__data__;
  if (a instanceof fi) {
    var o = a.__data__;
    if (!pi || o.length < Lme - 1) return o.push([e, t]), this.size = ++a.size, this;
    a = this.__data__ = new mm(o);
  }
  return a.set(e, t), this.size = a.size, this;
}
var SU = Hme;
function Ju(e) {
  var t = this.__data__ = new fi(e);
  this.size = t.size;
}
Ju.prototype.clear = gU;
Ju.prototype.delete = yU;
Ju.prototype.get = xU;
Ju.prototype.has = bU;
Ju.prototype.set = SU;
var vm = Ju;
function Fme(e, t) {
  for (var a = -1, o = e == null ? 0 : e.length, s = 0, l = []; ++a < o;) {
    var f = e[a];
    t(f, a, e) && (l[s++] = f);
  }
  return l;
}
var EU = Fme;
function Gme() {
  return [];
}
var TU = Gme;
var Kme = Object.prototype,
  Vme = Kme.propertyIsEnumerable,
  qU = Object.getOwnPropertySymbols,
  Yme = qU ? function (e) {
    return e == null ? [] : (e = Object(e), EU(qU(e), function (t) {
      return Vme.call(e, t);
    }));
  } : TU,
  _U = Yme;
function Xme(e, t, a) {
  var o = t(e);
  return so(e) ? o : hU(o, a(e));
}
var AU = Xme;
function Qme(e) {
  return AU(e, $z, _U);
}
var iS = Qme;
var Zme = zr(xt, "DataView"),
  hm = Zme;
var Jme = zr(xt, "Promise"),
  gm = Jme;
var kme = zr(xt, "Set"),
  ym = kme;
var OU = "[object Map]",
  Wme = "[object Object]",
  CU = "[object Promise]",
  RU = "[object Set]",
  NU = "[object WeakMap]",
  wU = "[object DataView]",
  $me = ca(hm),
  eve = ca(pi),
  tve = ca(gm),
  rve = ca(ym),
  nve = ca(cm),
  lo = sa;
(hm && lo(new hm(new ArrayBuffer(1))) != wU || pi && lo(new pi()) != OU || gm && lo(gm.resolve()) != CU || ym && lo(new ym()) != RU || cm && lo(new cm()) != NU) && (lo = function lo(e) {
  var t = sa(e),
    a = t == Wme ? e.constructor : void 0,
    o = a ? ca(a) : "";
  if (o) switch (o) {
    case $me:
      return wU;
    case eve:
      return OU;
    case tve:
      return CU;
    case rve:
      return RU;
    case nve:
      return NU;
  }
  return t;
});
var oS = lo;
var ave = xt.Uint8Array,
  uS = ave;
var ive = "__lodash_hash_undefined__";
function ove(e) {
  return this.__data__.set(e, ive), this;
}
var MU = ove;
function uve(e) {
  return this.__data__.has(e);
}
var DU = uve;
function xm(e) {
  var t = -1,
    a = e == null ? 0 : e.length;
  for (this.__data__ = new mm(); ++t < a;) this.add(e[t]);
}
xm.prototype.add = xm.prototype.push = MU;
xm.prototype.has = DU;
var BU = xm;
function sve(e, t) {
  for (var a = -1, o = e == null ? 0 : e.length; ++a < o;) if (t(e[a], a, e)) return !0;
  return !1;
}
var IU = sve;
function lve(e, t) {
  return e.has(t);
}
var zU = lve;
var cve = 1,
  fve = 2;
function pve(e, t, a, o, s, l) {
  var f = a & cve,
    d = e.length,
    m = t.length;
  if (d != m && !(f && m > d)) return !1;
  var g = l.get(e),
    y = l.get(t);
  if (g && y) return g == t && y == e;
  var x = -1,
    b = !0,
    S = a & fve ? new BU() : void 0;
  for (l.set(e, t), l.set(t, e); ++x < d;) {
    var O = e[x],
      C = t[x];
    if (o) var _ = f ? o(C, O, x, t, e, l) : o(O, C, x, e, t, l);
    if (_ !== void 0) {
      if (_) continue;
      b = !1;
      break;
    }
    if (S) {
      if (!IU(t, function (T, q) {
        if (!zU(S, q) && (O === T || s(O, T, a, o, l))) return S.push(q);
      })) {
        b = !1;
        break;
      }
    } else if (!(O === C || s(O, C, a, o, l))) {
      b = !1;
      break;
    }
  }
  return l.delete(e), l.delete(t), b;
}
var bm = pve;
function dve(e) {
  var t = -1,
    a = Array(e.size);
  return e.forEach(function (o, s) {
    a[++t] = [s, o];
  }), a;
}
var UU = dve;
function mve(e) {
  var t = -1,
    a = Array(e.size);
  return e.forEach(function (o) {
    a[++t] = o;
  }), a;
}
var PU = mve;
var vve = 1,
  hve = 2,
  gve = "[object Boolean]",
  yve = "[object Date]",
  xve = "[object Error]",
  bve = "[object Map]",
  Sve = "[object Number]",
  Eve = "[object RegExp]",
  Tve = "[object Set]",
  qve = "[object String]",
  _ve = "[object Symbol]",
  Ave = "[object ArrayBuffer]",
  Ove = "[object DataView]",
  jU = ua ? ua.prototype : void 0,
  sS = jU ? jU.valueOf : void 0;
function Cve(e, t, a, o, s, l, f) {
  switch (a) {
    case Ove:
      if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset) return !1;
      e = e.buffer, t = t.buffer;
    case Ave:
      return !(e.byteLength != t.byteLength || !l(new uS(e), new uS(t)));
    case gve:
    case yve:
    case Sve:
      return fm(+e, +t);
    case xve:
      return e.name == t.name && e.message == t.message;
    case Eve:
    case qve:
      return e == t + "";
    case bve:
      var d = UU;
    case Tve:
      var m = o & vve;
      if (d || (d = PU), e.size != t.size && !m) return !1;
      var g = f.get(e);
      if (g) return g == t;
      o |= hve, f.set(e, t);
      var y = bm(d(e), d(t), o, s, l, f);
      return f.delete(e), y;
    case _ve:
      if (sS) return sS.call(e) == sS.call(t);
  }
  return !1;
}
var LU = Cve;
var Rve = 1,
  Nve = Object.prototype,
  wve = Nve.hasOwnProperty;
function Mve(e, t, a, o, s, l) {
  var f = a & Rve,
    d = iS(e),
    m = d.length,
    g = iS(t),
    y = g.length;
  if (m != y && !f) return !1;
  for (var x = m; x--;) {
    var b = d[x];
    if (!(f ? b in t : wve.call(t, b))) return !1;
  }
  var S = l.get(e),
    O = l.get(t);
  if (S && O) return S == t && O == e;
  var C = !0;
  l.set(e, t), l.set(t, e);
  for (var _ = f; ++x < m;) {
    b = d[x];
    var T = e[b],
      q = t[b];
    if (o) var M = f ? o(q, T, b, t, e, l) : o(T, q, b, e, t, l);
    if (!(M === void 0 ? T === q || s(T, q, a, o, l) : M)) {
      C = !1;
      break;
    }
    _ || (_ = b == "constructor");
  }
  if (C && !_) {
    var B = e.constructor,
      G = t.constructor;
    B != G && "constructor" in e && "constructor" in t && !(typeof B == "function" && B instanceof B && typeof G == "function" && G instanceof G) && (C = !1);
  }
  return l.delete(e), l.delete(t), C;
}
var HU = Mve;
var Dve = 1,
  FU = "[object Arguments]",
  GU = "[object Array]",
  Sm = "[object Object]",
  Bve = Object.prototype,
  KU = Bve.hasOwnProperty;
function Ive(e, t, a, o, s, l) {
  var f = so(e),
    d = so(t),
    m = f ? GU : oS(e),
    g = d ? GU : oS(t);
  m = m == FU ? Sm : m, g = g == FU ? Sm : g;
  var y = m == Sm,
    x = g == Sm,
    b = m == g;
  if (b && sc(e)) {
    if (!sc(t)) return !1;
    f = !0, y = !1;
  }
  if (b && !y) return l || (l = new vm()), f || dm(e) ? bm(e, t, a, o, s, l) : LU(e, t, m, a, o, s, l);
  if (!(a & Dve)) {
    var S = y && KU.call(e, "__wrapped__"),
      O = x && KU.call(t, "__wrapped__");
    if (S || O) {
      var C = S ? e.value() : e,
        _ = O ? t.value() : t;
      return l || (l = new vm()), s(C, _, a, o, l);
    }
  }
  return b ? (l || (l = new vm()), HU(e, t, a, o, s, l)) : !1;
}
var VU = Ive;
function YU(e, t, a, o, s) {
  return e === t ? !0 : e == null || t == null || !la(e) && !la(t) ? e !== e && t !== t : VU(e, t, a, o, YU, s);
}
var XU = YU;
function zve(e, t) {
  return XU(e, t);
}
var cc = zve;
var JRe = "3g2,3gp,asf,avi,f4v,flv,h264,h265,m2ts,m4v,mkv,mov,mp4,mp4v,mpeg,mpg,ogm,ogv,rm,rmvb,ts,vob,webm,wmv,y4m,m4s".split(","),
  kRe = "aac,ac3,aiff,ape,au,cue,dsf,dts,flac,m4a,mid,midi,mka,mp3,mp4a,oga,ogg,opus,spx,tak,tta,wav,weba,wma,wv".split(","),
  WRe = "apng,avif,bmp,gif,j2k,jp2,jfif,jpeg,jpg,jxl,mj2,png,svg,tga,tif,tiff,webp".split(","),
  Uve = "aqt,ass,gsub,idx,jss,lrc,mks,pgs,pjs,psb,rt,sbv,slt,smi,sub,sup,srt,ssa,ssf,ttxt,usf,vt,vtt".split(","),
  $Re = "ttf,otf,woff,woff2,eot".split(","),
  eNe = "dll,so,dylib".split(",");
function ZU(e) {
  if (Ur() === "windows") {
    var t = e.reduce(function (a, o) {
      return a + o.length + 1;
    }, 0);
    if (t > 8191) throw new Error("Command length (".concat(t, ") exceeds Windows limit (8191).\nCommand starts with: ").concat(e.join(" ").substring(0, 200), "..."));
  }
}
function pa(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  ZU(e);
  var s = kU({
    name: "subprocess",
    args: e,
    playback_only: t,
    capture_stdout: a,
    capture_stderr: o
  });
  if (s.status < 0) throw new Error("subprocess error status:".concat(s.status, " stderr:").concat(s.stderr));
  return s.stdout.replaceAll("\r\n", "\n");
}
function Rn(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : !0;
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : !0;
  return new Promise(function (s, l) {
    try {
      ZU(e);
    } catch (f) {
      l(f);
      return;
    }
    Tm({
      name: "subprocess",
      args: e,
      playback_only: t,
      capture_stdout: a,
      capture_stderr: o
    }, function (f, d, m) {
      f ? d.status < 0 ? l(d.stderr.replaceAll("\r\n", "\n")) : s(d.stdout.replaceAll("\r\n", "\n")) : l(m);
    });
  });
}
var Pve = {
  windows: "windows",
  linux: "linux",
  osx: "darwin",
  mac: "darwin",
  darwin: "darwin",
  "^mingw": "windows",
  "^cygwin": "windows",
  bsd$: "darwin",
  sunos: "darwin",
  android: "android"
};
var Em;
function Ur() {
  if (Em) return Em;
  function e() {
    return pc("platform");
  }
  var t;
  function a() {
    if (t) return t;
    var s = (pa(["uname", "-s"]) || "").toLowerCase();
    t = "windows";
    for (var _i4 = 0, _Object$entries = Object.entries(Pve); _i4 < _Object$entries.length; _i4++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i4], 2),
        l = _Object$entries$_i[0],
        f = _Object$entries$_i[1];
      if (s.match(new RegExp(l))) {
        t = f;
        break;
      }
    }
    return t;
  }
  return Em = e() || a(), Em;
}
var Cn = /*#__PURE__*/function () {
  function e(t, a, o, s) {
    _classCallCheck(this, e);
    _defineProperty(this, "x", void 0);
    _defineProperty(this, "y", void 0);
    _defineProperty(this, "width", void 0);
    _defineProperty(this, "height", void 0);
    this.x = t;
    this.y = a;
    this.width = o;
    this.height = s;
  }
  return _createClass(e, [{
    key: "cx",
    get: function get() {
      return this.x + this.width / 2;
    }
  }, {
    key: "cy",
    get: function get() {
      return this.y + this.height / 2;
    }
  }, {
    key: "x0",
    get: function get() {
      return this.x;
    }
  }, {
    key: "y0",
    get: function get() {
      return this.y;
    }
  }, {
    key: "x1",
    get: function get() {
      return this.x + this.width;
    }
  }, {
    key: "y1",
    get: function get() {
      return this.y + this.height;
    }
  }, {
    key: "toCoord",
    value: function toCoord() {
      return {
        x0: this.x0,
        y0: this.y0,
        x1: this.x1,
        y1: this.y1
      };
    }
  }, {
    key: "hasPoint",
    value: function hasPoint(t, a) {
      return t >= this.x0 && t <= this.x1 && a >= this.y0 && a <= this.y1;
    }
  }, {
    key: "placeCenter",
    value: function placeCenter(t) {
      var a = (this.width - t.width) / 2,
        o = (this.height - t.height) / 2,
        s = this.x + a,
        l = this.y + o;
      return new e(s, l, t.width, t.height);
    }
  }, {
    key: "scale",
    value: function scale(t) {
      return new e(this.x * t, this.y * t, this.width * t, this.height * t);
    }
  }, {
    key: "scaleFromPoint",
    value: function scaleFromPoint(t, a, o, s) {
      var l = this.width * o,
        f = this.height * s,
        d = (this.width - l) * ((t - this.x) / this.width),
        m = (this.height - f) * ((a - this.y) / this.height),
        g = this.x + d,
        y = this.y + m;
      return new e(g, y, l, f);
    }
  }, {
    key: "scaleCenterXY",
    value: function scaleCenterXY(t, a) {
      var o = this.x + this.width / 2,
        s = this.y + this.height / 2,
        l = this.width * t,
        f = this.height * a,
        d = o - l / 2,
        m = s - f / 2;
      return new e(d, m, l, f);
    }
  }, {
    key: "offsetXY",
    value: function offsetXY(t, a) {
      return new e(this.x + t, this.y + a, this.width, this.height);
    }
  }, {
    key: "scaleXY",
    value: function scaleXY(t, a) {
      return new e(this.x * t, this.y * a, this.width * t, this.height * a);
    }
  }, {
    key: "intersection",
    value: function intersection(t) {
      var a = Math.max(this.x, t.x),
        o = Math.max(this.y, t.y),
        s = Math.min(this.x + this.width, t.x + t.width),
        l = Math.min(this.y + this.height, t.y + t.height),
        f = s - a,
        d = l - o;
      if (f > 0 && d > 0) return new e(a, o, f, d);
    }
  }], [{
    key: "fromCoord",
    value: function fromCoord(t) {
      var a = Math.min(t.x0, t.x1),
        o = Math.min(t.y0, t.y1),
        s = Math.abs(t.x0 - t.x1),
        l = Math.abs(t.y0 - t.y1);
      return new e(a, o, s, l);
    }
  }]);
}();
var QU = !1,
  fc = -1,
  lS = 0;
function co() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 720;
  return QU || (QU = !0, fc = mi("osd-height") || 0, lS = e / fc, cS("osd-height", function (t, a) {
    fc !== a && a && (fc = a, lS = e / fc);
  })), lS;
}
function _r(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  WU(e, t), print(e);
}
function JU() {
  return da("HOME");
}
function $U(e) {
  return e[0] === "#" ? parseInt(e.slice(1), 16) : parseInt(e, 16);
}
function dc(e) {
  return e >> 24 & 255;
}
function fo(e) {
  return e >> 16 & 255;
}
function po(e) {
  return e >> 8 & 255;
}
function mo(e) {
  return e & 255;
}
function Wu(e, t) {
  return e & 16777215 | t << 24;
}
function vo(e, t) {
  return e & 4278255615 | t << 16;
}
function ho(e, t) {
  return e & 4294902015 | t << 8;
}
function $u(e, t) {
  return e & 4294967040 | t;
}
function Dt(e) {
  this.color = typeof e == "number" ? e : $U(e);
}
Dt.prototype = new Dt(0);
Dt.prototype.byteCount = 6;
Dt.prototype.toRgba = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
  var t = arguments.length > 1 ? arguments[1] : undefined;
  var a = this.red << 24 | this.green << 16 | this.blue << 8 | (t ? 255 - e : e);
  return new go(a, t);
};
Dt.prototype.toRgb = function () {
  var e = this.red << 16 | this.green << 8 | this.blue;
  return new ma(e);
};
Dt.prototype.toBgr = function () {
  return this.toRgb().toBgr();
};
Dt.prototype.toBgra = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
  var t = arguments.length > 1 ? arguments[1] : undefined;
  return this.toRgba(e, t).toBgra();
};
Dt.prototype.toArgb = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
  var t = arguments.length > 1 ? arguments[1] : undefined;
  return this.toRgba(e, t).toArgb();
};
Dt.prototype.toAbgr = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
  var t = arguments.length > 1 ? arguments[1] : undefined;
  return this.toRgba(e, t).toAbgr();
};
Dt.prototype.invert = function () {
  var e = ~this.color & 16777215;
  return new ma(e);
};
Dt.prototype.toHex = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var t = (this.color >>> 0).toString(16).padStart(this.byteCount, "0");
  return (e + t).toUpperCase();
};
function Bt(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  Dt.call(this, e), this.invertAlpha = t, this.byteCount = 8, Object.defineProperty(this, "alpha", {
    get: function get() {
      return this.invertAlpha ? 255 - this.rawAlpha : this.rawAlpha;
    },
    set: function set(a) {
      this.rawAlpha = this.invertAlpha ? 255 - a : a;
    }
  });
}
Bt.prototype = new Dt(0);
Bt.prototype.byteCount = 8;
Bt.prototype.toRgba = function () {
  var e = this.red << 24 | this.green << 16 | this.blue << 8 | this.alpha;
  return new go(e, this.invertAlpha);
};
Bt.prototype.toBgra = function () {
  var e = this.blue << 24 | this.green << 16 | this.red << 8 | this.alpha;
  return new es(e, this.invertAlpha);
};
Bt.prototype.toAbgr = function () {
  var e = this.alpha << 24 | this.blue << 16 | this.green << 8 | this.red;
  return new fS(e, this.invertAlpha);
};
Bt.prototype.toArgb = function () {
  var e = this.alpha << 24 | this.red << 16 | this.green << 8 | this.blue;
  return new mc(e, this.invertAlpha);
};
Bt.prototype.toRgb = function () {
  var e = this.red << 16 | this.green << 8 | this.blue;
  return new ma(e);
};
Bt.prototype.toBgr = function () {
  var e = this.blue << 16 | this.green << 8 | this.red;
  return new ma(e);
};
function go(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  Bt.call(this, e, t), Object.defineProperty(this, "red", {
    get: function get() {
      return dc(this.color);
    },
    set: function set(a) {
      this.color = Wu(this.color, a);
    }
  }), Object.defineProperty(this, "green", {
    get: function get() {
      return fo(this.color);
    },
    set: function set(a) {
      this.color = vo(this.color, a);
    }
  }), Object.defineProperty(this, "blue", {
    get: function get() {
      return po(this.color);
    },
    set: function set(a) {
      this.color = ho(this.color, a);
    }
  }), Object.defineProperty(this, "rawAlpha", {
    get: function get() {
      return mo(this.color);
    },
    set: function set(a) {
      this.color = $u(this.color, a);
    }
  });
}
go.prototype = Object.create(Bt.prototype);
go.prototype.constructor = Bt;
go.prototype.invert = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
  var t = e ? ~this.color : ~this.color & 4294967040 | this.alpha;
  return new go(t, this.invertAlpha);
};
function ma(e) {
  Dt.call(this, e), Object.defineProperty(this, "red", {
    get: function get() {
      return fo(this.color);
    },
    set: function set(t) {
      this.color = vo(this.color, t);
    }
  }), Object.defineProperty(this, "green", {
    get: function get() {
      return po(this.color);
    },
    set: function set(t) {
      this.color = ho(this.color, t);
    }
  }), Object.defineProperty(this, "blue", {
    get: function get() {
      return mo(this.color);
    },
    set: function set(t) {
      this.color = $u(this.color, t);
    }
  });
}
ma.prototype = new Dt(0);
ma.prototype.toRgba = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
  var t = arguments.length > 1 ? arguments[1] : undefined;
  var a = this.color << 8 | (t ? 255 - e : e);
  return new go(a, t);
};
ma.prototype.toBgr = function () {
  var e = this.blue << 16 | this.green << 8 | this.red;
  return new eP(e);
};
function es(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  Bt.call(this, e, t), Object.defineProperty(this, "blue", {
    get: function get() {
      return dc(this.color);
    },
    set: function set(a) {
      this.color = Wu(this.color, a);
    }
  }), Object.defineProperty(this, "green", {
    get: function get() {
      return fo(this.color);
    },
    set: function set(a) {
      this.color = vo(this.color, a);
    }
  }), Object.defineProperty(this, "red", {
    get: function get() {
      return po(this.color);
    },
    set: function set(a) {
      this.color = ho(this.color, a);
    }
  }), Object.defineProperty(this, "rawAlpha", {
    get: function get() {
      return mo(this.color);
    },
    set: function set(a) {
      this.color = $u(this.color, a);
    }
  });
}
es.prototype = new Bt(0);
es.prototype.invert = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
  var t = e ? ~this.color : ~this.color & 4294967040 | this.alpha;
  return new es(t);
};
function eP(e) {
  Dt.call(this, e), Object.defineProperty(this, "blue", {
    get: function get() {
      return fo(this.color);
    },
    set: function set(t) {
      this.color = Wu(this.color, t);
    }
  }), Object.defineProperty(this, "green", {
    get: function get() {
      return po(this.color);
    },
    set: function set(t) {
      this.color = vo(this.color, t);
    }
  }), Object.defineProperty(this, "red", {
    get: function get() {
      return mo(this.color);
    },
    set: function set(t) {
      this.color = ho(this.color, t);
    }
  });
}
eP.prototype = new Dt(0);
function mc(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  Bt.call(this, e, t), Object.defineProperty(this, "rawAlpha", {
    get: function get() {
      return dc(this.color);
    },
    set: function set(a) {
      this.color = Wu(this.color, a);
    }
  }), Object.defineProperty(this, "red", {
    get: function get() {
      return fo(this.color);
    },
    set: function set(a) {
      this.color = vo(this.color, a);
    }
  }), Object.defineProperty(this, "green", {
    get: function get() {
      return po(this.color);
    },
    set: function set(a) {
      this.color = ho(this.color, a);
    }
  }), Object.defineProperty(this, "blue", {
    get: function get() {
      return mo(this.color);
    },
    set: function set(a) {
      this.color = $u(this.color, a);
    }
  });
}
mc.prototype = new Bt(0);
mc.prototype.invert = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
  var t = e ? ~this.color : ~this.color & 16777215 | this.alpha << 24;
  return new es(t, this.invertAlpha);
};
function fS(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : !1;
  Bt.call(this, e, t), Object.defineProperty(this, "rawAlpha", {
    get: function get() {
      return dc(this.color);
    },
    set: function set(a) {
      this.color = Wu(this.color, a);
    }
  }), Object.defineProperty(this, "blue", {
    get: function get() {
      return fo(this.color);
    },
    set: function set(a) {
      this.color = vo(this.color, a);
    }
  }), Object.defineProperty(this, "green", {
    get: function get() {
      return po(this.color);
    },
    set: function set(a) {
      this.color = ho(this.color, a);
    }
  }), Object.defineProperty(this, "red", {
    get: function get() {
      return mo(this.color);
    },
    set: function set(a) {
      this.color = $u(this.color, a);
    }
  });
}
fS.prototype = new Bt(0);
fS.prototype.invert = function () {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : !1;
  var t = e ? ~this.color : ~this.color & 16777215 | this.alpha << 24;
  return new es(t, this.invertAlpha);
};
var _m = {
  AliceBlue: 15792383,
  AntiqueWhite: 16444375,
  Aqua: 65535,
  Aquamarine: 8388564,
  Azure: 15794175,
  Beige: 16119260,
  Bisque: 16770244,
  Black: 0,
  BlanchedAlmond: 16772045,
  Blue: 255,
  BlueViolet: 9055202,
  Brown: 10824234,
  BurlyWood: 14596231,
  CadetBlue: 6266528,
  Chartreuse: 8388352,
  Chocolate: 13789470,
  Coral: 16744272,
  CornflowerBlue: 6591981,
  Cornsilk: 16775388,
  Crimson: 14423100,
  Cyan: 65535,
  DarkBlue: 139,
  DarkCyan: 35723,
  DarkGoldenRod: 12092939,
  DarkGray: 11119017,
  DarkGrey: 11119017,
  DarkGreen: 25600,
  DarkKhaki: 12433259,
  DarkMagenta: 9109643,
  DarkOliveGreen: 5597999,
  DarkOrange: 16747520,
  DarkOrchid: 10040012,
  DarkRed: 9109504,
  DarkSalmon: 15308410,
  DarkSeaGreen: 9419919,
  DarkSlateBlue: 4734347,
  DarkSlateGray: 3100495,
  DarkSlateGrey: 3100495,
  DarkTurquoise: 52945,
  DarkViolet: 9699539,
  DeepPink: 16716947,
  DeepSkyBlue: 49151,
  DimGray: 6908265,
  DimGrey: 6908265,
  DodgerBlue: 2003199,
  FireBrick: 11674146,
  FloralWhite: 16775920,
  ForestGreen: 2263842,
  Fuchsia: 16711935,
  Gainsboro: 14474460,
  GhostWhite: 16316671,
  Gold: 16766720,
  GoldenRod: 14329120,
  Gray: 8421504,
  Grey: 8421504,
  Green: 32768,
  GreenYellow: 11403055,
  HoneyDew: 15794160,
  HotPink: 16738740,
  IndianRed: 13458524,
  Indigo: 4915330,
  Ivory: 16777200,
  Khaki: 15787660,
  Lavender: 15132410,
  LavenderBlush: 16773365,
  LawnGreen: 8190976,
  LemonChiffon: 16775885,
  LightBlue: 11393254,
  LightCoral: 15761536,
  LightCyan: 14745599,
  LightGoldenRodYellow: 16448210,
  LightGray: 13882323,
  LightGrey: 13882323,
  LightGreen: 9498256,
  LightPink: 16758465,
  LightSalmon: 16752762,
  LightSeaGreen: 2142890,
  LightSkyBlue: 8900346,
  LightSlateGray: 7833753,
  LightSlateGrey: 7833753,
  LightSteelBlue: 11584734,
  LightYellow: 16777184,
  Lime: 65280,
  LimeGreen: 3329330,
  Linen: 16445670,
  Magenta: 16711935,
  Maroon: 8388608,
  MediumAquaMarine: 6737322,
  MediumBlue: 205,
  MediumOrchid: 12211667,
  MediumPurple: 9662683,
  MediumSeaGreen: 3978097,
  MediumSlateBlue: 8087790,
  MediumSpringGreen: 64154,
  MediumTurquoise: 4772300,
  MediumVioletRed: 13047173,
  MidnightBlue: 1644912,
  MintCream: 16121850,
  MistyRose: 16770273,
  Moccasin: 16770229,
  NavajoWhite: 16768685,
  Navy: 128,
  OldLace: 16643558,
  Olive: 8421376,
  OliveDrab: 7048739,
  Orange: 16753920,
  OrangeRed: 16729344,
  Orchid: 14315734,
  PaleGoldenRod: 15657130,
  PaleGreen: 10025880,
  PaleTurquoise: 11529966,
  PaleVioletRed: 14381203,
  PapayaWhip: 16773077,
  PeachPuff: 16767673,
  Peru: 13468991,
  Pink: 16761035,
  Plum: 14524637,
  PowderBlue: 11591910,
  Purple: 8388736,
  RebeccaPurple: 6697881,
  Red: 16711680,
  RosyBrown: 12357519,
  RoyalBlue: 4286945,
  SaddleBrown: 9127187,
  Salmon: 16416882,
  SandyBrown: 16032864,
  SeaGreen: 3050327,
  SeaShell: 16774638,
  Sienna: 10506797,
  Silver: 12632256,
  SkyBlue: 8900331,
  SlateBlue: 6970061,
  SlateGray: 7372944,
  SlateGrey: 7372944,
  Snow: 16775930,
  SpringGreen: 65407,
  SteelBlue: 4620980,
  Tan: 13808780,
  Teal: 32896,
  Thistle: 14204888,
  Tomato: 16737095,
  Turquoise: 4251856,
  Violet: 15631086,
  Wheat: 16113331,
  White: 16777215,
  WhiteSmoke: 16119285,
  Yellow: 16776960,
  YellowGreen: 10145074
};
function pS(e, t) {
  var a = dS(e, "files");
  if (!a) return;
  var o = a.find(function (s) {
    return s.startsWith(t);
  });
  if (o) return Mt(e, o);
}
function ke(e) {
  try {
    return !!yo(e);
  } catch (_unused73) {
    return !1;
  }
}
function jve(e) {
  var _yo;
  return !!((_yo = yo(e)) !== null && _yo !== void 0 && _yo.is_dir);
}
function Am(e) {
  if (!(e !== null && e !== void 0 && e.length)) return;
  var t = e.replaceAll("\\", "/").split("/").slice(0, -1).join("/");
  if (jve(t)) return t;
}
function kU(e) {
  return mp.command_native(e);
}
function Tm(e, t) {
  return mp.command_native_async(e, t);
}
function pc(e, t) {
  var _mp$get_property;
  return (_mp$get_property = mp.get_property(e)) !== null && _mp$get_property !== void 0 ? _mp$get_property : t;
}
function Om(e, t) {
  var _mp$get_property_bool;
  return (_mp$get_property_bool = mp.get_property_bool(e)) !== null && _mp$get_property_bool !== void 0 ? _mp$get_property_bool : t;
}
function qm(e, t) {
  var _mp$get_property_nati;
  return (_mp$get_property_nati = mp.get_property_native(e)) !== null && _mp$get_property_nati !== void 0 ? _mp$get_property_nati : t;
}
function mi(e, t) {
  var _mp$get_property_numb;
  return (_mp$get_property_numb = mp.get_property_number(e)) !== null && _mp$get_property_numb !== void 0 ? _mp$get_property_numb : t;
}
function va(e, t) {
  var _mp$get_property_nati2;
  return (_mp$get_property_nati2 = mp.get_property_native(e)) !== null && _mp$get_property_nati2 !== void 0 ? _mp$get_property_nati2 : t;
}
function tP(e, t) {
  return mp.set_property(e, t);
}
function vi(e, t) {
  return mp.set_property_bool(e, t);
}
function mS(e, t) {
  return mp.set_property_number(e, t);
}
function ha(e, t) {
  return mp.set_property_native(e, t);
}
function ts(e, t, a, o) {
  return mp.add_key_binding(e, t, a, o);
}
function Nn(e, t, a) {
  return mp.observe_property(e, t, a);
}
function cS(e, t) {
  return Nn(e, "number", t);
}
function rP(e) {
  return mp.unobserve_property(e);
}
function WU(e, t) {
  return mp.osd_message(e, t);
}
function wn(e, t) {
  return mp.register_script_message(e, t);
}
function nP() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "ass-events";
  return mp.create_osd_overlay(e);
}
function Rm() {
  return mp.get_osd_size();
}
var Cm;
function ku() {
  return Cm || (Cm = Ir(mp.get_script_file().split("/").slice(0, -1).join("/")), Cm);
}
function vS() {
  var _mp$msg;
  return (_mp$msg = mp.msg).debug.apply(_mp$msg, arguments);
}
function aP(e, t, a) {
  return typeof a == "function" ? mp.options.read_options(e, t, a) : mp.options.read_options(e, t);
}
function dS(e, t) {
  return mp.utils.readdir(e, t);
}
function yo(e) {
  return mp.utils.file_info(e);
}
function Lve(e) {
  return mp.utils.split_path(e);
}
function Mt() {
  for (var _len8 = arguments.length, e = new Array(_len8), _key8 = 0; _key8 < _len8; _key8++) {
    e[_key8] = arguments[_key8];
  }
  return Ir(e.reduce(function (t, a) {
    return mp.utils.join_path(t, a);
  }));
}
function da(e, t) {
  var _mp$utils$getenv;
  return (_mp$utils$getenv = mp.utils.getenv(e)) !== null && _mp$utils$getenv !== void 0 ? _mp$utils$getenv : t;
}
function or(e, t) {
  return mp.utils.read_file(e, t);
}
function Mn(e, t) {
  var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "file://";
  var o = a + Ir(e);
  return mp.utils.write_file(o, t);
}
function Nm() {
  var e = iP(),
    t = Ur() === "windows" ? "mpv.exe" : "mpv",
    a = Mt.apply(void 0, _toConsumableArray(Lve(e).slice(0, -1)).concat([t]));
  return Ur() === "windows" ? Ir(a) : a;
}
function iP() {
  return Ir(ic("~~home/"));
}
function oP() {
  return Mt(iP(), "script-opts");
}
function Dn() {
  return Am(Nm());
}
function uP() {
  return Ir(ic("~~desktop/"));
}
function sP() {
  return Math.random().toString(36).slice(2);
}
var rs = /*#__PURE__*/function () {
  function rs(t) {
    _classCallCheck(this, rs);
    _defineProperty(this, "name", void 0);
    _defineProperty(this, "_lastValue", void 0);
    this.name = t;
  }
  return _createClass(rs, [{
    key: "value",
    get: function get() {
      return va(this.name);
    },
    set: function set(t) {
      ha(this.name, t);
    }
  }, {
    key: "set",
    value: function set(t) {
      return this.value = t, this;
    }
  }, {
    key: "get",
    value: function get() {
      return this.value;
    }
  }, {
    key: "observe",
    value: function observe(t) {
      var _this3 = this;
      var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : cc;
      var o = function o(s, l) {
        (_typeof(_this3._lastValue) > "u" || !a(l, _this3._lastValue)) && (_this3._lastValue = l, t(s, l));
      };
      return Nn(this.name, "native", o), o;
    }
  }, {
    key: "unobserve",
    value: function unobserve(t) {
      return this._lastValue = void 0, rP(t);
    }
  }]);
}();
function lP(e, t, a) {
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "powershell";
  Mn(e, t);
  var s = pa([o, e]);
  return a && (s = or(a)), s;
}
var wm = {};
function ns(e) {
  if (_typeof(wm[e]) < "u") return wm[e];
  var t = ["where ".concat(e), "which ".concat(e), "command -v ".concat(e)];
  for (var _i5 = 0, _t2 = t; _i5 < _t2.length; _i5++) {
    var a = _t2[_i5];
    try {
      var o = Hve(a).stdout;
      if (!o) continue;
      var s = o.trim().split("\n")[0];
      if (s && ke(s)) return wm[e] = s, s;
    } catch (o) {
      vS("[detectCmd](".concat(e, ") probe '").concat(a, "' error: ").concat(o));
    }
  }
  return wm[e] = !1, !1;
}
function Hve(e) {
  var t = Ur(),
    _ref = t === "windows" ? ["cmd", "/c"] : ["sh", "-c"],
    _ref2 = _slicedToArray(_ref, 2),
    a = _ref2[0],
    o = _ref2[1];
  try {
    return {
      ok: !0,
      stdout: pa([a, o, e]).replaceAll("\r\n", "\n"),
      stderr: ""
    };
  } catch (s) {
    return vS("[runCmdSync] ".concat(e, " failed: ").concat(s)), {
      ok: !1,
      stderr: String(s).replaceAll("\r\n", "\n"),
      stdout: ""
    };
  }
}
var as;
function Fve() {
  if (as) return as;
  var e = pa(["powershell", "-c", 'Get-ItemProperty -Path "HKCU:\\Control Panel\\Cursors"']).trim();
  as = {
    Arrow: "",
    Hand: ""
  };
  var _iterator4 = _createForOfIteratorHelper(e.split("\n")),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var t = _step4.value;
      var a = t.indexOf(":"),
        o = t.slice(0, a).trim(),
        s = t.slice(a + 1).trim();
      o === "Arrow" ? as.Arrow = s : o === "Hand" && (as.Hand = s);
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return as;
}
var hS;
function gS(e) {
  hS || (hS = Fve());
  var t = hS[e];
  if (!t.length) return;
  var a = "Set-ItemProperty -Path 'HKCU:\\Control Panel\\Cursors' -Name 'Arrow' -Value '".concat(t, "';\nAdd-Type -TypeDefinition @'\npublic class SysParamsInfo {\n    [System.Runtime.InteropServices.DllImport(\"user32.dll\", EntryPoint = \"SystemParametersInfo\")]\n    public static extern bool SystemParametersInfo(uint uiAction, uint uiParam, uint pvParam, uint fWinIni);\n\n    const int SPI_SETCURSORS = 0x0057;\n    const int SPIF_UPDATEINIFILE = 0x01;\n    const int SPIF_SENDCHANGE = 0x02;\n\n    public static void CursorHasChanged() {\n        SystemParametersInfo(SPI_SETCURSORS, 0, 0, SPIF_UPDATEINIFILE | SPIF_SENDCHANGE);\n    }\n}\n'@\n[SysParamsInfo]::CursorHasChanged()"),
    s = Mt(ku(), "mpv_easy_tool_set_mouse_style.ps1");
  lP(s, a);
}
function cP(e, t) {
  if (!e) throw new Error(t || "Assertion failed");
}
function Mm(e) {
  return Kve(e), Number.parseFloat(e.slice(0, -1)) / 100;
}
function Gve(e) {
  return e.endsWith("%");
}
function Kve(e) {
  cP(Gve(e), "not a valid percentage string: ".concat(e));
}
var Dm = [];
function Vve() {
  for (var t = 0; t < Dm.length; t++) {
    var a = Dm[t];
    if (a && !a.busy) return a.busy = !0, a.overlay;
  }
  var e = nP();
  return e.remove = function () {
    e.hidden = !0, e.data = "", e.compute_bounds = !1, e.update();
    var t = Dm[e.id - 1];
    t && (t.busy = !1);
  }, Dm[e.id - 1] = {
    overlay: e,
    busy: !0
  }, e;
}
var Yve = {
    hidden: !1,
    resX: 0,
    resY: 720,
    z: 0,
    computeBounds: !0,
    data: "",
    cache: !1
  },
  Bn = /*#__PURE__*/function () {
    function Bn() {
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      _classCallCheck(this, Bn);
      _defineProperty(this, "overlay", void 0);
      _defineProperty(this, "option", void 0);
      _defineProperty(this, "_lastResY", void 0);
      _defineProperty(this, "_lastResX", void 0);
      _defineProperty(this, "_lastHidden", void 0);
      _defineProperty(this, "_lastComputeBounds", void 0);
      _defineProperty(this, "_lastData", void 0);
      _defineProperty(this, "_lastZ", void 0);
      _defineProperty(this, "_lastRect", void 0);
      this.option = _objectSpread(_objectSpread({}, Yve), t);
    }
    return _createClass(Bn, [{
      key: "hidden",
      get: function get() {
        return this.option.hidden;
      },
      set: function set(t) {
        this.option.hidden = t;
      }
    }, {
      key: "computeBounds",
      get: function get() {
        return this.option.computeBounds;
      },
      set: function set(t) {
        this.option.computeBounds = t;
      }
    }, {
      key: "z",
      get: function get() {
        return this.option.z;
      },
      set: function set(t) {
        this.option.z = t;
      }
    }, {
      key: "data",
      get: function get() {
        return this.option.data;
      },
      set: function set(t) {
        this.option.data = t;
      }
    }, {
      key: "resX",
      get: function get() {
        return this.option.resX;
      },
      set: function set(t) {
        this.option.resX = t;
      }
    }, {
      key: "resY",
      get: function get() {
        return this.option.resY;
      },
      set: function set(t) {
        this.option.resY = t;
      }
    }, {
      key: "remove",
      value: function remove() {
        this.overlay && this.overlay.remove();
      }
    }, {
      key: "update",
      value: function update() {
        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
        if (this.option.data && !this.overlay && (this.overlay = Vve()), !this.overlay) return this._lastRect || new Cn(0, 0, 0, 0);
        if (this.overlay.data = this.option.data, this.overlay.res_x = this.option.resX, this.overlay.res_y = this.option.resY, this.overlay.z = this.option.z, this.overlay.hidden = this.option.hidden, this.overlay.compute_bounds = this.option.computeBounds, this.option.cache) {
          if (this._lastResX === this.resX && this._lastResY === this.resY && this._lastHidden === this.hidden && this._lastComputeBounds === this.computeBounds && this._lastData === this.data && this._lastZ === this.z) return this._lastRect;
          this._lastResY = this.resY, this._lastResX = this.resX, this._lastHidden = this.hidden, this._lastComputeBounds = this.computeBounds, this._lastData = this.data, this._lastZ = this.z;
          var o = this.overlay.update();
          return this._lastRect = Cn.fromCoord(o).scale(t), this._lastRect;
        }
        var a = this.overlay.update();
        return Cn.fromCoord(a).scale(t);
      }
    }]);
  }();
var Bm = 64,
  vc = new Array(Bm).map(function () {
    return !1;
  });
function Xve(e) {
  if (e < 0 || e >= Bm) throw new Error("overlay's id(".concat(e, ") must be in the range [0, 63]"));
  if (e >= 0 && e < Bm && !vc[e]) return vc[e] = !0, e;
  for (var t = 0; t < Bm; t++) if (!vc[t]) return vc[t] = !0, t;
  throw new Error("No available overlay ID (0-63)");
}
var Im = /*#__PURE__*/function () {
  function Im(t) {
    _classCallCheck(this, Im);
    _defineProperty(this, "x", 0);
    _defineProperty(this, "y", 0);
    _defineProperty(this, "file", "");
    _defineProperty(this, "offset", 0);
    _defineProperty(this, "fmt", "bgra");
    _defineProperty(this, "w", 0);
    _defineProperty(this, "h", 0);
    _defineProperty(this, "stride", 0);
    _defineProperty(this, "dw", void 0);
    _defineProperty(this, "dh", void 0);
    _defineProperty(this, "id", void 0);
    var a = Xve(t);
    a !== t && print("[overlay] ID ".concat(t, " is already in use, assigned ").concat(a, " instead.")), this.id = a;
  }
  return _createClass(Im, [{
    key: "update",
    value: function update() {
      qz(this.id, this.x, this.y, this.file, 0, this.fmt, this.w, this.h, this.stride, this.dw != null ? this.dw : this.w, this.dh != null ? this.dh : this.h);
    }
  }, {
    key: "remove",
    value: function remove() {
      _z(this.id);
    }
  }, {
    key: "destroy",
    value: function destroy() {
      vc[this.id] = !1;
    }
  }]);
}();
var hc;
function zm() {
  var _pS;
  if (hc) return hc;
  if (hc = (_pS = pS(ku(), "mpv-easy-ext")) !== null && _pS !== void 0 ? _pS : pS(Dn(), "mpv-easy-ext"), !hc) throw new Error("mpv-easy-ext binary not found in:\n  - ".concat(ku(), "\n  - ").concat(Dn()));
  return hc;
}
function is() {
  return da("TMPDIR") || da("TMP") || da("tmp") || ".";
}
function fP(e) {
  var t = sP(),
    a = e ? "".concat(t, ".").concat(e) : t;
  return Mt(is(), a);
}
function pP(_x2, _x3) {
  return _pP.apply(this, arguments);
}
function _pP() {
  _pP = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e, t) {
    var a,
      o,
      _JSON$parse,
      s,
      l,
      _args = arguments,
      _t9;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.n) {
        case 0:
          a = _args.length > 2 && _args[2] !== undefined ? _args[2] : zm();
          o = t ? [a, "fetch", JSON.stringify(e), JSON.stringify(t)] : [a, "fetch", JSON.stringify(e)];
          _t9 = JSON;
          _context4.n = 1;
          return Rn(o);
        case 1:
          _JSON$parse = _t9.parse.call(_t9, _context4.v);
          s = _JSON$parse.status;
          l = _JSON$parse.text;
          return _context4.a(2, {
            status: s,
            ok: s === 200,
            text: function text() {
              return Promise.resolve(l);
            },
            json: function json() {
              return Promise.resolve(JSON.parse(l));
            }
          });
      }
    }, _callee4);
  }));
  return _pP.apply(this, arguments);
}
var Qve = ["C:/Windows/System32/curl.exe", "C:/Program Files/curl/bin/curl.exe", "/usr/bin/curl", "/usr/local/bin/curl", "/opt/homebrew/bin/curl", "/opt/local/bin/curl"],
  In;
function dP() {
  if (In || Ur() === "windows" && (In = "C:/Windows/System32/curl.exe", ke(In)) || (In = ns("curl"), In)) return In;
  var _iterator5 = _createForOfIteratorHelper(Qve),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var t = _step5.value;
      if (print("[detectCurl] checking common path: ".concat(t), ke(t)), ke(t)) return In = t, In;
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  return !1;
}
function Zve(e) {
  var t = e.method;
  return t ? ["-X", Az[t.toUpperCase()] || t.toUpperCase()] : ["-X", "GET"];
}
var Jve = function Jve(e, t) {
  return "".concat(e, ": ").concat("".concat(t).replace(/(\\|")/g, "\\$1"));
};
function kve() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var _e$headers = e.headers,
    t = _e$headers === void 0 ? {} : _e$headers,
    a = !1,
    o = ["-s"];
  return e.redirect === "follow" && o.push("-L"), Object.keys(t).forEach(function (s) {
    s.toLocaleLowerCase() !== "content-length" && (o.push("-H"), o.push(Jve(s, t[s]))), s.toLocaleLowerCase() === "accept-encoding" && (a = !0);
  }), {
    params: o,
    isEncode: a
  };
}
function mP(e) {
  return typeof e != "string" ? JSON.stringify(e) : e.replace(/'/g, "'\\''");
}
function Wve(e) {
  return e ? ["--data-binary", "".concat(mP(_typeof(e) == "object" ? JSON.stringify(e) : e))] : [];
}
function $ve(e) {
  return e ? " --compressed" : "";
}
var ehe = function ehe(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "curl";
  var _t$body = t.body,
    o = _t$body === void 0 ? "" : _t$body,
    s = kve(t);
  return [a, "-k", "".concat(e)].concat(_toConsumableArray(Zve(t)), _toConsumableArray(s.params), _toConsumableArray(Wve(o)), [$ve(s.isEncode)]).filter(function (l) {
    return !!l.length;
  });
};
function the(_x4) {
  return _the.apply(this, arguments);
}
function _the() {
  _the = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(e) {
    var t,
      a,
      o,
      s,
      l,
      _args2 = arguments;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.n) {
        case 0:
          t = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : {};
          a = _args2.length > 2 && _args2[2] !== undefined ? _args2[2] : "curl";
          o = ehe(e, t, a);
          _context5.n = 1;
          return Rn(o);
        case 1:
          s = _context5.v;
          l = 200;
          return _context5.a(2, {
            status: l,
            ok: l === 200,
            text: function text() {
              return Promise.resolve(s);
            },
            json: function json() {
              return Promise.resolve(JSON.parse(s));
            }
          });
      }
    }, _callee5);
  }));
  return _the.apply(this, arguments);
}
function ga(_x5) {
  return _ga.apply(this, arguments);
}
function _ga() {
  _ga = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(e) {
    var t,
      a,
      _args3 = arguments;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.n) {
        case 0:
          t = _args3.length > 1 && _args3[1] !== undefined ? _args3[1] : {};
          a = dP();
          if (!a) {
            _context6.n = 1;
            break;
          }
          return _context6.a(2, the(e, t, a));
        case 1:
          if (!ke(zm())) {
            _context6.n = 2;
            break;
          }
          return _context6.a(2, pP(e, t));
        case 2:
          if (!(typeof globalThis.fetch == "function")) {
            _context6.n = 3;
            break;
          }
          return _context6.a(2, t ? globalThis.fetch(e, t) : globalThis.fetch(e));
        case 3:
          throw new Error("fetch command not found");
        case 4:
          return _context6.a(2);
      }
    }, _callee6);
  }));
  return _ga.apply(this, arguments);
}
var Um = ["en-US", "en-GB", "zh-CN", "zh-TW", "ja-JP", "ko-KR", "fr-FR", "de-DE", "es-ES", "it-IT", "ru-RU", "pt-BR", "ar-SA", "hi-IN", "tr-TR", "nl-NL", "pl-PL", "sv-SE", "fi-FI", "da-DK", "no-NO", "hu-HU", "cs-CZ", "el-GR", "he-IL", "th-TH", "vi-VN", "id-ID", "ms-MY", "fil-PH"],
  yS;
function hi() {
  if (yS) return yS;
  switch (Ur()) {
    case "windows":
      return yS = pa(["powershell", "-c", "(Get-Culture).Name"]).trim();
    case "linux":
    case "darwin":
    case "android":
      return "en-US";
  }
}
var xS = {
    fatal: 0,
    error: 1,
    warn: 2,
    info: 3,
    v: 4,
    debug: 5,
    trace: 6
  },
  gc;
function rhe() {
  if (gc) return gc;
  try {
    var _da;
    var t = ((_da = da("LOG_LEVEL")) !== null && _da !== void 0 ? _da : "").trim().toLowerCase();
    gc = t === "verbose" ? "v" : t in xS ? t : "info";
  } catch (_unused74) {
    gc = "info";
  }
  return gc;
}
function nhe(e) {
  var _e$stack;
  if (typeof e == "string") return e;
  if (e instanceof Error) return (_e$stack = e.stack) !== null && _e$stack !== void 0 ? _e$stack : e.message;
  try {
    return JSON.stringify(e);
  } catch (_unused75) {
    return String(e);
  }
}
function xo(e, t) {
  var a = xS[t !== null && t !== void 0 ? t : rhe()];
  function o(s, l) {
    xS[s] > a || print("[".concat(e, "] ").concat(l.map(nhe).join(" ")));
  }
  return {
    namespace: e,
    fatal: function fatal() {
      for (var _len9 = arguments.length, s = new Array(_len9), _key9 = 0; _key9 < _len9; _key9++) {
        s[_key9] = arguments[_key9];
      }
      return o("fatal", s);
    },
    error: function error() {
      for (var _len0 = arguments.length, s = new Array(_len0), _key0 = 0; _key0 < _len0; _key0++) {
        s[_key0] = arguments[_key0];
      }
      return o("error", s);
    },
    warn: function warn() {
      for (var _len1 = arguments.length, s = new Array(_len1), _key1 = 0; _key1 < _len1; _key1++) {
        s[_key1] = arguments[_key1];
      }
      return o("warn", s);
    },
    info: function info() {
      for (var _len10 = arguments.length, s = new Array(_len10), _key10 = 0; _key10 < _len10; _key10++) {
        s[_key10] = arguments[_key10];
      }
      return o("info", s);
    },
    verbose: function verbose() {
      for (var _len11 = arguments.length, s = new Array(_len11), _key11 = 0; _key11 < _len11; _key11++) {
        s[_key11] = arguments[_key11];
      }
      return o("v", s);
    },
    debug: function debug() {
      for (var _len12 = arguments.length, s = new Array(_len12), _key12 = 0; _key12 < _len12; _key12++) {
        s[_key12] = arguments[_key12];
      }
      return o("debug", s);
    },
    trace: function trace() {
      for (var _len13 = arguments.length, s = new Array(_len13), _key13 = 0; _key13 < _len13; _key13++) {
        s[_key13] = arguments[_key13];
      }
      return o("trace", s);
    },
    child: function child(s) {
      return xo("".concat(e, ":").concat(s), t);
    }
  };
}
var bP = W(xP());
function Lm(e) {
  return (0, bP.default)(e).toString();
}
function ahe(e, t) {
  if (t <= 0) return !0;
  var a = yo(e);
  return a ? Date.now() / 1e3 - a.mtime < t : !1;
}
function os(_x6, _x7) {
  return _os.apply(this, arguments);
}
function _os() {
  _os = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(e, t) {
    var a,
      o,
      s,
      l,
      d,
      f,
      _args4 = arguments;
    return _regenerator().w(function (_context7) {
      while (1) switch (_context7.n) {
        case 0:
          a = _args4.length > 2 && _args4[2] !== undefined ? _args4[2] : 0;
          o = is(), s = Lm(e), l = Ir("".concat(o, "/").concat(s));
          if (!(ke(l) && ahe(l, a))) {
            _context7.n = 1;
            break;
          }
          d = or(l);
          if (!d) {
            _context7.n = 1;
            break;
          }
          return _context7.a(2, d);
        case 1:
          _context7.n = 2;
          return t();
        case 2:
          f = _context7.v;
          return _context7.a(2, (Mn(l, f), f));
      }
    }, _callee7);
  }));
  return _os.apply(this, arguments);
}
var qwe = xo("ffmpeg"),
  ohe = "ffmpeg",
  uhe = "ffmpeg.exe",
  she = "ffmpeg",
  lhe = "ffmpeg";
function che() {
  var e = Ur();
  switch (e) {
    case "darwin":
      return Mt(Dn(), ohe);
    case "linux":
      return Mt(Dn(), lhe);
    case "windows":
      return Mt(Dn(), uhe);
    case "android":
      return Mt(Dn(), she);
    default:
      throw new Error("ffmpeg not found for os: ".concat(e));
  }
}
var bo;
function yc() {
  return bo || (bo = che(), ke(bo)) || (bo = ns("ffmpeg")), bo;
}
var gi = xo("subtitle");
var fhe = "jellyfin_subtitles",
  wwe = "&".concat(fhe, "=");
function SP() {
  var e = [],
    t = va("track-list", []).filter(function (a) {
      return a.type === "sub";
    });
  for (var a = 0; a < t.length; a++) {
    var o = t[a],
      s = o.title,
      l = o.lang,
      f = o.selected,
      d = o.external,
      m = o.id,
      g = o["external-filename"];
    e.push({
      title: s,
      lang: l,
      selected: f,
      id: m,
      external: d,
      externalFilename: g
    });
  }
  return e;
}
function So() {
  return SP().find(function (e) {
    return e.selected;
  });
}
function bS(_x8, _x9) {
  return _bS.apply(this, arguments);
}
function _bS() {
  _bS = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(e, t) {
    var a, o, _t0;
    return _regenerator().w(function (_context8) {
      while (1) switch (_context8.p = _context8.n) {
        case 0:
          a = yc();
          if (a) {
            _context8.n = 1;
            break;
          }
          gi.warn("convertSubtitle: ffmpeg not found"), _r("ffmpeg not found");
          return _context8.a(2);
        case 1:
          o = [a, "-y", "-hide_banner", "-loglevel", "error", "-i", e, t];
          gi.debug("convertSubtitle: ".concat(e, " \u2192 ").concat(t));
          _context8.p = 2;
          _context8.n = 3;
          return Rn(o);
        case 3:
          _context8.n = 5;
          break;
        case 4:
          _context8.p = 4;
          _t0 = _context8.v;
          gi.error("convertSubtitle: ffmpeg failed", _t0);
          return _context8.a(2);
        case 5:
          return _context8.a(2, or(t));
      }
    }, _callee8, null, [[2, 4]]);
  }));
  return _bS.apply(this, arguments);
}
function EP(_x0, _x1, _x10) {
  return _EP.apply(this, arguments);
}
function _EP() {
  _EP = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(e, t, a) {
    var o,
      s,
      l,
      f,
      _args6 = arguments,
      _t1;
    return _regenerator().w(function (_context9) {
      while (1) switch (_context9.p = _context9.n) {
        case 0:
          o = _args6.length > 3 && _args6[3] !== undefined ? _args6[3] : [];
          if (e) {
            _context9.n = 1;
            break;
          }
          gi.warn("saveSrt: no videoPath");
          return _context9.a(2);
        case 1:
          s = SP().find(function (d) {
            return d.id === t;
          });
          if (s) {
            _context9.n = 2;
            break;
          }
          gi.warn("saveSrt: track ".concat(t, " not found"));
          return _context9.a(2);
        case 2:
          l = yc();
          if (l) {
            _context9.n = 3;
            break;
          }
          gi.warn("saveSrt: ffmpeg not found"), _r("ffmpeg not found");
          return _context9.a(2);
        case 3:
          f = [l, "-y", "-hide_banner", "-loglevel", "error", "-i", e, "-map", "0:s:".concat(s.id - 1)];
          o.length === 2 && f.push("-ss", o[0].toString(), "-to", o[1].toString()), f.push(a), gi.debug("saveSrt: ".concat(e, " track=").concat(t, " \u2192 ").concat(a));
          _context9.p = 4;
          _context9.n = 5;
          return Rn(f);
        case 5:
          _context9.n = 7;
          break;
        case 6:
          _context9.p = 6;
          _t1 = _context9.v;
          gi.error("saveSrt: ffmpeg failed", _t1);
          return _context9.a(2);
        case 7:
          return _context9.a(2, or(a));
      }
    }, _callee9, null, [[4, 6]]);
  }));
  return _EP.apply(this, arguments);
}
function TP(e) {
  return String(Number(e)) === e;
}
function phe(e) {
  return e.includes("-->");
}
function dhe(e) {
  return e.trim().length === 0;
}
function mhe(e) {
  var t = [],
    a = e.trim().replaceAll("\r\n", "\n").split("\n"),
    o = a.length,
    s = 0;
  for (; s < o;) {
    for (; s < o && !TP(a[s]);) s++;
    if (s >= o) continue;
    var l = s++,
      f = s++;
    for (; s + 2 < o && !(dhe(a[s]) && TP(a[s + 1]) && phe(a[s + 2]));) s++;
    s + 2 >= o && (s = o);
    var d = a.slice(f + 1, s).join("\n");
    t.push({
      id: a[l],
      time: a[f],
      text: d
    });
  }
  return t;
}
var yi = /*#__PURE__*/function () {
  function yi(t) {
    _classCallCheck(this, yi);
    _defineProperty(this, "srt", void 0);
    _defineProperty(this, "blocks", void 0);
    this.srt = t;
    this.blocks = mhe(t);
  }
  return _createClass(yi, [{
    key: "toString",
    value: function toString() {
      return this.blocks.map(function (t) {
        return "".concat(t.id, "\n").concat(t.time, "\n").concat(t.text);
      }).join("\n\n");
    }
  }, {
    key: "toText",
    value: function toText() {
      return this.blocks.map(function (t) {
        return t.text;
      }).join("\n");
    }
  }]);
}();
var vhe = {
  loop: 0,
  volume: 100,
  start: 0
};
function qP(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var _vhe$t = _objectSpread(_objectSpread({}, vhe), t),
    a = _vhe$t.volume,
    o = _vhe$t.start,
    s = _vhe$t.loop,
    f = [Nm(), e, "--start=".concat(o), "--loop=".concat(s), "--volume=".concat(a), "--no-video", "--force-window=no", "--really-quiet", "--load-scripts=no", "--no-terminal", "--vo=null", "--load-auto-profiles=no", "--load-osd-console=no", "--load-stats-overlay=no", "--osc=no", "--vd-lavc-skiploopfilter=all", "--vd-lavc-skipidct=all", "--vd-lavc-software-fallback=1", "--vd-lavc-fast", "--vd-lavc-threads=2", "--hwdec=auto", "--edition=auto", "--sub=no", "--no-sub", "--sub-auto=no", "--audio-file-auto=no", "--keep-open=no", "--idle=no"];
  return Tm({
    name: "subprocess",
    args: f,
    playback_only: !1,
    capture_stdout: !0,
    capture_stderr: !0
  });
}
function hhe(e) {
  if (ke(e)) return e;
  if (!(e.includes("/") || e.includes("\\"))) {
    var a = Mt(oP(), e);
    if (ke(a)) return a;
  }
}
function _P(e, t, a) {
  var o = {};
  for (var l in t) o[l] = "";
  aP(o, e, a);
  var s = {};
  for (var _l4 in o) {
    var f = t[_l4].key || _l4,
      d = o[_l4].trim();
    if ((d.startsWith('"') && d.endsWith('"') || d.startsWith("'") && d.endsWith("'")) && (d = d.slice(1, -1)), d.length) switch (t[_l4].type) {
      case "number":
        {
          s[f] = +d;
          break;
        }
      case "string":
        {
          s[f] = d;
          break;
        }
      case "boolean":
        {
          s[f] = d === "yes";
          break;
        }
      case "color":
        {
          var m = new mc(d.length === 7 ? d : "#FF".concat(d.slice(1)), !0).toBgra().toHex("#");
          s[f] = m;
          break;
        }
      case "json":
        {
          var _m2 = hhe(d);
          if (_m2) try {
            s[f] = JSON.parse(or(_m2));
          } catch (_unused76) {
            s[f] = void 0;
          }
          break;
        }
    } else t[_l4].default !== void 0 && (s[f] = t[_l4].default);
  }
  return s;
}
var AP = {
  "&quot;": '"',
  "&#34;": '"',
  "&apos;": "'",
  "&#39;": "'",
  "&amp;": "&",
  "&#38;": "&",
  "&gt;": ">",
  "&#62;": ">",
  "&lt;": "<",
  "&#60;": "<"
};
function Hm(e) {
  for (var t in AP) e = e.replaceAll(t, AP[t]);
  return e;
}
var Fm = .551915024494,
  ya = /*#__PURE__*/function () {
    function ya() {
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1;
      _classCallCheck(this, ya);
      _defineProperty(this, "_scale", void 0);
      _defineProperty(this, "_textBuffer", []);
      this._scale = t;
    }
    return _createClass(ya, [{
      key: "newEvent",
      value: function newEvent() {
        return this._textBuffer.length > 0 && this._textBuffer.push("\n"), this;
      }
    }, {
      key: "font",
      value: function font(t) {
        return this.append("{\\fn".concat(t, "}"));
      }
    }, {
      key: "scale",
      value: function scale(t) {
        return this._scale = t, this;
      }
    }, {
      key: "clear",
      value: function clear() {
        return this._textBuffer = [], this;
      }
    }, {
      key: "drawStart",
      value: function drawStart() {
        return this._textBuffer.push("{\\p".concat(this._scale, "}")), this;
      }
    }, {
      key: "drawStop",
      value: function drawStop() {
        return this._textBuffer.push("{\\p0}"), this;
      }
    }, {
      key: "coord",
      value: function coord(t, a) {
        var o = Math.pow(2, this._scale - 1),
          s = Math.ceil(t * o),
          l = Math.ceil(a * o);
        return this._textBuffer.push(" ".concat(s, " ").concat(l)), this;
      }
    }, {
      key: "append",
      value: function append(t) {
        return this._textBuffer.push(t), this;
      }
    }, {
      key: "merge",
      value: function merge(t) {
        return this._textBuffer.push(t.toString()), this;
      }
    }, {
      key: "pos",
      value: function pos(t, a) {
        return this.append("{\\pos(".concat(t, ",").concat(a, ")}"));
      }
    }, {
      key: "an",
      value: function an(t) {
        return this.append("{\\an".concat(t, "}"));
      }
    }, {
      key: "moveTo",
      value: function moveTo(t, a) {
        return this.append(" m").coord(t, a);
      }
    }, {
      key: "lineTo",
      value: function lineTo(t, a) {
        return this.append(" l").coord(t, a);
      }
    }, {
      key: "frz",
      value: function frz(t) {
        return this.append("{\\frz".concat(t, "}"));
      }
    }, {
      key: "bezierCurve",
      value: function bezierCurve(t, a, o, s, l, f) {
        return this.append(" b").coord(t, a).coord(o, s).coord(l, f);
      }
    }, {
      key: "q",
      value: function q(t) {
        return this.append("{\\q".concat(t, "}"));
      }
    }, {
      key: "bold",
      value: function bold(t) {
        return this.append("{\\b".concat(+t, "}"));
      }
    }, {
      key: "borderSize",
      value: function borderSize(t) {
        return this.append("{\\bord".concat(t, "}"));
      }
    }, {
      key: "fontBorderSize",
      value: function fontBorderSize(t) {
        return this.append("{\\bord".concat(t, "}"));
      }
    }, {
      key: "borderColor",
      value: function borderColor(t) {
        return this.append("{\\3c&H".concat(t, "&}"));
      }
    }, {
      key: "blur",
      value: function blur(t) {
        return this.append("{\\blur".concat(t, "}"));
      }
    }, {
      key: "blurX",
      value: function blurX(t) {
        return this.append("{\\blurX".concat(t, "}"));
      }
    }, {
      key: "blurY",
      value: function blurY(t) {
        return this.append("{\\blurY".concat(t, "}"));
      }
    }, {
      key: "fontSize",
      value: function fontSize(t) {
        return this.append("{\\fs".concat(t, "}"));
      }
    }, {
      key: "fontBorderAlpha",
      value: function fontBorderAlpha(t) {
        if (t.length !== 2) throw new Error("alpha error: ".concat(t));
        return this.append("{\\3a&H".concat(t, "}"));
      }
    }, {
      key: "fontBorderColor",
      value: function fontBorderColor(t) {
        if (t.length === 6) return this.append("{\\3c".concat(t, "&}"));
        if (t.length === 8) return this.append("{\\3c&".concat(t.slice(0, 6), "&}")).fontBorderAlpha(t.slice(-2));
        if (t.length === 7) return this.append("{\\3c".concat(t.slice(1, 7), "&}"));
        if (t.length === 9) return this.append("{\\3c&".concat(t.slice(1, 7), "&}")).fontBorderAlpha(t.slice(7, 9));
        throw new Error("color error: ".concat(t));
      }
    }, {
      key: "newLine",
      value: function newLine() {
        return this.append("\r");
      }
    }, {
      key: "rectCcw",
      value: function rectCcw(t, a, o, s) {
        return this.moveTo(t, a).lineTo(t, s).lineTo(o, s).lineTo(o, a);
      }
    }, {
      key: "rectCw",
      value: function rectCw(t, a, o, s) {
        return this.moveTo(t, a).lineTo(o, a).lineTo(o, s).lineTo(t, s);
      }
    }, {
      key: "hexagonCw",
      value: function hexagonCw(t, a, o, s, l) {
        var f = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : l;
        return this.moveTo(t + l, a), t !== o && this.lineTo(o - f, a), this.lineTo(o, a + f), t !== o && this.lineTo(o - f, s), this.lineTo(t + l, s), this.lineTo(t, a + l), this;
      }
    }, {
      key: "hexagonCcw",
      value: function hexagonCcw(t, a, o, s, l) {
        var f = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : l;
        return this.moveTo(t + l, a), this.lineTo(t, a + l), this.lineTo(t + l, s), t !== o && this.lineTo(o - f, s), this.lineTo(o, a + f), t !== o && this.lineTo(o - f, a), this;
      }
    }, {
      key: "roundRectCw",
      value: function roundRectCw(t, a, o, s, l) {
        var f = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : l;
        var d = Fm * l,
          m = Fm * f;
        return this.moveTo(t + l, a), this.lineTo(o - f, a), f > 0 && this.bezierCurve(o - f + m, a, o, a + f - m, o, a + f), this.lineTo(o, s - f), f > 0 && this.bezierCurve(o, s - f + m, o - f + m, s, o - f, s), this.lineTo(t + l, s), l > 0 && this.bezierCurve(t + l - d, s, t, s - l + d, t, s - l), this.lineTo(t, a + l), l > 0 && this.bezierCurve(t, a + l - d, t + l - d, a, t + l, a), this;
      }
    }, {
      key: "roundRectCcw",
      value: function roundRectCcw(t, a, o, s, l) {
        var f = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : l;
        var d = Fm * l,
          m = Fm * f;
        return this.moveTo(t + l, a), l > 0 && this.bezierCurve(t + l - d, a, t, a + l - d, t, a + l), this.lineTo(t, s - l), l > 0 && this.bezierCurve(t, s - l + d, t + l - d, s, t + l, s), this.lineTo(o - f, s), f > 0 && this.bezierCurve(o - f + m, s, o, s - f + m, o, s - f), this.lineTo(o, a + f), f > 0 && this.bezierCurve(o, a + f - m, o - f + m, a, o - f, a), this;
      }
    }, {
      key: "drawTriangle",
      value: function drawTriangle(t, a, o, s, l, f) {
        return this.moveTo(t, a).lineTo(o, s).lineTo(l, f).lineTo(t, a);
      }
    }, {
      key: "drawRrhCw",
      value: function drawRrhCw(t, a, o, s, l, f, d) {
        return f ? this.hexagonCw(t, a, o, s, l, d) : this.roundRectCw(t, a, o, s, l, d);
      }
    }, {
      key: "drawRrHCcw",
      value: function drawRrHCcw(t, a, o, s, l, f, d) {
        return f ? this.hexagonCcw(t, a, o, s, l, d) : this.roundRectCcw(t, a, o, s, l, d);
      }
    }, {
      key: "end",
      value: function end() {
        return this.append(" s");
      }
    }, {
      key: "color",
      value: function color(t) {
        if (typeof t == "number" && (t = t.toString(16).padStart(6, "0")), t.length === 8) return this.append("{\\c&".concat(t.slice(0, 6), "&}")).alpha(t.slice(-2));
        if (t.length === 6) return this.append("{\\c&".concat(t, "&}"));
        if (t.length === 9) return this.append("{\\c&".concat(t.slice(1, 7), "&}")).alpha(t.slice(7, 9));
        if (t.length === 7) return this.append("{\\c&".concat(t.slice(1, 7), "&}"));
        throw new Error("AssDraw color error: ".concat(t));
      }
    }, {
      key: "colorText",
      value: function colorText(t, a) {
        return this.color(t).append(a);
      }
    }, {
      key: "alpha",
      value: function alpha(t) {
        return typeof t == "number" && (t = t.toString(16).padStart(2, "0")), this.append("{\\alpha&H".concat(t.padStart(2, "0"), "}"));
      }
    }, {
      key: "toString",
      value: function toString() {
        return this._textBuffer.join("");
      }
    }]);
  }();
var _loop2 = function _loop2() {
  var t = _e3.charAt(0).toLowerCase() + _e3.slice(1),
    a = new ma(_m[_e3]);
  _typeof(a.color) > "u" && (a.color = _m[_e3]);
  var o = a.toHex();
  ya.prototype[t] = function () {
    return this.color(o);
  }, ya.prototype["".concat(t, "Text")] = function (s) {
    return this.colorText(o, s);
  };
};
for (var _e3 in _m) {
  _loop2();
}
var Gm = new ya();
function OP(_ref3) {
  var e = _ref3.x,
    t = _ref3.y,
    _ref3$borderSize = _ref3.borderSize,
    a = _ref3$borderSize === void 0 ? 0 : _ref3$borderSize,
    _ref3$color = _ref3.color,
    o = _ref3$color === void 0 ? "#00000000" : _ref3$color,
    s = _ref3.width,
    l = _ref3.height,
    _ref3$borderColor = _ref3.borderColor,
    f = _ref3$borderColor === void 0 ? "#00000000" : _ref3$borderColor,
    _ref3$borderRadius = _ref3.borderRadius,
    d = _ref3$borderRadius === void 0 ? 0 : _ref3$borderRadius;
  return Gm.clear().color(o).drawStart().pos(e, t), Gm.borderSize(a).borderColor(f), Gm.roundRectCw(0, 0, s, l, d).end().toString();
}
function CP(_ref4) {
  var e = _ref4.x,
    t = _ref4.y,
    a = _ref4.width,
    o = _ref4.height,
    s = _ref4.borderSize,
    l = _ref4.borderColor;
  return Gm.clear().color(l).drawStart().borderSize(0).pos(e, t).rectCw(0, 0, a, s).rectCw(0, 0, s, o).rectCw(0, o - s, a, o).rectCw(a - s, 0, a, o).toString();
}
var ur,
  us = 0;
function Eo() {
  ur && (ur.data = "", ur.hidden = !0, ur.update(), ur.remove(), clearTimeout(us), us = 0);
}
function Pr(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
  ur || (ur = new Bn()), us && (clearTimeout(us), us = 0), ur.data = e, ur.computeBounds = !0, ur.hidden = !0;
  var a = co(),
    o = ur.update(1 / a),
    s = Rm(),
    f = new Cn(0, 0, (s === null || s === void 0 ? void 0 : s.width) || 0, (s === null || s === void 0 ? void 0 : s.height) || 0).placeCenter(o);
  ur.data = new ya().pos(f.x * a, f.y * a).append(e).toString(), ur.hidden = !1, ur.update(), t > 0 && (us = +setTimeout(function () {
    return Eo();
  }, t * 1e3)), print(e);
}
var xc = W(wt());
function ghe(e) {
  return e.endsWith("Hover");
}
function yhe(e) {
  return e.slice(0, -5);
}
function xhe(e) {
  var t = {};
  for (var a in e) {
    var o = yhe(a),
      s = e[a];
    ghe(a) && (t[o] = s);
  }
  return t;
}
var SS = xc.default.forwardRef(function (_ref5, a) {
  var e = _ref5.text,
    t = _objectWithoutProperties(_ref5, _excluded);
  var o = xhe(t),
    _ref6 = (0, xc.useState)(!1),
    _ref7 = _slicedToArray(_ref6, 2),
    s = _ref7[0],
    l = _ref7[1];
  return xc.default.createElement(On, _objectSpread(_objectSpread(_objectSpread({}, t), s ? o : {}), {}, {
    ref: a,
    onMouseDown: function onMouseDown(f) {
      var _t$onMouseDown;
      (_t$onMouseDown = t.onMouseDown) === null || _t$onMouseDown === void 0 || _t$onMouseDown.call(t, f);
    },
    onMouseEnter: function onMouseEnter(f) {
      var _t$onMouseEnter;
      l(!0), t.enableMouseStyle && gS("Hand"), (_t$onMouseEnter = t.onMouseEnter) === null || _t$onMouseEnter === void 0 ? void 0 : _t$onMouseEnter.call(t, f);
    },
    onMouseLeave: function onMouseLeave(f) {
      var _t$onMouseLeave;
      l(!1), t.enableMouseStyle && gS("Arrow"), (_t$onMouseLeave = t.onMouseLeave) === null || _t$onMouseLeave === void 0 ? void 0 : _t$onMouseLeave.call(t, f);
    },
    text: e
  }));
});
var bhe = W(wt()),
  ES = W(wt());
var zn = W(wt());
var bc = /*#__PURE__*/function () {
  function e(t, a, o, s) {
    _classCallCheck(this, e);
    _defineProperty(this, "x", void 0);
    _defineProperty(this, "y", void 0);
    _defineProperty(this, "width", void 0);
    _defineProperty(this, "height", void 0);
    this.x = t;
    this.y = a;
    this.width = o;
    this.height = s;
  }
  return _createClass(e, [{
    key: "x0",
    get: function get() {
      return this.x;
    }
  }, {
    key: "y0",
    get: function get() {
      return this.y;
    }
  }, {
    key: "x1",
    get: function get() {
      return this.x + this.width;
    }
  }, {
    key: "y1",
    get: function get() {
      return this.y + this.height;
    }
  }, {
    key: "toCoord",
    value: function toCoord() {
      return {
        x0: this.x0,
        y0: this.y0,
        x1: this.x1,
        y1: this.y1
      };
    }
  }, {
    key: "hasPoint",
    value: function hasPoint(t, a) {
      return t >= this.x0 && t <= this.x1 && a >= this.y0 && a <= this.y1;
    }
  }, {
    key: "placeCenter",
    value: function placeCenter(t) {
      var a = (this.width - t.width) / 2,
        o = (this.height - t.height) / 2,
        s = this.x + a,
        l = this.y + o;
      return new e(s, l, t.width, t.height);
    }
  }, {
    key: "scale",
    value: function scale(t) {
      return new e(this.x * t, this.y * t, this.width * t, this.height * t);
    }
  }], [{
    key: "fromCoord",
    value: function fromCoord(t) {
      return new e(t.x0, t.y0, t.x1 - t.x0, t.y1 - t.y0);
    }
  }]);
}();
var Km = /*#__PURE__*/function () {
    function Km(t, a, o, s, l) {
      _classCallCheck(this, Km);
      _defineProperty(this, "event", void 0);
      _defineProperty(this, "x", void 0);
      _defineProperty(this, "y", void 0);
      _defineProperty(this, "hover", void 0);
      _defineProperty(this, "target", void 0);
      _defineProperty(this, "bubbles", !0);
      _defineProperty(this, "defaultPrevented", !1);
      _defineProperty(this, "source", void 0);
      this.source = t, this.x = a, this.y = o, this.event = l, this.hover = s;
    }
    return _createClass(Km, [{
      key: "preventDefault",
      value: function preventDefault() {
        this.defaultPrevented = !0;
      }
    }, {
      key: "clientX",
      get: function get() {
        return this.x;
      }
    }, {
      key: "clientY",
      get: function get() {
        return this.y;
      }
    }, {
      key: "offsetX",
      get: function get() {
        var _this$target;
        return this.x - (((_this$target = this.target) === null || _this$target === void 0 ? void 0 : _this$target.layoutNode.x) || 0);
      }
    }, {
      key: "offsetY",
      get: function get() {
        var _this$target2;
        return this.y - (((_this$target2 = this.target) === null || _this$target2 === void 0 ? void 0 : _this$target2.layoutNode.y) || 0);
      }
    }, {
      key: "stopPropagation",
      value: function stopPropagation() {
        this.bubbles = !1;
      }
    }]);
  }(),
  Vm = /*#__PURE__*/function (_bc) {
    function Vm() {
      var _this4;
      var a = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var o = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var s = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
      var l = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
      var f = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 0;
      var d = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 0;
      var m = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : !1;
      var g = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : new bc(0, 0, 0, 0);
      var y = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : !1;
      var x = arguments.length > 9 && arguments[9] !== undefined ? arguments[9] : !1;
      var b = arguments.length > 10 && arguments[10] !== undefined ? arguments[10] : !1;
      var S = arguments.length > 11 && arguments[11] !== undefined ? arguments[11] : !1;
      var O = arguments.length > 12 && arguments[12] !== undefined ? arguments[12] : !1;
      var C = arguments.length > 13 && arguments[13] !== undefined ? arguments[13] : !1;
      _classCallCheck(this, Vm);
      _this4 = _callSuper(this, Vm, [a, o, s, l]);
      _defineProperty(_this4, "x", void 0);
      _defineProperty(_this4, "y", void 0);
      _defineProperty(_this4, "width", void 0);
      _defineProperty(_this4, "height", void 0);
      _defineProperty(_this4, "padding", void 0);
      _defineProperty(_this4, "border", void 0);
      _defineProperty(_this4, "hide", void 0);
      _defineProperty(_this4, "textRect", void 0);
      _defineProperty(_this4, "_hideCache", void 0);
      _defineProperty(_this4, "_renderCache", void 0);
      _defineProperty(_this4, "_mouseDown", void 0);
      _defineProperty(_this4, "_mouseUp", void 0);
      _defineProperty(_this4, "_mouseIn", void 0);
      _defineProperty(_this4, "_focus", void 0);
      _this4.x = a;
      _this4.y = o;
      _this4.width = s;
      _this4.height = l;
      _this4.padding = f;
      _this4.border = d;
      _this4.hide = m;
      _this4.textRect = g;
      _this4._hideCache = y;
      _this4._renderCache = x;
      _this4._mouseDown = b;
      _this4._mouseUp = S;
      _this4._mouseIn = O;
      _this4._focus = C;
      return _this4;
    }
    _inherits(Vm, _bc);
    return _createClass(Vm);
  }(bc),
  TS = ["onMouseDown", "onMouseUp", "onClick", "onMouseMove", "onMousePress", "onMouseEnter", "onMouseLeave", "onWheelDown", "onWheelUp", "onBlur", "onFocus"];
function Xm(e, t) {
  t.parentNode && Sc(t.parentNode, t), t.parentNode = e, e.childNodes.push(t);
}
function qS(e, t, a) {
  t.parentNode && Sc(t.parentNode, t), t.parentNode = e;
  var o = e.childNodes.indexOf(a);
  if (o >= 0) {
    e.childNodes.splice(o, 0, t);
    return;
  }
  e.childNodes.push(t);
}
function Sc(e, t) {
  t.parentNode = void 0;
  var a = e.childNodes.indexOf(t);
  a >= 0 && e.childNodes.splice(a, 1);
}
function sr(e, t, a) {
  e.attributes[t] = a;
}
function To(e, t, a) {
  e.layoutNode[t] = a;
}
function Ym(e, t) {
  return e.attributes[t];
}
function xa(e, t) {
  for (; e && _typeof(Ym(e, t)) > "u";) if (e.parentNode) e = e.parentNode;else return;
  return Ym(e, t);
}
function ss(e, t) {
  if (!e) throw new Error(t || "Assertion failed");
}
function _S(e) {
  return She(e), Number.parseFloat(e.slice(0, -1)) / 100;
}
function AS(e) {
  return e.charCodeAt(e.length - 1) === 37;
}
function She(e) {
  ss(AS(e), "not a valid percentage string: ".concat(e));
}
function wP(e) {
  return _typeof(e.attributes.top) < "u" || _typeof(e.attributes.left) < "u" || _typeof(e.attributes.bottom) < "u" || _typeof(e.attributes.right) < "u";
}
function xi(e, t, a) {
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
  switch (_typeof(t)) {
    case "number":
      return t;
    case "undefined":
      break;
    case "string":
      return AS(t) ? rn(e.parentNode, a) * _S(t) : +t;
    default:
      throw new Error("len type error: ".concat(t));
  }
  return o;
}
function RP(e) {
  return e.attributes.position === "absolute" || wP(e) || _typeof(e.attributes.x) < "u" || _typeof(e.attributes.y) < "u";
}
var Ehe = 1;
function OS(e, t) {
  return t ? e.attributes.width : e.attributes.height;
}
function CS(e, t) {
  return t ? e.layoutNode.x : e.layoutNode.y;
}
function rn(e, t) {
  return t ? e.layoutNode.width : e.layoutNode.height;
}
function tn(e, t, a) {
  a ? e.layoutNode.x = t : e.layoutNode.y = t;
}
function ls(e, t, a) {
  a ? e.layoutNode.width = t : e.layoutNode.height = t;
}
function NP(e, t) {
  switch (_typeof(t)) {
    case "number":
      return t;
    case "string":
      return e * _S(t);
    case "undefined":
      return;
    default:
      throw new Error("offset type error: ".concat(t));
  }
}
var Qm = /*#__PURE__*/function () {
  function Qm() {
    _classCallCheck(this, Qm);
    _defineProperty(this, "rootNode", void 0);
    this.rootNode = this.customCreateRootNode();
  }
  return _createClass(Qm, [{
    key: "renderRoot",
    value: function renderRoot() {
      this.computeNodeSize(this.rootNode), this.computeNodeLayout(this.rootNode), this.customRenderRoot(this.rootNode);
    }
  }, {
    key: "resolveAxisTLBR",
    value: function resolveAxisTLBR(t, a, o, s, l) {
      var f = CS(a, l),
        d = rn(a, l);
      ss(!(o !== void 0 && s !== void 0), "absolute position: do not set both ".concat(l ? "left" : "top", " and ").concat(l ? "right" : "bottom")), tn(t, f, l);
      var m = NP(d, o);
      if (m !== void 0) {
        tn(t, f + m, l);
        return;
      }
      var g = NP(d, s);
      if (g !== void 0) {
        var y = rn(t, l);
        tn(t, f + d - g - y, l);
      }
    }
  }, {
    key: "computedNodeTLBR",
    value: function computedNodeTLBR(t) {
      var a = t.attributes,
        o = t.parentNode ? t.parentNode : t;
      for (; o && o.attributes.position === "absolute";) o = o.parentNode;
      this.resolveAxisTLBR(t, o, a.left, a.right, !0), this.resolveAxisTLBR(t, o, a.top, a.bottom, !1);
    }
  }, {
    key: "computeZIndex",
    value: function computeZIndex(t) {
      if (typeof t.attributes.zIndex == "number") return t.attributes.zIndex;
      var a = t.parentNode,
        o = 1;
      for (; a;) {
        if (typeof a.attributes.zIndex == "number") return a.attributes.zIndex + o;
        o += Ehe, a = a.parentNode;
      }
      return o;
    }
  }, {
    key: "computeNodeSizeAxis",
    value: function computeNodeSizeAxis(t, a, o, s) {
      switch (_typeof(a)) {
        case "number":
          {
            ls(t, a + s, o);
            return;
          }
        case "string":
          {
            ss(a.endsWith("%"), "length string must end with %");
            var l = OS(t.parentNode, o);
            ss(!(l === "auto" || l === void 0), "The parent of a node of relative size cannot be auto or undefined"), ls(t, xi(t, a, o) + s, o);
            return;
          }
      }
      throw new Error("computeNodeSize error, not support length: ".concat(a));
    }
  }, {
    key: "applyAlignContentStretch",
    value: function applyAlignContentStretch(t, a, o) {
      if (t.attributes.alignContent === "stretch") {
        var _iterator6 = _createForOfIteratorHelper(t.childNodes),
          _step6;
        try {
          for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
            var s = _step6.value;
            a ? _typeof(s.attributes.height) > "u" && (s.layoutNode.height = t.layoutNode.height - o) : _typeof(s.attributes.width) > "u" && (s.layoutNode.width = t.layoutNode.width - o);
          }
        } catch (err) {
          _iterator6.e(err);
        } finally {
          _iterator6.f();
        }
      }
    }
  }, {
    key: "computeNodeSize",
    value: function computeNodeSize(t) {
      var a = t.attributes,
        o = t.layoutNode,
        s = a.flexDirection !== "column",
        l = this.computeZIndex(t);
      this.customComputeZIndex(t, l);
      var f = xi(t, a.padding, s);
      o.padding = f;
      var d = xi(t, a.borderSize, s);
      o.border = d;
      var m = f * 2 + d * 2,
        g = OS(t, s),
        y = OS(t, !s),
        x = g === void 0 || g === "auto",
        b = y === void 0 || y === "auto";
      if (typeof a.text == "string") {
        var _this$customMeasureNo = this.customMeasureNode(t),
          _ = _this$customMeasureNo.width,
          T = _this$customMeasureNo.height,
          q = s ? _ : T,
          M = s ? T : _;
        ls(t, x ? m + q : m + xi(t, g, s), s), ls(t, b ? m + M : m + xi(t, y, !s), !s);
        var _iterator7 = _createForOfIteratorHelper(t.childNodes),
          _step7;
        try {
          for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
            var B = _step7.value;
            this.computeNodeSize(B);
          }
        } catch (err) {
          _iterator7.e(err);
        } finally {
          _iterator7.f();
        }
        return;
      }
      x || this.computeNodeSizeAxis(t, g, s, m), b || this.computeNodeSizeAxis(t, y, !s, m);
      var S = 0,
        O = 0,
        C = 0;
      var _iterator8 = _createForOfIteratorHelper(t.childNodes),
        _step8;
      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var _10 = _step8.value;
          if (this.computeNodeSize(_10), _10.attributes.position === "absolute") continue;
          var _T2 = rn(_10, s),
            _q2 = rn(_10, !s);
          S = Math.max(S, _T2), O = Math.max(O, _q2), C += _T2;
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
      x && ls(t, C + m, s), b && ls(t, O + m, !s), this.applyAlignContentStretch(t, s, m);
    }
  }, {
    key: "computedNodeAlign",
    value: function computedNodeAlign(t) {
      var a = t.attributes,
        o = a.flexDirection !== "column",
        _a$justifyContent = a.justifyContent,
        s = _a$justifyContent === void 0 ? "start" : _a$justifyContent,
        _a$alignItems = a.alignItems,
        l = _a$alignItems === void 0 ? "start" : _a$alignItems,
        f = t.layoutNode.padding + t.layoutNode.border,
        d = CS(t, o) + f,
        m = CS(t, !o) + f,
        g = rn(t, o) - f * 2,
        y = rn(t, !o) - f * 2,
        x = d + g,
        b = 0,
        S = 0,
        O = 0;
      var _iterator9 = _createForOfIteratorHelper(t.childNodes),
        _step9;
      try {
        for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
          var _te2 = _step9.value;
          RP(_te2) || (b += rn(_te2, o), S = Math.max(S, rn(_te2, !o)), O++);
        }
      } catch (err) {
        _iterator9.e(err);
      } finally {
        _iterator9.f();
      }
      if (O === 0) return;
      var C = s === "end",
        _;
      switch (s) {
        case "start":
          _ = d;
          break;
        case "end":
          _ = x;
          break;
        case "center":
          _ = d + (g - b) / 2;
          break;
        case "space-between":
          {
            _ = d;
            break;
          }
        default:
          throw new Error("not support justifyContent: ".concat(s));
      }
      var T = s === "space-between" && O > 1 ? (g - b) / (O - 1) : 0,
        q = function q(te, oe, Q) {
          switch (l) {
            case "start":
            case "space-between":
              return oe;
            case "end":
              return oe + Q - te;
            case "center":
              return oe + (Q - te) / 2;
            default:
              throw new Error("not support alignItems: ".concat(l));
          }
        },
        M = m,
        B = 0,
        G = t.childNodes,
        V = G.length;
      for (var te = 0; te < V; te++) {
        var oe = C ? V - 1 - te : te,
          Q = G[oe];
        if (RP(Q)) continue;
        var Z = rn(Q, o),
          X = rn(Q, !o);
        if (B = Math.max(B, X), C) {
          var he = _ - Z;
          he < d ? (M += B, _ = x, tn(Q, _ - Z, o), tn(Q, q(X, M, B), !o), _ -= Z) : (tn(Q, he, o), tn(Q, q(X, M, y), !o), _ = he);
        } else _ + Z > x && s !== "space-between" ? (M += B, _ = d, tn(Q, _, o), tn(Q, q(X, M, B), !o), _ += Z) : (tn(Q, _, o), tn(Q, q(X, M, y), !o), _ += Z + T);
      }
    }
  }, {
    key: "computeNodeLayout",
    value: function computeNodeLayout(t) {
      var a = t.layoutNode,
        o = t.attributes;
      switch (wP(t) && this.computedNodeTLBR(t), typeof o.x == "number" && (a.x = o.x), typeof o.y == "number" && (a.y = o.y), o.position) {
        case "relative":
        case void 0:
          {
            t.childNodes.length && o.display === "flex" && this.computedNodeAlign(t);
            break;
          }
        case "absolute":
          {
            t.childNodes.length && o.display === "flex" && this.computedNodeAlign(t);
            break;
          }
        default:
          throw new Error("error position: ".concat(o.position));
      }
      var _iterator0 = _createForOfIteratorHelper(t.childNodes),
        _step0;
      try {
        for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
          var s = _step0.value;
          this.computeNodeLayout(s);
        }
      } catch (err) {
        _iterator0.e(err);
      } finally {
        _iterator0.f();
      }
    }
  }, {
    key: "dispatchMouseEventInner",
    value: function dispatchMouseEventInner(t, a, o) {
      if (!(t.attributes.hide || t.attributes.pointerEvents === "none")) {
        var _iterator1 = _createForOfIteratorHelper(t.childNodes),
          _step1;
        try {
          for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
            var s = _step1.value;
            this.dispatchMouseEventInner(s, a, o);
          }
        } catch (err) {
          _iterator1.e(err);
        } finally {
          _iterator1.f();
        }
        this.dispatchMouseEventForNode(t, a, o);
      }
    }
  }, {
    key: "dispatchMouseEvent",
    value: function dispatchMouseEvent(t, a) {
      var o = {
        onMouseDown: [],
        onMouseUp: [],
        onClick: [],
        onMouseMove: [],
        onMousePress: [],
        onMouseEnter: [],
        onMouseLeave: [],
        onWheelDown: [],
        onWheelUp: [],
        onBlur: [],
        onFocus: []
      };
      this.dispatchMouseEventInner(t, a, o);
      for (var _i6 = 0, _TS = TS; _i6 < _TS.length; _i6++) {
        var s = _TS[_i6];
        var l = o[s];
        if (!l.length) continue;
        var f = l.sort(function (d, m) {
          return (m.attributes.zIndex || 0) - (d.attributes.zIndex || 0);
        });
        var _iterator10 = _createForOfIteratorHelper(f),
          _step10;
        try {
          for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
            var _d$attributes$s, _d$attributes;
            var d = _step10.value;
            a.bubbles && ((s === "onMouseLeave" || s === "onMouseEnter") && (a.target = d), (_d$attributes$s = (_d$attributes = d.attributes)[s]) === null || _d$attributes$s === void 0 ? void 0 : _d$attributes$s.call(_d$attributes, a));
          }
        } catch (err) {
          _iterator10.e(err);
        } finally {
          _iterator10.f();
        }
      }
    }
  }, {
    key: "dispatchMouseEventForNode",
    value: function dispatchMouseEventForNode(t, a, o) {
      if (!a.bubbles || t.attributes.pointerEvents === "none" || t.attributes.hide) return;
      var s = t.layoutNode;
      if (t.layoutNode.hasPoint(a.x, a.y)) {
        if (_typeof(a.target) > "u" && (a.target = t), a.hover) {
          if (this.customIsWheelDown(a)) {
            o.onWheelDown.push(t);
            return;
          }
          if (this.customIsWheelUp(a)) {
            o.onWheelUp.push(t);
            return;
          }
          this.customIsMousePress(a) ? s._mouseDown ? o.onMousePress.push(t) : s._mouseIn ? o.onMouseMove.push(t) : (o.onMouseEnter.push(t), s._mouseIn = !0) : !s._mouseDown && (this.customIsMouseDown(a) || this.customIsMouseClick(a)) ? s._mouseDown || (o.onMouseDown.push(t), o.onClick.push(t), s._mouseDown = !0, s._mouseUp = !1, s._focus || (s._focus = !0, o.onFocus.push(t)), this.customIsMouseClick(a) && (s._mouseDown = !1, o.onMouseUp.push(t))) : this.customIsMouseUp(a) && (s._mouseUp || (o.onMouseUp.push(t), s._mouseDown = !1, s._mouseUp = !0, s._focus || (o.onFocus.push(t), s._focus = !0)));
        } else s._mouseIn && (o.onMouseLeave.push(t), s._mouseIn = !1);
      } else s._mouseIn && (o.onMouseLeave.push(t), s._mouseIn = !1), s._focus && (this.customIsMouseDown(a) || this.customIsMouseUp(a)) && (o.onBlur.push(t), s._focus = !1);
    }
  }]);
}();
function RS(e, t) {
  e.attributes = t;
}
var The = ["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)", "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]))"].join("|"),
  qhe = new RegExp(The, "g");
var MP = "@mpv-easy/root";
var Ec = function Ec(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [new Bn({
    cache: !0
  }), new Bn({
    cache: !0
  }), new Bn({
    cache: !0
  })];
  return {
    attributes: {},
    childNodes: [],
    parentNode: void 0,
    layoutNode: new Vm(),
    props: {
      nodeName: e,
      osdOverlays: t
    },
    dirty: !0
  };
};
var _he = new ya();
function Ahe(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var a = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "break-all";
  if (!t || e.length <= t) return e;
  switch (a) {
    case "break-word":
      {
        var o = [],
          s = [];
        var _iterator11 = _createForOfIteratorHelper(e.split(" ")),
          _step11;
        try {
          for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
            var l = _step11.value;
            l === "\n" ? (o.push(s.join(" ")), s = []) : (s.length === 0 || s.join(" ").length + l.length <= t ? s.push(l) : (o.push(s.join(" ")), s = [l]), s.join(" ").length >= t && (o.push(s.join(" ")), s = []));
          }
        } catch (err) {
          _iterator11.e(err);
        } finally {
          _iterator11.f();
        }
        return s.length && (o.push(s.join(" ")), s = []), o.join("\n");
      }
    default:
      {
        var _o6 = [],
          _s4 = [];
        var _iterator12 = _createForOfIteratorHelper(e.split("")),
          _step12;
        try {
          for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
            var _l5 = _step12.value;
            _l5 === "\n" ? (_o6.push(_s4.join("")), _s4 = []) : (_s4.push(_l5), _s4.length === t && (_o6.push(_s4.join("")), _s4 = []));
          }
        } catch (err) {
          _iterator12.e(err);
        } finally {
          _iterator12.f();
        }
        return _s4.length && (_o6.push(_s4.join("")), _s4 = []), _o6.join("\n");
      }
  }
}
function NS(e, t, a) {
  var _xa, _xa2, _xa3, _xa4, _xa5;
  var o = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : co();
  var s = o * t,
    l = o * a,
    _e$attributes = e.attributes,
    _e$attributes$text = _e$attributes.text,
    f = _e$attributes$text === void 0 ? "" : _e$attributes$text,
    d = _e$attributes.draw;
  if (typeof d == "string") return d;
  if (typeof d == "function") return d(o);
  var m = Ahe(f.replaceAll("\r\n", "\n"), e.attributes.maxWidth, e.attributes.wordBreak).replaceAll("\n", "\\N").replaceAll("	", "    "),
    g = (_xa = xa(e, "font")) !== null && _xa !== void 0 ? _xa : "",
    y = (_xa2 = xa(e, "color")) !== null && _xa2 !== void 0 ? _xa2 : "#FFFFFFFF",
    x = (_xa3 = xa(e, "fontSize")) !== null && _xa3 !== void 0 ? _xa3 : "5%",
    b = xa(e, "fontWeight") === "bold",
    S = (_xa4 = xa(e, "fontBorderSize")) !== null && _xa4 !== void 0 ? _xa4 : 0,
    O = (_xa5 = xa(e, "fontBorderColor")) !== null && _xa5 !== void 0 ? _xa5 : "#000000",
    C = "FF";
  return (y.length === 7 || y.length === 6) && (C = "00"), (y.length === 8 || y.length === 9) && (C = y.slice(-2), y = y.slice(0, -2)), C === "FF" ? "" : _he.clear().pos(s, l).font(g).fontSize(xi(e, x, !1, 32) * o).fontBorderColor(O).fontBorderSize(xi(e, S, !1, 0) * o).color(y).alpha(C).bold(b).append(m).toString();
}
var Zm;
function DP(e) {
  var t = co(),
    a = NS(e, 0, 0, t);
  Zm || (Zm = new Bn({
    computeBounds: !0,
    hidden: !0
  })), Zm.data = a;
  var _Zm$update = Zm.update(1 / t),
    o = _Zm$update.width,
    s = _Zm$update.height,
    l = e.layoutNode;
  return l.textRect.width = o, l.textRect.height = s, {
    width: o,
    height: s
  };
}
var BP = "@mpv-easy/root",
  Ohe = "@mpv-easy/box",
  Jm,
  cs = function cs() {
    return Jm || (Jm = Ec(BP), Jm);
  },
  IP = 30;
function Che(e) {
  var _xa6;
  var t = (_xa6 = xa(e, "hide")) !== null && _xa6 !== void 0 ? _xa6 : !1,
    _e$props$osdOverlays = _slicedToArray(e.props.osdOverlays, 3),
    a = _e$props$osdOverlays[0],
    o = _e$props$osdOverlays[1],
    s = _e$props$osdOverlays[2],
    l = e.layoutNode,
    f = e.attributes;
  if (t) {
    var _e$props$imageOverlay;
    if (l._hideCache) return;
    l._hideCache = !0;
    var _iterator13 = _createForOfIteratorHelper(e.props.osdOverlays),
      _step13;
    try {
      for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
        var d = _step13.value;
        d.hidden = !0, d.computeBounds = !1, d.update();
      }
    } catch (err) {
      _iterator13.e(err);
    } finally {
      _iterator13.f();
    }
    typeof f.backgroundImage == "string" && e.props.imageOverlay && ((_e$props$imageOverlay = e.props.imageOverlay) === null || _e$props$imageOverlay === void 0 ? void 0 : _e$props$imageOverlay.remove());
  } else if (e.props.nodeName === "@mpv-easy/box") {
    l._hideCache = !1;
    var _d3 = co(),
      m = f.backgroundColor,
      g = f.borderSize,
      _f$borderColor = f.borderColor,
      y = _f$borderColor === void 0 ? "#FFFFFFFF" : _f$borderColor,
      _f$padding = f.padding,
      x = _f$padding === void 0 ? 0 : _f$padding,
      _f$justifyContent = f.justifyContent,
      b = _f$justifyContent === void 0 ? "start" : _f$justifyContent,
      _f$alignItems = f.alignItems,
      S = _f$alignItems === void 0 ? "start" : _f$alignItems,
      _f$borderRadius = f.borderRadius,
      O = _f$borderRadius === void 0 ? 0 : _f$borderRadius,
      _f$flexDirection = f.flexDirection,
      C = _f$flexDirection === void 0 ? "column" : _f$flexDirection,
      _ = f.backgroundImage,
      _f$backgroundImageFor = f.backgroundImageFormat,
      T = _f$backgroundImageFor === void 0 ? "bgra" : _f$backgroundImageFor,
      q = typeof x == "string" ? Mm(x) * l.width : x,
      M = typeof O == "string" ? Mm(O) * l.width : O;
    y.length === 7 && (y += "00"), typeof g == "string" && (g = l.width * Mm(g));
    var B = l.x,
      G = l.y,
      V = l.width,
      te = l.height;
    if (_typeof(g) < "u" && !(y.length > 7 && y.slice(-2) === "FF") && (s.data = CP({
      x: B * _d3,
      y: G * _d3,
      width: V * _d3,
      height: te * _d3,
      borderColor: y,
      borderSize: g * _d3
    }), s.hidden = !1, s.computeBounds = !1, s.hidden = !1, s.update()), g = g || 0, _typeof(f.text) < "u" || _typeof(f.draw) < "u") {
      var Z = 0 + q + l.x + g,
        X = 0 + q + l.y + g,
        he = l.textRect;
      switch (C) {
        case "column":
          {
            switch (b) {
              case "start":
                break;
              case "center":
                {
                  Z += (l.width - he.width - 2 * q - 2 * g) / 2;
                  break;
                }
              case "end":
                {
                  Z += l.width - he.width - 2 * q - 2 * g;
                  break;
                }
            }
            switch (S) {
              case "start":
                break;
              case "center":
                {
                  X += (l.height - he.height - 2 * q - 2 * g) / 2;
                  break;
                }
              case "end":
                {
                  X += l.height - he.height - 2 * q - 2 * g;
                  break;
                }
            }
            break;
          }
        case "row":
          {
            switch (b) {
              case "start":
                break;
              case "center":
                {
                  X += (l.height - he.height - 2 * q - 2 * g) / 2;
                  break;
                }
              case "end":
                {
                  X += l.height - he.height - 2 * q - 2 * g;
                  break;
                }
            }
            switch (S) {
              case "start":
                break;
              case "center":
                {
                  Z += (l.width - he.width - 2 * q - 2 * g) / 2;
                  break;
                }
              case "end":
                {
                  Z += l.width - he.width - 2 * q - 2 * g;
                  break;
                }
            }
          }
        default:
          throw new Error("text layout not support: justifyContent ".concat(b, " alignItems ").concat(S));
      }
      var ue = NS(e, Z, X, _d3);
      a.data = ue, a.hidden = !1, a.computeBounds = !0;
    }
    var Q = a.update(1 / _d3);
    if (_typeof(m) < "u" && !(m.length > 7 && m.slice(-2) === "FF")) {
      m.length === 7 && (m += "00");
      var _Z2 = new Cn(B + g + q, G + g + q, V - 2 * g - 2 * q, te - 2 * g - 2 * q),
        _X2 = OP(_objectSpread(_objectSpread({}, _Z2.scale(_d3)), {}, {
          color: m,
          borderRadius: M * _d3
        }));
      o.data = _X2, o.hidden = !1, o.update();
    } else o.data = "", o.hidden = !0, o.update();
    if (typeof _ == "string" && !t) {
      var _Z3 = f.height || f.imageHeight,
        _X3 = f.width || f.imageWidth,
        _he2 = f.imageWidth || _X3,
        _ue2 = f.imageHeight || _Z3,
        ye = f.id;
      if (typeof ye != "number" || ye < 0 || ye > 63) throw new Error("backgroundImage'id must be a number in [0, 63]");
      if (typeof _X3 != "number" || typeof _Z3 != "number" || typeof _he2 != "number" || typeof _ue2 != "number") throw new Error("backgroundImage's width/imageWidth and height/imageHeight must be number");
      e.props.imageOverlay || (e.props.imageOverlay = new Im(ye));
      var xe = e.props.imageOverlay;
      _ = _.split("?")[0];
      var Ce = yo(_);
      if (!Ce) print("backgroundImage file not found: ".concat(_));else {
        var It = Ce.size;
        _he2 * _ue2 * 4 !== It ? print("backgroundImage size error: ".concat(_he2, "-").concat(_ue2, "-").concat(It)) : (xe.x = B | 0, xe.y = G | 0, xe.file = _, xe.fmt = T, xe.w = _he2, xe.h = _ue2, xe.offset = 0, xe.stride = (_he2 | 0) << 2, xe.dw = _X3, xe.dh = _Z3, xe.update());
      }
    }
  }
}
function zP(e) {
  Che(e);
  var _iterator14 = _createForOfIteratorHelper(e.childNodes),
    _step14;
  try {
    for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
      var t = _step14.value;
      zP(t);
    }
  } catch (err) {
    _iterator14.e(err);
  } finally {
    _iterator14.f();
  }
}
var MS = /*#__PURE__*/function (_Qm) {
    function MS() {
      var _this5;
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      _classCallCheck(this, MS);
      _this5 = _callSuper(this, MS), _this5.rootNode = cs();
      return _this5;
    }
    _inherits(MS, _Qm);
    return _createClass(MS, [{
      key: "customCreateMouseEvent",
      value: function customCreateMouseEvent(t, a, o, s, l) {
        return new Km(t, a, o, s, l);
      }
    }, {
      key: "customIsWheelDown",
      value: function customIsWheelDown(t) {
        return t.event.key_name === "WHEEL_DOWN";
      }
    }, {
      key: "customIsWheelUp",
      value: function customIsWheelUp(t) {
        return t.event.key_name === "WHEEL_UP";
      }
    }, {
      key: "customIsMousePress",
      value: function customIsMousePress(t) {
        return t.event.event === "press";
      }
    }, {
      key: "customIsMouseDown",
      value: function customIsMouseDown(t) {
        return t.event.event === "down";
      }
    }, {
      key: "customIsMouseUp",
      value: function customIsMouseUp(t) {
        return t.event.event === "up";
      }
    }, {
      key: "customIsMouseClick",
      value: function customIsMouseClick(t) {
        return t.event.arg === "click";
      }
    }, {
      key: "customCreateNode",
      value: function customCreateNode() {
        return Ec(Ohe);
      }
    }, {
      key: "customIsRootNode",
      value: function customIsRootNode(t) {
        return t.props.nodeName === BP;
      }
    }, {
      key: "customCreateRootNode",
      value: function customCreateRootNode() {
        return cs();
      }
    }, {
      key: "customRenderRoot",
      value: function customRenderRoot(t) {
        zP(t);
      }
    }, {
      key: "customComputeZIndex",
      value: function customComputeZIndex(t, a) {
        var _t$props$osdOverlays = _slicedToArray(t.props.osdOverlays, 3),
          o = _t$props$osdOverlays[0],
          s = _t$props$osdOverlays[1],
          l = _t$props$osdOverlays[2];
        o.z = a + 3, s.z = a + 2, l.z = a + 1;
      }
    }, {
      key: "customMeasureNode",
      value: function customMeasureNode(t) {
        return DP(t);
      }
    }]);
  }(Qm),
  wS;
function Tc() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return wS || (wS = new MS(e));
}
var UP = function UP(e, t, a) {
    var o = Tc().customCreateMouseEvent(e, t.x, t.y, t.hover, a);
    Tc().dispatchMouseEvent(e, o);
  },
  PP = function PP() {
    Tc().renderRoot();
  };
function Rhe(e, t, a, o) {
  var s = a / 2,
    l = o / 2;
  return e < s ? t < l ? "left-top" : "left-bottom" : t < l ? "right-top" : "right-bottom";
}
function Nhe(e, t, a, o) {
  var _ref8 = Rm() || {},
    _ref8$width = _ref8.width,
    s = _ref8$width === void 0 ? 0 : _ref8$width,
    _ref8$height = _ref8.height,
    l = _ref8$height === void 0 ? 0 : _ref8$height,
    f = {
      x: 0,
      y: 0
    };
  if (!e) return f;
  var _e$layoutNode = e.layoutNode,
    d = _e$layoutNode.height,
    m = _e$layoutNode.width;
  if (!s && !l) switch (o) {
    case "left-bottom":
      {
        f.x = t, f.y = a - d;
        break;
      }
    case "left-top":
      {
        f.x = t, f.y = a;
        break;
      }
    case "right-bottom":
      {
        f.x = t - m, f.y = a - d;
        break;
      }
    case "right-top":
      {
        f.x = t - m, f.y = a;
        break;
      }
  } else switch (o) {
    case "left-bottom":
      {
        t >= m / 2 ? f.x = t - m / 2 : f.x = 0, f.y = a - d;
        break;
      }
    case "left-top":
      {
        t >= m / 2 ? f.x = t - m / 2 : f.x = 0, f.y = a;
        break;
      }
    case "right-bottom":
      {
        s - t >= m / 2 ? f.x = t - m / 2 : f.x = s - m, f.y = a - d;
        break;
      }
    case "right-top":
      {
        s - t >= m / 2 ? f.x = t - m / 2 : f.x = s - m, f.y = a;
        break;
      }
  }
  return f;
}
function jP(e, t, a) {
  if (!Ym(e, "hide")) {
    var _e$attributes$title;
    var _iterator15 = _createForOfIteratorHelper(e.childNodes),
      _step15;
    try {
      for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
        var o = _step15.value;
        var s = jP(o, t, a);
        if (s) return s;
      }
    } catch (err) {
      _iterator15.e(err);
    } finally {
      _iterator15.f();
    }
    if (e.layoutNode.hasPoint(t, a) && (_e$attributes$title = e.attributes.title) !== null && _e$attributes$title !== void 0 && _e$attributes$title.length) return e;
  }
}
var LP = function LP(_ref9) {
  var _g3;
  var e = _ref9.mousePos,
    t = _objectWithoutProperties(_ref9, _excluded2);
  var _ref0 = (0, zn.useState)(!1),
    _ref1 = _slicedToArray(_ref0, 2),
    a = _ref1[0],
    o = _ref1[1],
    _ref10 = (0, zn.useState)(""),
    _ref11 = _slicedToArray(_ref10, 2),
    s = _ref11[0],
    l = _ref11[1],
    _ref12 = (0, zn.useState)({
      x: 0,
      y: 0
    }),
    _ref13 = _slicedToArray(_ref12, 2),
    f = _ref13[0],
    d = _ref13[1],
    m = (0, zn.useRef)(null),
    g;
  if (!e) g = void 0;else {
    var y = e.x,
      x = e.y,
      b = e.hover;
    b ? g = jP(cs(), y, x) : g = void 0;
  }
  return (0, zn.useEffect)(function () {
    var _g2;
    if (!g) {
      o(!1);
      return;
    }
    var y = (_g2 = g) === null || _g2 === void 0 ? void 0 : _g2.attributes.title;
    if (y !== null && y !== void 0 && y.length && e) {
      var _x11 = Rhe(e.x, e.y, cs().layoutNode.width, cs().layoutNode.height),
        _b2 = Nhe(m.current, e.x, e.y, _x11);
      d(_b2), o(!0), l(y);
    } else o(!1);
  }, [e === null || e === void 0 ? void 0 : e.x, e === null || e === void 0 ? void 0 : e.y, e === null || e === void 0 ? void 0 : e.hover, (_g3 = g) === null || _g3 === void 0 ? void 0 : _g3.attributes.text]), zn.default.createElement(On, _objectSpread(_objectSpread({
    id: "tooltip"
  }, t), {}, {
    hide: !m.current || t.hide || !a,
    ref: m,
    x: f.x,
    y: f.y,
    text: s,
    position: "absolute"
  }));
};
var DS = W(wt());
var whe = W(wt());
var Mhe = W(wt()),
  xDe = [].concat(bz, Sz, Ez, xz);
var km = W(wt()),
  Dhe = function Dhe(e, t, a) {
    switch (t) {
      case "bool":
        {
          vi(e, a);
          break;
        }
      case "string":
        {
          tP(e, a);
          break;
        }
      case "number":
        {
          mS(e, a);
          break;
        }
      case "native":
        {
          ha(e, a);
          break;
        }
      default:
        throw new Error("prop type error: ".concat(e, " ").concat(t));
    }
  },
  Bhe = function Bhe(e, t) {
    switch (t) {
      case "bool":
        return Om(e);
      case "string":
        return pc(e);
      case "number":
        return mi(e);
      case "native":
        return va(e);
      default:
        throw new Error("prop type error: ".concat(e, " ").concat(t));
    }
  };
function HP(e, t, a) {
  var _ref14 = (0, km.useState)(_typeof(a) > "u" ? Bhe(e, t) : a),
    _ref15 = _slicedToArray(_ref14, 2),
    o = _ref15[0],
    s = _ref15[1];
  return (0, km.useEffect)(function () {
    var l = function l(f, d) {
      cc(o, d) || s(d);
    };
    return Nn(e, t, l), function () {
      try {
        mp.unobserve_property(l);
      } catch (_unused77) {}
    };
  }, [e, t]), [o, function (l) {
    var f = typeof l == "function" ? l(o) : l;
    o !== f && (s(f), Dhe(e, t, f));
  }];
}
function FP(e, t) {
  return HP(e, "native", t);
}
function GP(e, t) {
  return HP(e, "string", t);
}
var KP = W(wt());
var YP = W(wt());
var VP = W(wt()),
  Ihe = _typeof(globalThis.window) < "u",
  RDe = !Ihe || "Deno" in globalThis;
var pj = W(uj()),
  tv = W(cj());
var fj = {};
function dj(e) {
  var _iterator16 = _createForOfIteratorHelper(e.childNodes),
    _step16;
  try {
    for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
      var t = _step16.value;
      dj(t);
    }
  } catch (err) {
    _iterator16.e(err);
  } finally {
    _iterator16.f();
  }
  var _iterator17 = _createForOfIteratorHelper(e.props.osdOverlays),
    _step17;
  try {
    for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
      var _t3 = _step17.value;
      _t3.remove();
    }
  } catch (err) {
    _iterator17.e(err);
  } finally {
    _iterator17.f();
  }
  typeof e.attributes.backgroundImage == "string" && e.props.imageOverlay && (e.props.imageOverlay.remove(), e.props.imageOverlay.destroy());
}
function Uhe(e) {
  return (0, pj.default)({
    supportsMutation: !0,
    supportsPersistence: !1,
    supportsMicrotasks: !1,
    rendererVersion: "0.1.0",
    rendererPackageName: "@mpv-easy/react",
    extraDevToolsConfig: null,
    bindToConsole: function bindToConsole() {
      return function () {};
    },
    resolveUpdatePriority: function resolveUpdatePriority() {
      return tv.DiscreteEventPriority;
    },
    getCurrentUpdatePriority: function getCurrentUpdatePriority() {
      return tv.DiscreteEventPriority;
    },
    setCurrentUpdatePriority: function setCurrentUpdatePriority() {
      return tv.DiscreteEventPriority;
    },
    maySuspendCommit: function maySuspendCommit() {
      return !1;
    },
    appendChildToContainer: function appendChildToContainer(t, a) {
      Xm(t, a), e();
    },
    insertInContainerBefore: qS,
    commitUpdate: function commitUpdate(t, a, o, s) {
      RS(t, s), e();
    },
    commitTextUpdate: function commitTextUpdate() {
      throw new Error("Text components not supported");
    },
    commitMount: function commitMount() {},
    removeChildFromContainer: function removeChildFromContainer(t, a) {
      Sc(t, a), e();
    },
    createInstance: function createInstance(t, a, o, s, l) {
      var f = Ec("@mpv-easy/box");
      return RS(f, a), f;
    },
    createTextInstance: function createTextInstance(t, a, o, s) {
      throw new Error("not support Text components");
    },
    hideTextInstance: function hideTextInstance() {},
    unhideTextInstance: function unhideTextInstance() {},
    hideInstance: function hideInstance() {},
    unhideInstance: function unhideInstance() {},
    appendInitialChild: function appendInitialChild(t, a) {
      Xm(t, a), e();
    },
    appendChild: function appendChild(t, a) {
      Xm(t, a), e();
    },
    insertBefore: function insertBefore(t, a, o) {
      qS(t, a, o), e();
    },
    removeChild: function removeChild(t, a) {
      Sc(t, a), e();
    },
    finalizeInitialChildren: function finalizeInitialChildren() {
      return !1;
    },
    shouldSetTextContent: function shouldSetTextContent() {
      return !1;
    },
    getRootHostContext: function getRootHostContext() {
      return fj;
    },
    getChildHostContext: function getChildHostContext() {
      return fj;
    },
    getPublicInstance: function getPublicInstance(t) {
      return t;
    },
    prepareForCommit: function prepareForCommit() {
      return null;
    },
    resetTextContent: function resetTextContent() {},
    clearContainer: function clearContainer() {},
    resetAfterCommit: function resetAfterCommit() {},
    preparePortalMount: function preparePortalMount() {},
    scheduleTimeout: setTimeout,
    cancelTimeout: clearTimeout,
    noTimeout: -1,
    isPrimaryRenderer: !0,
    supportsHydration: !1,
    getInstanceFromNode: function getInstanceFromNode() {
      return null;
    },
    beforeActiveInstanceBlur: function beforeActiveInstanceBlur() {},
    afterActiveInstanceBlur: function afterActiveInstanceBlur() {},
    prepareScopeUpdate: function prepareScopeUpdate() {},
    getInstanceFromScope: function getInstanceFromScope() {
      return null;
    },
    detachDeletedInstance: dj,
    NotPendingTransition: void 0,
    HostTransitionContext: {},
    resolveEventType: function resolveEventType() {
      return null;
    },
    resolveEventTimeStamp: Date.now,
    trackSchedulerEvent: function trackSchedulerEvent() {},
    resetFormInstance: function resetFormInstance() {
      throw new Error("Forms not supported");
    },
    requestPostPaintCallback: function requestPostPaintCallback() {
      throw new Error("Post-paint callbacks not supported");
    },
    shouldAttemptEagerTransition: function shouldAttemptEagerTransition() {
      throw new Error("Eager transitions not supported");
    },
    preloadInstance: function preloadInstance() {
      throw new Error("Preloading not supported");
    },
    startSuspendingCommit: function startSuspendingCommit() {
      throw new Error("Suspending commits not supported");
    },
    suspendInstance: function suspendInstance() {
      throw new Error("Suspending instances not supported");
    },
    maySuspendCommitOnUpdate: function maySuspendCommitOnUpdate() {
      return !1;
    },
    maySuspendCommitInSyncRender: function maySuspendCommitInSyncRender() {
      return !1;
    },
    suspendOnActiveViewTransition: function suspendOnActiveViewTransition() {},
    getSuspendedCommitReason: function getSuspendedCommitReason() {
      return null;
    },
    waitForCommitToBeReady: function waitForCommitToBeReady() {
      throw new Error("Commit waiting not supported");
    }
  });
}
var Phe = 64;
function jhe() {
  return {
    frame: 0,
    max: 0,
    lastRender: 0,
    renderHandle: 0,
    fpsList: []
  };
}
function Lhe() {
  var _ref16 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    _ref16$enableMouseMov = _ref16.enableMouseMoveEvent,
    e = _ref16$enableMouseMov === void 0 ? !0 : _ref16$enableMouseMov,
    _ref16$fps = _ref16.fps,
    t = _ref16$fps === void 0 ? IP : _ref16$fps,
    _ref16$flex = _ref16.flex,
    a = _ref16$flex === void 0 ? Tc() : _ref16$flex,
    _ref16$showFps = _ref16.showFps,
    o = _ref16$showFps === void 0 ? !1 : _ref16$showFps,
    _ref16$maxFpsFrame = _ref16.maxFpsFrame,
    s = _ref16$maxFpsFrame === void 0 ? 64 : _ref16$maxFpsFrame,
    _ref16$throttle = _ref16.throttle,
    l = _ref16$throttle === void 0 ? !0 : _ref16$throttle,
    _ref16$frameLimit = _ref16.frameLimit,
    f = _ref16$frameLimit === void 0 ? 0 : _ref16$frameLimit,
    d = _ref16.customRender,
    _ref16$customDispatch = _ref16.customDispatch,
    m = _ref16$customDispatch === void 0 ? UP : _ref16$customDispatch,
    _ref16$mouseKeyBindin = _ref16.mouseKeyBinding,
    g = _ref16$mouseKeyBindin === void 0 ? !1 : _ref16$mouseKeyBindin;
  if (!d) {
    var C = function C() {
      b.lastRender = Date.now(), clearTimeout(b.renderHandle), b.renderHandle = 0, b.frame++;
      var _ = Date.now();
      PP();
      var T = Date.now() - _;
      if (b.max = Math.max(b.max, T), b.fpsList.length >= S && b.fpsList.shift(), b.fpsList.push(T), o) {
        var q = b.fpsList.reduce(function (M, B) {
          return M + B;
        }, 0) / b.fpsList.length;
        print("render time(react):", b.frame, T, b.max, q);
      }
      f && b.frame >= f && Tz();
    };
    var x = C;
    var b = jhe(),
      S = Math.min(s, Phe),
      O = 1e3 / t;
    d = function d() {
      if (!l) {
        C();
        return;
      }
      var q = Date.now() - b.lastRender;
      q >= O ? C() : (clearTimeout(b.renderHandle), b.renderHandle = +setTimeout(C, O - q));
    };
  }
  var y = Uhe(d);
  return function (b) {
    var S = function S(Q) {
        throw Q;
      },
      O = y.createContainer(a.rootNode, 0, null, !1, null, "mpv-easy", S, S, S, function () {}, null),
      C = {
        x: 0,
        y: 0,
        hover: !1
      },
      _ = function _(Q, Z) {
        C = Z, e && m(a.rootNode, C, {
          event: "press",
          is_mouse: !0,
          key: "",
          canceled: !1,
          scale: 0,
          arg: ""
        });
      };
    Nn("mouse-pos", "native", _);
    var T = function T(Q) {
        var Z = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "down";
        m(a.rootNode, C, {
          key_name: Q,
          key: Q,
          event: Z,
          is_mouse: !0,
          canceled: !1,
          scale: 0
        });
      },
      q = {
        complex: !0,
        repeatable: !0,
        forced: !1
      };
    if (g) {
      var Q = function Q(Z) {
        return m(a.rootNode, C, Z);
      };
      ts("MOUSE_BTN0", "MPV_EASY_MOUSE_LEFT", Q, q);
    } else wn("mouse-left-click", function () {
      T("MBTN_LEFT", "down"), T("MBTN_LEFT", "up");
    }), wn("mouse-mid-click", function () {
      T("MBTN_MID", "down"), T("MBTN_MID", "up");
    }), wn("mouse-right-click", function () {
      T("MOUSE_RIGHT", "down"), T("MOUSE_RIGHT", "up");
    }), wn("mouse-wheel-up", function () {
      return T("WHEEL_UP");
    }), wn("mouse-wheel-down", function () {
      return T("WHEEL_DOWN");
    });
    var M = 0,
      B = 0,
      G = new rs("osd-dimensions"),
      V = function V(Q, Z) {
        var X = a.rootNode;
        sr(X, "id", MP), sr(X, "width", Q), sr(X, "height", Z), sr(X, "position", "relative"), sr(X, "color", "#FFFFFF"), sr(X, "backgroundColor", "#000000FF"), sr(X, "display", "flex"), sr(X, "padding", 0), sr(X, "borderSize", 0), sr(X, "x", 0), sr(X, "y", 0), sr(X, "zIndex", 0), sr(X, "fontSize", 16), To(X, "x", 0), To(X, "y", 0), To(X, "width", Q), To(X, "height", Z), To(X, "padding", 0), To(X, "border", 0);
      };
    function te() {
      var _ref17 = G.value || {
          w: 0,
          h: 0
        },
        Q = _ref17.w,
        Z = _ref17.h;
      !Q || !Z || M === Q && B === Z || (M = Q, B = Z, V(Q, Z), y.updateContainer(b, O, null, null));
    }
    var oe = G.observe(te);
    return function () {
      try {
        G.unobserve(oe), mp.unobserve_property(_);
      } catch (_unused78) {}
    };
  };
}
var FS,
  mj = function mj(e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    return FS || (FS = Lhe(t)), FS(e);
  };
var Cc = 7500,
  rv = 7500,
  ds = {
    subFontSize: 38,
    subColor: "#FFFFFF00",
    subBackColor: "#FFFFFFFF",
    subBackColorHover: "#000000BF",
    subColorHover: "#00FFFF00",
    subBold: !1,
    subScale: 1,
    subOutlineSize: 0,
    subOutlineColor: "#FF000000",
    subZIndex: 512,
    targetLang: hi(),
    sourceLang: "",
    subSrtScale: .6,
    firstSubColor: "",
    secondSubColor: "",
    firstSubFontface: "",
    secondSubFontface: "",
    subOutputPath: "",
    maxChunkChars: Cc,
    maxChunkEncodeChars: rv
  },
  nv = {
    tooltioFontSize: 32,
    tooltipColor: "#FFFFFF00",
    tooltipBackColor: "#00000000",
    tooltipScale: 1,
    tooltipBold: !1,
    tooltipOutlineSize: 0,
    tooltipOutlineColor: "#00000000",
    tooltipMaxWidth: 64,
    tooltipZIndex: 1024,
    tooltipLeft: 0,
    tooltipBottom: 32
  };
var vj = {
  "sec-ch-ua": '"Google Chrome";v="129", "Not=A?Brand";v="8", "Chromium";v="129"',
  "x-browser-year": "2024",
  "x-browser-channel": "stable",
  "sec-ch-ua-arch": '"x86"',
  "sec-ch-ua-bitness": '"64"',
  "sec-ch-ua-form-factors": '"Desktop"',
  "x-browser-copyright": "Copyright 2024 Google LLC. All rights reserved."
};
function hj(_x12) {
  return _hj.apply(this, arguments);
}
function _hj() {
  _hj = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(e) {
    var t, a, _t10;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.p = _context0.n) {
        case 0:
          if (!(e.trim().length !== 0)) {
            _context0.n = 4;
            break;
          }
          _context0.p = 1;
          t = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=en&dt=t&q=".concat(encodeURIComponent(e));
          _context0.n = 2;
          return ga(t, {
            headers: vj
          }).then(function (s) {
            return s.text();
          });
        case 2:
          a = _context0.v;
          return _context0.a(2, JSON.parse(a)[2]);
        case 3:
          _context0.p = 3;
          _t10 = _context0.v;
          console.log("detect error: ", _t10);
          return _context0.a(2);
        case 4:
          return _context0.a(2);
      }
    }, _callee0, null, [[1, 3]]);
  }));
  return _hj.apply(this, arguments);
}
function Rc(_x13, _x14, _x15) {
  return _Rc.apply(this, arguments);
}
function _Rc() {
  _Rc = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(e, t, a) {
    var o, s, l, f, d, m, _t11;
    return _regenerator().w(function (_context1) {
      while (1) switch (_context1.p = _context1.n) {
        case 0:
          if (!(e.trim().length === 0)) {
            _context1.n = 1;
            break;
          }
          return _context1.a(2, "");
        case 1:
          o = a === null || a === void 0 ? void 0 : a.split("-")[0].toLowerCase(), s = t.split("-")[0].toLowerCase(), l = Um.map(function (f) {
            return f.split("-")[0];
          });
          (!s || !l.includes(s)) && (s = hi().split("-")[0].toLowerCase()), (!o || !l.includes(o)) && (o = "auto");
          _context1.p = 2;
          f = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=".concat(o, "&tl=").concat(s, "&dt=t&q=").concat(encodeURIComponent(e));
          _context1.n = 3;
          return os(f, function () {
            return ga(f, {
              headers: vj
            }).then(function (y) {
              return y.text();
            });
          });
        case 3:
          d = _context1.v;
          m = JSON.parse(d);
          return _context1.a(2, m !== null && m !== void 0 && m[0] ? m[0].map(function (y) {
            return y[0];
          }).join("") : "");
        case 4:
          _context1.p = 4;
          _t11 = _context1.v;
          return _context1.a(2, (console.log("translate error: ", _t11), ""));
      }
    }, _callee1, null, [[2, 4]]);
  }));
  return _Rc.apply(this, arguments);
}
var le = xo("translate");
function Hhe(e, t) {
  return e.replace(/\$(\w+)/g, function (a, o) {
    var _t$o;
    return (_t$o = t[o]) !== null && _t$o !== void 0 ? _t$o : "";
  });
}
function Fhe(_x16, _x17, _x18) {
  return _Fhe.apply(this, arguments);
}
function _Fhe() {
  _Fhe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(e, t, a) {
    var o,
      s,
      l,
      f,
      d,
      m,
      g,
      y,
      x,
      b,
      C,
      _,
      T,
      q,
      S,
      _iterator19,
      _step19,
      _C3,
      _11,
      _args0 = arguments;
    return _regenerator().w(function (_context11) {
      while (1) switch (_context11.n) {
        case 0:
          o = _args0.length > 3 && _args0[3] !== undefined ? _args0[3] : Cc;
          s = _args0.length > 4 && _args0[4] !== undefined ? _args0[4] : rv;
          le.info("translateSrt: ".concat(a, " \u2192 ").concat(t, ", ").concat(o, "c / ").concat(s, "e"));
          l = new yi(e), f = l.blocks;
          le.debug("translateSrt: ".concat(f.length, " blocks"));
          d = [], m = [], g = 0, y = 0, x = f.length, b = "\n\n\n";
        case 1:
          if (!(y < x)) {
            _context11.n = 8;
            break;
          }
          C = y;
        case 2:
          if (!(y < x)) {
            _context11.n = 6;
            break;
          }
          _ = f[y].text, T = g + _.length;
          if (!(T >= o)) {
            _context11.n = 3;
            break;
          }
          return _context11.a(3, 6);
        case 3:
          q = [].concat(_toConsumableArray(m), [_]);
          if (!(encodeURIComponent(q.join(b)).length >= s)) {
            _context11.n = 4;
            break;
          }
          return _context11.a(3, 6);
        case 4:
          g = T, m.push(_), y++;
        case 5:
          _context11.n = 2;
          break;
        case 6:
          m.length === 0 && y < x && (m.push(f[y].text), y++), d.push({
            st: C,
            text: m.join(b)
          }), m = [], g = 0;
        case 7:
          _context11.n = 1;
          break;
        case 8:
          le.debug("translateSrt: ".concat(d.length, " chunks to translate"));
          _context11.n = 9;
          return Promise.all(d.map(/*#__PURE__*/function () {
            var _ref36 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(C, _) {
              var _q3, _t12;
              return _regenerator().w(function (_context10) {
                while (1) switch (_context10.p = _context10.n) {
                  case 0:
                    _context10.p = 0;
                    _context10.n = 1;
                    return Rc(C.text, t, a);
                  case 1:
                    _q3 = _context10.v.split(b);
                    return _context10.a(2, (le.verbose("translateSrt: chunk ".concat(_ + 1, "/").concat(d.length, " done")), {
                      st: C.st,
                      ret: _q3
                    }));
                  case 2:
                    _context10.p = 2;
                    _t12 = _context10.v;
                    throw le.error("translateSrt: chunk ".concat(_ + 1, "/").concat(d.length, " failed"), _t12), _t12;
                  case 3:
                    return _context10.a(2);
                }
              }, _callee10, null, [[0, 2]]);
            }));
            return function (_x31, _x32) {
              return _ref36.apply(this, arguments);
            };
          }()));
        case 9:
          S = _context11.v;
          _iterator19 = _createForOfIteratorHelper(S);
          try {
            for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
              _C3 = _step19.value;
              for (_11 = 0; _11 < _C3.ret.length; _11++) f[_C3.st + _11] && (f[_C3.st + _11].text = _C3.ret[_11]);
            }
          } catch (err) {
            _iterator19.e(err);
          } finally {
            _iterator19.f();
          }
          return _context11.a(2, l.toString());
      }
    }, _callee11);
  }));
  return _Fhe.apply(this, arguments);
}
function Ghe(_x19) {
  return _Ghe.apply(this, arguments);
}
function _Ghe() {
  _Ghe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(e) {
    var t,
      o,
      s,
      l,
      _args1 = arguments;
    return _regenerator().w(function (_context12) {
      while (1) switch (_context12.n) {
        case 0:
          t = _args1.length > 1 && _args1[1] !== undefined ? _args1[1] : Cc;
          o = new yi(e).blocks;
          if (!(o.length === 0)) {
            _context12.n = 1;
            break;
          }
          le.warn("guessLanguage: no blocks found");
          return _context12.a(2);
        case 1:
          s = o.filter(function (f) {
            return f.text.trim().length > 0;
          }).slice(0, 10).map(function (f) {
            return f.text;
          }).join(" ");
          _context12.n = 2;
          return hj(s.slice(0, t));
        case 2:
          l = _context12.v;
          return _context12.a(2, (le.debug("guessLanguage: detected ".concat(l)), l));
      }
    }, _callee12);
  }));
  return _Ghe.apply(this, arguments);
}
var lr, Yt;
function gj() {
  lr = void 0, Yt = void 0;
}
function Khe(e) {
  var t = e.split(".");
  if (t.length < 2) return;
  var a = t[t.length - 2].toLowerCase(),
    o = Um.find(function (s) {
      return s.toLowerCase().startsWith(a);
    });
  if (o) return o;
}
function Vhe(e, t, a, o, s, l, f, d, m) {
  var g = or(e),
    y = or(t),
    x = new yi(g),
    b = new yi(y),
    S = new yi(g),
    O = ["size=\"".concat(o, "\"")],
    C = ["size=\"".concat(s, "\"")];
  l.length && O.push("color=\"".concat(l, "\"")), d.length && O.push("face=\"".concat(d, "\"")), f.length && C.push("color=\"".concat(f, "\"")), m.length && C.push("face=\"".concat(m, "\""));
  var _ = O.join(" "),
    T = C.join(" ");
  for (var M = 0; M < S.blocks.length; M++) {
    var B = x.blocks[M].text.split("\n"),
      G = b.blocks[M].text.split("\n"),
      V = [];
    for (var te = 0; te < B.length; te++) V.push("<font ".concat(_, " >").concat(B[te] || "", "</font>\n<font ").concat(T, " >").concat(G[te] || "", "</font>"));
    S.blocks[M].text = V.join("\n");
  }
  var q = S.toString();
  Mn(a, q);
}
function qo() {
  return _qo.apply(this, arguments);
}
function _qo() {
  _qo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
    var _e$targetLang, _e$sourceLang;
    var e,
      t,
      _e$firstFontSize,
      a,
      _e$secondFontSize,
      o,
      _e$firstSubColor,
      s,
      _e$secondSubColor,
      l,
      _e$firstSubFontface,
      f,
      _e$secondSubFontface,
      d,
      _e$maxChunkChars,
      m,
      _e$maxChunkEncodeChar,
      g,
      y,
      x,
      b,
      S,
      O,
      C,
      _,
      T,
      q,
      M,
      B,
      G,
      V,
      te,
      oe,
      ue,
      ye,
      xe,
      Q,
      Z,
      X,
      _ue3,
      _ye2,
      he,
      _ue4,
      _ye3,
      _xe3,
      _ue5,
      _args10 = arguments,
      _t13,
      _t14,
      _t15,
      _t16;
    return _regenerator().w(function (_context13) {
      while (1) switch (_context13.n) {
        case 0:
          e = _args10.length > 0 && _args10[0] !== undefined ? _args10[0] : {};
          t = e.dual, _e$firstFontSize = e.firstFontSize, a = _e$firstFontSize === void 0 ? 22 : _e$firstFontSize, _e$secondFontSize = e.secondFontSize, o = _e$secondFontSize === void 0 ? 11 : _e$secondFontSize, _e$firstSubColor = e.firstSubColor, s = _e$firstSubColor === void 0 ? "" : _e$firstSubColor, _e$secondSubColor = e.secondSubColor, l = _e$secondSubColor === void 0 ? "" : _e$secondSubColor, _e$firstSubFontface = e.firstSubFontface, f = _e$firstSubFontface === void 0 ? "" : _e$firstSubFontface, _e$secondSubFontface = e.secondSubFontface, d = _e$secondSubFontface === void 0 ? "" : _e$secondSubFontface, _e$maxChunkChars = e.maxChunkChars, m = _e$maxChunkChars === void 0 ? Cc : _e$maxChunkChars, _e$maxChunkEncodeChar = e.maxChunkEncodeChars, g = _e$maxChunkEncodeChar === void 0 ? rv : _e$maxChunkEncodeChar;
          le.info("dual=".concat(t, ", target=").concat(e.targetLang || "auto", ", source=").concat(e.sourceLang || "auto"));
          y = So();
          if (y) {
            _context13.n = 1;
            break;
          }
          return _context13.a(2, (le.warn("no subtitle track"), _r("subtitle not found"), !1));
        case 1:
          le.debug("sub id=".concat(y.id, " title=\"").concat(y.title, "\" lang=").concat(y.lang, " external=").concat(y.external));
          x = qm("path");
          if (!(le.debug("videoPath=".concat(x)), !ke(x) && !y.external)) {
            _context13.n = 2;
            break;
          }
          return _context13.a(2, (le.warn("remote video with embedded subs, not supported"), _r("not support remote video with embedded subtitles"), !1));
        case 2:
          b = (_e$targetLang = e.targetLang) !== null && _e$targetLang !== void 0 && _e$targetLang.length ? e.targetLang : hi();
          if (!(le.debug("targetLang=".concat(b)), t && Yt && y.title === "dual.".concat(b))) {
            _context13.n = 3;
            break;
          }
          return _context13.a(2, (le.info("restore dual backup"), ha("sid", Yt.id), oc(y.id), Yt = void 0, !0));
        case 3:
          if (!(!t && lr && y.title === b)) {
            _context13.n = 4;
            break;
          }
          return _context13.a(2, (le.info("restore single backup"), ha("sid", lr.id), oc(y.id), lr = void 0, !0));
        case 4:
          if (!(t && lr && (le.info("clear old single backup"), ha("sid", lr.id), oc(y.id), lr = void 0), !t && Yt && (le.info("clear old dual backup"), ha("sid", Yt.id), oc(y.id), Yt = void 0), y = So(), !y)) {
            _context13.n = 5;
            break;
          }
          return _context13.a(2, (le.warn("no subtitle after restore"), _r("subtitle not found"), !1));
        case 5:
          S = y;
          y.title === b && lr ? (le.debug("fallback to backup source"), S = lr) : y.title === "dual.".concat(b) && Yt && (le.debug("fallback to dual backup source"), S = Yt), t ? (Yt = S, le.debug("dual backup saved id=".concat(S.id))) : (lr = S, le.debug("backup saved id=".concat(S.id)));
          O = is(), C = eS(x);
          if (C) {
            _context13.n = 6;
            break;
          }
          return _context13.a(2, (le.warn("videoName not found"), _r("videoName not found"), !1));
        case 6:
          _ = (_e$sourceLang = e.sourceLang) !== null && _e$sourceLang !== void 0 && _e$sourceLang.length ? e.sourceLang : S.lang;
          le.debug("sourceLang=".concat(_));
          T = Lm([x, _, b, S.id, a, o, s, l, f, d].join("-")), q = e.subOutputPath || "", M = function M(ue) {
            return Ir("".concat(O, "/").concat(T, ".").concat(C, ".").concat(ue));
          }, B = S.external ? im(S.externalFilename) : M("".concat(_, ".srt")), G = M("".concat(_, ".srt")), V = M("".concat(_, ".").concat(b, ".srt")), te = /https?:\/\/[^\s]+/, oe = B.match(te);
          if (!oe) {
            _context13.n = 9;
            break;
          }
          ue = oe[0];
          le.debug("fetch remote sub ".concat(ue));
          _context13.n = 7;
          return ga(ue).then(function (Ce) {
            return Ce.text();
          });
        case 7:
          ye = _context13.v;
          xe = fP();
          Mn(xe, ye);
          _context13.n = 8;
          return bS(xe, G);
        case 8:
          le.debug("remote sub converted");
        case 9:
          _t13 = S.external && !ke(G);
          if (!_t13) {
            _context13.n = 10;
            break;
          }
          le.debug("convert external sub ".concat(B));
          _context13.n = 10;
          return bS(B, G);
        case 10:
          if (ke(G)) {
            _context13.n = 14;
            break;
          }
          le.debug("extract sub track ".concat(S.id));
          _context13.n = 11;
          return EP(x, S.id, G);
        case 11:
          _t14 = !_context13.v;
          if (_t14) {
            _context13.n = 12;
            break;
          }
          _t14 = !ke(G);
        case 12:
          if (!_t14) {
            _context13.n = 13;
            break;
          }
          return _context13.a(2, (le.error("save srt failed ".concat(G)), _r("save subtitle error"), !1));
        case 13:
          le.debug("srt saved to ".concat(G));
        case 14:
          Q = or(G), Z = S.external ? Khe(S.externalFilename) : void 0;
          _t15 = Z;
          if (_t15) {
            _context13.n = 16;
            break;
          }
          le.debug("guessing source language...");
          _context13.n = 15;
          return Ghe(Q, m);
        case 15:
          Z = _context13.v;
        case 16:
          if (Z) {
            _ue3 = Z.split("-")[0].toLowerCase(), _ye2 = b.split("-")[0].toLowerCase();
            _ue3 === _ye2 && (le.info("already in ".concat(b, ", skip")), _r("Subtitle already in ".concat(b, ", reusing content")), X = Q);
          }
          _t16 = X === void 0;
          if (!_t16) {
            _context13.n = 18;
            break;
          }
          le.info("translating ".concat(_, " \u2192 ").concat(b));
          _context13.n = 17;
          return Fhe(Q, b, _, m, g);
        case 17:
          X = _context13.v;
          le.debug("translation done, writing ".concat(V));
        case 18:
          Mn(V, X);
          he = function he(ue, ye) {
            if (!ke(x)) return le.debug("network source, use temp output"), ue;
            try {
              var _xe2 = Am(x),
                Ce = C.lastIndexOf("."),
                It = Ce === -1 ? C : C.substring(0, Ce),
                rt = q || "$TMP/$NAME.$LANG.srt",
                j = JU() || is(),
                F = Dn() || O,
                H = ic("~~home/") || O,
                U = uP() || O,
                st = im(Hhe(rt, {
                  HOME: j,
                  NAME: It,
                  LANG: ye,
                  SOURCE_LANG: _ || "en-US",
                  TARGET_LANG: b || "en-US",
                  TMP: O,
                  FOLDER: _xe2,
                  MPV: F,
                  MPV_CONFIG: H,
                  DESKTOP: U
                }));
              return le.debug("output ".concat(ye, ": ").concat(ue, " \u2192 ").concat(st)), im(ue) === st ? ue : (Mn(st, or(ue)), st);
            } catch (xe) {
              return le.error("template error", xe), _r("Template error: ".concat(xe, ", using temp path")), ue;
            }
          };
          if (t) {
            _ue4 = M("dual.".concat(_, ".").concat(b, ".srt"));
            ke(_ue4) || (le.debug("creating dual srt"), Vhe(V, G, _ue4, a, o, s, l, f, d));
            _ye3 = "".concat(_, ".").concat(b), _xe3 = he(_ue4, _ye3);
            le.info("add dual sub dual.".concat(b, " => ").concat(_xe3)), $b(_xe3, "select", "dual.".concat(b), _ye3);
          } else {
            _ue5 = he(V, b);
            le.info("add sub ".concat(b, " => ").concat(_ue5)), $b(_ue5, "select", b, b);
          }
          return _context13.a(2, (le.info("done"), !0));
      }
    }, _callee13);
  }));
  return _qo.apply(this, arguments);
}
function yj(_x20) {
  return _yj.apply(this, arguments);
}
function _yj() {
  _yj = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(e) {
    var a;
    return _regenerator().w(function (_context14) {
      while (1) switch (_context14.n) {
        case 0:
          a = "https://cn.bing.com/dict/clientsearch?mkt=zh-CN&setLang=zh&form=BDVEHC&ClientVer=BDDTV3.5.1.4320&q=".concat(encodeURIComponent(e));
          _context14.n = 1;
          return os(a, function () {
            return ga(a).then(function (s) {
              return s.text();
            });
          });
        case 1:
          return _context14.a(2, _context14.v);
      }
    }, _callee14);
  }));
  return _yj.apply(this, arguments);
}
var Ee = W(wt());
var Yhe = ["enes", "enfr", "deen", "enpl", "ensl", "defr", "dees", "deru", "depl", "desl", "deit", "dept", "detr", "deel", "dela", "espl", "frpl", "itpl", "plru", "essl", "frsl", "itsl", "enit", "enpt", "enru", "espt", "esfr", "delb", "dezh", "enzh", "eszh", "frzh", "denl", "arde", "aren", "dade", "csde", "dehu", "deno", "desv", "dede", "dedx"];
function xj(_x21, _x22, _x23) {
  return _xj.apply(this, arguments);
}
function _xj() {
  _xj = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(e, t, a) {
    var o, s, l;
    return _regenerator().w(function (_context15) {
      while (1) switch (_context15.n) {
        case 0:
          o = encodeURIComponent(e), s = a + t;
          if (Yhe.includes(s)) {
            _context15.n = 1;
            break;
          }
          return _context15.a(2, (_r("pons not support language combos: ".concat(s)), ""));
        case 1:
          l = "http://en.pons.com/translate?q=".concat(o, "&l=").concat(s, "&in=").concat(a);
          _context15.n = 2;
          return os(l, function () {
            return ga(l, {
              redirect: "follow"
            }).then(function (d) {
              return d.text();
            });
          });
        case 2:
          return _context15.a(2, _context15.v);
      }
    }, _callee15);
  }));
  return _xj.apply(this, arguments);
}
function bj(_x24) {
  return _bj.apply(this, arguments);
}
function _bj() {
  _bj = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(e) {
    var _t$match, _t$match2, _t$match3;
    var t, a, o, s, l;
    return _regenerator().w(function (_context16) {
      while (1) switch (_context16.n) {
        case 0:
          _context16.n = 1;
          return yj(e);
        case 1:
          t = _context16.v;
          a = ((_t$match = t.match(/data-definition="(.*?)"/)) === null || _t$match === void 0 ? void 0 : _t$match[1]) || "";
          o = Hm(a).split(";").map(function (f) {
            return f.trim();
          });
          s = Hm(((_t$match2 = t.match(/data-word="(.*?)"/)) === null || _t$match2 === void 0 ? void 0 : _t$match2[1]) || e).trim();
          l = Hm(((_t$match3 = t.match(/audiomd5="(.*?)"/)) === null || _t$match3 === void 0 ? void 0 : _t$match3[1]) || "").trim();
          return _context16.a(2, (l.startsWith("/") && (l = "https://cn.bing.com/".concat(l)), {
            word: s,
            detail: o,
            audio: l
          }));
      }
    }, _callee16);
  }));
  return _bj.apply(this, arguments);
}
function Sj(_x25) {
  return _Sj.apply(this, arguments);
}
function _Sj() {
  _Sj = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(e) {
    var _t$match4;
    var t, a, o, s, l, f, d, m, y;
    return _regenerator().w(function (_context17) {
      while (1) switch (_context17.n) {
        case 0:
          _context17.n = 1;
          return xj(e, "en", "de");
        case 1:
          t = _context17.v;
          a = ((_t$match4 = t.match(/<h2 class="">\s(.*?)<span class/)) === null || _t$match4 === void 0 ? void 0 : _t$match4[1].trim()) || e;
          o = 'class="translations first">';
          s = '<div class="link-examples-toolbar">';
          l = t.indexOf(o);
          f = t.indexOf(s);
          d = "@@NEW_LINE@@";
          m = "@@SPLIT@@";
          y = t.slice(l + o.length, f).replaceAll("</dl>", d).replaceAll("</h3>", d).replaceAll("</dt>", m).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").replaceAll(d, "\n").replaceAll(m, "	").trim().split("\n").map(function (x) {
            var _x$trim$split$map = x.trim().split("	").map(function (O) {
                return O.trim();
              }),
              _x$trim$split$map2 = _slicedToArray(_x$trim$split$map, 2),
              b = _x$trim$split$map2[0],
              S = _x$trim$split$map2[1];
            return "".concat(b, "    ").concat(S !== null && S !== void 0 ? S : "").trim();
          });
          return _context17.a(2, {
            word: a,
            detail: y
          });
      }
    }, _callee17);
  }));
  return _Sj.apply(this, arguments);
}
function Xhe(_x26, _x27, _x28) {
  return _Xhe.apply(this, arguments);
}
function _Xhe() {
  _Xhe = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(e, t, a) {
    var o;
    return _regenerator().w(function (_context18) {
      while (1) switch (_context18.n) {
        case 0:
          if (!(t.startsWith("zh") && a.startsWith("en"))) {
            _context18.n = 1;
            break;
          }
          return _context18.a(2, bj(e));
        case 1:
          if (!(t.startsWith("en") && a.startsWith("de"))) {
            _context18.n = 2;
            break;
          }
          return _context18.a(2, Sj(e));
        case 2:
          _context18.n = 3;
          return Rc(e, t, a);
        case 3:
          o = _context18.v;
          return _context18.a(2, Promise.resolve({
            word: e,
            detail: [o]
          }));
      }
    }, _callee18);
  }));
  return _Xhe.apply(this, arguments);
}
function Qhe(e) {
  return e.trim().replaceAll(/\s+/g, " ").replaceAll(" ", "  ").split(" ");
}
var Zhe = '!"#$%&()*+,./:;<=>?@[]^{|}~'.split("");
function Jhe(e) {
  var _iterator18 = _createForOfIteratorHelper(Zhe),
    _step18;
  try {
    for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
      var t = _step18.value;
      e = e.replaceAll(t, "");
    }
  } catch (err) {
    _iterator18.e(err);
  } finally {
    _iterator18.f();
  }
  return e;
}
function khe(_ref18) {
  var e = _ref18.word,
    t = _ref18.showTitle,
    a = _ref18.subConfig,
    o = _ref18.skipTranslate,
    s = _ref18.videoScale;
  var _ref19 = (0, Ee.useState)({
      word: "",
      detail: []
    }),
    _ref20 = _slicedToArray(_ref19, 2),
    l = _ref20[0],
    f = _ref20[1],
    d = (0, Ee.useRef)(!1),
    m = Math.round(a.subFontSize * s * 2),
    g = Math.round(m / 1.5),
    y = o ? m : g,
    x = o ? a.subOutlineSize * s : a.subOutlineSize * s / 2;
  return (0, Ee.useEffect)(function () {
    if (d.current || !e.length || o) return;
    d.current = !0;
    var b = e;
    Xhe(Jhe(e), a.targetLang, a.sourceLang).then(function (S) {
      b === e && f(S), d.current = !1;
    });
  }, [e]), e.length ? Ee.default.createElement(SS, {
    onClick: function () {
      var _onClick = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(b) {
        var _l$audio;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              if (b.event.key_name === "MBTN_LEFT") {
                Xhe(Jhe(e), a.targetLang, a.sourceLang).then(function (result) {
                  mp.osd_message(e + " — " + result.detail.join("\n"), 5);
                });
              }
            case 1:
              return _context.a(2);
          }
        }, _callee);
      }));
      function onClick(_x29) {
        return _onClick.apply(this, arguments);
      }
      return onClick;
    }(),
    display: "flex",
    position: "relative",
    fontSize: y,
    color: a.subColor,
    fontBorderSize: x,
    fontBorderColor: a.subOutlineColor,
    fontWeight: a.subBold ? "bold" : "normal",
    colorHover: o ? a.subColor : a.subColorHover,
    backgroundColorHover: o ? a.subBackColor : a.subBackColorHover,
    backgroundColor: a.subBackColor,
    title: t ? o ? "" : l.detail.join("\n").trim() : "",
    text: e
  }) : Ee.default.createElement(On, {
    width: e === "" ? a.subFontSize / 2 : void 0,
    height: e === "" ? a.subFontSize / 2 : void 0
  });
}
function Whe(_ref21) {
  var e = _ref21.line,
    t = _ref21.subConfig,
    a = _ref21.lineIndex,
    o = _ref21.isDual,
    s = _ref21.videoScale;
  var l = Qhe(e),
    _ref22 = (0, Ee.useState)(!0),
    _ref23 = _slicedToArray(_ref22, 2),
    f = _ref23[0],
    d = _ref23[1],
    m = (0, Ee.useRef)(!1),
    _ref24 = (0, Ee.useState)(""),
    _ref25 = _slicedToArray(_ref24, 2),
    g = _ref25[0],
    y = _ref25[1],
    x = o && !(a & 1);
  return (0, Ee.useEffect)(function () {
    if (m.current || !e.length || x) return;
    m.current = !0;
    var b = e;
    Rc(e, t.targetLang, t.sourceLang).then(function (S) {
      b === e && y(S.trim()), m.current = !1;
    });
  }, [e]), Ee.default.createElement(On, {
    position: "relative",
    display: "flex",
    width: "100%",
    justifyContent: "center",
    alignItems: "end",
    alignContent: "stretch",
    onClick: function onClick(b) {
      b.event.key_name === "MBTN_MID" && d(function (S) {
        return !S;
      });
    },
    title: f ? "" : g
  }, l.map(function (b, S) {
    return Ee.default.createElement(khe, {
      videoScale: s,
      showTitle: f,
      key: [b, S].join(","),
      word: b.trim(),
      subConfig: t,
      skipTranslate: x
    });
  }));
}
function Ej(e) {
  var _ds$e = _objectSpread(_objectSpread({}, ds), e),
    t = _ds$e.subFontSize,
    a = _ds$e.subColor,
    o = _ds$e.subBackColor,
    s = _ds$e.subBackColorHover,
    l = _ds$e.subColorHover,
    f = _ds$e.subBold,
    d = _ds$e.subScale,
    m = _ds$e.subOutlineSize,
    g = _ds$e.subOutlineColor,
    y = _ds$e.subZIndex,
    x = _ds$e.targetLang,
    b = _ds$e.sourceLang,
    S = _ds$e.subSrtScale,
    O = _ds$e.firstSubColor,
    C = _ds$e.firstSubFontface,
    _ = _ds$e.secondSubFontface,
    T = _ds$e.secondSubColor,
    q = _ds$e.subOutputPath,
    M = _ds$e.maxChunkChars,
    B = _ds$e.maxChunkEncodeChars,
    _ref26 = (0, Ee.useState)(!1),
    _ref27 = _slicedToArray(_ref26, 2),
    G = _ref27[0],
    V = _ref27[1],
    _ref28 = (0, Ee.useState)(""),
    _ref29 = _slicedToArray(_ref28, 2),
    te = _ref29[0],
    oe = _ref29[1],
    Q = (0, Ee.useRef)(""),
    _ref30 = (0, Ee.useState)(0),
    _ref31 = _slicedToArray(_ref30, 2),
    Z = _ref31[0],
    X = _ref31[1],
    _ref32 = (0, Ee.useState)(!1),
    _ref33 = _slicedToArray(_ref32, 2),
    he = _ref33[0],
    ue = _ref33[1],
    _ref34 = (0, Ee.useState)(!1),
    _ref35 = _slicedToArray(_ref34, 2),
    ye = _ref35[0],
    xe = _ref35[1],
    Ce = (0, Ee.useRef)(0),
    It = (0, Ee.useRef)(!1),
    rt = (0, Ee.useRef)(!1),
    j = (0, Ee.useRef)(!1),
    F = (0, Ee.useRef)(null),
    H = GP("path", "")[0];
  (0, Ee.useEffect)(function () {
    Ce.current = Z, It.current = he, rt.current = ye;
  }, [Z, he, ye]);
  var U = (0, Ee.useRef)(null);
  U.current = function (qe) {
    G && oe(qe || "");
  };
  var bt = x.toLocaleLowerCase(),
    st = b.toLocaleLowerCase();
  if (!st.length && (lr && (st = lr.lang || lr.title || ""), Yt && (st = Yt.lang || Yt.title || ""), !st.length)) {
    var qe = So();
    qe && (st = (qe.lang || qe.title || "").toLocaleLowerCase());
  }
  var Lr = Math.round(S * t * d),
    Pn = Math.round(Lr / 2),
    Sa = va("video-params") || {
      w: 0,
      h: 0,
      aspect: 0
    },
    Hr = va("video-target-params") || {
      w: 0,
      h: 0,
      aspect: 0
    },
    Ea = Hr.w / Hr.h,
    _o = Hr.w,
    Ei = Hr.h;
  Ea <= Sa.aspect ? Ei = Hr.w / Sa.aspect : _o = Hr.w / Sa.aspect;
  var Fr = _o / Sa.w,
    Nc = Ei / Sa.h,
    Ao = Math.min(Fr, Nc),
    nn = function nn(qe, Te) {
      // Local fix: word lookup also works on the original subtitle track.
      var lt = Te;
      V(lt), oe(Q.current || ""), vi("sub-visibility", !lt);
    },
    jn = /*#__PURE__*/function () {
      var _jn = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(qe) {
        var Te, _t4, _t5, _t6;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.n) {
            case 0:
              Te = Ce.current;
              _t4 = Te === qe && qe !== 0;
              if (_t4) {
                _context2.n = 8;
                break;
              }
              if (!(Te === 1)) {
                _context2.n = 2;
                break;
              }
              _context2.n = 1;
              return qo({
                targetLang: bt,
                sourceLang: st,
                dual: !1,
                firstFontSize: Lr,
                secondFontSize: Pn,
                firstSubColor: O,
                firstSubFontface: C,
                secondSubFontface: _,
                secondSubColor: T,
                subOutputPath: q,
                maxChunkChars: M,
                maxChunkEncodeChars: B
              });
            case 1:
              _context2.n = 3;
              break;
            case 2:
              _t5 = Te === 2;
              if (!_t5) {
                _context2.n = 3;
                break;
              }
              _context2.n = 3;
              return qo({
                targetLang: bt,
                sourceLang: st,
                dual: !0,
                firstFontSize: Lr,
                secondFontSize: Pn,
                firstSubColor: O,
                firstSubFontface: C,
                secondSubFontface: _,
                secondSubColor: T,
                subOutputPath: q,
                maxChunkChars: M,
                maxChunkEncodeChars: B
              });
            case 3:
              if (!(qe === 1)) {
                _context2.n = 5;
                break;
              }
              Pr("Translating...", 0);
              _context2.n = 4;
              return qo({
                targetLang: bt,
                sourceLang: st,
                dual: !1,
                firstFontSize: Lr,
                secondFontSize: Pn,
                firstSubColor: O,
                firstSubFontface: C,
                secondSubFontface: _,
                secondSubColor: T,
                subOutputPath: q,
                maxChunkChars: M,
                maxChunkEncodeChars: B
              });
            case 4:
              Eo();
              _context2.n = 7;
              break;
            case 5:
              _t6 = qe === 2;
              if (!_t6) {
                _context2.n = 7;
                break;
              }
              Pr("Translating...", 0);
              _context2.n = 6;
              return qo({
                targetLang: bt,
                sourceLang: st,
                dual: !0,
                firstFontSize: Lr,
                secondFontSize: Pn,
                firstSubColor: O,
                firstSubFontface: C,
                secondSubFontface: _,
                secondSubColor: T,
                subOutputPath: q,
                maxChunkChars: M,
                maxChunkEncodeChars: B
              });
            case 6:
              Eo();
            case 7:
              X(qe);
              nn(qe, It.current);
            case 8:
              return _context2.a(2);
          }
        }, _callee2);
      }));
      function jn(_x30) {
        return _jn.apply(this, arguments);
      }
      return jn;
    }(),
    Ti = /*#__PURE__*/function () {
      var _Ti = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
        var Te, lt, _t7, _t8;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.n) {
            case 0:
              if (!(!j.current || !So())) {
                _context3.n = 1;
                break;
              }
              return _context3.a(2);
            case 1:
              j.current = !1;
              Te = F.current;
              if (Te) {
                _context3.n = 2;
                break;
              }
              return _context3.a(2);
            case 2:
              lt = Ce.current;
              _t7 = lt !== 0;
              if (!_t7) {
                _context3.n = 6;
                break;
              }
              Pr("Auto Translating...", 0);
              if (!(lt === 1)) {
                _context3.n = 4;
                break;
              }
              _context3.n = 3;
              return qo(_objectSpread(_objectSpread({}, Te), {}, {
                dual: !1
              }));
            case 3:
              _context3.n = 5;
              break;
            case 4:
              _t8 = lt === 2;
              if (!_t8) {
                _context3.n = 5;
                break;
              }
              _context3.n = 5;
              return qo(_objectSpread(_objectSpread({}, Te), {}, {
                dual: !0
              }));
            case 5:
              Eo();
            case 6:
              return _context3.a(2);
          }
        }, _callee3);
      }));
      function Ti() {
        return _Ti.apply(this, arguments);
      }
      return Ti;
    }();
  (0, Ee.useEffect)(function () {
    wn("cycle-translate-mode", function () {
      if (!So()) {
        Pr("subtitle not found");
        return;
      }
      if (!yc()) {
        Pr("ffmpeg not found");
        return;
      }
      if (!ns("curl")) {
        Pr("curl not found");
        return;
      }
      var lt = 0;
      switch (Ce.current) {
        case 0:
          lt = 1, Pr("Mode: Translate");
          break;
        case 1:
          lt = 2, Pr("Mode: Dual");
          break;
        case 2:
          lt = 0, Pr("Mode: None");
          break;
      }
      jn(lt);
    }), wn("toggle-interactive-translate", function () {
      var Te = !It.current;
      ue(Te), nn(Ce.current, Te), Pr("Interactive: ".concat(Te ? "On" : "Off"));
      mp.commandv("script-message-to", "osc", "osc-visibility", Te ? "never" : "auto", "no-osd");
    }), wn("toggle-auto-translate", function () {
      var Te = !rt.current;
      xe(Te), Pr("Auto Translate: ".concat(Te ? "On" : "Off"));
    }), Nn("sub-text", "string", function (Te, lt) {
      var _U$current;
      (_U$current = U.current) !== null && _U$current !== void 0 && _U$current.call(U, lt), Q.current = lt;
    }), new rs("track-list").observe(Ti), Nn("sid", "native", Ti);
  }, []), F.current = {
    targetLang: bt,
    sourceLang: st,
    firstFontSize: Lr,
    secondFontSize: Pn,
    firstSubColor: O,
    firstSubFontface: C,
    secondSubFontface: _,
    secondSubColor: T,
    subOutputPath: q,
    maxChunkChars: M,
    maxChunkEncodeChars: B
  }, (0, Ee.useEffect)(function () {
    if (!H) return;
    if (Eo(), gj(), !rt.current) {
      X(0), nn(0, It.current);
      return;
    }
    if (Ce.current !== 0) return j.current = !0, Ti(), function () {
      j.current = !1, Eo();
    };
  }, [H]);
  var qi = !!Yt;
  return G && Ee.default.createElement(On, _objectSpread({
    display: "flex",
    position: "absolute",
    width: "100%",
    height: "100%",
    flexDirection: "column",
    justifyContent: "end",
    alignItems: "center"
  }, e), te.trim().replaceAll("\r\n", "\n").split("\n").map(function (qe, Te) {
    return Ee.default.createElement(Whe, {
      videoScale: Ao,
      isDual: qi,
      key: [qe, Te].join(),
      line: qe,
      lineIndex: Te,
      subConfig: {
        subFontSize: t,
        subColor: a,
        subBackColor: o,
        subBackColorHover: s,
        subColorHover: l,
        subBold: f,
        subScale: d,
        subOutlineSize: m,
        subOutlineColor: g,
        targetLang: bt,
        sourceLang: st,
        subZIndex: y,
        subSrtScale: S,
        firstSubColor: O,
        firstSubFontface: C,
        secondSubFontface: _,
        secondSubColor: T,
        subOutputPath: q,
        maxChunkChars: M,
        maxChunkEncodeChars: B
      }
    });
  }));
}
var $he = "@mpv-easy/translate",
  ege = _objectSpread(_objectSpread({}, ds), nv),
  HBe = function HBe(e, t) {
    return {
      name: $he,
      defaultConfig: ege,
      create: function create() {},
      destroy: function destroy() {}
    };
  };
var ms = W(wt());
var _ds$nv$_P$subScale$su = _objectSpread(_objectSpread(_objectSpread(_objectSpread({}, ds), nv), _P("mpv-easy-translate", {
    "sub-color": {
      type: "color",
      key: "subColor"
    },
    "sub-back-color": {
      type: "color",
      key: "subBackColor"
    },
    "sub-back-color-hover": {
      type: "color",
      key: "subBackColorHover"
    },
    "sub-color-hover": {
      type: "color",
      key: "subColorHover"
    },
    "sub-bold": {
      type: "boolean",
      key: "subBold"
    },
    "sub-outline-size": {
      type: "number",
      key: "subOutlineSize"
    },
    "sub-outline-color": {
      type: "color",
      key: "subOutlineColor"
    },
    "sub-zindex": {
      type: "number",
      key: "subZIndex"
    },
    "tooltip-font-size": {
      type: "number",
      key: "tooltioFontSize"
    },
    "tooltip-color": {
      type: "color",
      key: "tooltipColor"
    },
    "tooltip-back-color": {
      type: "color",
      key: "tooltipBackColor"
    },
    "tooltip-scale": {
      type: "number",
      key: "tooltipScale"
    },
    "tooltip-bold": {
      type: "boolean",
      key: "tooltipBold"
    },
    "tooltip-outline-size": {
      type: "number",
      key: "tooltipOutlineSize"
    },
    "tooltip-outline-color": {
      type: "color",
      key: "tooltipOutlineColor"
    },
    "tooltip-max-width": {
      type: "number",
      key: "tooltipMaxWidth"
    },
    "tooltip-zindex": {
      type: "number",
      key: "tooltipZIndex"
    },
    "tooltip-left": {
      type: "number",
      key: "tooltipLeft"
    },
    "tooltip-bottom": {
      type: "number",
      key: "tooltipBottom"
    },
    "target-lang": {
      type: "string",
      key: "targetLang"
    },
    "source-lang": {
      type: "string",
      key: "sourceLang"
    },
    "sub-srt-scale": {
      type: "number",
      key: "subSrtScale"
    },
    "first-sub-color": {
      type: "string",
      key: "firstSubColor"
    },
    "second-sub-color": {
      type: "string",
      key: "secondSubColor"
    },
    "first-sub-fontface": {
      type: "string",
      key: "firstSubFontface"
    },
    "second-sub-fontface": {
      type: "string",
      key: "secondSubFontface"
    },
    "sub-output-path": {
      type: "string",
      key: "subOutputPath"
    },
    "max-chunk-chars": {
      type: "number",
      key: "maxChunkChars"
    },
    "max-chunk-encode-chars": {
      type: "number",
      key: "maxChunkEncodeChars"
    }
  })), {}, {
    subScale: mi("sub-scale", 1),
    subFontSize: mi("sub-font-size", 38)
  }),
  tge = _ds$nv$_P$subScale$su.subFontSize,
  rge = _ds$nv$_P$subScale$su.subColor,
  nge = _ds$nv$_P$subScale$su.subBackColor,
  age = _ds$nv$_P$subScale$su.subBackColorHover,
  ige = _ds$nv$_P$subScale$su.subColorHover,
  oge = _ds$nv$_P$subScale$su.subBold,
  uge = _ds$nv$_P$subScale$su.subScale,
  sge = _ds$nv$_P$subScale$su.subOutlineSize,
  lge = _ds$nv$_P$subScale$su.subOutlineColor,
  cge = _ds$nv$_P$subScale$su.subZIndex,
  fge = _ds$nv$_P$subScale$su.targetLang,
  pge = _ds$nv$_P$subScale$su.sourceLang,
  dge = _ds$nv$_P$subScale$su.tooltioFontSize,
  mge = _ds$nv$_P$subScale$su.tooltipColor,
  vge = _ds$nv$_P$subScale$su.tooltipBackColor,
  hge = _ds$nv$_P$subScale$su.tooltipScale,
  gge = _ds$nv$_P$subScale$su.tooltipBold,
  yge = _ds$nv$_P$subScale$su.tooltipOutlineSize,
  xge = _ds$nv$_P$subScale$su.tooltipOutlineColor,
  bge = _ds$nv$_P$subScale$su.tooltipMaxWidth,
  Sge = _ds$nv$_P$subScale$su.tooltipZIndex,
  Ege = _ds$nv$_P$subScale$su.tooltipLeft,
  Tge = _ds$nv$_P$subScale$su.tooltipBottom,
  qge = _ds$nv$_P$subScale$su.firstSubColor,
  _ge = _ds$nv$_P$subScale$su.secondSubColor,
  Age = _ds$nv$_P$subScale$su.firstSubFontface,
  Oge = _ds$nv$_P$subScale$su.secondSubFontface,
  Cge = _ds$nv$_P$subScale$su.subOutputPath,
  Rge = _ds$nv$_P$subScale$su.maxChunkChars,
  Nge = _ds$nv$_P$subScale$su.maxChunkEncodeChars;
function wge() {
  var e = FP("mouse-pos")[0];
  return ms.default.createElement(ms.default.Fragment, null, ms.default.createElement(LP, {
    mousePos: e,
    zIndex: Sge,
    maxWidth: bge,
    backgroundColor: vge,
    fontSize: dge * hge,
    color: mge,
    fontWeight: gge ? "bold" : "normal",
    borderColor: xge,
    borderSize: yge,
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  }), ms.default.createElement(Ej, {
    zIndex: cge,
    subFontSize: tge,
    subScale: uge,
    subColor: rge,
    subBold: oge,
    subOutlineSize: sge,
    subOutlineColor: lge,
    sourceLang: pge,
    targetLang: fge,
    subBackColor: nge,
    subBackColorHover: age,
    subColorHover: ige,
    left: Ege,
    bottom: Tge,
    firstSubColor: qge,
    secondSubColor: _ge,
    firstSubFontface: Age,
    secondSubFontface: Oge,
    subOutputPath: Cge,
    maxChunkChars: Rge,
    maxChunkEncodeChars: Nge
  }));
}
// Local adapter: the Google dictionary endpoint works when the gtx endpoint
// is rate-limited. Keep successful results in memory for this mpv session.
var localWordTranslations = {};
Rc = function (text, target, source) {
  if (!text.trim().length) return Promise.resolve("");
  var from = (source || "en").split("-")[0];
  var to = (target || "ru").split("-")[0];
  var key = from + "|" + to + "|" + text;
  if (localWordTranslations[key]) return localWordTranslations[key];
  var url = "https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=" +
    encodeURIComponent(from) + "&tl=" + encodeURIComponent(to) + "&q=" + encodeURIComponent(text);
  localWordTranslations[key] = ga(url).then(function (response) {
    return response.json();
  }).then(function (data) {
    var translated = typeof data[0] === "string" ? data[0] : data[0][0];
    if (typeof translated !== "string" || !translated.length) throw new Error("Empty translation");
    return translated;
  }).catch(function (error) {
    delete localWordTranslations[key];
    mp.msg.warn("Word translation failed: " + error);
    return "Перевод недоступен. Попробуйте ещё раз.";
  });
  return localWordTranslations[key];
};
// Enable native mouse clicks for the standalone translation overlay.
mj(ms.default.createElement(wge, null), {mouseKeyBinding: true});
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

buffer/index.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <https://feross.org>
   * @license  MIT
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-reconciler/cjs/react-reconciler.production.js:
  (**
   * @license React
   * react-reconciler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-reconciler/cjs/react-reconciler-constants.production.js:
  (**
   * @license React
   * react-reconciler-constants.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lodash-es/lodash.js:
  (**
   * @license
   * Lodash (Custom Build) <https://lodash.com/>
   * Build: `lodash modularize exports="es" --repo lodash/lodash#4.18.1 -o ./`
   * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
   * Released under MIT license <https://lodash.com/license>
   * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
   * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
   *)
*/
