const addPolyfills = () => {
  // https://mzl.la/2jU44lN
  Array.prototype.find ||
    Object.defineProperty(Array.prototype, "find", {
      value: function (r) {
        if (null == this) throw new TypeError('"this" is null or not defined');
        var e = Object(this),
          t = e.length >>> 0;
        if ("function" != typeof r) throw new TypeError("predicate must be a function");
        for (var n = arguments[1], i = 0; i < t; ) {
          var o = e[i];
          if (r.call(n, o, i, e)) return o;
          i++;
        }
      },
      configurable: !0,
      writable: !0,
    });
  Array.prototype.findIndex ||
    Object.defineProperty(Array.prototype, "findIndex", {
      value: function (r) {
        if (null == this) throw new TypeError('"this" is null or not defined');
        var e = Object(this),
          t = e.length >>> 0;
        if ("function" != typeof r) throw new TypeError("predicate must be a function");
        for (var n = arguments[1], i = 0; i < t; ) {
          var o = e[i];
          if (r.call(n, o, i, e)) return i;
          i++;
        }
        return -1;
      },
      configurable: !0,
      writable: !0,
    });
  Array.prototype.includes ||
    Object.defineProperty(Array.prototype, "includes", {
      value: function (r, e) {
        if (null == this) throw new TypeError('"this" is null or not defined');
        var t = Object(this),
          n = t.length >>> 0;
        if (0 === n) return !1;
        var i,
          o,
          a = 0 | e,
          u = Math.max(a >= 0 ? a : n - Math.abs(a), 0);
        for (; u < n; ) {
          if ((i = t[u]) === (o = r) || ("number" == typeof i && "number" == typeof o && isNaN(i) && isNaN(o)))
            return !0;
          u++;
        }
        return !1;
      },
    });
};

export default addPolyfills;
