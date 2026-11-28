var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/jszip/dist/jszip.min.js
var require_jszip_min = __commonJS({
  "node_modules/jszip/dist/jszip.min.js"(exports, module) {
    !(function(e) {
      if ("object" == typeof exports && "undefined" != typeof module) module.exports = e();
      else if ("function" == typeof define && define.amd) define([], e);
      else {
        ("undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : this).JSZip = e();
      }
    })(function() {
      return (function s(a, o, h) {
        function u(r, e2) {
          if (!o[r]) {
            if (!a[r]) {
              var t = "function" == typeof __require && __require;
              if (!e2 && t) return t(r, true);
              if (l) return l(r, true);
              var n = new Error("Cannot find module '" + r + "'");
              throw n.code = "MODULE_NOT_FOUND", n;
            }
            var i = o[r] = { exports: {} };
            a[r][0].call(i.exports, function(e3) {
              var t2 = a[r][1][e3];
              return u(t2 || e3);
            }, i, i.exports, s, a, o, h);
          }
          return o[r].exports;
        }
        for (var l = "function" == typeof __require && __require, e = 0; e < h.length; e++) u(h[e]);
        return u;
      })({ 1: [function(e, t, r) {
        "use strict";
        var d = e("./utils"), c = e("./support"), p = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        r.encode = function(e2) {
          for (var t2, r2, n, i, s, a, o, h = [], u = 0, l = e2.length, f = l, c2 = "string" !== d.getTypeOf(e2); u < e2.length; ) f = l - u, n = c2 ? (t2 = e2[u++], r2 = u < l ? e2[u++] : 0, u < l ? e2[u++] : 0) : (t2 = e2.charCodeAt(u++), r2 = u < l ? e2.charCodeAt(u++) : 0, u < l ? e2.charCodeAt(u++) : 0), i = t2 >> 2, s = (3 & t2) << 4 | r2 >> 4, a = 1 < f ? (15 & r2) << 2 | n >> 6 : 64, o = 2 < f ? 63 & n : 64, h.push(p.charAt(i) + p.charAt(s) + p.charAt(a) + p.charAt(o));
          return h.join("");
        }, r.decode = function(e2) {
          var t2, r2, n, i, s, a, o = 0, h = 0, u = "data:";
          if (e2.substr(0, u.length) === u) throw new Error("Invalid base64 input, it looks like a data url.");
          var l, f = 3 * (e2 = e2.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
          if (e2.charAt(e2.length - 1) === p.charAt(64) && f--, e2.charAt(e2.length - 2) === p.charAt(64) && f--, f % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
          for (l = c.uint8array ? new Uint8Array(0 | f) : new Array(0 | f); o < e2.length; ) t2 = p.indexOf(e2.charAt(o++)) << 2 | (i = p.indexOf(e2.charAt(o++))) >> 4, r2 = (15 & i) << 4 | (s = p.indexOf(e2.charAt(o++))) >> 2, n = (3 & s) << 6 | (a = p.indexOf(e2.charAt(o++))), l[h++] = t2, 64 !== s && (l[h++] = r2), 64 !== a && (l[h++] = n);
          return l;
        };
      }, { "./support": 30, "./utils": 32 }], 2: [function(e, t, r) {
        "use strict";
        var n = e("./external"), i = e("./stream/DataWorker"), s = e("./stream/Crc32Probe"), a = e("./stream/DataLengthProbe");
        function o(e2, t2, r2, n2, i2) {
          this.compressedSize = e2, this.uncompressedSize = t2, this.crc32 = r2, this.compression = n2, this.compressedContent = i2;
        }
        o.prototype = { getContentWorker: function() {
          var e2 = new i(n.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new a("data_length")), t2 = this;
          return e2.on("end", function() {
            if (this.streamInfo.data_length !== t2.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
          }), e2;
        }, getCompressedWorker: function() {
          return new i(n.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
        } }, o.createWorkerFrom = function(e2, t2, r2) {
          return e2.pipe(new s()).pipe(new a("uncompressedSize")).pipe(t2.compressWorker(r2)).pipe(new a("compressedSize")).withStreamInfo("compression", t2);
        }, t.exports = o;
      }, { "./external": 6, "./stream/Crc32Probe": 25, "./stream/DataLengthProbe": 26, "./stream/DataWorker": 27 }], 3: [function(e, t, r) {
        "use strict";
        var n = e("./stream/GenericWorker");
        r.STORE = { magic: "\0\0", compressWorker: function() {
          return new n("STORE compression");
        }, uncompressWorker: function() {
          return new n("STORE decompression");
        } }, r.DEFLATE = e("./flate");
      }, { "./flate": 7, "./stream/GenericWorker": 28 }], 4: [function(e, t, r) {
        "use strict";
        var n = e("./utils");
        var o = (function() {
          for (var e2, t2 = [], r2 = 0; r2 < 256; r2++) {
            e2 = r2;
            for (var n2 = 0; n2 < 8; n2++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
            t2[r2] = e2;
          }
          return t2;
        })();
        t.exports = function(e2, t2) {
          return void 0 !== e2 && e2.length ? "string" !== n.getTypeOf(e2) ? (function(e3, t3, r2, n2) {
            var i = o, s = n2 + r2;
            e3 ^= -1;
            for (var a = n2; a < s; a++) e3 = e3 >>> 8 ^ i[255 & (e3 ^ t3[a])];
            return -1 ^ e3;
          })(0 | t2, e2, e2.length, 0) : (function(e3, t3, r2, n2) {
            var i = o, s = n2 + r2;
            e3 ^= -1;
            for (var a = n2; a < s; a++) e3 = e3 >>> 8 ^ i[255 & (e3 ^ t3.charCodeAt(a))];
            return -1 ^ e3;
          })(0 | t2, e2, e2.length, 0) : 0;
        };
      }, { "./utils": 32 }], 5: [function(e, t, r) {
        "use strict";
        r.base64 = false, r.binary = false, r.dir = false, r.createFolders = true, r.date = null, r.compression = null, r.compressionOptions = null, r.comment = null, r.unixPermissions = null, r.dosPermissions = null;
      }, {}], 6: [function(e, t, r) {
        "use strict";
        var n = null;
        n = "undefined" != typeof Promise ? Promise : e("lie"), t.exports = { Promise: n };
      }, { lie: 37 }], 7: [function(e, t, r) {
        "use strict";
        var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Uint32Array, i = e("pako"), s = e("./utils"), a = e("./stream/GenericWorker"), o = n ? "uint8array" : "array";
        function h(e2, t2) {
          a.call(this, "FlateWorker/" + e2), this._pako = null, this._pakoAction = e2, this._pakoOptions = t2, this.meta = {};
        }
        r.magic = "\b\0", s.inherits(h, a), h.prototype.processChunk = function(e2) {
          this.meta = e2.meta, null === this._pako && this._createPako(), this._pako.push(s.transformTo(o, e2.data), false);
        }, h.prototype.flush = function() {
          a.prototype.flush.call(this), null === this._pako && this._createPako(), this._pako.push([], true);
        }, h.prototype.cleanUp = function() {
          a.prototype.cleanUp.call(this), this._pako = null;
        }, h.prototype._createPako = function() {
          this._pako = new i[this._pakoAction]({ raw: true, level: this._pakoOptions.level || -1 });
          var t2 = this;
          this._pako.onData = function(e2) {
            t2.push({ data: e2, meta: t2.meta });
          };
        }, r.compressWorker = function(e2) {
          return new h("Deflate", e2);
        }, r.uncompressWorker = function() {
          return new h("Inflate", {});
        };
      }, { "./stream/GenericWorker": 28, "./utils": 32, pako: 38 }], 8: [function(e, t, r) {
        "use strict";
        function A(e2, t2) {
          var r2, n2 = "";
          for (r2 = 0; r2 < t2; r2++) n2 += String.fromCharCode(255 & e2), e2 >>>= 8;
          return n2;
        }
        function n(e2, t2, r2, n2, i2, s2) {
          var a, o, h = e2.file, u = e2.compression, l = s2 !== O.utf8encode, f = I.transformTo("string", s2(h.name)), c = I.transformTo("string", O.utf8encode(h.name)), d = h.comment, p = I.transformTo("string", s2(d)), m = I.transformTo("string", O.utf8encode(d)), _ = c.length !== h.name.length, g = m.length !== d.length, b = "", v = "", y = "", w = h.dir, k = h.date, x = { crc32: 0, compressedSize: 0, uncompressedSize: 0 };
          t2 && !r2 || (x.crc32 = e2.crc32, x.compressedSize = e2.compressedSize, x.uncompressedSize = e2.uncompressedSize);
          var S = 0;
          t2 && (S |= 8), l || !_ && !g || (S |= 2048);
          var z = 0, C = 0;
          w && (z |= 16), "UNIX" === i2 ? (C = 798, z |= (function(e3, t3) {
            var r3 = e3;
            return e3 || (r3 = t3 ? 16893 : 33204), (65535 & r3) << 16;
          })(h.unixPermissions, w)) : (C = 20, z |= (function(e3) {
            return 63 & (e3 || 0);
          })(h.dosPermissions)), a = k.getUTCHours(), a <<= 6, a |= k.getUTCMinutes(), a <<= 5, a |= k.getUTCSeconds() / 2, o = k.getUTCFullYear() - 1980, o <<= 4, o |= k.getUTCMonth() + 1, o <<= 5, o |= k.getUTCDate(), _ && (v = A(1, 1) + A(B(f), 4) + c, b += "up" + A(v.length, 2) + v), g && (y = A(1, 1) + A(B(p), 4) + m, b += "uc" + A(y.length, 2) + y);
          var E = "";
          return E += "\n\0", E += A(S, 2), E += u.magic, E += A(a, 2), E += A(o, 2), E += A(x.crc32, 4), E += A(x.compressedSize, 4), E += A(x.uncompressedSize, 4), E += A(f.length, 2), E += A(b.length, 2), { fileRecord: R.LOCAL_FILE_HEADER + E + f + b, dirRecord: R.CENTRAL_FILE_HEADER + A(C, 2) + E + A(p.length, 2) + "\0\0\0\0" + A(z, 4) + A(n2, 4) + f + b + p };
        }
        var I = e("../utils"), i = e("../stream/GenericWorker"), O = e("../utf8"), B = e("../crc32"), R = e("../signature");
        function s(e2, t2, r2, n2) {
          i.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = t2, this.zipPlatform = r2, this.encodeFileName = n2, this.streamFiles = e2, this.accumulate = false, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
        }
        I.inherits(s, i), s.prototype.push = function(e2) {
          var t2 = e2.meta.percent || 0, r2 = this.entriesCount, n2 = this._sources.length;
          this.accumulate ? this.contentBuffer.push(e2) : (this.bytesWritten += e2.data.length, i.prototype.push.call(this, { data: e2.data, meta: { currentFile: this.currentFile, percent: r2 ? (t2 + 100 * (r2 - n2 - 1)) / r2 : 100 } }));
        }, s.prototype.openedSource = function(e2) {
          this.currentSourceOffset = this.bytesWritten, this.currentFile = e2.file.name;
          var t2 = this.streamFiles && !e2.file.dir;
          if (t2) {
            var r2 = n(e2, t2, false, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({ data: r2.fileRecord, meta: { percent: 0 } });
          } else this.accumulate = true;
        }, s.prototype.closedSource = function(e2) {
          this.accumulate = false;
          var t2 = this.streamFiles && !e2.file.dir, r2 = n(e2, t2, true, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          if (this.dirRecords.push(r2.dirRecord), t2) this.push({ data: (function(e3) {
            return R.DATA_DESCRIPTOR + A(e3.crc32, 4) + A(e3.compressedSize, 4) + A(e3.uncompressedSize, 4);
          })(e2), meta: { percent: 100 } });
          else for (this.push({ data: r2.fileRecord, meta: { percent: 0 } }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
          this.currentFile = null;
        }, s.prototype.flush = function() {
          for (var e2 = this.bytesWritten, t2 = 0; t2 < this.dirRecords.length; t2++) this.push({ data: this.dirRecords[t2], meta: { percent: 100 } });
          var r2 = this.bytesWritten - e2, n2 = (function(e3, t3, r3, n3, i2) {
            var s2 = I.transformTo("string", i2(n3));
            return R.CENTRAL_DIRECTORY_END + "\0\0\0\0" + A(e3, 2) + A(e3, 2) + A(t3, 4) + A(r3, 4) + A(s2.length, 2) + s2;
          })(this.dirRecords.length, r2, e2, this.zipComment, this.encodeFileName);
          this.push({ data: n2, meta: { percent: 100 } });
        }, s.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
        }, s.prototype.registerPrevious = function(e2) {
          this._sources.push(e2);
          var t2 = this;
          return e2.on("data", function(e3) {
            t2.processChunk(e3);
          }), e2.on("end", function() {
            t2.closedSource(t2.previous.streamInfo), t2._sources.length ? t2.prepareNextSource() : t2.end();
          }), e2.on("error", function(e3) {
            t2.error(e3);
          }), this;
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), true) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), true));
        }, s.prototype.error = function(e2) {
          var t2 = this._sources;
          if (!i.prototype.error.call(this, e2)) return false;
          for (var r2 = 0; r2 < t2.length; r2++) try {
            t2[r2].error(e2);
          } catch (e3) {
          }
          return true;
        }, s.prototype.lock = function() {
          i.prototype.lock.call(this);
          for (var e2 = this._sources, t2 = 0; t2 < e2.length; t2++) e2[t2].lock();
        }, t.exports = s;
      }, { "../crc32": 4, "../signature": 23, "../stream/GenericWorker": 28, "../utf8": 31, "../utils": 32 }], 9: [function(e, t, r) {
        "use strict";
        var u = e("../compressions"), n = e("./ZipFileWorker");
        r.generateWorker = function(e2, a, t2) {
          var o = new n(a.streamFiles, t2, a.platform, a.encodeFileName), h = 0;
          try {
            e2.forEach(function(e3, t3) {
              h++;
              var r2 = (function(e4, t4) {
                var r3 = e4 || t4, n3 = u[r3];
                if (!n3) throw new Error(r3 + " is not a valid compression method !");
                return n3;
              })(t3.options.compression, a.compression), n2 = t3.options.compressionOptions || a.compressionOptions || {}, i = t3.dir, s = t3.date;
              t3._compressWorker(r2, n2).withStreamInfo("file", { name: e3, dir: i, date: s, comment: t3.comment || "", unixPermissions: t3.unixPermissions, dosPermissions: t3.dosPermissions }).pipe(o);
            }), o.entriesCount = h;
          } catch (e3) {
            o.error(e3);
          }
          return o;
        };
      }, { "../compressions": 3, "./ZipFileWorker": 8 }], 10: [function(e, t, r) {
        "use strict";
        function n() {
          if (!(this instanceof n)) return new n();
          if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
            var e2 = new n();
            for (var t2 in this) "function" != typeof this[t2] && (e2[t2] = this[t2]);
            return e2;
          };
        }
        (n.prototype = e("./object")).loadAsync = e("./load"), n.support = e("./support"), n.defaults = e("./defaults"), n.version = "3.10.2", n.loadAsync = function(e2, t2) {
          return new n().loadAsync(e2, t2);
        }, n.external = e("./external"), t.exports = n;
      }, { "./defaults": 5, "./external": 6, "./load": 11, "./object": 15, "./support": 30 }], 11: [function(e, t, r) {
        "use strict";
        var u = e("./utils"), i = e("./external"), n = e("./utf8"), s = e("./zipEntries"), a = e("./stream/Crc32Probe"), l = e("./nodejsUtils");
        function f(n2) {
          return new i.Promise(function(e2, t2) {
            var r2 = n2.decompressed.getContentWorker().pipe(new a());
            r2.on("error", function(e3) {
              t2(e3);
            }).on("end", function() {
              r2.streamInfo.crc32 !== n2.decompressed.crc32 ? t2(new Error("Corrupted zip : CRC32 mismatch")) : e2();
            }).resume();
          });
        }
        t.exports = function(e2, o) {
          var h = this;
          return o = u.extend(o || {}, { base64: false, checkCRC32: false, optimizedBinaryString: false, createFolders: false, decodeFileName: n.utf8decode }), l.isNode && l.isStream(e2) ? i.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")) : u.prepareContent("the loaded zip file", e2, true, o.optimizedBinaryString, o.base64).then(function(e3) {
            var t2 = new s(o);
            return t2.load(e3), t2;
          }).then(function(e3) {
            var t2 = [i.Promise.resolve(e3)], r2 = e3.files;
            if (o.checkCRC32) for (var n2 = 0; n2 < r2.length; n2++) t2.push(f(r2[n2]));
            return i.Promise.all(t2);
          }).then(function(e3) {
            for (var t2 = e3.shift(), r2 = t2.files, n2 = 0; n2 < r2.length; n2++) {
              var i2 = r2[n2], s2 = i2.fileNameStr, a2 = u.resolve(i2.fileNameStr);
              h.file(a2, i2.decompressed, { binary: true, optimizedBinaryString: true, date: i2.date, dir: i2.dir, comment: i2.fileCommentStr.length ? i2.fileCommentStr : null, unixPermissions: i2.unixPermissions, dosPermissions: i2.dosPermissions, createFolders: o.createFolders }), i2.dir || (h.file(a2).unsafeOriginalName = s2);
            }
            return t2.zipComment.length && (h.comment = t2.zipComment), h;
          });
        };
      }, { "./external": 6, "./nodejsUtils": 14, "./stream/Crc32Probe": 25, "./utf8": 31, "./utils": 32, "./zipEntries": 33 }], 12: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("../stream/GenericWorker");
        function s(e2, t2) {
          i.call(this, "Nodejs stream input adapter for " + e2), this._upstreamEnded = false, this._bindStream(t2);
        }
        n.inherits(s, i), s.prototype._bindStream = function(e2) {
          var t2 = this;
          (this._stream = e2).pause(), e2.on("data", function(e3) {
            t2.push({ data: e3, meta: { percent: 0 } });
          }).on("error", function(e3) {
            t2.isPaused ? this.generatedError = e3 : t2.error(e3);
          }).on("end", function() {
            t2.isPaused ? t2._upstreamEnded = true : t2.end();
          });
        }, s.prototype.pause = function() {
          return !!i.prototype.pause.call(this) && (this._stream.pause(), true);
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), true);
        }, t.exports = s;
      }, { "../stream/GenericWorker": 28, "../utils": 32 }], 13: [function(e, t, r) {
        "use strict";
        var i = e("readable-stream").Readable;
        function n(e2, t2, r2) {
          i.call(this, t2), this._helper = e2;
          var n2 = this;
          e2.on("data", function(e3, t3) {
            n2.push(e3) || n2._helper.pause(), r2 && r2(t3);
          }).on("error", function(e3) {
            n2.emit("error", e3);
          }).on("end", function() {
            n2.push(null);
          });
        }
        e("../utils").inherits(n, i), n.prototype._read = function() {
          this._helper.resume();
        }, t.exports = n;
      }, { "../utils": 32, "readable-stream": 16 }], 14: [function(e, t, r) {
        "use strict";
        t.exports = { isNode: "undefined" != typeof Buffer, newBufferFrom: function(e2, t2) {
          if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(e2, t2);
          if ("number" == typeof e2) throw new Error('The "data" argument must not be a number');
          return new Buffer(e2, t2);
        }, allocBuffer: function(e2) {
          if (Buffer.alloc) return Buffer.alloc(e2);
          var t2 = new Buffer(e2);
          return t2.fill(0), t2;
        }, isBuffer: function(e2) {
          return Buffer.isBuffer(e2);
        }, isStream: function(e2) {
          return e2 && "function" == typeof e2.on && "function" == typeof e2.pause && "function" == typeof e2.resume;
        } };
      }, {}], 15: [function(e, t, r) {
        "use strict";
        function s(e2, t2, r2) {
          var n2, i2 = u.getTypeOf(t2), s2 = u.extend(r2 || {}, f);
          s2.date = s2.date || /* @__PURE__ */ new Date(), null !== s2.compression && (s2.compression = s2.compression.toUpperCase()), "string" == typeof s2.unixPermissions && (s2.unixPermissions = parseInt(s2.unixPermissions, 8)), s2.unixPermissions && 16384 & s2.unixPermissions && (s2.dir = true), s2.dosPermissions && 16 & s2.dosPermissions && (s2.dir = true), s2.dir && (e2 = g(e2)), s2.createFolders && (n2 = _(e2)) && b.call(this, n2, true);
          var a2 = "string" === i2 && false === s2.binary && false === s2.base64;
          r2 && void 0 !== r2.binary || (s2.binary = !a2), (t2 instanceof c && 0 === t2.uncompressedSize || s2.dir || !t2 || 0 === t2.length) && (s2.base64 = false, s2.binary = true, t2 = "", s2.compression = "STORE", i2 = "string");
          var o2 = null;
          o2 = t2 instanceof c || t2 instanceof l ? t2 : p.isNode && p.isStream(t2) ? new m(e2, t2) : u.prepareContent(e2, t2, s2.binary, s2.optimizedBinaryString, s2.base64);
          var h2 = new d(e2, o2, s2);
          this.files[e2] = h2;
        }
        var i = e("./utf8"), u = e("./utils"), l = e("./stream/GenericWorker"), a = e("./stream/StreamHelper"), f = e("./defaults"), c = e("./compressedObject"), d = e("./zipObject"), o = e("./generate"), p = e("./nodejsUtils"), m = e("./nodejs/NodejsStreamInputAdapter"), _ = function(e2) {
          "/" === e2.slice(-1) && (e2 = e2.substring(0, e2.length - 1));
          var t2 = e2.lastIndexOf("/");
          return 0 < t2 ? e2.substring(0, t2) : "";
        }, g = function(e2) {
          return "/" !== e2.slice(-1) && (e2 += "/"), e2;
        }, b = function(e2, t2) {
          return t2 = void 0 !== t2 ? t2 : f.createFolders, e2 = g(e2), this.files[e2] || s.call(this, e2, null, { dir: true, createFolders: t2 }), this.files[e2];
        };
        function h(e2) {
          return "[object RegExp]" === Object.prototype.toString.call(e2);
        }
        var n = { load: function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, forEach: function(e2) {
          var t2, r2, n2;
          for (t2 in this.files) n2 = this.files[t2], (r2 = t2.slice(this.root.length, t2.length)) && t2.slice(0, this.root.length) === this.root && e2(r2, n2);
        }, filter: function(r2) {
          var n2 = [];
          return this.forEach(function(e2, t2) {
            r2(e2, t2) && n2.push(t2);
          }), n2;
        }, file: function(e2, t2, r2) {
          if (1 !== arguments.length) return e2 = this.root + e2, s.call(this, e2, t2, r2), this;
          if (h(e2)) {
            var n2 = e2;
            return this.filter(function(e3, t3) {
              return !t3.dir && n2.test(e3);
            });
          }
          var i2 = this.files[this.root + e2];
          return i2 && !i2.dir ? i2 : null;
        }, folder: function(r2) {
          if (!r2) return this;
          if (h(r2)) return this.filter(function(e3, t3) {
            return t3.dir && r2.test(e3);
          });
          var e2 = this.root + r2, t2 = b.call(this, e2), n2 = this.clone();
          return n2.root = t2.name, n2;
        }, remove: function(r2) {
          r2 = this.root + r2;
          var e2 = this.files[r2];
          if (e2 || ("/" !== r2.slice(-1) && (r2 += "/"), e2 = this.files[r2]), e2 && !e2.dir) delete this.files[r2];
          else for (var t2 = this.filter(function(e3, t3) {
            return t3.name.slice(0, r2.length) === r2;
          }), n2 = 0; n2 < t2.length; n2++) delete this.files[t2[n2].name];
          return this;
        }, generate: function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, generateInternalStream: function(e2) {
          var t2, r2 = {};
          try {
            if ((r2 = u.extend(e2 || {}, { streamFiles: false, compression: "STORE", compressionOptions: null, type: "", platform: "DOS", comment: null, mimeType: "application/zip", encodeFileName: i.utf8encode })).type = r2.type.toLowerCase(), r2.compression = r2.compression.toUpperCase(), "binarystring" === r2.type && (r2.type = "string"), !r2.type) throw new Error("No output type specified.");
            u.checkSupport(r2.type), "darwin" !== r2.platform && "freebsd" !== r2.platform && "linux" !== r2.platform && "sunos" !== r2.platform || (r2.platform = "UNIX"), "win32" === r2.platform && (r2.platform = "DOS");
            var n2 = r2.comment || this.comment || "";
            t2 = o.generateWorker(this, r2, n2);
          } catch (e3) {
            (t2 = new l("error")).error(e3);
          }
          return new a(t2, r2.type || "string", r2.mimeType);
        }, generateAsync: function(e2, t2) {
          return this.generateInternalStream(e2).accumulate(t2);
        }, generateNodeStream: function(e2, t2) {
          return (e2 = e2 || {}).type || (e2.type = "nodebuffer"), this.generateInternalStream(e2).toNodejsStream(t2);
        } };
        t.exports = n;
      }, { "./compressedObject": 2, "./defaults": 5, "./generate": 9, "./nodejs/NodejsStreamInputAdapter": 12, "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31, "./utils": 32, "./zipObject": 35 }], 16: [function(e, t, r) {
        "use strict";
        t.exports = e("stream");
      }, { stream: void 0 }], 17: [function(e, t, r) {
        "use strict";
        var n = e("./DataReader");
        function i(e2) {
          n.call(this, e2);
          for (var t2 = 0; t2 < this.data.length; t2++) e2[t2] = 255 & e2[t2];
        }
        e("../utils").inherits(i, n), i.prototype.byteAt = function(e2) {
          return this.data[this.zero + e2];
        }, i.prototype.lastIndexOfSignature = function(e2) {
          for (var t2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), n2 = e2.charCodeAt(2), i2 = e2.charCodeAt(3), s = this.length - 4; 0 <= s; --s) if (this.data[s] === t2 && this.data[s + 1] === r2 && this.data[s + 2] === n2 && this.data[s + 3] === i2) return s - this.zero;
          return -1;
        }, i.prototype.readAndCheckSignature = function(e2) {
          var t2 = e2.charCodeAt(0), r2 = e2.charCodeAt(1), n2 = e2.charCodeAt(2), i2 = e2.charCodeAt(3), s = this.readData(4);
          return t2 === s[0] && r2 === s[1] && n2 === s[2] && i2 === s[3];
        }, i.prototype.readData = function(e2) {
          if (this.checkOffset(e2), 0 === e2) return [];
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./DataReader": 18 }], 18: [function(e, t, r) {
        "use strict";
        var n = e("../utils");
        function i(e2) {
          this.data = e2, this.length = e2.length, this.index = 0, this.zero = 0;
        }
        i.prototype = { checkOffset: function(e2) {
          this.checkIndex(this.index + e2);
        }, checkIndex: function(e2) {
          if (this.length < this.zero + e2 || e2 < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + e2 + "). Corrupted zip ?");
        }, setIndex: function(e2) {
          this.checkIndex(e2), this.index = e2;
        }, skip: function(e2) {
          this.setIndex(this.index + e2);
        }, byteAt: function() {
        }, readInt: function(e2) {
          var t2, r2 = 0;
          for (this.checkOffset(e2), t2 = this.index + e2 - 1; t2 >= this.index; t2--) r2 = (r2 << 8) + this.byteAt(t2);
          return this.index += e2, r2;
        }, readString: function(e2) {
          return n.transformTo("string", this.readData(e2));
        }, readData: function() {
        }, lastIndexOfSignature: function() {
        }, readAndCheckSignature: function() {
        }, readDate: function() {
          var e2 = this.readInt(4);
          return new Date(Date.UTC(1980 + (e2 >> 25 & 127), (e2 >> 21 & 15) - 1, e2 >> 16 & 31, e2 >> 11 & 31, e2 >> 5 & 63, (31 & e2) << 1));
        } }, t.exports = i;
      }, { "../utils": 32 }], 19: [function(e, t, r) {
        "use strict";
        var n = e("./Uint8ArrayReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.readData = function(e2) {
          this.checkOffset(e2);
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./Uint8ArrayReader": 21 }], 20: [function(e, t, r) {
        "use strict";
        var n = e("./DataReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.byteAt = function(e2) {
          return this.data.charCodeAt(this.zero + e2);
        }, i.prototype.lastIndexOfSignature = function(e2) {
          return this.data.lastIndexOf(e2) - this.zero;
        }, i.prototype.readAndCheckSignature = function(e2) {
          return e2 === this.readData(4);
        }, i.prototype.readData = function(e2) {
          this.checkOffset(e2);
          var t2 = this.data.slice(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./DataReader": 18 }], 21: [function(e, t, r) {
        "use strict";
        var n = e("./ArrayReader");
        function i(e2) {
          n.call(this, e2);
        }
        e("../utils").inherits(i, n), i.prototype.readData = function(e2) {
          if (this.checkOffset(e2), 0 === e2) return new Uint8Array(0);
          var t2 = this.data.subarray(this.zero + this.index, this.zero + this.index + e2);
          return this.index += e2, t2;
        }, t.exports = i;
      }, { "../utils": 32, "./ArrayReader": 17 }], 22: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("../support"), s = e("./ArrayReader"), a = e("./StringReader"), o = e("./NodeBufferReader"), h = e("./Uint8ArrayReader");
        t.exports = function(e2) {
          var t2 = n.getTypeOf(e2);
          return n.checkSupport(t2), "string" !== t2 || i.uint8array ? "nodebuffer" === t2 ? new o(e2) : i.uint8array ? new h(n.transformTo("uint8array", e2)) : new s(n.transformTo("array", e2)) : new a(e2);
        };
      }, { "../support": 30, "../utils": 32, "./ArrayReader": 17, "./NodeBufferReader": 19, "./StringReader": 20, "./Uint8ArrayReader": 21 }], 23: [function(e, t, r) {
        "use strict";
        r.LOCAL_FILE_HEADER = "PK", r.CENTRAL_FILE_HEADER = "PK", r.CENTRAL_DIRECTORY_END = "PK", r.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", r.ZIP64_CENTRAL_DIRECTORY_END = "PK", r.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}], 24: [function(e, t, r) {
        "use strict";
        var n = e("./GenericWorker"), i = e("../utils");
        function s(e2) {
          n.call(this, "ConvertWorker to " + e2), this.destType = e2;
        }
        i.inherits(s, n), s.prototype.processChunk = function(e2) {
          this.push({ data: i.transformTo(this.destType, e2.data), meta: e2.meta });
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 25: [function(e, t, r) {
        "use strict";
        var n = e("./GenericWorker"), i = e("../crc32");
        function s() {
          n.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
        }
        e("../utils").inherits(s, n), s.prototype.processChunk = function(e2) {
          this.streamInfo.crc32 = i(e2.data, this.streamInfo.crc32 || 0), this.push(e2);
        }, t.exports = s;
      }, { "../crc32": 4, "../utils": 32, "./GenericWorker": 28 }], 26: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("./GenericWorker");
        function s(e2) {
          i.call(this, "DataLengthProbe for " + e2), this.propName = e2, this.withStreamInfo(e2, 0);
        }
        n.inherits(s, i), s.prototype.processChunk = function(e2) {
          if (e2) {
            var t2 = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = t2 + e2.data.length;
          }
          i.prototype.processChunk.call(this, e2);
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 27: [function(e, t, r) {
        "use strict";
        var n = e("../utils"), i = e("./GenericWorker");
        function s(e2) {
          i.call(this, "DataWorker");
          var t2 = this;
          this.dataIsReady = false, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = false, e2.then(function(e3) {
            t2.dataIsReady = true, t2.data = e3, t2.max = e3 && e3.length || 0, t2.type = n.getTypeOf(e3), t2.isPaused || t2._tickAndRepeat();
          }, function(e3) {
            t2.error(e3);
          });
        }
        n.inherits(s, i), s.prototype.cleanUp = function() {
          i.prototype.cleanUp.call(this), this.data = null;
        }, s.prototype.resume = function() {
          return !!i.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = true, n.delay(this._tickAndRepeat, [], this)), true);
        }, s.prototype._tickAndRepeat = function() {
          this._tickScheduled = false, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (n.delay(this._tickAndRepeat, [], this), this._tickScheduled = true));
        }, s.prototype._tick = function() {
          if (this.isPaused || this.isFinished) return false;
          var e2 = null, t2 = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) return this.end();
          switch (this.type) {
            case "string":
              e2 = this.data.substring(this.index, t2);
              break;
            case "uint8array":
              e2 = this.data.subarray(this.index, t2);
              break;
            case "array":
            case "nodebuffer":
              e2 = this.data.slice(this.index, t2);
          }
          return this.index = t2, this.push({ data: e2, meta: { percent: this.max ? this.index / this.max * 100 : 0 } });
        }, t.exports = s;
      }, { "../utils": 32, "./GenericWorker": 28 }], 28: [function(e, t, r) {
        "use strict";
        function n(e2) {
          this.name = e2 || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = true, this.isFinished = false, this.isLocked = false, this._listeners = { data: [], end: [], error: [] }, this.previous = null;
        }
        n.prototype = { push: function(e2) {
          this.emit("data", e2);
        }, end: function() {
          if (this.isFinished) return false;
          this.flush();
          try {
            this.emit("end"), this.cleanUp(), this.isFinished = true;
          } catch (e2) {
            this.emit("error", e2);
          }
          return true;
        }, error: function(e2) {
          return !this.isFinished && (this.isPaused ? this.generatedError = e2 : (this.isFinished = true, this.emit("error", e2), this.previous && this.previous.error(e2), this.cleanUp()), true);
        }, on: function(e2, t2) {
          return this._listeners[e2].push(t2), this;
        }, cleanUp: function() {
          this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
        }, emit: function(e2, t2) {
          if (this._listeners[e2]) for (var r2 = 0; r2 < this._listeners[e2].length; r2++) this._listeners[e2][r2].call(this, t2);
        }, pipe: function(e2) {
          return e2.registerPrevious(this);
        }, registerPrevious: function(e2) {
          if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
          this.streamInfo = e2.streamInfo, this.mergeStreamInfo(), this.previous = e2;
          var t2 = this;
          return e2.on("data", function(e3) {
            t2.processChunk(e3);
          }), e2.on("end", function() {
            t2.end();
          }), e2.on("error", function(e3) {
            t2.error(e3);
          }), this;
        }, pause: function() {
          return !this.isPaused && !this.isFinished && (this.isPaused = true, this.previous && this.previous.pause(), true);
        }, resume: function() {
          if (!this.isPaused || this.isFinished) return false;
          var e2 = this.isPaused = false;
          return this.generatedError && (this.error(this.generatedError), e2 = true), this.previous && this.previous.resume(), !e2;
        }, flush: function() {
        }, processChunk: function(e2) {
          this.push(e2);
        }, withStreamInfo: function(e2, t2) {
          return this.extraStreamInfo[e2] = t2, this.mergeStreamInfo(), this;
        }, mergeStreamInfo: function() {
          for (var e2 in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, e2) && (this.streamInfo[e2] = this.extraStreamInfo[e2]);
        }, lock: function() {
          if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
          this.isLocked = true, this.previous && this.previous.lock();
        }, toString: function() {
          var e2 = "Worker " + this.name;
          return this.previous ? this.previous + " -> " + e2 : e2;
        } }, t.exports = n;
      }, {}], 29: [function(e, t, r) {
        "use strict";
        var h = e("../utils"), i = e("./ConvertWorker"), s = e("./GenericWorker"), u = e("../base64"), n = e("../support"), a = e("../external"), o = null;
        if (n.nodestream) try {
          o = e("../nodejs/NodejsStreamOutputAdapter");
        } catch (e2) {
        }
        function l(e2, o2) {
          return new a.Promise(function(t2, r2) {
            var n2 = [], i2 = e2._internalType, s2 = e2._outputType, a2 = e2._mimeType;
            e2.on("data", function(e3, t3) {
              n2.push(e3), o2 && o2(t3);
            }).on("error", function(e3) {
              n2 = [], r2(e3);
            }).on("end", function() {
              try {
                var e3 = (function(e4, t3, r3) {
                  switch (e4) {
                    case "blob":
                      return h.newBlob(h.transformTo("arraybuffer", t3), r3);
                    case "base64":
                      return u.encode(t3);
                    default:
                      return h.transformTo(e4, t3);
                  }
                })(s2, (function(e4, t3) {
                  var r3, n3 = 0, i3 = null, s3 = 0;
                  for (r3 = 0; r3 < t3.length; r3++) s3 += t3[r3].length;
                  switch (e4) {
                    case "string":
                      return t3.join("");
                    case "array":
                      return Array.prototype.concat.apply([], t3);
                    case "uint8array":
                      for (i3 = new Uint8Array(s3), r3 = 0; r3 < t3.length; r3++) i3.set(t3[r3], n3), n3 += t3[r3].length;
                      return i3;
                    case "nodebuffer":
                      return Buffer.concat(t3);
                    default:
                      throw new Error("concat : unsupported type '" + e4 + "'");
                  }
                })(i2, n2), a2);
                t2(e3);
              } catch (e4) {
                r2(e4);
              }
              n2 = [];
            }).resume();
          });
        }
        function f(e2, t2, r2) {
          var n2 = t2;
          switch (t2) {
            case "blob":
            case "arraybuffer":
              n2 = "uint8array";
              break;
            case "base64":
              n2 = "string";
          }
          try {
            this._internalType = n2, this._outputType = t2, this._mimeType = r2, h.checkSupport(n2), this._worker = e2.pipe(new i(n2)), e2.lock();
          } catch (e3) {
            this._worker = new s("error"), this._worker.error(e3);
          }
        }
        f.prototype = { accumulate: function(e2) {
          return l(this, e2);
        }, on: function(e2, t2) {
          var r2 = this;
          return "data" === e2 ? this._worker.on(e2, function(e3) {
            t2.call(r2, e3.data, e3.meta);
          }) : this._worker.on(e2, function() {
            h.delay(t2, arguments, r2);
          }), this;
        }, resume: function() {
          return h.delay(this._worker.resume, [], this._worker), this;
        }, pause: function() {
          return this._worker.pause(), this;
        }, toNodejsStream: function(e2) {
          if (h.checkSupport("nodestream"), "nodebuffer" !== this._outputType) throw new Error(this._outputType + " is not supported by this method");
          return new o(this, { objectMode: "nodebuffer" !== this._outputType }, e2);
        } }, t.exports = f;
      }, { "../base64": 1, "../external": 6, "../nodejs/NodejsStreamOutputAdapter": 13, "../support": 30, "../utils": 32, "./ConvertWorker": 24, "./GenericWorker": 28 }], 30: [function(e, t, r) {
        "use strict";
        if (r.base64 = true, r.array = true, r.string = true, r.arraybuffer = "undefined" != typeof ArrayBuffer && "undefined" != typeof Uint8Array, r.nodebuffer = "undefined" != typeof Buffer, r.uint8array = "undefined" != typeof Uint8Array, "undefined" == typeof ArrayBuffer) r.blob = false;
        else {
          var n = new ArrayBuffer(0);
          try {
            r.blob = 0 === new Blob([n], { type: "application/zip" }).size;
          } catch (e2) {
            try {
              var i = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              i.append(n), r.blob = 0 === i.getBlob("application/zip").size;
            } catch (e3) {
              r.blob = false;
            }
          }
        }
        try {
          r.nodestream = !!e("readable-stream").Readable;
        } catch (e2) {
          r.nodestream = false;
        }
      }, { "readable-stream": 16 }], 31: [function(e, t, s) {
        "use strict";
        for (var o = e("./utils"), h = e("./support"), r = e("./nodejsUtils"), n = e("./stream/GenericWorker"), u = new Array(256), i = 0; i < 256; i++) u[i] = 252 <= i ? 6 : 248 <= i ? 5 : 240 <= i ? 4 : 224 <= i ? 3 : 192 <= i ? 2 : 1;
        u[254] = u[254] = 1;
        function a() {
          n.call(this, "utf-8 decode"), this.leftOver = null;
        }
        function l() {
          n.call(this, "utf-8 encode");
        }
        s.utf8encode = function(e2) {
          return h.nodebuffer ? r.newBufferFrom(e2, "utf-8") : (function(e3) {
            var t2, r2, n2, i2, s2, a2 = e3.length, o2 = 0;
            for (i2 = 0; i2 < a2; i2++) 55296 == (64512 & (r2 = e3.charCodeAt(i2))) && i2 + 1 < a2 && 56320 == (64512 & (n2 = e3.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), o2 += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
            for (t2 = h.uint8array ? new Uint8Array(o2) : new Array(o2), i2 = s2 = 0; s2 < o2; i2++) 55296 == (64512 & (r2 = e3.charCodeAt(i2))) && i2 + 1 < a2 && 56320 == (64512 & (n2 = e3.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), r2 < 128 ? t2[s2++] = r2 : (r2 < 2048 ? t2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? t2[s2++] = 224 | r2 >>> 12 : (t2[s2++] = 240 | r2 >>> 18, t2[s2++] = 128 | r2 >>> 12 & 63), t2[s2++] = 128 | r2 >>> 6 & 63), t2[s2++] = 128 | 63 & r2);
            return t2;
          })(e2);
        }, s.utf8decode = function(e2) {
          return h.nodebuffer ? o.transformTo("nodebuffer", e2).toString("utf-8") : (function(e3) {
            var t2, r2, n2, i2, s2 = e3.length, a2 = new Array(2 * s2);
            for (t2 = r2 = 0; t2 < s2; ) if ((n2 = e3[t2++]) < 128) a2[r2++] = n2;
            else if (4 < (i2 = u[n2])) a2[r2++] = 65533, t2 += i2 - 1;
            else {
              for (n2 &= 2 === i2 ? 31 : 3 === i2 ? 15 : 7; 1 < i2 && t2 < s2; ) n2 = n2 << 6 | 63 & e3[t2++], i2--;
              1 < i2 ? a2[r2++] = 65533 : n2 < 65536 ? a2[r2++] = n2 : (n2 -= 65536, a2[r2++] = 55296 | n2 >> 10 & 1023, a2[r2++] = 56320 | 1023 & n2);
            }
            return a2.length !== r2 && (a2.subarray ? a2 = a2.subarray(0, r2) : a2.length = r2), o.applyFromCharCode(a2);
          })(e2 = o.transformTo(h.uint8array ? "uint8array" : "array", e2));
        }, o.inherits(a, n), a.prototype.processChunk = function(e2) {
          var t2 = o.transformTo(h.uint8array ? "uint8array" : "array", e2.data);
          if (this.leftOver && this.leftOver.length) {
            if (h.uint8array) {
              var r2 = t2;
              (t2 = new Uint8Array(r2.length + this.leftOver.length)).set(this.leftOver, 0), t2.set(r2, this.leftOver.length);
            } else t2 = this.leftOver.concat(t2);
            this.leftOver = null;
          }
          var n2 = (function(e3, t3) {
            var r3;
            for ((t3 = t3 || e3.length) > e3.length && (t3 = e3.length), r3 = t3 - 1; 0 <= r3 && 128 == (192 & e3[r3]); ) r3--;
            return r3 < 0 ? t3 : 0 === r3 ? t3 : r3 + u[e3[r3]] > t3 ? r3 : t3;
          })(t2), i2 = t2;
          n2 !== t2.length && (h.uint8array ? (i2 = t2.subarray(0, n2), this.leftOver = t2.subarray(n2, t2.length)) : (i2 = t2.slice(0, n2), this.leftOver = t2.slice(n2, t2.length))), this.push({ data: s.utf8decode(i2), meta: e2.meta });
        }, a.prototype.flush = function() {
          this.leftOver && this.leftOver.length && (this.push({ data: s.utf8decode(this.leftOver), meta: {} }), this.leftOver = null);
        }, s.Utf8DecodeWorker = a, o.inherits(l, n), l.prototype.processChunk = function(e2) {
          this.push({ data: s.utf8encode(e2.data), meta: e2.meta });
        }, s.Utf8EncodeWorker = l;
      }, { "./nodejsUtils": 14, "./stream/GenericWorker": 28, "./support": 30, "./utils": 32 }], 32: [function(e, t, a) {
        "use strict";
        var o = e("./support"), h = e("./base64"), r = e("./nodejsUtils"), u = e("./external");
        function n(e2) {
          return e2;
        }
        function l(e2, t2) {
          for (var r2 = 0; r2 < e2.length; ++r2) t2[r2] = 255 & e2.charCodeAt(r2);
          return t2;
        }
        e("setimmediate"), a.newBlob = function(t2, r2) {
          a.checkSupport("blob");
          try {
            return new Blob([t2], { type: r2 });
          } catch (e2) {
            try {
              var n2 = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              return n2.append(t2), n2.getBlob(r2);
            } catch (e3) {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var i = { stringifyByChunk: function(e2, t2, r2) {
          var n2 = [], i2 = 0, s2 = e2.length;
          if (s2 <= r2) return String.fromCharCode.apply(null, e2);
          for (; i2 < s2; ) "array" === t2 || "nodebuffer" === t2 ? n2.push(String.fromCharCode.apply(null, e2.slice(i2, Math.min(i2 + r2, s2)))) : n2.push(String.fromCharCode.apply(null, e2.subarray(i2, Math.min(i2 + r2, s2)))), i2 += r2;
          return n2.join("");
        }, stringifyByChar: function(e2) {
          for (var t2 = "", r2 = 0; r2 < e2.length; r2++) t2 += String.fromCharCode(e2[r2]);
          return t2;
        }, applyCanBeUsed: { uint8array: (function() {
          try {
            return o.uint8array && 1 === String.fromCharCode.apply(null, new Uint8Array(1)).length;
          } catch (e2) {
            return false;
          }
        })(), nodebuffer: (function() {
          try {
            return o.nodebuffer && 1 === String.fromCharCode.apply(null, r.allocBuffer(1)).length;
          } catch (e2) {
            return false;
          }
        })() } };
        function s(e2) {
          var t2 = 65536, r2 = a.getTypeOf(e2), n2 = true;
          if ("uint8array" === r2 ? n2 = i.applyCanBeUsed.uint8array : "nodebuffer" === r2 && (n2 = i.applyCanBeUsed.nodebuffer), n2) for (; 1 < t2; ) try {
            return i.stringifyByChunk(e2, r2, t2);
          } catch (e3) {
            t2 = Math.floor(t2 / 2);
          }
          return i.stringifyByChar(e2);
        }
        function f(e2, t2) {
          for (var r2 = 0; r2 < e2.length; r2++) t2[r2] = e2[r2];
          return t2;
        }
        a.applyFromCharCode = s;
        var c = {};
        c.string = { string: n, array: function(e2) {
          return l(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return c.string.uint8array(e2).buffer;
        }, uint8array: function(e2) {
          return l(e2, new Uint8Array(e2.length));
        }, nodebuffer: function(e2) {
          return l(e2, r.allocBuffer(e2.length));
        } }, c.array = { string: s, array: n, arraybuffer: function(e2) {
          return new Uint8Array(e2).buffer;
        }, uint8array: function(e2) {
          return new Uint8Array(e2);
        }, nodebuffer: function(e2) {
          return r.newBufferFrom(e2);
        } }, c.arraybuffer = { string: function(e2) {
          return s(new Uint8Array(e2));
        }, array: function(e2) {
          return f(new Uint8Array(e2), new Array(e2.byteLength));
        }, arraybuffer: n, uint8array: function(e2) {
          return new Uint8Array(e2);
        }, nodebuffer: function(e2) {
          return r.newBufferFrom(new Uint8Array(e2));
        } }, c.uint8array = { string: s, array: function(e2) {
          return f(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return e2.buffer;
        }, uint8array: n, nodebuffer: function(e2) {
          return r.newBufferFrom(e2);
        } }, c.nodebuffer = { string: s, array: function(e2) {
          return f(e2, new Array(e2.length));
        }, arraybuffer: function(e2) {
          return c.nodebuffer.uint8array(e2).buffer;
        }, uint8array: function(e2) {
          return f(e2, new Uint8Array(e2.length));
        }, nodebuffer: n }, a.transformTo = function(e2, t2) {
          if (t2 = t2 || "", !e2) return t2;
          a.checkSupport(e2);
          var r2 = a.getTypeOf(t2);
          return c[r2][e2](t2);
        }, a.resolve = function(e2) {
          for (var t2 = e2.split("/"), r2 = [], n2 = 0; n2 < t2.length; n2++) {
            var i2 = t2[n2];
            "." === i2 || "" === i2 && 0 !== n2 && n2 !== t2.length - 1 || (".." === i2 ? r2.pop() : r2.push(i2));
          }
          return r2.join("/");
        }, a.getTypeOf = function(e2) {
          if ("string" == typeof e2) return "string";
          var t2 = Object.prototype.toString.call(e2);
          return "[object Array]" === t2 ? "array" : o.nodebuffer && r.isBuffer(e2) ? "nodebuffer" : o.uint8array && "[object Uint8Array]" === t2 ? "uint8array" : o.arraybuffer && "[object ArrayBuffer]" === t2 ? "arraybuffer" : void 0;
        }, a.checkSupport = function(e2) {
          if (!o[e2.toLowerCase()]) throw new Error(e2 + " is not supported by this platform");
        }, a.MAX_VALUE_16BITS = 65535, a.MAX_VALUE_32BITS = -1, a.pretty = function(e2) {
          var t2, r2, n2 = "";
          for (r2 = 0; r2 < (e2 || "").length; r2++) n2 += "\\x" + ((t2 = e2.charCodeAt(r2)) < 16 ? "0" : "") + t2.toString(16).toUpperCase();
          return n2;
        }, a.delay = function(e2, t2, r2) {
          setImmediate(function() {
            e2.apply(r2 || null, t2 || []);
          });
        }, a.inherits = function(e2, t2) {
          function r2() {
          }
          r2.prototype = t2.prototype, e2.prototype = new r2();
        }, a.extend = function() {
          var e2, t2, r2 = {};
          for (e2 = 0; e2 < arguments.length; e2++) for (t2 in arguments[e2]) Object.prototype.hasOwnProperty.call(arguments[e2], t2) && void 0 === r2[t2] && (r2[t2] = arguments[e2][t2]);
          return r2;
        }, a.prepareContent = function(r2, e2, n2, i2, s2) {
          return u.Promise.resolve(e2).then(function(n3) {
            return o.blob && (n3 instanceof Blob || -1 !== ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(n3))) ? void 0 !== Blob.prototype.arrayBuffer ? n3.arrayBuffer() : "undefined" != typeof FileReader ? new u.Promise(function(t2, r3) {
              var e3 = new FileReader();
              e3.onload = function(e4) {
                t2(e4.target.result);
              }, e3.onerror = function(e4) {
                r3(e4.target.error);
              }, e3.readAsArrayBuffer(n3);
            }) : u.Promise.reject(new Error(r2 + " is a Blob, but we have no way of reading it.")) : n3;
          }).then(function(e3) {
            var t2 = a.getTypeOf(e3);
            return t2 ? ("arraybuffer" === t2 ? e3 = a.transformTo("uint8array", e3) : "string" === t2 && (s2 ? e3 = h.decode(e3) : n2 && true !== i2 && (e3 = (function(e4) {
              return l(e4, o.uint8array ? new Uint8Array(e4.length) : new Array(e4.length));
            })(e3))), e3) : u.Promise.reject(new Error("Can't read the data of '" + r2 + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
          });
        };
      }, { "./base64": 1, "./external": 6, "./nodejsUtils": 14, "./support": 30, setimmediate: 54 }], 33: [function(e, t, r) {
        "use strict";
        var n = e("./reader/readerFor"), i = e("./utils"), s = e("./signature"), a = e("./zipEntry"), o = e("./support");
        function h(e2) {
          this.files = [], this.loadOptions = e2;
        }
        h.prototype = { checkSignature: function(e2) {
          if (!this.reader.readAndCheckSignature(e2)) {
            this.reader.index -= 4;
            var t2 = this.reader.readString(4);
            throw new Error("Corrupted zip or bug: unexpected signature (" + i.pretty(t2) + ", expected " + i.pretty(e2) + ")");
          }
        }, isSignature: function(e2, t2) {
          var r2 = this.reader.index;
          this.reader.setIndex(e2);
          var n2 = this.reader.readString(4) === t2;
          return this.reader.setIndex(r2), n2;
        }, readBlockEndOfCentral: function() {
          this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
          var e2 = this.reader.readData(this.zipCommentLength), t2 = o.uint8array ? "uint8array" : "array", r2 = i.transformTo(t2, e2);
          this.zipComment = this.loadOptions.decodeFileName(r2);
        }, readBlockZip64EndOfCentral: function() {
          this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
          for (var e2, t2, r2, n2 = this.zip64EndOfCentralSize - 44; 0 < n2; ) e2 = this.reader.readInt(2), t2 = this.reader.readInt(4), r2 = this.reader.readData(t2), this.zip64ExtensibleData[e2] = { id: e2, length: t2, value: r2 };
        }, readBlockZip64EndOfCentralLocator: function() {
          if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
        }, readLocalFiles: function() {
          var e2, t2;
          for (e2 = 0; e2 < this.files.length; e2++) t2 = this.files[e2], this.reader.setIndex(t2.localHeaderOffset), this.checkSignature(s.LOCAL_FILE_HEADER), t2.readLocalPart(this.reader), t2.handleUTF8(), t2.processAttributes();
        }, readCentralDir: function() {
          var e2;
          for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(s.CENTRAL_FILE_HEADER); ) (e2 = new a({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(e2);
          if (this.centralDirRecords !== this.files.length && 0 !== this.centralDirRecords && 0 === this.files.length) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
        }, readEndOfCentral: function() {
          var e2 = this.reader.lastIndexOfSignature(s.CENTRAL_DIRECTORY_END);
          if (e2 < 0) throw !this.isSignature(0, s.LOCAL_FILE_HEADER) ? new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html") : new Error("Corrupted zip: can't find end of central directory");
          this.reader.setIndex(e2);
          var t2 = e2;
          if (this.checkSignature(s.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === i.MAX_VALUE_16BITS || this.diskWithCentralDirStart === i.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === i.MAX_VALUE_16BITS || this.centralDirRecords === i.MAX_VALUE_16BITS || this.centralDirSize === i.MAX_VALUE_32BITS || this.centralDirOffset === i.MAX_VALUE_32BITS) {
            if (this.zip64 = true, (e2 = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
            if (this.reader.setIndex(e2), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, s.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
            this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(s.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
          }
          var r2 = this.centralDirOffset + this.centralDirSize;
          this.zip64 && (r2 += 20, r2 += 12 + this.zip64EndOfCentralSize);
          var n2 = t2 - r2;
          if (0 < n2) this.isSignature(t2, s.CENTRAL_FILE_HEADER) || (this.reader.zero = n2);
          else if (n2 < 0) throw new Error("Corrupted zip: missing " + Math.abs(n2) + " bytes.");
        }, prepareReader: function(e2) {
          this.reader = n(e2);
        }, load: function(e2) {
          this.prepareReader(e2), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
        } }, t.exports = h;
      }, { "./reader/readerFor": 22, "./signature": 23, "./support": 30, "./utils": 32, "./zipEntry": 34 }], 34: [function(e, t, r) {
        "use strict";
        var n = e("./reader/readerFor"), s = e("./utils"), i = e("./compressedObject"), a = e("./crc32"), o = e("./utf8"), h = e("./compressions"), u = e("./support");
        function l(e2, t2) {
          this.options = e2, this.loadOptions = t2;
        }
        l.prototype = { isEncrypted: function() {
          return 1 == (1 & this.bitFlag);
        }, useUTF8: function() {
          return 2048 == (2048 & this.bitFlag);
        }, readLocalPart: function(e2) {
          var t2, r2;
          if (e2.skip(22), this.fileNameLength = e2.readInt(2), r2 = e2.readInt(2), this.fileName = e2.readData(this.fileNameLength), e2.skip(r2), -1 === this.compressedSize || -1 === this.uncompressedSize) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
          if (null === (t2 = (function(e3) {
            for (var t3 in h) if (Object.prototype.hasOwnProperty.call(h, t3) && h[t3].magic === e3) return h[t3];
            return null;
          })(this.compressionMethod))) throw new Error("Corrupted zip : compression " + s.pretty(this.compressionMethod) + " unknown (inner file : " + s.transformTo("string", this.fileName) + ")");
          this.decompressed = new i(this.compressedSize, this.uncompressedSize, this.crc32, t2, e2.readData(this.compressedSize));
        }, readCentralPart: function(e2) {
          this.versionMadeBy = e2.readInt(2), e2.skip(2), this.bitFlag = e2.readInt(2), this.compressionMethod = e2.readString(2), this.date = e2.readDate(), this.crc32 = e2.readInt(4), this.compressedSize = e2.readInt(4), this.uncompressedSize = e2.readInt(4);
          var t2 = e2.readInt(2);
          if (this.extraFieldsLength = e2.readInt(2), this.fileCommentLength = e2.readInt(2), this.diskNumberStart = e2.readInt(2), this.internalFileAttributes = e2.readInt(2), this.externalFileAttributes = e2.readInt(4), this.localHeaderOffset = e2.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
          e2.skip(t2), this.readExtraFields(e2), this.parseZIP64ExtraField(e2), this.fileComment = e2.readData(this.fileCommentLength);
        }, processAttributes: function() {
          this.unixPermissions = null, this.dosPermissions = null;
          var e2 = this.versionMadeBy >> 8;
          this.dir = !!(16 & this.externalFileAttributes), 0 == e2 && (this.dosPermissions = 63 & this.externalFileAttributes), 3 == e2 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || "/" !== this.fileNameStr.slice(-1) || (this.dir = true);
        }, parseZIP64ExtraField: function() {
          if (this.extraFields[1]) {
            var e2 = n(this.extraFields[1].value);
            this.uncompressedSize === s.MAX_VALUE_32BITS && (this.uncompressedSize = e2.readInt(8)), this.compressedSize === s.MAX_VALUE_32BITS && (this.compressedSize = e2.readInt(8)), this.localHeaderOffset === s.MAX_VALUE_32BITS && (this.localHeaderOffset = e2.readInt(8)), this.diskNumberStart === s.MAX_VALUE_32BITS && (this.diskNumberStart = e2.readInt(4));
          }
        }, readExtraFields: function(e2) {
          var t2, r2, n2, i2 = e2.index + this.extraFieldsLength;
          for (this.extraFields || (this.extraFields = {}); e2.index + 4 < i2; ) t2 = e2.readInt(2), r2 = e2.readInt(2), n2 = e2.readData(r2), this.extraFields[t2] = { id: t2, length: r2, value: n2 };
          e2.setIndex(i2);
        }, handleUTF8: function() {
          var e2 = u.uint8array ? "uint8array" : "array";
          if (this.useUTF8()) this.fileNameStr = o.utf8decode(this.fileName), this.fileCommentStr = o.utf8decode(this.fileComment);
          else {
            var t2 = this.findExtraFieldUnicodePath();
            if (null !== t2) this.fileNameStr = t2;
            else {
              var r2 = s.transformTo(e2, this.fileName);
              this.fileNameStr = this.loadOptions.decodeFileName(r2);
            }
            var n2 = this.findExtraFieldUnicodeComment();
            if (null !== n2) this.fileCommentStr = n2;
            else {
              var i2 = s.transformTo(e2, this.fileComment);
              this.fileCommentStr = this.loadOptions.decodeFileName(i2);
            }
          }
        }, findExtraFieldUnicodePath: function() {
          var e2 = this.extraFields[28789];
          if (e2) {
            var t2 = n(e2.value);
            return 1 !== t2.readInt(1) ? null : a(this.fileName) !== t2.readInt(4) ? null : o.utf8decode(t2.readData(e2.length - 5));
          }
          return null;
        }, findExtraFieldUnicodeComment: function() {
          var e2 = this.extraFields[25461];
          if (e2) {
            var t2 = n(e2.value);
            return 1 !== t2.readInt(1) ? null : a(this.fileComment) !== t2.readInt(4) ? null : o.utf8decode(t2.readData(e2.length - 5));
          }
          return null;
        } }, t.exports = l;
      }, { "./compressedObject": 2, "./compressions": 3, "./crc32": 4, "./reader/readerFor": 22, "./support": 30, "./utf8": 31, "./utils": 32 }], 35: [function(e, t, r) {
        "use strict";
        function n(e2, t2, r2) {
          this.name = e2, this.dir = r2.dir, this.date = r2.date, this.comment = r2.comment, this.unixPermissions = r2.unixPermissions, this.dosPermissions = r2.dosPermissions, this._data = t2, this._dataBinary = r2.binary, this.options = { compression: r2.compression, compressionOptions: r2.compressionOptions };
        }
        var s = e("./stream/StreamHelper"), i = e("./stream/DataWorker"), a = e("./utf8"), o = e("./compressedObject"), h = e("./stream/GenericWorker");
        n.prototype = { internalStream: function(e2) {
          var t2 = null, r2 = "string";
          try {
            if (!e2) throw new Error("No output type specified.");
            var n2 = "string" === (r2 = e2.toLowerCase()) || "text" === r2;
            "binarystring" !== r2 && "text" !== r2 || (r2 = "string"), t2 = this._decompressWorker();
            var i2 = !this._dataBinary;
            i2 && !n2 && (t2 = t2.pipe(new a.Utf8EncodeWorker())), !i2 && n2 && (t2 = t2.pipe(new a.Utf8DecodeWorker()));
          } catch (e3) {
            (t2 = new h("error")).error(e3);
          }
          return new s(t2, r2, "");
        }, async: function(e2, t2) {
          return this.internalStream(e2).accumulate(t2);
        }, nodeStream: function(e2, t2) {
          return this.internalStream(e2 || "nodebuffer").toNodejsStream(t2);
        }, _compressWorker: function(e2, t2) {
          if (this._data instanceof o && this._data.compression.magic === e2.magic) return this._data.getCompressedWorker();
          var r2 = this._decompressWorker();
          return this._dataBinary || (r2 = r2.pipe(new a.Utf8EncodeWorker())), o.createWorkerFrom(r2, e2, t2);
        }, _decompressWorker: function() {
          return this._data instanceof o ? this._data.getContentWorker() : this._data instanceof h ? this._data : new i(this._data);
        } };
        for (var u = ["asText", "asBinary", "asNodeBuffer", "asUint8Array", "asArrayBuffer"], l = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, f = 0; f < u.length; f++) n.prototype[u[f]] = l;
        t.exports = n;
      }, { "./compressedObject": 2, "./stream/DataWorker": 27, "./stream/GenericWorker": 28, "./stream/StreamHelper": 29, "./utf8": 31 }], 36: [function(e, l, t) {
        (function(t2) {
          "use strict";
          var r, n, e2 = t2.MutationObserver || t2.WebKitMutationObserver;
          if (e2) {
            var i = 0, s = new e2(u), a = t2.document.createTextNode("");
            s.observe(a, { characterData: true }), r = function() {
              a.data = i = ++i % 2;
            };
          } else if (t2.setImmediate || void 0 === t2.MessageChannel) r = "document" in t2 && "onreadystatechange" in t2.document.createElement("script") ? function() {
            var e3 = t2.document.createElement("script");
            e3.onreadystatechange = function() {
              u(), e3.onreadystatechange = null, e3.parentNode.removeChild(e3), e3 = null;
            }, t2.document.documentElement.appendChild(e3);
          } : function() {
            setTimeout(u, 0);
          };
          else {
            var o = new t2.MessageChannel();
            o.port1.onmessage = u, r = function() {
              o.port2.postMessage(0);
            };
          }
          var h = [];
          function u() {
            var e3, t3;
            n = true;
            for (var r2 = h.length; r2; ) {
              for (t3 = h, h = [], e3 = -1; ++e3 < r2; ) t3[e3]();
              r2 = h.length;
            }
            n = false;
          }
          l.exports = function(e3) {
            1 !== h.push(e3) || n || r();
          };
        }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
      }, {}], 37: [function(e, t, r) {
        "use strict";
        var i = e("immediate");
        function u() {
        }
        var l = {}, s = ["REJECTED"], a = ["FULFILLED"], n = ["PENDING"];
        function o(e2) {
          if ("function" != typeof e2) throw new TypeError("resolver must be a function");
          this.state = n, this.queue = [], this.outcome = void 0, e2 !== u && d(this, e2);
        }
        function h(e2, t2, r2) {
          this.promise = e2, "function" == typeof t2 && (this.onFulfilled = t2, this.callFulfilled = this.otherCallFulfilled), "function" == typeof r2 && (this.onRejected = r2, this.callRejected = this.otherCallRejected);
        }
        function f(t2, r2, n2) {
          i(function() {
            var e2;
            try {
              e2 = r2(n2);
            } catch (e3) {
              return l.reject(t2, e3);
            }
            e2 === t2 ? l.reject(t2, new TypeError("Cannot resolve promise with itself")) : l.resolve(t2, e2);
          });
        }
        function c(e2) {
          var t2 = e2 && e2.then;
          if (e2 && ("object" == typeof e2 || "function" == typeof e2) && "function" == typeof t2) return function() {
            t2.apply(e2, arguments);
          };
        }
        function d(t2, e2) {
          var r2 = false;
          function n2(e3) {
            r2 || (r2 = true, l.reject(t2, e3));
          }
          function i2(e3) {
            r2 || (r2 = true, l.resolve(t2, e3));
          }
          var s2 = p(function() {
            e2(i2, n2);
          });
          "error" === s2.status && n2(s2.value);
        }
        function p(e2, t2) {
          var r2 = {};
          try {
            r2.value = e2(t2), r2.status = "success";
          } catch (e3) {
            r2.status = "error", r2.value = e3;
          }
          return r2;
        }
        (t.exports = o).prototype.finally = function(t2) {
          if ("function" != typeof t2) return this;
          var r2 = this.constructor;
          return this.then(function(e2) {
            return r2.resolve(t2()).then(function() {
              return e2;
            });
          }, function(e2) {
            return r2.resolve(t2()).then(function() {
              throw e2;
            });
          });
        }, o.prototype.catch = function(e2) {
          return this.then(null, e2);
        }, o.prototype.then = function(e2, t2) {
          if ("function" != typeof e2 && this.state === a || "function" != typeof t2 && this.state === s) return this;
          var r2 = new this.constructor(u);
          this.state !== n ? f(r2, this.state === a ? e2 : t2, this.outcome) : this.queue.push(new h(r2, e2, t2));
          return r2;
        }, h.prototype.callFulfilled = function(e2) {
          l.resolve(this.promise, e2);
        }, h.prototype.otherCallFulfilled = function(e2) {
          f(this.promise, this.onFulfilled, e2);
        }, h.prototype.callRejected = function(e2) {
          l.reject(this.promise, e2);
        }, h.prototype.otherCallRejected = function(e2) {
          f(this.promise, this.onRejected, e2);
        }, l.resolve = function(e2, t2) {
          var r2 = p(c, t2);
          if ("error" === r2.status) return l.reject(e2, r2.value);
          var n2 = r2.value;
          if (n2) d(e2, n2);
          else {
            e2.state = a, e2.outcome = t2;
            for (var i2 = -1, s2 = e2.queue.length; ++i2 < s2; ) e2.queue[i2].callFulfilled(t2);
          }
          return e2;
        }, l.reject = function(e2, t2) {
          e2.state = s, e2.outcome = t2;
          for (var r2 = -1, n2 = e2.queue.length; ++r2 < n2; ) e2.queue[r2].callRejected(t2);
          return e2;
        }, o.resolve = function(e2) {
          if (e2 instanceof this) return e2;
          return l.resolve(new this(u), e2);
        }, o.reject = function(e2) {
          var t2 = new this(u);
          return l.reject(t2, e2);
        }, o.all = function(e2) {
          var r2 = this;
          if ("[object Array]" !== Object.prototype.toString.call(e2)) return this.reject(new TypeError("must be an array"));
          var n2 = e2.length, i2 = false;
          if (!n2) return this.resolve([]);
          var s2 = new Array(n2), a2 = 0, t2 = -1, o2 = new this(u);
          for (; ++t2 < n2; ) h2(e2[t2], t2);
          return o2;
          function h2(e3, t3) {
            r2.resolve(e3).then(function(e4) {
              s2[t3] = e4, ++a2 !== n2 || i2 || (i2 = true, l.resolve(o2, s2));
            }, function(e4) {
              i2 || (i2 = true, l.reject(o2, e4));
            });
          }
        }, o.race = function(e2) {
          var t2 = this;
          if ("[object Array]" !== Object.prototype.toString.call(e2)) return this.reject(new TypeError("must be an array"));
          var r2 = e2.length, n2 = false;
          if (!r2) return this.resolve([]);
          var i2 = -1, s2 = new this(u);
          for (; ++i2 < r2; ) a2 = e2[i2], t2.resolve(a2).then(function(e3) {
            n2 || (n2 = true, l.resolve(s2, e3));
          }, function(e3) {
            n2 || (n2 = true, l.reject(s2, e3));
          });
          var a2;
          return s2;
        };
      }, { immediate: 36 }], 38: [function(e, t, r) {
        "use strict";
        var n = {};
        (0, e("./lib/utils/common").assign)(n, e("./lib/deflate"), e("./lib/inflate"), e("./lib/zlib/constants")), t.exports = n;
      }, { "./lib/deflate": 39, "./lib/inflate": 40, "./lib/utils/common": 41, "./lib/zlib/constants": 44 }], 39: [function(e, t, r) {
        "use strict";
        var a = e("./zlib/deflate"), o = e("./utils/common"), h = e("./utils/strings"), i = e("./zlib/messages"), s = e("./zlib/zstream"), u = Object.prototype.toString, l = 0, f = -1, c = 0, d = 8;
        function p(e2) {
          if (!(this instanceof p)) return new p(e2);
          this.options = o.assign({ level: f, method: d, chunkSize: 16384, windowBits: 15, memLevel: 8, strategy: c, to: "" }, e2 || {});
          var t2 = this.options;
          t2.raw && 0 < t2.windowBits ? t2.windowBits = -t2.windowBits : t2.gzip && 0 < t2.windowBits && t2.windowBits < 16 && (t2.windowBits += 16), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new s(), this.strm.avail_out = 0;
          var r2 = a.deflateInit2(this.strm, t2.level, t2.method, t2.windowBits, t2.memLevel, t2.strategy);
          if (r2 !== l) throw new Error(i[r2]);
          if (t2.header && a.deflateSetHeader(this.strm, t2.header), t2.dictionary) {
            var n2;
            if (n2 = "string" == typeof t2.dictionary ? h.string2buf(t2.dictionary) : "[object ArrayBuffer]" === u.call(t2.dictionary) ? new Uint8Array(t2.dictionary) : t2.dictionary, (r2 = a.deflateSetDictionary(this.strm, n2)) !== l) throw new Error(i[r2]);
            this._dict_set = true;
          }
        }
        function n(e2, t2) {
          var r2 = new p(t2);
          if (r2.push(e2, true), r2.err) throw r2.msg || i[r2.err];
          return r2.result;
        }
        p.prototype.push = function(e2, t2) {
          var r2, n2, i2 = this.strm, s2 = this.options.chunkSize;
          if (this.ended) return false;
          n2 = t2 === ~~t2 ? t2 : true === t2 ? 4 : 0, "string" == typeof e2 ? i2.input = h.string2buf(e2) : "[object ArrayBuffer]" === u.call(e2) ? i2.input = new Uint8Array(e2) : i2.input = e2, i2.next_in = 0, i2.avail_in = i2.input.length;
          do {
            if (0 === i2.avail_out && (i2.output = new o.Buf8(s2), i2.next_out = 0, i2.avail_out = s2), 1 !== (r2 = a.deflate(i2, n2)) && r2 !== l) return this.onEnd(r2), !(this.ended = true);
            0 !== i2.avail_out && (0 !== i2.avail_in || 4 !== n2 && 2 !== n2) || ("string" === this.options.to ? this.onData(h.buf2binstring(o.shrinkBuf(i2.output, i2.next_out))) : this.onData(o.shrinkBuf(i2.output, i2.next_out)));
          } while ((0 < i2.avail_in || 0 === i2.avail_out) && 1 !== r2);
          return 4 === n2 ? (r2 = a.deflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === l) : 2 !== n2 || (this.onEnd(l), !(i2.avail_out = 0));
        }, p.prototype.onData = function(e2) {
          this.chunks.push(e2);
        }, p.prototype.onEnd = function(e2) {
          e2 === l && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = o.flattenChunks(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
        }, r.Deflate = p, r.deflate = n, r.deflateRaw = function(e2, t2) {
          return (t2 = t2 || {}).raw = true, n(e2, t2);
        }, r.gzip = function(e2, t2) {
          return (t2 = t2 || {}).gzip = true, n(e2, t2);
        };
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/deflate": 46, "./zlib/messages": 51, "./zlib/zstream": 53 }], 40: [function(e, t, r) {
        "use strict";
        var c = e("./zlib/inflate"), d = e("./utils/common"), p = e("./utils/strings"), m = e("./zlib/constants"), n = e("./zlib/messages"), i = e("./zlib/zstream"), s = e("./zlib/gzheader"), _ = Object.prototype.toString;
        function a(e2) {
          if (!(this instanceof a)) return new a(e2);
          this.options = d.assign({ chunkSize: 16384, windowBits: 0, to: "" }, e2 || {});
          var t2 = this.options;
          t2.raw && 0 <= t2.windowBits && t2.windowBits < 16 && (t2.windowBits = -t2.windowBits, 0 === t2.windowBits && (t2.windowBits = -15)), !(0 <= t2.windowBits && t2.windowBits < 16) || e2 && e2.windowBits || (t2.windowBits += 32), 15 < t2.windowBits && t2.windowBits < 48 && 0 == (15 & t2.windowBits) && (t2.windowBits |= 15), this.err = 0, this.msg = "", this.ended = false, this.chunks = [], this.strm = new i(), this.strm.avail_out = 0;
          var r2 = c.inflateInit2(this.strm, t2.windowBits);
          if (r2 !== m.Z_OK) throw new Error(n[r2]);
          this.header = new s(), c.inflateGetHeader(this.strm, this.header);
        }
        function o(e2, t2) {
          var r2 = new a(t2);
          if (r2.push(e2, true), r2.err) throw r2.msg || n[r2.err];
          return r2.result;
        }
        a.prototype.push = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h = this.strm, u = this.options.chunkSize, l = this.options.dictionary, f = false;
          if (this.ended) return false;
          n2 = t2 === ~~t2 ? t2 : true === t2 ? m.Z_FINISH : m.Z_NO_FLUSH, "string" == typeof e2 ? h.input = p.binstring2buf(e2) : "[object ArrayBuffer]" === _.call(e2) ? h.input = new Uint8Array(e2) : h.input = e2, h.next_in = 0, h.avail_in = h.input.length;
          do {
            if (0 === h.avail_out && (h.output = new d.Buf8(u), h.next_out = 0, h.avail_out = u), (r2 = c.inflate(h, m.Z_NO_FLUSH)) === m.Z_NEED_DICT && l && (o2 = "string" == typeof l ? p.string2buf(l) : "[object ArrayBuffer]" === _.call(l) ? new Uint8Array(l) : l, r2 = c.inflateSetDictionary(this.strm, o2)), r2 === m.Z_BUF_ERROR && true === f && (r2 = m.Z_OK, f = false), r2 !== m.Z_STREAM_END && r2 !== m.Z_OK) return this.onEnd(r2), !(this.ended = true);
            h.next_out && (0 !== h.avail_out && r2 !== m.Z_STREAM_END && (0 !== h.avail_in || n2 !== m.Z_FINISH && n2 !== m.Z_SYNC_FLUSH) || ("string" === this.options.to ? (i2 = p.utf8border(h.output, h.next_out), s2 = h.next_out - i2, a2 = p.buf2string(h.output, i2), h.next_out = s2, h.avail_out = u - s2, s2 && d.arraySet(h.output, h.output, i2, s2, 0), this.onData(a2)) : this.onData(d.shrinkBuf(h.output, h.next_out)))), 0 === h.avail_in && 0 === h.avail_out && (f = true);
          } while ((0 < h.avail_in || 0 === h.avail_out) && r2 !== m.Z_STREAM_END);
          return r2 === m.Z_STREAM_END && (n2 = m.Z_FINISH), n2 === m.Z_FINISH ? (r2 = c.inflateEnd(this.strm), this.onEnd(r2), this.ended = true, r2 === m.Z_OK) : n2 !== m.Z_SYNC_FLUSH || (this.onEnd(m.Z_OK), !(h.avail_out = 0));
        }, a.prototype.onData = function(e2) {
          this.chunks.push(e2);
        }, a.prototype.onEnd = function(e2) {
          e2 === m.Z_OK && ("string" === this.options.to ? this.result = this.chunks.join("") : this.result = d.flattenChunks(this.chunks)), this.chunks = [], this.err = e2, this.msg = this.strm.msg;
        }, r.Inflate = a, r.inflate = o, r.inflateRaw = function(e2, t2) {
          return (t2 = t2 || {}).raw = true, o(e2, t2);
        }, r.ungzip = o;
      }, { "./utils/common": 41, "./utils/strings": 42, "./zlib/constants": 44, "./zlib/gzheader": 47, "./zlib/inflate": 49, "./zlib/messages": 51, "./zlib/zstream": 53 }], 41: [function(e, t, r) {
        "use strict";
        var n = "undefined" != typeof Uint8Array && "undefined" != typeof Uint16Array && "undefined" != typeof Int32Array;
        r.assign = function(e2) {
          for (var t2 = Array.prototype.slice.call(arguments, 1); t2.length; ) {
            var r2 = t2.shift();
            if (r2) {
              if ("object" != typeof r2) throw new TypeError(r2 + "must be non-object");
              for (var n2 in r2) r2.hasOwnProperty(n2) && (e2[n2] = r2[n2]);
            }
          }
          return e2;
        }, r.shrinkBuf = function(e2, t2) {
          return e2.length === t2 ? e2 : e2.subarray ? e2.subarray(0, t2) : (e2.length = t2, e2);
        };
        var i = { arraySet: function(e2, t2, r2, n2, i2) {
          if (t2.subarray && e2.subarray) e2.set(t2.subarray(r2, r2 + n2), i2);
          else for (var s2 = 0; s2 < n2; s2++) e2[i2 + s2] = t2[r2 + s2];
        }, flattenChunks: function(e2) {
          var t2, r2, n2, i2, s2, a;
          for (t2 = n2 = 0, r2 = e2.length; t2 < r2; t2++) n2 += e2[t2].length;
          for (a = new Uint8Array(n2), t2 = i2 = 0, r2 = e2.length; t2 < r2; t2++) s2 = e2[t2], a.set(s2, i2), i2 += s2.length;
          return a;
        } }, s = { arraySet: function(e2, t2, r2, n2, i2) {
          for (var s2 = 0; s2 < n2; s2++) e2[i2 + s2] = t2[r2 + s2];
        }, flattenChunks: function(e2) {
          return [].concat.apply([], e2);
        } };
        r.setTyped = function(e2) {
          e2 ? (r.Buf8 = Uint8Array, r.Buf16 = Uint16Array, r.Buf32 = Int32Array, r.assign(r, i)) : (r.Buf8 = Array, r.Buf16 = Array, r.Buf32 = Array, r.assign(r, s));
        }, r.setTyped(n);
      }, {}], 42: [function(e, t, r) {
        "use strict";
        var h = e("./common"), i = true, s = true;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch (e2) {
          i = false;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch (e2) {
          s = false;
        }
        for (var u = new h.Buf8(256), n = 0; n < 256; n++) u[n] = 252 <= n ? 6 : 248 <= n ? 5 : 240 <= n ? 4 : 224 <= n ? 3 : 192 <= n ? 2 : 1;
        function l(e2, t2) {
          if (t2 < 65537 && (e2.subarray && s || !e2.subarray && i)) return String.fromCharCode.apply(null, h.shrinkBuf(e2, t2));
          for (var r2 = "", n2 = 0; n2 < t2; n2++) r2 += String.fromCharCode(e2[n2]);
          return r2;
        }
        u[254] = u[254] = 1, r.string2buf = function(e2) {
          var t2, r2, n2, i2, s2, a = e2.length, o = 0;
          for (i2 = 0; i2 < a; i2++) 55296 == (64512 & (r2 = e2.charCodeAt(i2))) && i2 + 1 < a && 56320 == (64512 & (n2 = e2.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), o += r2 < 128 ? 1 : r2 < 2048 ? 2 : r2 < 65536 ? 3 : 4;
          for (t2 = new h.Buf8(o), i2 = s2 = 0; s2 < o; i2++) 55296 == (64512 & (r2 = e2.charCodeAt(i2))) && i2 + 1 < a && 56320 == (64512 & (n2 = e2.charCodeAt(i2 + 1))) && (r2 = 65536 + (r2 - 55296 << 10) + (n2 - 56320), i2++), r2 < 128 ? t2[s2++] = r2 : (r2 < 2048 ? t2[s2++] = 192 | r2 >>> 6 : (r2 < 65536 ? t2[s2++] = 224 | r2 >>> 12 : (t2[s2++] = 240 | r2 >>> 18, t2[s2++] = 128 | r2 >>> 12 & 63), t2[s2++] = 128 | r2 >>> 6 & 63), t2[s2++] = 128 | 63 & r2);
          return t2;
        }, r.buf2binstring = function(e2) {
          return l(e2, e2.length);
        }, r.binstring2buf = function(e2) {
          for (var t2 = new h.Buf8(e2.length), r2 = 0, n2 = t2.length; r2 < n2; r2++) t2[r2] = e2.charCodeAt(r2);
          return t2;
        }, r.buf2string = function(e2, t2) {
          var r2, n2, i2, s2, a = t2 || e2.length, o = new Array(2 * a);
          for (r2 = n2 = 0; r2 < a; ) if ((i2 = e2[r2++]) < 128) o[n2++] = i2;
          else if (4 < (s2 = u[i2])) o[n2++] = 65533, r2 += s2 - 1;
          else {
            for (i2 &= 2 === s2 ? 31 : 3 === s2 ? 15 : 7; 1 < s2 && r2 < a; ) i2 = i2 << 6 | 63 & e2[r2++], s2--;
            1 < s2 ? o[n2++] = 65533 : i2 < 65536 ? o[n2++] = i2 : (i2 -= 65536, o[n2++] = 55296 | i2 >> 10 & 1023, o[n2++] = 56320 | 1023 & i2);
          }
          return l(o, n2);
        }, r.utf8border = function(e2, t2) {
          var r2;
          for ((t2 = t2 || e2.length) > e2.length && (t2 = e2.length), r2 = t2 - 1; 0 <= r2 && 128 == (192 & e2[r2]); ) r2--;
          return r2 < 0 ? t2 : 0 === r2 ? t2 : r2 + u[e2[r2]] > t2 ? r2 : t2;
        };
      }, { "./common": 41 }], 43: [function(e, t, r) {
        "use strict";
        t.exports = function(e2, t2, r2, n) {
          for (var i = 65535 & e2 | 0, s = e2 >>> 16 & 65535 | 0, a = 0; 0 !== r2; ) {
            for (r2 -= a = 2e3 < r2 ? 2e3 : r2; s = s + (i = i + t2[n++] | 0) | 0, --a; ) ;
            i %= 65521, s %= 65521;
          }
          return i | s << 16 | 0;
        };
      }, {}], 44: [function(e, t, r) {
        "use strict";
        t.exports = { Z_NO_FLUSH: 0, Z_PARTIAL_FLUSH: 1, Z_SYNC_FLUSH: 2, Z_FULL_FLUSH: 3, Z_FINISH: 4, Z_BLOCK: 5, Z_TREES: 6, Z_OK: 0, Z_STREAM_END: 1, Z_NEED_DICT: 2, Z_ERRNO: -1, Z_STREAM_ERROR: -2, Z_DATA_ERROR: -3, Z_BUF_ERROR: -5, Z_NO_COMPRESSION: 0, Z_BEST_SPEED: 1, Z_BEST_COMPRESSION: 9, Z_DEFAULT_COMPRESSION: -1, Z_FILTERED: 1, Z_HUFFMAN_ONLY: 2, Z_RLE: 3, Z_FIXED: 4, Z_DEFAULT_STRATEGY: 0, Z_BINARY: 0, Z_TEXT: 1, Z_UNKNOWN: 2, Z_DEFLATED: 8 };
      }, {}], 45: [function(e, t, r) {
        "use strict";
        var o = (function() {
          for (var e2, t2 = [], r2 = 0; r2 < 256; r2++) {
            e2 = r2;
            for (var n = 0; n < 8; n++) e2 = 1 & e2 ? 3988292384 ^ e2 >>> 1 : e2 >>> 1;
            t2[r2] = e2;
          }
          return t2;
        })();
        t.exports = function(e2, t2, r2, n) {
          var i = o, s = n + r2;
          e2 ^= -1;
          for (var a = n; a < s; a++) e2 = e2 >>> 8 ^ i[255 & (e2 ^ t2[a])];
          return -1 ^ e2;
        };
      }, {}], 46: [function(e, t, r) {
        "use strict";
        var h, c = e("../utils/common"), u = e("./trees"), d = e("./adler32"), p = e("./crc32"), n = e("./messages"), l = 0, f = 4, m = 0, _ = -2, g = -1, b = 4, i = 2, v = 8, y = 9, s = 286, a = 30, o = 19, w = 2 * s + 1, k = 15, x = 3, S = 258, z = S + x + 1, C = 42, E = 113, A = 1, I = 2, O = 3, B = 4;
        function R(e2, t2) {
          return e2.msg = n[t2], t2;
        }
        function T(e2) {
          return (e2 << 1) - (4 < e2 ? 9 : 0);
        }
        function D(e2) {
          for (var t2 = e2.length; 0 <= --t2; ) e2[t2] = 0;
        }
        function F(e2) {
          var t2 = e2.state, r2 = t2.pending;
          r2 > e2.avail_out && (r2 = e2.avail_out), 0 !== r2 && (c.arraySet(e2.output, t2.pending_buf, t2.pending_out, r2, e2.next_out), e2.next_out += r2, t2.pending_out += r2, e2.total_out += r2, e2.avail_out -= r2, t2.pending -= r2, 0 === t2.pending && (t2.pending_out = 0));
        }
        function N(e2, t2) {
          u._tr_flush_block(e2, 0 <= e2.block_start ? e2.block_start : -1, e2.strstart - e2.block_start, t2), e2.block_start = e2.strstart, F(e2.strm);
        }
        function U(e2, t2) {
          e2.pending_buf[e2.pending++] = t2;
        }
        function P(e2, t2) {
          e2.pending_buf[e2.pending++] = t2 >>> 8 & 255, e2.pending_buf[e2.pending++] = 255 & t2;
        }
        function L(e2, t2) {
          var r2, n2, i2 = e2.max_chain_length, s2 = e2.strstart, a2 = e2.prev_length, o2 = e2.nice_match, h2 = e2.strstart > e2.w_size - z ? e2.strstart - (e2.w_size - z) : 0, u2 = e2.window, l2 = e2.w_mask, f2 = e2.prev, c2 = e2.strstart + S, d2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
          e2.prev_length >= e2.good_match && (i2 >>= 2), o2 > e2.lookahead && (o2 = e2.lookahead);
          do {
            if (u2[(r2 = t2) + a2] === p2 && u2[r2 + a2 - 1] === d2 && u2[r2] === u2[s2] && u2[++r2] === u2[s2 + 1]) {
              s2 += 2, r2++;
              do {
              } while (u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && u2[++s2] === u2[++r2] && s2 < c2);
              if (n2 = S - (c2 - s2), s2 = c2 - S, a2 < n2) {
                if (e2.match_start = t2, o2 <= (a2 = n2)) break;
                d2 = u2[s2 + a2 - 1], p2 = u2[s2 + a2];
              }
            }
          } while ((t2 = f2[t2 & l2]) > h2 && 0 != --i2);
          return a2 <= e2.lookahead ? a2 : e2.lookahead;
        }
        function j(e2) {
          var t2, r2, n2, i2, s2, a2, o2, h2, u2, l2, f2 = e2.w_size;
          do {
            if (i2 = e2.window_size - e2.lookahead - e2.strstart, e2.strstart >= f2 + (f2 - z)) {
              for (c.arraySet(e2.window, e2.window, f2, f2, 0), e2.match_start -= f2, e2.strstart -= f2, e2.block_start -= f2, t2 = r2 = e2.hash_size; n2 = e2.head[--t2], e2.head[t2] = f2 <= n2 ? n2 - f2 : 0, --r2; ) ;
              for (t2 = r2 = f2; n2 = e2.prev[--t2], e2.prev[t2] = f2 <= n2 ? n2 - f2 : 0, --r2; ) ;
              i2 += f2;
            }
            if (0 === e2.strm.avail_in) break;
            if (a2 = e2.strm, o2 = e2.window, h2 = e2.strstart + e2.lookahead, u2 = i2, l2 = void 0, l2 = a2.avail_in, u2 < l2 && (l2 = u2), r2 = 0 === l2 ? 0 : (a2.avail_in -= l2, c.arraySet(o2, a2.input, a2.next_in, l2, h2), 1 === a2.state.wrap ? a2.adler = d(a2.adler, o2, l2, h2) : 2 === a2.state.wrap && (a2.adler = p(a2.adler, o2, l2, h2)), a2.next_in += l2, a2.total_in += l2, l2), e2.lookahead += r2, e2.lookahead + e2.insert >= x) for (s2 = e2.strstart - e2.insert, e2.ins_h = e2.window[s2], e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[s2 + 1]) & e2.hash_mask; e2.insert && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[s2 + x - 1]) & e2.hash_mask, e2.prev[s2 & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = s2, s2++, e2.insert--, !(e2.lookahead + e2.insert < x)); ) ;
          } while (e2.lookahead < z && 0 !== e2.strm.avail_in);
        }
        function Z(e2, t2) {
          for (var r2, n2; ; ) {
            if (e2.lookahead < z) {
              if (j(e2), e2.lookahead < z && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            if (r2 = 0, e2.lookahead >= x && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), 0 !== r2 && e2.strstart - r2 <= e2.w_size - z && (e2.match_length = L(e2, r2)), e2.match_length >= x) if (n2 = u._tr_tally(e2, e2.strstart - e2.match_start, e2.match_length - x), e2.lookahead -= e2.match_length, e2.match_length <= e2.max_lazy_match && e2.lookahead >= x) {
              for (e2.match_length--; e2.strstart++, e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart, 0 != --e2.match_length; ) ;
              e2.strstart++;
            } else e2.strstart += e2.match_length, e2.match_length = 0, e2.ins_h = e2.window[e2.strstart], e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + 1]) & e2.hash_mask;
            else n2 = u._tr_tally(e2, 0, e2.window[e2.strstart]), e2.lookahead--, e2.strstart++;
            if (n2 && (N(e2, false), 0 === e2.strm.avail_out)) return A;
          }
          return e2.insert = e2.strstart < x - 1 ? e2.strstart : x - 1, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : e2.last_lit && (N(e2, false), 0 === e2.strm.avail_out) ? A : I;
        }
        function W(e2, t2) {
          for (var r2, n2, i2; ; ) {
            if (e2.lookahead < z) {
              if (j(e2), e2.lookahead < z && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            if (r2 = 0, e2.lookahead >= x && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), e2.prev_length = e2.match_length, e2.prev_match = e2.match_start, e2.match_length = x - 1, 0 !== r2 && e2.prev_length < e2.max_lazy_match && e2.strstart - r2 <= e2.w_size - z && (e2.match_length = L(e2, r2), e2.match_length <= 5 && (1 === e2.strategy || e2.match_length === x && 4096 < e2.strstart - e2.match_start) && (e2.match_length = x - 1)), e2.prev_length >= x && e2.match_length <= e2.prev_length) {
              for (i2 = e2.strstart + e2.lookahead - x, n2 = u._tr_tally(e2, e2.strstart - 1 - e2.prev_match, e2.prev_length - x), e2.lookahead -= e2.prev_length - 1, e2.prev_length -= 2; ++e2.strstart <= i2 && (e2.ins_h = (e2.ins_h << e2.hash_shift ^ e2.window[e2.strstart + x - 1]) & e2.hash_mask, r2 = e2.prev[e2.strstart & e2.w_mask] = e2.head[e2.ins_h], e2.head[e2.ins_h] = e2.strstart), 0 != --e2.prev_length; ) ;
              if (e2.match_available = 0, e2.match_length = x - 1, e2.strstart++, n2 && (N(e2, false), 0 === e2.strm.avail_out)) return A;
            } else if (e2.match_available) {
              if ((n2 = u._tr_tally(e2, 0, e2.window[e2.strstart - 1])) && N(e2, false), e2.strstart++, e2.lookahead--, 0 === e2.strm.avail_out) return A;
            } else e2.match_available = 1, e2.strstart++, e2.lookahead--;
          }
          return e2.match_available && (n2 = u._tr_tally(e2, 0, e2.window[e2.strstart - 1]), e2.match_available = 0), e2.insert = e2.strstart < x - 1 ? e2.strstart : x - 1, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : e2.last_lit && (N(e2, false), 0 === e2.strm.avail_out) ? A : I;
        }
        function M(e2, t2, r2, n2, i2) {
          this.good_length = e2, this.max_lazy = t2, this.nice_length = r2, this.max_chain = n2, this.func = i2;
        }
        function H() {
          this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = v, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new c.Buf16(2 * w), this.dyn_dtree = new c.Buf16(2 * (2 * a + 1)), this.bl_tree = new c.Buf16(2 * (2 * o + 1)), D(this.dyn_ltree), D(this.dyn_dtree), D(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new c.Buf16(k + 1), this.heap = new c.Buf16(2 * s + 1), D(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new c.Buf16(2 * s + 1), D(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
        }
        function G(e2) {
          var t2;
          return e2 && e2.state ? (e2.total_in = e2.total_out = 0, e2.data_type = i, (t2 = e2.state).pending = 0, t2.pending_out = 0, t2.wrap < 0 && (t2.wrap = -t2.wrap), t2.status = t2.wrap ? C : E, e2.adler = 2 === t2.wrap ? 0 : 1, t2.last_flush = l, u._tr_init(t2), m) : R(e2, _);
        }
        function K(e2) {
          var t2 = G(e2);
          return t2 === m && (function(e3) {
            e3.window_size = 2 * e3.w_size, D(e3.head), e3.max_lazy_match = h[e3.level].max_lazy, e3.good_match = h[e3.level].good_length, e3.nice_match = h[e3.level].nice_length, e3.max_chain_length = h[e3.level].max_chain, e3.strstart = 0, e3.block_start = 0, e3.lookahead = 0, e3.insert = 0, e3.match_length = e3.prev_length = x - 1, e3.match_available = 0, e3.ins_h = 0;
          })(e2.state), t2;
        }
        function Y(e2, t2, r2, n2, i2, s2) {
          if (!e2) return _;
          var a2 = 1;
          if (t2 === g && (t2 = 6), n2 < 0 ? (a2 = 0, n2 = -n2) : 15 < n2 && (a2 = 2, n2 -= 16), i2 < 1 || y < i2 || r2 !== v || n2 < 8 || 15 < n2 || t2 < 0 || 9 < t2 || s2 < 0 || b < s2) return R(e2, _);
          8 === n2 && (n2 = 9);
          var o2 = new H();
          return (e2.state = o2).strm = e2, o2.wrap = a2, o2.gzhead = null, o2.w_bits = n2, o2.w_size = 1 << o2.w_bits, o2.w_mask = o2.w_size - 1, o2.hash_bits = i2 + 7, o2.hash_size = 1 << o2.hash_bits, o2.hash_mask = o2.hash_size - 1, o2.hash_shift = ~~((o2.hash_bits + x - 1) / x), o2.window = new c.Buf8(2 * o2.w_size), o2.head = new c.Buf16(o2.hash_size), o2.prev = new c.Buf16(o2.w_size), o2.lit_bufsize = 1 << i2 + 6, o2.pending_buf_size = 4 * o2.lit_bufsize, o2.pending_buf = new c.Buf8(o2.pending_buf_size), o2.d_buf = 1 * o2.lit_bufsize, o2.l_buf = 3 * o2.lit_bufsize, o2.level = t2, o2.strategy = s2, o2.method = r2, K(e2);
        }
        h = [new M(0, 0, 0, 0, function(e2, t2) {
          var r2 = 65535;
          for (r2 > e2.pending_buf_size - 5 && (r2 = e2.pending_buf_size - 5); ; ) {
            if (e2.lookahead <= 1) {
              if (j(e2), 0 === e2.lookahead && t2 === l) return A;
              if (0 === e2.lookahead) break;
            }
            e2.strstart += e2.lookahead, e2.lookahead = 0;
            var n2 = e2.block_start + r2;
            if ((0 === e2.strstart || e2.strstart >= n2) && (e2.lookahead = e2.strstart - n2, e2.strstart = n2, N(e2, false), 0 === e2.strm.avail_out)) return A;
            if (e2.strstart - e2.block_start >= e2.w_size - z && (N(e2, false), 0 === e2.strm.avail_out)) return A;
          }
          return e2.insert = 0, t2 === f ? (N(e2, true), 0 === e2.strm.avail_out ? O : B) : (e2.strstart > e2.block_start && (N(e2, false), e2.strm.avail_out), A);
        }), new M(4, 4, 8, 4, Z), new M(4, 5, 16, 8, Z), new M(4, 6, 32, 32, Z), new M(4, 4, 16, 16, W), new M(8, 16, 32, 32, W), new M(8, 16, 128, 128, W), new M(8, 32, 128, 256, W), new M(32, 128, 258, 1024, W), new M(32, 258, 258, 4096, W)], r.deflateInit = function(e2, t2) {
          return Y(e2, t2, v, 15, 8, 0);
        }, r.deflateInit2 = Y, r.deflateReset = K, r.deflateResetKeep = G, r.deflateSetHeader = function(e2, t2) {
          return e2 && e2.state ? 2 !== e2.state.wrap ? _ : (e2.state.gzhead = t2, m) : _;
        }, r.deflate = function(e2, t2) {
          var r2, n2, i2, s2;
          if (!e2 || !e2.state || 5 < t2 || t2 < 0) return e2 ? R(e2, _) : _;
          if (n2 = e2.state, !e2.output || !e2.input && 0 !== e2.avail_in || 666 === n2.status && t2 !== f) return R(e2, 0 === e2.avail_out ? -5 : _);
          if (n2.strm = e2, r2 = n2.last_flush, n2.last_flush = t2, n2.status === C) if (2 === n2.wrap) e2.adler = 0, U(n2, 31), U(n2, 139), U(n2, 8), n2.gzhead ? (U(n2, (n2.gzhead.text ? 1 : 0) + (n2.gzhead.hcrc ? 2 : 0) + (n2.gzhead.extra ? 4 : 0) + (n2.gzhead.name ? 8 : 0) + (n2.gzhead.comment ? 16 : 0)), U(n2, 255 & n2.gzhead.time), U(n2, n2.gzhead.time >> 8 & 255), U(n2, n2.gzhead.time >> 16 & 255), U(n2, n2.gzhead.time >> 24 & 255), U(n2, 9 === n2.level ? 2 : 2 <= n2.strategy || n2.level < 2 ? 4 : 0), U(n2, 255 & n2.gzhead.os), n2.gzhead.extra && n2.gzhead.extra.length && (U(n2, 255 & n2.gzhead.extra.length), U(n2, n2.gzhead.extra.length >> 8 & 255)), n2.gzhead.hcrc && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending, 0)), n2.gzindex = 0, n2.status = 69) : (U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 0), U(n2, 9 === n2.level ? 2 : 2 <= n2.strategy || n2.level < 2 ? 4 : 0), U(n2, 3), n2.status = E);
          else {
            var a2 = v + (n2.w_bits - 8 << 4) << 8;
            a2 |= (2 <= n2.strategy || n2.level < 2 ? 0 : n2.level < 6 ? 1 : 6 === n2.level ? 2 : 3) << 6, 0 !== n2.strstart && (a2 |= 32), a2 += 31 - a2 % 31, n2.status = E, P(n2, a2), 0 !== n2.strstart && (P(n2, e2.adler >>> 16), P(n2, 65535 & e2.adler)), e2.adler = 1;
          }
          if (69 === n2.status) if (n2.gzhead.extra) {
            for (i2 = n2.pending; n2.gzindex < (65535 & n2.gzhead.extra.length) && (n2.pending !== n2.pending_buf_size || (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending !== n2.pending_buf_size)); ) U(n2, 255 & n2.gzhead.extra[n2.gzindex]), n2.gzindex++;
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), n2.gzindex === n2.gzhead.extra.length && (n2.gzindex = 0, n2.status = 73);
          } else n2.status = 73;
          if (73 === n2.status) if (n2.gzhead.name) {
            i2 = n2.pending;
            do {
              if (n2.pending === n2.pending_buf_size && (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending === n2.pending_buf_size)) {
                s2 = 1;
                break;
              }
              s2 = n2.gzindex < n2.gzhead.name.length ? 255 & n2.gzhead.name.charCodeAt(n2.gzindex++) : 0, U(n2, s2);
            } while (0 !== s2);
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), 0 === s2 && (n2.gzindex = 0, n2.status = 91);
          } else n2.status = 91;
          if (91 === n2.status) if (n2.gzhead.comment) {
            i2 = n2.pending;
            do {
              if (n2.pending === n2.pending_buf_size && (n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), F(e2), i2 = n2.pending, n2.pending === n2.pending_buf_size)) {
                s2 = 1;
                break;
              }
              s2 = n2.gzindex < n2.gzhead.comment.length ? 255 & n2.gzhead.comment.charCodeAt(n2.gzindex++) : 0, U(n2, s2);
            } while (0 !== s2);
            n2.gzhead.hcrc && n2.pending > i2 && (e2.adler = p(e2.adler, n2.pending_buf, n2.pending - i2, i2)), 0 === s2 && (n2.status = 103);
          } else n2.status = 103;
          if (103 === n2.status && (n2.gzhead.hcrc ? (n2.pending + 2 > n2.pending_buf_size && F(e2), n2.pending + 2 <= n2.pending_buf_size && (U(n2, 255 & e2.adler), U(n2, e2.adler >> 8 & 255), e2.adler = 0, n2.status = E)) : n2.status = E), 0 !== n2.pending) {
            if (F(e2), 0 === e2.avail_out) return n2.last_flush = -1, m;
          } else if (0 === e2.avail_in && T(t2) <= T(r2) && t2 !== f) return R(e2, -5);
          if (666 === n2.status && 0 !== e2.avail_in) return R(e2, -5);
          if (0 !== e2.avail_in || 0 !== n2.lookahead || t2 !== l && 666 !== n2.status) {
            var o2 = 2 === n2.strategy ? (function(e3, t3) {
              for (var r3; ; ) {
                if (0 === e3.lookahead && (j(e3), 0 === e3.lookahead)) {
                  if (t3 === l) return A;
                  break;
                }
                if (e3.match_length = 0, r3 = u._tr_tally(e3, 0, e3.window[e3.strstart]), e3.lookahead--, e3.strstart++, r3 && (N(e3, false), 0 === e3.strm.avail_out)) return A;
              }
              return e3.insert = 0, t3 === f ? (N(e3, true), 0 === e3.strm.avail_out ? O : B) : e3.last_lit && (N(e3, false), 0 === e3.strm.avail_out) ? A : I;
            })(n2, t2) : 3 === n2.strategy ? (function(e3, t3) {
              for (var r3, n3, i3, s3, a3 = e3.window; ; ) {
                if (e3.lookahead <= S) {
                  if (j(e3), e3.lookahead <= S && t3 === l) return A;
                  if (0 === e3.lookahead) break;
                }
                if (e3.match_length = 0, e3.lookahead >= x && 0 < e3.strstart && (n3 = a3[i3 = e3.strstart - 1]) === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3]) {
                  s3 = e3.strstart + S;
                  do {
                  } while (n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && n3 === a3[++i3] && i3 < s3);
                  e3.match_length = S - (s3 - i3), e3.match_length > e3.lookahead && (e3.match_length = e3.lookahead);
                }
                if (e3.match_length >= x ? (r3 = u._tr_tally(e3, 1, e3.match_length - x), e3.lookahead -= e3.match_length, e3.strstart += e3.match_length, e3.match_length = 0) : (r3 = u._tr_tally(e3, 0, e3.window[e3.strstart]), e3.lookahead--, e3.strstart++), r3 && (N(e3, false), 0 === e3.strm.avail_out)) return A;
              }
              return e3.insert = 0, t3 === f ? (N(e3, true), 0 === e3.strm.avail_out ? O : B) : e3.last_lit && (N(e3, false), 0 === e3.strm.avail_out) ? A : I;
            })(n2, t2) : h[n2.level].func(n2, t2);
            if (o2 !== O && o2 !== B || (n2.status = 666), o2 === A || o2 === O) return 0 === e2.avail_out && (n2.last_flush = -1), m;
            if (o2 === I && (1 === t2 ? u._tr_align(n2) : 5 !== t2 && (u._tr_stored_block(n2, 0, 0, false), 3 === t2 && (D(n2.head), 0 === n2.lookahead && (n2.strstart = 0, n2.block_start = 0, n2.insert = 0))), F(e2), 0 === e2.avail_out)) return n2.last_flush = -1, m;
          }
          return t2 !== f ? m : n2.wrap <= 0 ? 1 : (2 === n2.wrap ? (U(n2, 255 & e2.adler), U(n2, e2.adler >> 8 & 255), U(n2, e2.adler >> 16 & 255), U(n2, e2.adler >> 24 & 255), U(n2, 255 & e2.total_in), U(n2, e2.total_in >> 8 & 255), U(n2, e2.total_in >> 16 & 255), U(n2, e2.total_in >> 24 & 255)) : (P(n2, e2.adler >>> 16), P(n2, 65535 & e2.adler)), F(e2), 0 < n2.wrap && (n2.wrap = -n2.wrap), 0 !== n2.pending ? m : 1);
        }, r.deflateEnd = function(e2) {
          var t2;
          return e2 && e2.state ? (t2 = e2.state.status) !== C && 69 !== t2 && 73 !== t2 && 91 !== t2 && 103 !== t2 && t2 !== E && 666 !== t2 ? R(e2, _) : (e2.state = null, t2 === E ? R(e2, -3) : m) : _;
        }, r.deflateSetDictionary = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h2, u2, l2 = t2.length;
          if (!e2 || !e2.state) return _;
          if (2 === (s2 = (r2 = e2.state).wrap) || 1 === s2 && r2.status !== C || r2.lookahead) return _;
          for (1 === s2 && (e2.adler = d(e2.adler, t2, l2, 0)), r2.wrap = 0, l2 >= r2.w_size && (0 === s2 && (D(r2.head), r2.strstart = 0, r2.block_start = 0, r2.insert = 0), u2 = new c.Buf8(r2.w_size), c.arraySet(u2, t2, l2 - r2.w_size, r2.w_size, 0), t2 = u2, l2 = r2.w_size), a2 = e2.avail_in, o2 = e2.next_in, h2 = e2.input, e2.avail_in = l2, e2.next_in = 0, e2.input = t2, j(r2); r2.lookahead >= x; ) {
            for (n2 = r2.strstart, i2 = r2.lookahead - (x - 1); r2.ins_h = (r2.ins_h << r2.hash_shift ^ r2.window[n2 + x - 1]) & r2.hash_mask, r2.prev[n2 & r2.w_mask] = r2.head[r2.ins_h], r2.head[r2.ins_h] = n2, n2++, --i2; ) ;
            r2.strstart = n2, r2.lookahead = x - 1, j(r2);
          }
          return r2.strstart += r2.lookahead, r2.block_start = r2.strstart, r2.insert = r2.lookahead, r2.lookahead = 0, r2.match_length = r2.prev_length = x - 1, r2.match_available = 0, e2.next_in = o2, e2.input = h2, e2.avail_in = a2, r2.wrap = s2, m;
        }, r.deflateInfo = "pako deflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./messages": 51, "./trees": 52 }], 47: [function(e, t, r) {
        "use strict";
        t.exports = function() {
          this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = false;
        };
      }, {}], 48: [function(e, t, r) {
        "use strict";
        t.exports = function(e2, t2) {
          var r2, n, i, s, a, o, h, u, l, f, c, d, p, m, _, g, b, v, y, w, k, x, S, z, C;
          r2 = e2.state, n = e2.next_in, z = e2.input, i = n + (e2.avail_in - 5), s = e2.next_out, C = e2.output, a = s - (t2 - e2.avail_out), o = s + (e2.avail_out - 257), h = r2.dmax, u = r2.wsize, l = r2.whave, f = r2.wnext, c = r2.window, d = r2.hold, p = r2.bits, m = r2.lencode, _ = r2.distcode, g = (1 << r2.lenbits) - 1, b = (1 << r2.distbits) - 1;
          e: do {
            p < 15 && (d += z[n++] << p, p += 8, d += z[n++] << p, p += 8), v = m[d & g];
            t: for (; ; ) {
              if (d >>>= y = v >>> 24, p -= y, 0 === (y = v >>> 16 & 255)) C[s++] = 65535 & v;
              else {
                if (!(16 & y)) {
                  if (0 == (64 & y)) {
                    v = m[(65535 & v) + (d & (1 << y) - 1)];
                    continue t;
                  }
                  if (32 & y) {
                    r2.mode = 12;
                    break e;
                  }
                  e2.msg = "invalid literal/length code", r2.mode = 30;
                  break e;
                }
                w = 65535 & v, (y &= 15) && (p < y && (d += z[n++] << p, p += 8), w += d & (1 << y) - 1, d >>>= y, p -= y), p < 15 && (d += z[n++] << p, p += 8, d += z[n++] << p, p += 8), v = _[d & b];
                r: for (; ; ) {
                  if (d >>>= y = v >>> 24, p -= y, !(16 & (y = v >>> 16 & 255))) {
                    if (0 == (64 & y)) {
                      v = _[(65535 & v) + (d & (1 << y) - 1)];
                      continue r;
                    }
                    e2.msg = "invalid distance code", r2.mode = 30;
                    break e;
                  }
                  if (k = 65535 & v, p < (y &= 15) && (d += z[n++] << p, (p += 8) < y && (d += z[n++] << p, p += 8)), h < (k += d & (1 << y) - 1)) {
                    e2.msg = "invalid distance too far back", r2.mode = 30;
                    break e;
                  }
                  if (d >>>= y, p -= y, (y = s - a) < k) {
                    if (l < (y = k - y) && r2.sane) {
                      e2.msg = "invalid distance too far back", r2.mode = 30;
                      break e;
                    }
                    if (S = c, (x = 0) === f) {
                      if (x += u - y, y < w) {
                        for (w -= y; C[s++] = c[x++], --y; ) ;
                        x = s - k, S = C;
                      }
                    } else if (f < y) {
                      if (x += u + f - y, (y -= f) < w) {
                        for (w -= y; C[s++] = c[x++], --y; ) ;
                        if (x = 0, f < w) {
                          for (w -= y = f; C[s++] = c[x++], --y; ) ;
                          x = s - k, S = C;
                        }
                      }
                    } else if (x += f - y, y < w) {
                      for (w -= y; C[s++] = c[x++], --y; ) ;
                      x = s - k, S = C;
                    }
                    for (; 2 < w; ) C[s++] = S[x++], C[s++] = S[x++], C[s++] = S[x++], w -= 3;
                    w && (C[s++] = S[x++], 1 < w && (C[s++] = S[x++]));
                  } else {
                    for (x = s - k; C[s++] = C[x++], C[s++] = C[x++], C[s++] = C[x++], 2 < (w -= 3); ) ;
                    w && (C[s++] = C[x++], 1 < w && (C[s++] = C[x++]));
                  }
                  break;
                }
              }
              break;
            }
          } while (n < i && s < o);
          n -= w = p >> 3, d &= (1 << (p -= w << 3)) - 1, e2.next_in = n, e2.next_out = s, e2.avail_in = n < i ? i - n + 5 : 5 - (n - i), e2.avail_out = s < o ? o - s + 257 : 257 - (s - o), r2.hold = d, r2.bits = p;
        };
      }, {}], 49: [function(e, t, r) {
        "use strict";
        var I = e("../utils/common"), O = e("./adler32"), B = e("./crc32"), R = e("./inffast"), T = e("./inftrees"), D = 1, F = 2, N = 0, U = -2, P = 1, n = 852, i = 592;
        function L(e2) {
          return (e2 >>> 24 & 255) + (e2 >>> 8 & 65280) + ((65280 & e2) << 8) + ((255 & e2) << 24);
        }
        function s() {
          this.mode = 0, this.last = false, this.wrap = 0, this.havedict = false, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new I.Buf16(320), this.work = new I.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
        }
        function a(e2) {
          var t2;
          return e2 && e2.state ? (t2 = e2.state, e2.total_in = e2.total_out = t2.total = 0, e2.msg = "", t2.wrap && (e2.adler = 1 & t2.wrap), t2.mode = P, t2.last = 0, t2.havedict = 0, t2.dmax = 32768, t2.head = null, t2.hold = 0, t2.bits = 0, t2.lencode = t2.lendyn = new I.Buf32(n), t2.distcode = t2.distdyn = new I.Buf32(i), t2.sane = 1, t2.back = -1, N) : U;
        }
        function o(e2) {
          var t2;
          return e2 && e2.state ? ((t2 = e2.state).wsize = 0, t2.whave = 0, t2.wnext = 0, a(e2)) : U;
        }
        function h(e2, t2) {
          var r2, n2;
          return e2 && e2.state ? (n2 = e2.state, t2 < 0 ? (r2 = 0, t2 = -t2) : (r2 = 1 + (t2 >> 4), t2 < 48 && (t2 &= 15)), t2 && (t2 < 8 || 15 < t2) ? U : (null !== n2.window && n2.wbits !== t2 && (n2.window = null), n2.wrap = r2, n2.wbits = t2, o(e2))) : U;
        }
        function u(e2, t2) {
          var r2, n2;
          return e2 ? (n2 = new s(), (e2.state = n2).window = null, (r2 = h(e2, t2)) !== N && (e2.state = null), r2) : U;
        }
        var l, f, c = true;
        function j(e2) {
          if (c) {
            var t2;
            for (l = new I.Buf32(512), f = new I.Buf32(32), t2 = 0; t2 < 144; ) e2.lens[t2++] = 8;
            for (; t2 < 256; ) e2.lens[t2++] = 9;
            for (; t2 < 280; ) e2.lens[t2++] = 7;
            for (; t2 < 288; ) e2.lens[t2++] = 8;
            for (T(D, e2.lens, 0, 288, l, 0, e2.work, { bits: 9 }), t2 = 0; t2 < 32; ) e2.lens[t2++] = 5;
            T(F, e2.lens, 0, 32, f, 0, e2.work, { bits: 5 }), c = false;
          }
          e2.lencode = l, e2.lenbits = 9, e2.distcode = f, e2.distbits = 5;
        }
        function Z(e2, t2, r2, n2) {
          var i2, s2 = e2.state;
          return null === s2.window && (s2.wsize = 1 << s2.wbits, s2.wnext = 0, s2.whave = 0, s2.window = new I.Buf8(s2.wsize)), n2 >= s2.wsize ? (I.arraySet(s2.window, t2, r2 - s2.wsize, s2.wsize, 0), s2.wnext = 0, s2.whave = s2.wsize) : (n2 < (i2 = s2.wsize - s2.wnext) && (i2 = n2), I.arraySet(s2.window, t2, r2 - n2, i2, s2.wnext), (n2 -= i2) ? (I.arraySet(s2.window, t2, r2 - n2, n2, 0), s2.wnext = n2, s2.whave = s2.wsize) : (s2.wnext += i2, s2.wnext === s2.wsize && (s2.wnext = 0), s2.whave < s2.wsize && (s2.whave += i2))), 0;
        }
        r.inflateReset = o, r.inflateReset2 = h, r.inflateResetKeep = a, r.inflateInit = function(e2) {
          return u(e2, 15);
        }, r.inflateInit2 = u, r.inflate = function(e2, t2) {
          var r2, n2, i2, s2, a2, o2, h2, u2, l2, f2, c2, d, p, m, _, g, b, v, y, w, k, x, S, z, C = 0, E = new I.Buf8(4), A = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
          if (!e2 || !e2.state || !e2.output || !e2.input && 0 !== e2.avail_in) return U;
          12 === (r2 = e2.state).mode && (r2.mode = 13), a2 = e2.next_out, i2 = e2.output, h2 = e2.avail_out, s2 = e2.next_in, n2 = e2.input, o2 = e2.avail_in, u2 = r2.hold, l2 = r2.bits, f2 = o2, c2 = h2, x = N;
          e: for (; ; ) switch (r2.mode) {
            case P:
              if (0 === r2.wrap) {
                r2.mode = 13;
                break;
              }
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (2 & r2.wrap && 35615 === u2) {
                E[r2.check = 0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0), l2 = u2 = 0, r2.mode = 2;
                break;
              }
              if (r2.flags = 0, r2.head && (r2.head.done = false), !(1 & r2.wrap) || (((255 & u2) << 8) + (u2 >> 8)) % 31) {
                e2.msg = "incorrect header check", r2.mode = 30;
                break;
              }
              if (8 != (15 & u2)) {
                e2.msg = "unknown compression method", r2.mode = 30;
                break;
              }
              if (l2 -= 4, k = 8 + (15 & (u2 >>>= 4)), 0 === r2.wbits) r2.wbits = k;
              else if (k > r2.wbits) {
                e2.msg = "invalid window size", r2.mode = 30;
                break;
              }
              r2.dmax = 1 << k, e2.adler = r2.check = 1, r2.mode = 512 & u2 ? 10 : 12, l2 = u2 = 0;
              break;
            case 2:
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (r2.flags = u2, 8 != (255 & r2.flags)) {
                e2.msg = "unknown compression method", r2.mode = 30;
                break;
              }
              if (57344 & r2.flags) {
                e2.msg = "unknown header flags set", r2.mode = 30;
                break;
              }
              r2.head && (r2.head.text = u2 >> 8 & 1), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 3;
            case 3:
              for (; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              r2.head && (r2.head.time = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, E[2] = u2 >>> 16 & 255, E[3] = u2 >>> 24 & 255, r2.check = B(r2.check, E, 4, 0)), l2 = u2 = 0, r2.mode = 4;
            case 4:
              for (; l2 < 16; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              r2.head && (r2.head.xflags = 255 & u2, r2.head.os = u2 >> 8), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0, r2.mode = 5;
            case 5:
              if (1024 & r2.flags) {
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.length = u2, r2.head && (r2.head.extra_len = u2), 512 & r2.flags && (E[0] = 255 & u2, E[1] = u2 >>> 8 & 255, r2.check = B(r2.check, E, 2, 0)), l2 = u2 = 0;
              } else r2.head && (r2.head.extra = null);
              r2.mode = 6;
            case 6:
              if (1024 & r2.flags && (o2 < (d = r2.length) && (d = o2), d && (r2.head && (k = r2.head.extra_len - r2.length, r2.head.extra || (r2.head.extra = new Array(r2.head.extra_len)), I.arraySet(r2.head.extra, n2, s2, d, k)), 512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, r2.length -= d), r2.length)) break e;
              r2.length = 0, r2.mode = 7;
            case 7:
              if (2048 & r2.flags) {
                if (0 === o2) break e;
                for (d = 0; k = n2[s2 + d++], r2.head && k && r2.length < 65536 && (r2.head.name += String.fromCharCode(k)), k && d < o2; ) ;
                if (512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, k) break e;
              } else r2.head && (r2.head.name = null);
              r2.length = 0, r2.mode = 8;
            case 8:
              if (4096 & r2.flags) {
                if (0 === o2) break e;
                for (d = 0; k = n2[s2 + d++], r2.head && k && r2.length < 65536 && (r2.head.comment += String.fromCharCode(k)), k && d < o2; ) ;
                if (512 & r2.flags && (r2.check = B(r2.check, n2, d, s2)), o2 -= d, s2 += d, k) break e;
              } else r2.head && (r2.head.comment = null);
              r2.mode = 9;
            case 9:
              if (512 & r2.flags) {
                for (; l2 < 16; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (u2 !== (65535 & r2.check)) {
                  e2.msg = "header crc mismatch", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.head && (r2.head.hcrc = r2.flags >> 9 & 1, r2.head.done = true), e2.adler = r2.check = 0, r2.mode = 12;
              break;
            case 10:
              for (; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              e2.adler = r2.check = L(u2), l2 = u2 = 0, r2.mode = 11;
            case 11:
              if (0 === r2.havedict) return e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, 2;
              e2.adler = r2.check = 1, r2.mode = 12;
            case 12:
              if (5 === t2 || 6 === t2) break e;
            case 13:
              if (r2.last) {
                u2 >>>= 7 & l2, l2 -= 7 & l2, r2.mode = 27;
                break;
              }
              for (; l2 < 3; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              switch (r2.last = 1 & u2, l2 -= 1, 3 & (u2 >>>= 1)) {
                case 0:
                  r2.mode = 14;
                  break;
                case 1:
                  if (j(r2), r2.mode = 20, 6 !== t2) break;
                  u2 >>>= 2, l2 -= 2;
                  break e;
                case 2:
                  r2.mode = 17;
                  break;
                case 3:
                  e2.msg = "invalid block type", r2.mode = 30;
              }
              u2 >>>= 2, l2 -= 2;
              break;
            case 14:
              for (u2 >>>= 7 & l2, l2 -= 7 & l2; l2 < 32; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if ((65535 & u2) != (u2 >>> 16 ^ 65535)) {
                e2.msg = "invalid stored block lengths", r2.mode = 30;
                break;
              }
              if (r2.length = 65535 & u2, l2 = u2 = 0, r2.mode = 15, 6 === t2) break e;
            case 15:
              r2.mode = 16;
            case 16:
              if (d = r2.length) {
                if (o2 < d && (d = o2), h2 < d && (d = h2), 0 === d) break e;
                I.arraySet(i2, n2, s2, d, a2), o2 -= d, s2 += d, h2 -= d, a2 += d, r2.length -= d;
                break;
              }
              r2.mode = 12;
              break;
            case 17:
              for (; l2 < 14; ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (r2.nlen = 257 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ndist = 1 + (31 & u2), u2 >>>= 5, l2 -= 5, r2.ncode = 4 + (15 & u2), u2 >>>= 4, l2 -= 4, 286 < r2.nlen || 30 < r2.ndist) {
                e2.msg = "too many length or distance symbols", r2.mode = 30;
                break;
              }
              r2.have = 0, r2.mode = 18;
            case 18:
              for (; r2.have < r2.ncode; ) {
                for (; l2 < 3; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.lens[A[r2.have++]] = 7 & u2, u2 >>>= 3, l2 -= 3;
              }
              for (; r2.have < 19; ) r2.lens[A[r2.have++]] = 0;
              if (r2.lencode = r2.lendyn, r2.lenbits = 7, S = { bits: r2.lenbits }, x = T(0, r2.lens, 0, 19, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                e2.msg = "invalid code lengths set", r2.mode = 30;
                break;
              }
              r2.have = 0, r2.mode = 19;
            case 19:
              for (; r2.have < r2.nlen + r2.ndist; ) {
                for (; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (b < 16) u2 >>>= _, l2 -= _, r2.lens[r2.have++] = b;
                else {
                  if (16 === b) {
                    for (z = _ + 2; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    if (u2 >>>= _, l2 -= _, 0 === r2.have) {
                      e2.msg = "invalid bit length repeat", r2.mode = 30;
                      break;
                    }
                    k = r2.lens[r2.have - 1], d = 3 + (3 & u2), u2 >>>= 2, l2 -= 2;
                  } else if (17 === b) {
                    for (z = _ + 3; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    l2 -= _, k = 0, d = 3 + (7 & (u2 >>>= _)), u2 >>>= 3, l2 -= 3;
                  } else {
                    for (z = _ + 7; l2 < z; ) {
                      if (0 === o2) break e;
                      o2--, u2 += n2[s2++] << l2, l2 += 8;
                    }
                    l2 -= _, k = 0, d = 11 + (127 & (u2 >>>= _)), u2 >>>= 7, l2 -= 7;
                  }
                  if (r2.have + d > r2.nlen + r2.ndist) {
                    e2.msg = "invalid bit length repeat", r2.mode = 30;
                    break;
                  }
                  for (; d--; ) r2.lens[r2.have++] = k;
                }
              }
              if (30 === r2.mode) break;
              if (0 === r2.lens[256]) {
                e2.msg = "invalid code -- missing end-of-block", r2.mode = 30;
                break;
              }
              if (r2.lenbits = 9, S = { bits: r2.lenbits }, x = T(D, r2.lens, 0, r2.nlen, r2.lencode, 0, r2.work, S), r2.lenbits = S.bits, x) {
                e2.msg = "invalid literal/lengths set", r2.mode = 30;
                break;
              }
              if (r2.distbits = 6, r2.distcode = r2.distdyn, S = { bits: r2.distbits }, x = T(F, r2.lens, r2.nlen, r2.ndist, r2.distcode, 0, r2.work, S), r2.distbits = S.bits, x) {
                e2.msg = "invalid distances set", r2.mode = 30;
                break;
              }
              if (r2.mode = 20, 6 === t2) break e;
            case 20:
              r2.mode = 21;
            case 21:
              if (6 <= o2 && 258 <= h2) {
                e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, R(e2, c2), a2 = e2.next_out, i2 = e2.output, h2 = e2.avail_out, s2 = e2.next_in, n2 = e2.input, o2 = e2.avail_in, u2 = r2.hold, l2 = r2.bits, 12 === r2.mode && (r2.back = -1);
                break;
              }
              for (r2.back = 0; g = (C = r2.lencode[u2 & (1 << r2.lenbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (g && 0 == (240 & g)) {
                for (v = _, y = g, w = b; g = (C = r2.lencode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                u2 >>>= v, l2 -= v, r2.back += v;
              }
              if (u2 >>>= _, l2 -= _, r2.back += _, r2.length = b, 0 === g) {
                r2.mode = 26;
                break;
              }
              if (32 & g) {
                r2.back = -1, r2.mode = 12;
                break;
              }
              if (64 & g) {
                e2.msg = "invalid literal/length code", r2.mode = 30;
                break;
              }
              r2.extra = 15 & g, r2.mode = 22;
            case 22:
              if (r2.extra) {
                for (z = r2.extra; l2 < z; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.length += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
              }
              r2.was = r2.length, r2.mode = 23;
            case 23:
              for (; g = (C = r2.distcode[u2 & (1 << r2.distbits) - 1]) >>> 16 & 255, b = 65535 & C, !((_ = C >>> 24) <= l2); ) {
                if (0 === o2) break e;
                o2--, u2 += n2[s2++] << l2, l2 += 8;
              }
              if (0 == (240 & g)) {
                for (v = _, y = g, w = b; g = (C = r2.distcode[w + ((u2 & (1 << v + y) - 1) >> v)]) >>> 16 & 255, b = 65535 & C, !(v + (_ = C >>> 24) <= l2); ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                u2 >>>= v, l2 -= v, r2.back += v;
              }
              if (u2 >>>= _, l2 -= _, r2.back += _, 64 & g) {
                e2.msg = "invalid distance code", r2.mode = 30;
                break;
              }
              r2.offset = b, r2.extra = 15 & g, r2.mode = 24;
            case 24:
              if (r2.extra) {
                for (z = r2.extra; l2 < z; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                r2.offset += u2 & (1 << r2.extra) - 1, u2 >>>= r2.extra, l2 -= r2.extra, r2.back += r2.extra;
              }
              if (r2.offset > r2.dmax) {
                e2.msg = "invalid distance too far back", r2.mode = 30;
                break;
              }
              r2.mode = 25;
            case 25:
              if (0 === h2) break e;
              if (d = c2 - h2, r2.offset > d) {
                if ((d = r2.offset - d) > r2.whave && r2.sane) {
                  e2.msg = "invalid distance too far back", r2.mode = 30;
                  break;
                }
                p = d > r2.wnext ? (d -= r2.wnext, r2.wsize - d) : r2.wnext - d, d > r2.length && (d = r2.length), m = r2.window;
              } else m = i2, p = a2 - r2.offset, d = r2.length;
              for (h2 < d && (d = h2), h2 -= d, r2.length -= d; i2[a2++] = m[p++], --d; ) ;
              0 === r2.length && (r2.mode = 21);
              break;
            case 26:
              if (0 === h2) break e;
              i2[a2++] = r2.length, h2--, r2.mode = 21;
              break;
            case 27:
              if (r2.wrap) {
                for (; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 |= n2[s2++] << l2, l2 += 8;
                }
                if (c2 -= h2, e2.total_out += c2, r2.total += c2, c2 && (e2.adler = r2.check = r2.flags ? B(r2.check, i2, c2, a2 - c2) : O(r2.check, i2, c2, a2 - c2)), c2 = h2, (r2.flags ? u2 : L(u2)) !== r2.check) {
                  e2.msg = "incorrect data check", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.mode = 28;
            case 28:
              if (r2.wrap && r2.flags) {
                for (; l2 < 32; ) {
                  if (0 === o2) break e;
                  o2--, u2 += n2[s2++] << l2, l2 += 8;
                }
                if (u2 !== (4294967295 & r2.total)) {
                  e2.msg = "incorrect length check", r2.mode = 30;
                  break;
                }
                l2 = u2 = 0;
              }
              r2.mode = 29;
            case 29:
              x = 1;
              break e;
            case 30:
              x = -3;
              break e;
            case 31:
              return -4;
            case 32:
            default:
              return U;
          }
          return e2.next_out = a2, e2.avail_out = h2, e2.next_in = s2, e2.avail_in = o2, r2.hold = u2, r2.bits = l2, (r2.wsize || c2 !== e2.avail_out && r2.mode < 30 && (r2.mode < 27 || 4 !== t2)) && Z(e2, e2.output, e2.next_out, c2 - e2.avail_out) ? (r2.mode = 31, -4) : (f2 -= e2.avail_in, c2 -= e2.avail_out, e2.total_in += f2, e2.total_out += c2, r2.total += c2, r2.wrap && c2 && (e2.adler = r2.check = r2.flags ? B(r2.check, i2, c2, e2.next_out - c2) : O(r2.check, i2, c2, e2.next_out - c2)), e2.data_type = r2.bits + (r2.last ? 64 : 0) + (12 === r2.mode ? 128 : 0) + (20 === r2.mode || 15 === r2.mode ? 256 : 0), (0 == f2 && 0 === c2 || 4 === t2) && x === N && (x = -5), x);
        }, r.inflateEnd = function(e2) {
          if (!e2 || !e2.state) return U;
          var t2 = e2.state;
          return t2.window && (t2.window = null), e2.state = null, N;
        }, r.inflateGetHeader = function(e2, t2) {
          var r2;
          return e2 && e2.state ? 0 == (2 & (r2 = e2.state).wrap) ? U : ((r2.head = t2).done = false, N) : U;
        }, r.inflateSetDictionary = function(e2, t2) {
          var r2, n2 = t2.length;
          return e2 && e2.state ? 0 !== (r2 = e2.state).wrap && 11 !== r2.mode ? U : 11 === r2.mode && O(1, t2, n2, 0) !== r2.check ? -3 : Z(e2, t2, n2, n2) ? (r2.mode = 31, -4) : (r2.havedict = 1, N) : U;
        }, r.inflateInfo = "pako inflate (from Nodeca project)";
      }, { "../utils/common": 41, "./adler32": 43, "./crc32": 45, "./inffast": 48, "./inftrees": 50 }], 50: [function(e, t, r) {
        "use strict";
        var D = e("../utils/common"), F = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0], N = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78], U = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0], P = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
        t.exports = function(e2, t2, r2, n, i, s, a, o) {
          var h, u, l, f, c, d, p, m, _, g = o.bits, b = 0, v = 0, y = 0, w = 0, k = 0, x = 0, S = 0, z = 0, C = 0, E = 0, A = null, I = 0, O = new D.Buf16(16), B = new D.Buf16(16), R = null, T = 0;
          for (b = 0; b <= 15; b++) O[b] = 0;
          for (v = 0; v < n; v++) O[t2[r2 + v]]++;
          for (k = g, w = 15; 1 <= w && 0 === O[w]; w--) ;
          if (w < k && (k = w), 0 === w) return i[s++] = 20971520, i[s++] = 20971520, o.bits = 1, 0;
          for (y = 1; y < w && 0 === O[y]; y++) ;
          for (k < y && (k = y), b = z = 1; b <= 15; b++) if (z <<= 1, (z -= O[b]) < 0) return -1;
          if (0 < z && (0 === e2 || 1 !== w)) return -1;
          for (B[1] = 0, b = 1; b < 15; b++) B[b + 1] = B[b] + O[b];
          for (v = 0; v < n; v++) 0 !== t2[r2 + v] && (a[B[t2[r2 + v]]++] = v);
          if (d = 0 === e2 ? (A = R = a, 19) : 1 === e2 ? (A = F, I -= 257, R = N, T -= 257, 256) : (A = U, R = P, -1), b = y, c = s, S = v = E = 0, l = -1, f = (C = 1 << (x = k)) - 1, 1 === e2 && 852 < C || 2 === e2 && 592 < C) return 1;
          for (; ; ) {
            for (p = b - S, _ = a[v] < d ? (m = 0, a[v]) : a[v] > d ? (m = R[T + a[v]], A[I + a[v]]) : (m = 96, 0), h = 1 << b - S, y = u = 1 << x; i[c + (E >> S) + (u -= h)] = p << 24 | m << 16 | _ | 0, 0 !== u; ) ;
            for (h = 1 << b - 1; E & h; ) h >>= 1;
            if (0 !== h ? (E &= h - 1, E += h) : E = 0, v++, 0 == --O[b]) {
              if (b === w) break;
              b = t2[r2 + a[v]];
            }
            if (k < b && (E & f) !== l) {
              for (0 === S && (S = k), c += y, z = 1 << (x = b - S); x + S < w && !((z -= O[x + S]) <= 0); ) x++, z <<= 1;
              if (C += 1 << x, 1 === e2 && 852 < C || 2 === e2 && 592 < C) return 1;
              i[l = E & f] = k << 24 | x << 16 | c - s | 0;
            }
          }
          return 0 !== E && (i[c + E] = b - S << 24 | 64 << 16 | 0), o.bits = k, 0;
        };
      }, { "../utils/common": 41 }], 51: [function(e, t, r) {
        "use strict";
        t.exports = { 2: "need dictionary", 1: "stream end", 0: "", "-1": "file error", "-2": "stream error", "-3": "data error", "-4": "insufficient memory", "-5": "buffer error", "-6": "incompatible version" };
      }, {}], 52: [function(e, t, r) {
        "use strict";
        var i = e("../utils/common"), o = 0, h = 1;
        function n(e2) {
          for (var t2 = e2.length; 0 <= --t2; ) e2[t2] = 0;
        }
        var s = 0, a = 29, u = 256, l = u + 1 + a, f = 30, c = 19, _ = 2 * l + 1, g = 15, d = 16, p = 7, m = 256, b = 16, v = 17, y = 18, w = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], k = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], x = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7], S = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], z = new Array(2 * (l + 2));
        n(z);
        var C = new Array(2 * f);
        n(C);
        var E = new Array(512);
        n(E);
        var A = new Array(256);
        n(A);
        var I = new Array(a);
        n(I);
        var O, B, R, T = new Array(f);
        function D(e2, t2, r2, n2, i2) {
          this.static_tree = e2, this.extra_bits = t2, this.extra_base = r2, this.elems = n2, this.max_length = i2, this.has_stree = e2 && e2.length;
        }
        function F(e2, t2) {
          this.dyn_tree = e2, this.max_code = 0, this.stat_desc = t2;
        }
        function N(e2) {
          return e2 < 256 ? E[e2] : E[256 + (e2 >>> 7)];
        }
        function U(e2, t2) {
          e2.pending_buf[e2.pending++] = 255 & t2, e2.pending_buf[e2.pending++] = t2 >>> 8 & 255;
        }
        function P(e2, t2, r2) {
          e2.bi_valid > d - r2 ? (e2.bi_buf |= t2 << e2.bi_valid & 65535, U(e2, e2.bi_buf), e2.bi_buf = t2 >> d - e2.bi_valid, e2.bi_valid += r2 - d) : (e2.bi_buf |= t2 << e2.bi_valid & 65535, e2.bi_valid += r2);
        }
        function L(e2, t2, r2) {
          P(e2, r2[2 * t2], r2[2 * t2 + 1]);
        }
        function j(e2, t2) {
          for (var r2 = 0; r2 |= 1 & e2, e2 >>>= 1, r2 <<= 1, 0 < --t2; ) ;
          return r2 >>> 1;
        }
        function Z(e2, t2, r2) {
          var n2, i2, s2 = new Array(g + 1), a2 = 0;
          for (n2 = 1; n2 <= g; n2++) s2[n2] = a2 = a2 + r2[n2 - 1] << 1;
          for (i2 = 0; i2 <= t2; i2++) {
            var o2 = e2[2 * i2 + 1];
            0 !== o2 && (e2[2 * i2] = j(s2[o2]++, o2));
          }
        }
        function W(e2) {
          var t2;
          for (t2 = 0; t2 < l; t2++) e2.dyn_ltree[2 * t2] = 0;
          for (t2 = 0; t2 < f; t2++) e2.dyn_dtree[2 * t2] = 0;
          for (t2 = 0; t2 < c; t2++) e2.bl_tree[2 * t2] = 0;
          e2.dyn_ltree[2 * m] = 1, e2.opt_len = e2.static_len = 0, e2.last_lit = e2.matches = 0;
        }
        function M(e2) {
          8 < e2.bi_valid ? U(e2, e2.bi_buf) : 0 < e2.bi_valid && (e2.pending_buf[e2.pending++] = e2.bi_buf), e2.bi_buf = 0, e2.bi_valid = 0;
        }
        function H(e2, t2, r2, n2) {
          var i2 = 2 * t2, s2 = 2 * r2;
          return e2[i2] < e2[s2] || e2[i2] === e2[s2] && n2[t2] <= n2[r2];
        }
        function G(e2, t2, r2) {
          for (var n2 = e2.heap[r2], i2 = r2 << 1; i2 <= e2.heap_len && (i2 < e2.heap_len && H(t2, e2.heap[i2 + 1], e2.heap[i2], e2.depth) && i2++, !H(t2, n2, e2.heap[i2], e2.depth)); ) e2.heap[r2] = e2.heap[i2], r2 = i2, i2 <<= 1;
          e2.heap[r2] = n2;
        }
        function K(e2, t2, r2) {
          var n2, i2, s2, a2, o2 = 0;
          if (0 !== e2.last_lit) for (; n2 = e2.pending_buf[e2.d_buf + 2 * o2] << 8 | e2.pending_buf[e2.d_buf + 2 * o2 + 1], i2 = e2.pending_buf[e2.l_buf + o2], o2++, 0 === n2 ? L(e2, i2, t2) : (L(e2, (s2 = A[i2]) + u + 1, t2), 0 !== (a2 = w[s2]) && P(e2, i2 -= I[s2], a2), L(e2, s2 = N(--n2), r2), 0 !== (a2 = k[s2]) && P(e2, n2 -= T[s2], a2)), o2 < e2.last_lit; ) ;
          L(e2, m, t2);
        }
        function Y(e2, t2) {
          var r2, n2, i2, s2 = t2.dyn_tree, a2 = t2.stat_desc.static_tree, o2 = t2.stat_desc.has_stree, h2 = t2.stat_desc.elems, u2 = -1;
          for (e2.heap_len = 0, e2.heap_max = _, r2 = 0; r2 < h2; r2++) 0 !== s2[2 * r2] ? (e2.heap[++e2.heap_len] = u2 = r2, e2.depth[r2] = 0) : s2[2 * r2 + 1] = 0;
          for (; e2.heap_len < 2; ) s2[2 * (i2 = e2.heap[++e2.heap_len] = u2 < 2 ? ++u2 : 0)] = 1, e2.depth[i2] = 0, e2.opt_len--, o2 && (e2.static_len -= a2[2 * i2 + 1]);
          for (t2.max_code = u2, r2 = e2.heap_len >> 1; 1 <= r2; r2--) G(e2, s2, r2);
          for (i2 = h2; r2 = e2.heap[1], e2.heap[1] = e2.heap[e2.heap_len--], G(e2, s2, 1), n2 = e2.heap[1], e2.heap[--e2.heap_max] = r2, e2.heap[--e2.heap_max] = n2, s2[2 * i2] = s2[2 * r2] + s2[2 * n2], e2.depth[i2] = (e2.depth[r2] >= e2.depth[n2] ? e2.depth[r2] : e2.depth[n2]) + 1, s2[2 * r2 + 1] = s2[2 * n2 + 1] = i2, e2.heap[1] = i2++, G(e2, s2, 1), 2 <= e2.heap_len; ) ;
          e2.heap[--e2.heap_max] = e2.heap[1], (function(e3, t3) {
            var r3, n3, i3, s3, a3, o3, h3 = t3.dyn_tree, u3 = t3.max_code, l2 = t3.stat_desc.static_tree, f2 = t3.stat_desc.has_stree, c2 = t3.stat_desc.extra_bits, d2 = t3.stat_desc.extra_base, p2 = t3.stat_desc.max_length, m2 = 0;
            for (s3 = 0; s3 <= g; s3++) e3.bl_count[s3] = 0;
            for (h3[2 * e3.heap[e3.heap_max] + 1] = 0, r3 = e3.heap_max + 1; r3 < _; r3++) p2 < (s3 = h3[2 * h3[2 * (n3 = e3.heap[r3]) + 1] + 1] + 1) && (s3 = p2, m2++), h3[2 * n3 + 1] = s3, u3 < n3 || (e3.bl_count[s3]++, a3 = 0, d2 <= n3 && (a3 = c2[n3 - d2]), o3 = h3[2 * n3], e3.opt_len += o3 * (s3 + a3), f2 && (e3.static_len += o3 * (l2[2 * n3 + 1] + a3)));
            if (0 !== m2) {
              do {
                for (s3 = p2 - 1; 0 === e3.bl_count[s3]; ) s3--;
                e3.bl_count[s3]--, e3.bl_count[s3 + 1] += 2, e3.bl_count[p2]--, m2 -= 2;
              } while (0 < m2);
              for (s3 = p2; 0 !== s3; s3--) for (n3 = e3.bl_count[s3]; 0 !== n3; ) u3 < (i3 = e3.heap[--r3]) || (h3[2 * i3 + 1] !== s3 && (e3.opt_len += (s3 - h3[2 * i3 + 1]) * h3[2 * i3], h3[2 * i3 + 1] = s3), n3--);
            }
          })(e2, t2), Z(s2, u2, e2.bl_count);
        }
        function X(e2, t2, r2) {
          var n2, i2, s2 = -1, a2 = t2[1], o2 = 0, h2 = 7, u2 = 4;
          for (0 === a2 && (h2 = 138, u2 = 3), t2[2 * (r2 + 1) + 1] = 65535, n2 = 0; n2 <= r2; n2++) i2 = a2, a2 = t2[2 * (n2 + 1) + 1], ++o2 < h2 && i2 === a2 || (o2 < u2 ? e2.bl_tree[2 * i2] += o2 : 0 !== i2 ? (i2 !== s2 && e2.bl_tree[2 * i2]++, e2.bl_tree[2 * b]++) : o2 <= 10 ? e2.bl_tree[2 * v]++ : e2.bl_tree[2 * y]++, s2 = i2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : i2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4));
        }
        function V(e2, t2, r2) {
          var n2, i2, s2 = -1, a2 = t2[1], o2 = 0, h2 = 7, u2 = 4;
          for (0 === a2 && (h2 = 138, u2 = 3), n2 = 0; n2 <= r2; n2++) if (i2 = a2, a2 = t2[2 * (n2 + 1) + 1], !(++o2 < h2 && i2 === a2)) {
            if (o2 < u2) for (; L(e2, i2, e2.bl_tree), 0 != --o2; ) ;
            else 0 !== i2 ? (i2 !== s2 && (L(e2, i2, e2.bl_tree), o2--), L(e2, b, e2.bl_tree), P(e2, o2 - 3, 2)) : o2 <= 10 ? (L(e2, v, e2.bl_tree), P(e2, o2 - 3, 3)) : (L(e2, y, e2.bl_tree), P(e2, o2 - 11, 7));
            s2 = i2, u2 = (o2 = 0) === a2 ? (h2 = 138, 3) : i2 === a2 ? (h2 = 6, 3) : (h2 = 7, 4);
          }
        }
        n(T);
        var q = false;
        function J(e2, t2, r2, n2) {
          P(e2, (s << 1) + (n2 ? 1 : 0), 3), (function(e3, t3, r3, n3) {
            M(e3), n3 && (U(e3, r3), U(e3, ~r3)), i.arraySet(e3.pending_buf, e3.window, t3, r3, e3.pending), e3.pending += r3;
          })(e2, t2, r2, true);
        }
        r._tr_init = function(e2) {
          q || ((function() {
            var e3, t2, r2, n2, i2, s2 = new Array(g + 1);
            for (n2 = r2 = 0; n2 < a - 1; n2++) for (I[n2] = r2, e3 = 0; e3 < 1 << w[n2]; e3++) A[r2++] = n2;
            for (A[r2 - 1] = n2, n2 = i2 = 0; n2 < 16; n2++) for (T[n2] = i2, e3 = 0; e3 < 1 << k[n2]; e3++) E[i2++] = n2;
            for (i2 >>= 7; n2 < f; n2++) for (T[n2] = i2 << 7, e3 = 0; e3 < 1 << k[n2] - 7; e3++) E[256 + i2++] = n2;
            for (t2 = 0; t2 <= g; t2++) s2[t2] = 0;
            for (e3 = 0; e3 <= 143; ) z[2 * e3 + 1] = 8, e3++, s2[8]++;
            for (; e3 <= 255; ) z[2 * e3 + 1] = 9, e3++, s2[9]++;
            for (; e3 <= 279; ) z[2 * e3 + 1] = 7, e3++, s2[7]++;
            for (; e3 <= 287; ) z[2 * e3 + 1] = 8, e3++, s2[8]++;
            for (Z(z, l + 1, s2), e3 = 0; e3 < f; e3++) C[2 * e3 + 1] = 5, C[2 * e3] = j(e3, 5);
            O = new D(z, w, u + 1, l, g), B = new D(C, k, 0, f, g), R = new D(new Array(0), x, 0, c, p);
          })(), q = true), e2.l_desc = new F(e2.dyn_ltree, O), e2.d_desc = new F(e2.dyn_dtree, B), e2.bl_desc = new F(e2.bl_tree, R), e2.bi_buf = 0, e2.bi_valid = 0, W(e2);
        }, r._tr_stored_block = J, r._tr_flush_block = function(e2, t2, r2, n2) {
          var i2, s2, a2 = 0;
          0 < e2.level ? (2 === e2.strm.data_type && (e2.strm.data_type = (function(e3) {
            var t3, r3 = 4093624447;
            for (t3 = 0; t3 <= 31; t3++, r3 >>>= 1) if (1 & r3 && 0 !== e3.dyn_ltree[2 * t3]) return o;
            if (0 !== e3.dyn_ltree[18] || 0 !== e3.dyn_ltree[20] || 0 !== e3.dyn_ltree[26]) return h;
            for (t3 = 32; t3 < u; t3++) if (0 !== e3.dyn_ltree[2 * t3]) return h;
            return o;
          })(e2)), Y(e2, e2.l_desc), Y(e2, e2.d_desc), a2 = (function(e3) {
            var t3;
            for (X(e3, e3.dyn_ltree, e3.l_desc.max_code), X(e3, e3.dyn_dtree, e3.d_desc.max_code), Y(e3, e3.bl_desc), t3 = c - 1; 3 <= t3 && 0 === e3.bl_tree[2 * S[t3] + 1]; t3--) ;
            return e3.opt_len += 3 * (t3 + 1) + 5 + 5 + 4, t3;
          })(e2), i2 = e2.opt_len + 3 + 7 >>> 3, (s2 = e2.static_len + 3 + 7 >>> 3) <= i2 && (i2 = s2)) : i2 = s2 = r2 + 5, r2 + 4 <= i2 && -1 !== t2 ? J(e2, t2, r2, n2) : 4 === e2.strategy || s2 === i2 ? (P(e2, 2 + (n2 ? 1 : 0), 3), K(e2, z, C)) : (P(e2, 4 + (n2 ? 1 : 0), 3), (function(e3, t3, r3, n3) {
            var i3;
            for (P(e3, t3 - 257, 5), P(e3, r3 - 1, 5), P(e3, n3 - 4, 4), i3 = 0; i3 < n3; i3++) P(e3, e3.bl_tree[2 * S[i3] + 1], 3);
            V(e3, e3.dyn_ltree, t3 - 1), V(e3, e3.dyn_dtree, r3 - 1);
          })(e2, e2.l_desc.max_code + 1, e2.d_desc.max_code + 1, a2 + 1), K(e2, e2.dyn_ltree, e2.dyn_dtree)), W(e2), n2 && M(e2);
        }, r._tr_tally = function(e2, t2, r2) {
          return e2.pending_buf[e2.d_buf + 2 * e2.last_lit] = t2 >>> 8 & 255, e2.pending_buf[e2.d_buf + 2 * e2.last_lit + 1] = 255 & t2, e2.pending_buf[e2.l_buf + e2.last_lit] = 255 & r2, e2.last_lit++, 0 === t2 ? e2.dyn_ltree[2 * r2]++ : (e2.matches++, t2--, e2.dyn_ltree[2 * (A[r2] + u + 1)]++, e2.dyn_dtree[2 * N(t2)]++), e2.last_lit === e2.lit_bufsize - 1;
        }, r._tr_align = function(e2) {
          P(e2, 2, 3), L(e2, m, z), (function(e3) {
            16 === e3.bi_valid ? (U(e3, e3.bi_buf), e3.bi_buf = 0, e3.bi_valid = 0) : 8 <= e3.bi_valid && (e3.pending_buf[e3.pending++] = 255 & e3.bi_buf, e3.bi_buf >>= 8, e3.bi_valid -= 8);
          })(e2);
        };
      }, { "../utils/common": 41 }], 53: [function(e, t, r) {
        "use strict";
        t.exports = function() {
          this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
        };
      }, {}], 54: [function(e, t, r) {
        (function(e2) {
          !(function(r2, n) {
            "use strict";
            if (!r2.setImmediate) {
              var i, s, t2, a, o = 1, h = {}, u = false, l = r2.document, e3 = Object.getPrototypeOf && Object.getPrototypeOf(r2);
              e3 = e3 && e3.setTimeout ? e3 : r2, i = "[object process]" === {}.toString.call(r2.process) ? function(e4) {
                process.nextTick(function() {
                  c(e4);
                });
              } : (function() {
                if (r2.postMessage && !r2.importScripts) {
                  var e4 = true, t3 = r2.onmessage;
                  return r2.onmessage = function() {
                    e4 = false;
                  }, r2.postMessage("", "*"), r2.onmessage = t3, e4;
                }
              })() ? (a = "setImmediate$" + Math.random() + "$", r2.addEventListener ? r2.addEventListener("message", d, false) : r2.attachEvent("onmessage", d), function(e4) {
                r2.postMessage(a + e4, "*");
              }) : r2.MessageChannel ? ((t2 = new MessageChannel()).port1.onmessage = function(e4) {
                c(e4.data);
              }, function(e4) {
                t2.port2.postMessage(e4);
              }) : l && "onreadystatechange" in l.createElement("script") ? (s = l.documentElement, function(e4) {
                var t3 = l.createElement("script");
                t3.onreadystatechange = function() {
                  c(e4), t3.onreadystatechange = null, s.removeChild(t3), t3 = null;
                }, s.appendChild(t3);
              }) : function(e4) {
                setTimeout(c, 0, e4);
              }, e3.setImmediate = function(e4) {
                "function" != typeof e4 && (e4 = new Function("" + e4));
                for (var t3 = new Array(arguments.length - 1), r3 = 0; r3 < t3.length; r3++) t3[r3] = arguments[r3 + 1];
                var n2 = { callback: e4, args: t3 };
                return h[o] = n2, i(o), o++;
              }, e3.clearImmediate = f;
            }
            function f(e4) {
              delete h[e4];
            }
            function c(e4) {
              if (u) setTimeout(c, 0, e4);
              else {
                var t3 = h[e4];
                if (t3) {
                  u = true;
                  try {
                    !(function(e5) {
                      var t4 = e5.callback, r3 = e5.args;
                      switch (r3.length) {
                        case 0:
                          t4();
                          break;
                        case 1:
                          t4(r3[0]);
                          break;
                        case 2:
                          t4(r3[0], r3[1]);
                          break;
                        case 3:
                          t4(r3[0], r3[1], r3[2]);
                          break;
                        default:
                          t4.apply(n, r3);
                      }
                    })(t3);
                  } finally {
                    f(e4), u = false;
                  }
                }
              }
            }
            function d(e4) {
              e4.source === r2 && "string" == typeof e4.data && 0 === e4.data.indexOf(a) && c(+e4.data.slice(a.length));
            }
          })("undefined" == typeof self ? void 0 === e2 ? this : e2 : self);
        }).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
      }, {}] }, {}, [10])(10);
    });
  }
});

// src/autoStub.ts
var wrapCache = /* @__PURE__ */ new WeakMap();
function withMissingMemberFallback(real) {
  const cached = wrapCache.get(real);
  if (cached) return cached;
  const proxy = new Proxy(real, {
    get(target, prop, receiver) {
      if (prop in target) {
        const value = Reflect.get(target, prop, receiver);
        if (value !== null && typeof value === "object" && !Array.isArray(value)) {
          return withMissingMemberFallback(value);
        }
        return value;
      }
      if (typeof prop !== "string") return void 0;
      return createAutoStub();
    }
  });
  wrapCache.set(real, proxy);
  return proxy;
}
function createAutoStub() {
  const cache2 = /* @__PURE__ */ new Map();
  const target = () => {
  };
  return new Proxy(target, {
    get(_t, prop) {
      if (prop === Symbol.toPrimitive) {
        return (hint) => hint === "number" ? 0 : "";
      }
      if (typeof prop !== "string") return void 0;
      if (prop === "toJSON") return void 0;
      if (prop === "valueOf") return () => 0;
      if (prop === "toString") return () => "";
      if (prop === "then") {
        return (resolve) => resolve?.(void 0);
      }
      const cached = cache2.get(prop);
      if (cached !== void 0) return cached;
      let value;
      if (prop === "addListener" || prop === "removeListener") value = () => {
      };
      else if (prop === "hasListener") value = () => false;
      else value = createAutoStub();
      cache2.set(prop, value);
      return value;
    },
    apply(_t, _thisArg, args) {
      const cb = args[args.length - 1];
      if (typeof cb === "function") {
        try {
          cb(void 0);
        } catch {
        }
      }
      return createAutoStub();
    }
  });
}

// src/realm.ts
var ApiError = class extends Error {
};
function realmOf(ctx) {
  return ctx.window;
}
function toRealm(ctx, value) {
  if (value === null || value === void 0 || typeof value !== "object") return value;
  try {
    return realmOf(ctx).structuredClone(value);
  } catch {
    return value;
  }
}
function jsonToRealm(ctx, value) {
  if (value === void 0) return void 0;
  let text;
  try {
    text = JSON.stringify(value);
  } catch {
    return void 0;
  }
  if (text === void 0) return null;
  try {
    return realmOf(ctx).JSON.parse(text);
  } catch {
    return JSON.parse(text);
  }
}
function errorMessage(e) {
  if (e instanceof Error || e && typeof e === "object" && "message" in e) return String(e.message);
  return String(e);
}
function realmError(ctx, message) {
  try {
    return new (realmOf(ctx)).Error(message);
  } catch {
    return new Error(message);
  }
}
function realmTypeError(ctx, message) {
  try {
    return new (realmOf(ctx)).TypeError(message);
  } catch {
    return new TypeError(message);
  }
}
function realmPromise(ctx, p, raw = false) {
  let PromiseCtor = Promise;
  try {
    PromiseCtor = realmOf(ctx).Promise;
  } catch {
  }
  return new PromiseCtor((resolve, reject) => {
    p.then(
      (v) => resolve(raw ? v : toRealm(ctx, v)),
      (e) => reject(realmError(ctx, errorMessage(e)))
    );
  });
}
function invokeCallback(ctx, cb, args) {
  if (!ctx.alive) return;
  try {
    cb(...args);
  } catch (e) {
    reportListenerError(ctx, e);
  }
}
function invokeCallbackWithError(ctx, cb, message, args = []) {
  if (!ctx.alive) return;
  const previous = ctx.lastError;
  const previousChecked = ctx.lastErrorChecked;
  ctx.lastError = { message };
  ctx.lastErrorChecked = false;
  try {
    cb(...args);
  } catch (e) {
    reportListenerError(ctx, e);
  } finally {
    if (!ctx.lastErrorChecked) realmConsole(ctx).error(`Unchecked runtime.lastError: ${message}`);
    ctx.lastError = previous;
    ctx.lastErrorChecked = previousChecked;
  }
}
function reportListenerError(ctx, e) {
  try {
    realmConsole(ctx).error(e);
  } catch {
    console.error(e);
  }
}
function realmConsole(ctx) {
  try {
    return realmOf(ctx).console;
  } catch {
    return console;
  }
}
function asyncApi(ctx, impl, options = {}) {
  return function sapphireApi(...args) {
    let cb;
    if (args.length && typeof args[args.length - 1] === "function") cb = args.pop();
    else while (args.length && args[args.length - 1] === void 0) args.pop();
    let p;
    try {
      p = Promise.resolve(impl(...args));
    } catch (e) {
      if (e instanceof TypeError) throw realmTypeError(ctx, e.message);
      p = Promise.reject(e);
    }
    if (cb) {
      const callback = cb;
      p.then(
        (value) => {
          const out = options.raw ? value : toRealm(ctx, value);
          invokeCallback(ctx, callback, options.callbackArgs ? options.callbackArgs(out) : value === void 0 ? [] : [out]);
        },
        (e) => invokeCallbackWithError(ctx, callback, errorMessage(e))
      );
      return void 0;
    }
    return realmPromise(ctx, p, options.raw);
  };
}
function lastErrorGetter(ctx) {
  return {
    get() {
      ctx.lastErrorChecked = true;
      return ctx.lastError ? toRealm(ctx, ctx.lastError) : void 0;
    },
    enumerable: true,
    configurable: true
  };
}
function randomId(len = 32) {
  const bytes = crypto.getRandomValues(new Uint8Array(len / 2));
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
}

// src/urlScheme.ts
var SAPPHIRE_PREFIX = "/~/sx/";

// src/urls.ts
var hostSuffix = "sapphire-extension.invalid";
function setExtensionHostSuffix(suffix) {
  hostSuffix = suffix.replace(/^\.+/, "");
}
function extensionHostSuffix() {
  return hostSuffix;
}
function extensionOrigin(extId) {
  return `https://${extId}.${hostSuffix}`;
}
function extensionUrl(extId, path = "") {
  const clean = String(path).replace(/^\/+/, "");
  return `${extensionOrigin(extId)}/${clean}`;
}
function isExtensionHost(hostname) {
  const suffix = `.${hostSuffix}`;
  if (!hostname.endsWith(suffix)) return null;
  const id = hostname.slice(0, -suffix.length);
  return /^[a-p]{32}$|^[a-z0-9]{1,64}$/.test(id) ? id : null;
}
function parseExtensionUrl(input, base) {
  let url;
  try {
    url = new URL(String(input), base ?? globalThis.location?.href);
  } catch {
    return null;
  }
  const decode = (p) => {
    try {
      return decodeURIComponent(p);
    } catch {
      return p;
    }
  };
  if (url.protocol === "chrome-extension:" || url.protocol === "moz-extension:") {
    if (!url.hostname) return null;
    return { extId: url.hostname, path: decode(url.pathname.replace(/^\/+/, "")), search: url.search, hash: url.hash };
  }
  if (url.protocol === "https:" || url.protocol === "http:") {
    const extId = isExtensionHost(url.hostname);
    if (extId) return { extId, path: decode(url.pathname.replace(/^\/+/, "")), search: url.search, hash: url.hash };
    if (globalThis.location && url.origin === globalThis.location.origin && url.pathname.startsWith(SAPPHIRE_PREFIX)) {
      const rest = url.pathname.slice(SAPPHIRE_PREFIX.length);
      const slash = rest.indexOf("/");
      if (slash > 0) return { extId: rest.slice(0, slash), path: decode(rest.slice(slash + 1)), search: url.search, hash: url.hash };
    }
  }
  return null;
}
function normalizeExtensionUrl(input, base) {
  const parsed = parseExtensionUrl(input, base);
  if (!parsed) return input;
  return extensionUrl(parsed.extId, parsed.path) + parsed.search + parsed.hash;
}
function displayExtensionUrl(input) {
  const parsed = parseExtensionUrl(input);
  if (!parsed) return input;
  return `chrome-extension://${parsed.extId}/${parsed.path}${parsed.search}${parsed.hash}`;
}
function resolvePackagePath(ref, fromPath = "") {
  const dir = fromPath.includes("/") ? fromPath.slice(0, fromPath.lastIndexOf("/") + 1) : "";
  const resolved = new URL(ref, `https://x.invalid/${ref.startsWith("/") ? "" : dir}`);
  try {
    return decodeURIComponent(resolved.pathname.replace(/^\/+/, ""));
  } catch {
    return resolved.pathname.replace(/^\/+/, "");
  }
}

// src/api/action.ts
var NAMED = {
  red: [255, 0, 0, 255],
  green: [0, 128, 0, 255],
  blue: [0, 0, 255, 255],
  black: [0, 0, 0, 255],
  white: [255, 255, 255, 255],
  transparent: [0, 0, 0, 0]
};
function parseColor(input) {
  if (Array.isArray(input)) {
    const [r = 0, g = 0, b = 0, a = 255] = input.map(Number);
    return [r, g, b, a];
  }
  const s = String(input ?? "").trim().toLowerCase();
  if (NAMED[s]) return NAMED[s];
  let m = s.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let hex = m[1];
    if (hex.length === 3 || hex.length === 4) hex = hex.split("").map((c) => c + c).join("");
    const n = (i) => parseInt(hex.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), hex.length === 8 ? n(6) : 255];
  }
  m = s.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0, parts[3] === void 0 ? 255 : parts[3] <= 1 ? Math.round(parts[3] * 255) : parts[3]];
  }
  throw new ApiError("The color specification could not be parsed.");
}
function colorToCss(c) {
  return c ? `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${c[3] / 255})` : null;
}
function imageDataToUrl(data) {
  const canvas = document.createElement("canvas");
  canvas.width = data.width;
  canvas.height = data.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const copy = new ImageData(new Uint8ClampedArray(data.data), data.width, data.height);
  ctx.putImageData(copy, 0, 0);
  return canvas.toDataURL("image/png");
}
function pickSize(dict) {
  const sizes = Object.keys(dict).sort((a, b) => Number(b) - Number(a));
  return dict[sizes.find((k) => Number(k) <= 32) ?? sizes[sizes.length - 1]] ?? dict[sizes[0]];
}
function effectiveAction(ext, tabId) {
  const tab = tabId !== null ? ext.tabAction.get(tabId) : void 0;
  const merged = { ...ext.defaultAction, ...tab ?? {} };
  if (merged.iconUrl === null) merged.iconUrl = ext.iconUrl;
  if (!merged.badgeText && ext.dnr.displayActionCountAsBadgeText && tabId !== null) {
    const count = ext.dnr.tabActionCounts.get(tabId);
    if (count) merged.badgeText = String(count);
  }
  return merged;
}
function createAction(env, kind) {
  const { s, ctx, ext } = env;
  const mv = Number(ext.manifest.manifest_version) || 2;
  const set = (details, patch) => {
    const tabId = details?.tabId;
    if (tabId !== void 0 && tabId !== null) {
      if (!s.host.getTab(tabId)) throw new ApiError(`No tab with id: ${tabId}.`);
      ext.tabAction.set(tabId, { ...ext.tabAction.get(tabId) ?? {}, ...patch });
    } else if (kind === "pageAction") {
      throw new ApiError("pageAction requires a tabId.");
    } else {
      Object.assign(ext.defaultAction, patch);
    }
    s.registry.notifyChange();
  };
  const get = (details) => effectiveAction(ext, details?.tabId ?? null);
  const setIcon = async (details) => {
    let url = null;
    if (details?.imageData) {
      const data = details.imageData;
      const one = "data" in data && "width" in data ? data : pickSize(data);
      if (one) url = imageDataToUrl(one);
    } else if (details?.path) {
      const p = typeof details.path === "string" ? details.path : pickSize(details.path);
      if (p) {
        const resolved = resolvePackagePath(p, ctx.kind === "background" ? "" : new URL(ctx.url).pathname.replace(/^\//, ""));
        url = await ext.files.dataUrl(resolved);
        if (!url) throw new ApiError(`Failed to set icon '${p}': Not found`);
      }
    } else {
      throw new ApiError("Either the path or imageData property must be specified.");
    }
    set(details, { iconUrl: url });
  };
  const ns = {
    setTitle: asyncApi(ctx, (d) => set(d, { title: String(d?.title ?? "") })),
    getTitle: asyncApi(ctx, (d) => get(d).title),
    setIcon: asyncApi(ctx, setIcon),
    setPopup: asyncApi(ctx, (d) => set(d, { popup: String(d?.popup ?? "").replace(/^\/+/, "") })),
    getPopup: asyncApi(ctx, (d) => {
      const popup = get(d).popup;
      return popup ? extensionUrl(ext.id, popup) : "";
    }),
    onClicked: ctx.events.api(`${kind}.onClicked`)
  };
  if (kind !== "pageAction") {
    Object.assign(ns, {
      setBadgeText: asyncApi(ctx, (d) => set(d, { badgeText: d?.text == null ? "" : String(d.text) })),
      getBadgeText: asyncApi(ctx, (d) => get(d).badgeText),
      setBadgeBackgroundColor: asyncApi(ctx, (d) => set(d, { badgeColor: parseColor(d?.color) })),
      getBadgeBackgroundColor: asyncApi(ctx, (d) => get(d).badgeColor ?? [66, 133, 244, 255]),
      enable: asyncApi(ctx, (tabId) => set(tabId === void 0 ? void 0 : { tabId }, { enabled: true })),
      disable: asyncApi(ctx, (tabId) => set(tabId === void 0 ? void 0 : { tabId }, { enabled: false })),
      openPopup: asyncApi(ctx, async (options) => {
        void options;
        const ok = s.openPopup(ext.id, ctx.tabId ?? s.host.getActiveTabId?.() ?? null);
        if (!ok) throw new ApiError("Could not find an active browser window.");
      })
    });
    if (mv >= 3 && kind === "action") {
      Object.assign(ns, {
        setBadgeTextColor: asyncApi(ctx, (d) => set(d, { badgeTextColor: parseColor(d?.color) })),
        getBadgeTextColor: asyncApi(ctx, (d) => get(d).badgeTextColor ?? [255, 255, 255, 255]),
        isEnabled: asyncApi(ctx, (tabId) => get(tabId === void 0 ? void 0 : { tabId }).enabled),
        getUserSettings: asyncApi(ctx, () => ({ isOnToolbar: true })),
        onUserSettingsChanged: ctx.events.api("action.onUserSettingsChanged")
      });
    }
  } else {
    Object.assign(ns, {
      show: asyncApi(ctx, (tabId) => set({ tabId }, { enabled: true })),
      hide: asyncApi(ctx, (tabId) => set({ tabId }, { enabled: false }))
    });
  }
  return ns;
}
function clickAction(s, ext, tabId) {
  const state = effectiveAction(ext, tabId);
  if (!state.enabled) return "disabled";
  if (state.popup) {
    if (s.openPopup(ext.id, tabId)) return "popup";
  }
  if (ext.sidePanel.openOnActionClick && ext.sidePanel.path) {
    s.host.openSidePanel?.(ext.id, ext.sidePanel.path, tabId);
    return "clicked";
  }
  s.dispatchActionClicked(ext, tabId);
  return "clicked";
}

// src/db.ts
var DB_NAME = "sapphire_extensions";
var DB_VERSION = 2;
var EXT_STORE = "extensions";
var EXT_FILES_STORE = "extension_files";
var EXT_STORAGE_STORE = "extension_storage";
var EXT_STATE_STORE = "extension_state";
var dbPromise = null;
function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(EXT_STORE)) {
        db.createObjectStore(EXT_STORE, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(EXT_FILES_STORE)) {
        db.createObjectStore(EXT_FILES_STORE);
      }
      if (!db.objectStoreNames.contains(EXT_STATE_STORE)) {
        db.createObjectStore(EXT_STATE_STORE);
      }
      if (!db.objectStoreNames.contains(EXT_STORAGE_STORE)) {
        db.createObjectStore(EXT_STORAGE_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  return dbPromise;
}
async function dbGet(store, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readonly");
    const req = tx.objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function dbPut(store, key, value) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    const objStore = tx.objectStore(store);
    const req = key === null ? objStore.put(value) : objStore.put(value, key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function dbDelete(store, key) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    const req = tx.objectStore(store).delete(key);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}
async function dbGetAll(store) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readonly");
    const req = tx.objectStore(store).getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function dbWriteMany(store, entries) {
  if (!entries.length) return;
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    const objStore = tx.objectStore(store);
    for (const [key, value] of entries) {
      if (value === void 0) objStore.delete(key);
      else objStore.put(value, key);
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}
async function dbGetPrefix(store, prefix) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readonly");
    const range = IDBKeyRange.bound(prefix, `${prefix}\uFFFF`);
    const out = [];
    const req = tx.objectStore(store).openCursor(range);
    req.onsuccess = () => {
      const cursor = req.result;
      if (!cursor) {
        resolve(out);
        return;
      }
      out.push([cursor.key, cursor.value]);
      cursor.continue();
    };
    req.onerror = () => reject(req.error);
  });
}
async function dbDeletePrefix(store, prefix) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readwrite");
    tx.objectStore(store).delete(IDBKeyRange.bound(prefix, `${prefix}\uFFFF`));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
async function dbGetAllKeysPrefix(store, prefix) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, "readonly");
    const req = tx.objectStore(store).getAllKeys(IDBKeyRange.bound(prefix, `${prefix}\uFFFF`));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// src/api/alarms.ts
var MAX_TIMEOUT = 2 ** 31 - 1;
function persist(ext) {
  const list = [...ext.alarms.values()].map(({ name, scheduledTime, periodInMinutes }) => ({ name, scheduledTime, periodInMinutes }));
  void dbPut(EXT_STATE_STORE, `${ext.id}/alarms`, list).catch(() => {
  });
}
function scheduleAlarm(s, ext, alarm) {
  const existing = ext.alarms.get(alarm.name);
  if (existing) clearTimeout(existing.timer);
  const arm = () => {
    const delay = Math.max(0, alarm.scheduledTime - Date.now());
    return setTimeout(
      () => {
        if (alarm.scheduledTime - Date.now() > 50) {
          record.timer = arm();
          return;
        }
        const fired = { name: alarm.name, scheduledTime: alarm.scheduledTime, ...alarm.periodInMinutes ? { periodInMinutes: alarm.periodInMinutes } : {} };
        if (alarm.periodInMinutes) {
          alarm.scheduledTime = Date.now() + alarm.periodInMinutes * 6e4;
          record.scheduledTime = alarm.scheduledTime;
          record.timer = arm();
        } else {
          ext.alarms.delete(alarm.name);
        }
        persist(ext);
        s.registry.dispatch(ext.id, "alarms.onAlarm", [fired]);
      },
      Math.min(delay, MAX_TIMEOUT)
    );
  };
  const record = { name: alarm.name, scheduledTime: alarm.scheduledTime, periodInMinutes: alarm.periodInMinutes, timer: 0 };
  ext.alarms.set(alarm.name, record);
  record.timer = arm();
  persist(ext);
}
async function restoreAlarms(s, ext) {
  const stored = await dbGet(EXT_STATE_STORE, `${ext.id}/alarms`).catch(() => void 0);
  for (const alarm of stored ?? []) {
    if (alarm.scheduledTime < Date.now() && !alarm.periodInMinutes) alarm.scheduledTime = Date.now() + 1e3;
    scheduleAlarm(s, ext, alarm);
  }
}
function clearAlarms(ext) {
  for (const a of ext.alarms.values()) clearTimeout(a.timer);
  ext.alarms.clear();
}
function createAlarms(env) {
  const { s, ctx, ext } = env;
  const describe2 = (a) => ({ name: a.name, scheduledTime: a.scheduledTime, ...a.periodInMinutes ? { periodInMinutes: a.periodInMinutes } : {} });
  return {
    create: asyncApi(ctx, (nameOrInfo, maybeInfo) => {
      const name = typeof nameOrInfo === "string" ? nameOrInfo : "";
      const info = (typeof nameOrInfo === "string" ? maybeInfo : nameOrInfo) ?? {};
      if (info.when !== void 0 && info.delayInMinutes !== void 0) throw new ApiError("Cannot set both when and delayInMinutes.");
      const periodInMinutes = info.periodInMinutes !== void 0 ? Number(info.periodInMinutes) : void 0;
      let scheduledTime;
      if (info.when !== void 0) scheduledTime = Number(info.when);
      else if (info.delayInMinutes !== void 0) scheduledTime = Date.now() + Number(info.delayInMinutes) * 6e4;
      else if (periodInMinutes !== void 0) scheduledTime = Date.now() + periodInMinutes * 6e4;
      else throw new ApiError("One of when, delayInMinutes or periodInMinutes must be set.");
      scheduleAlarm(s, ext, { name, scheduledTime, periodInMinutes });
    }),
    get: asyncApi(ctx, (name) => {
      const a = ext.alarms.get(typeof name === "string" ? name : "");
      return a ? describe2(a) : void 0;
    }),
    getAll: asyncApi(ctx, () => [...ext.alarms.values()].map(describe2)),
    clear: asyncApi(ctx, (name) => {
      const key = typeof name === "string" ? name : "";
      const a = ext.alarms.get(key);
      if (!a) return false;
      clearTimeout(a.timer);
      ext.alarms.delete(key);
      persist(ext);
      return true;
    }),
    clearAll: asyncApi(ctx, () => {
      const had = ext.alarms.size > 0;
      clearAlarms(ext);
      persist(ext);
      return had;
    }),
    onAlarm: ctx.events.api("alarms.onAlarm")
  };
}

// src/matchPatterns.ts
var cache = /* @__PURE__ */ new Map();
function globToRegExp(glob, questionMark) {
  let re = "";
  for (const ch of glob) {
    if (ch === "*") re += ".*";
    else if (ch === "?" && questionMark) re += ".";
    else re += ch.replace(/[.+^${}()|[\]\\?]/g, "\\$&");
  }
  return new RegExp(`^${re}$`, "s");
}
function compile(pattern) {
  if (cache.has(pattern)) return cache.get(pattern);
  let result = null;
  if (pattern === "<all_urls>") {
    result = { all: true, schemes: null, host: null, subdomains: false, port: null, path: /.*/ };
  } else {
    const m = pattern.match(/^(\*|[a-z][a-z0-9+.-]*):\/\/([^/]*)(\/.*)?$/i);
    if (m) {
      const scheme = m[1].toLowerCase();
      let hostPart = m[2].toLowerCase();
      const path = m[3] ?? "/*";
      let port = null;
      const portMatch = hostPart.match(/^(.*?)(?::(\d+|\*))?$/);
      if (portMatch) {
        hostPart = portMatch[1];
        port = portMatch[2] && portMatch[2] !== "*" ? portMatch[2] : null;
      }
      let host = hostPart;
      let subdomains = false;
      if (host === "*" || host === "" && scheme === "file") host = null;
      else if (host.startsWith("*.")) {
        host = host.slice(2);
        subdomains = true;
      }
      result = {
        all: false,
        schemes: scheme === "*" ? ["http", "https", "ws", "wss"] : [scheme],
        host,
        subdomains,
        port,
        path: globToRegExp(path, false)
      };
    }
  }
  cache.set(pattern, result);
  return result;
}
var ALL_URLS_SCHEMES = /* @__PURE__ */ new Set(["http", "https", "ws", "wss", "ftp", "file", "urn", "data"]);
function matchPattern(pattern, url) {
  const compiled = compile(pattern);
  if (!compiled) return false;
  let u;
  try {
    u = typeof url === "string" ? new URL(url) : url;
  } catch {
    return false;
  }
  const scheme = u.protocol.slice(0, -1).toLowerCase();
  if (compiled.all) return ALL_URLS_SCHEMES.has(scheme);
  if (compiled.schemes && !compiled.schemes.includes(scheme)) return false;
  const hostname = u.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (compiled.host !== null) {
    const h = compiled.host.replace(/^\[|\]$/g, "");
    if (compiled.subdomains) {
      if (hostname !== h && !hostname.endsWith(`.${h}`)) return false;
    } else if (hostname !== h) {
      return false;
    }
  }
  if (compiled.port !== null) {
    const effective = u.port || (scheme === "https" || scheme === "wss" ? "443" : scheme === "http" || scheme === "ws" ? "80" : "");
    if (effective !== compiled.port) return false;
  }
  const pathAndQuery = (u.pathname || "/") + u.search;
  return compiled.path.test(pathAndQuery);
}
function isValidMatchPattern(pattern) {
  return compile(pattern) !== null;
}
var globCache = /* @__PURE__ */ new Map();
function matchGlob(glob, url) {
  let re = globCache.get(glob);
  if (!re) {
    re = globToRegExp(glob, true);
    globCache.set(glob, re);
  }
  return re.test(url);
}
function urlMatchesPatterns(url, matches, excludeMatches = []) {
  if (!matches.some((p) => matchPattern(p, url))) return false;
  return !excludeMatches.some((p) => matchPattern(p, url));
}
function urlMatchesContentScript(url, cs) {
  if (!urlMatchesPatterns(url, cs.matches, cs.excludeMatches)) return false;
  if (cs.includeGlobs.length && !cs.includeGlobs.some((g) => matchGlob(g, url))) return false;
  if (cs.excludeGlobs.some((g) => matchGlob(g, url))) return false;
  return true;
}

// src/tabsModel.ts
function tabInfo(s, tabId) {
  const host = s.host.getTab(tabId);
  const tracked = s.registry.tabs.get(tabId);
  if (!host && !tracked) return null;
  return {
    id: tabId,
    windowId: host?.windowId ?? 1,
    url: tracked?.url || host?.url || "",
    title: tracked?.title || host?.title || "",
    active: host ? host.active || (s.host.getActiveTabId?.() ?? null) === tabId : false,
    index: host?.index,
    pinned: host?.pinned,
    favIconUrl: tracked?.favIconUrl || host?.favIconUrl,
    status: tracked?.status ?? host?.status ?? "complete",
    audible: host?.audible,
    muted: host?.muted,
    incognito: host?.incognito,
    openerTabId: host?.openerTabId
  };
}
function allTabInfos(s) {
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  for (const t of s.host.getAllTabs()) {
    if (seen.has(t.id)) continue;
    seen.add(t.id);
    const info = tabInfo(s, t.id);
    if (info) out.push(info);
  }
  return out;
}
var lastAccessed = /* @__PURE__ */ new Map();
function touchTab(tabId) {
  lastAccessed.set(tabId, Date.now());
}
function buildTab(s, tabId) {
  if (tabId === null || tabId < 0) return null;
  const info = tabInfo(s, tabId);
  if (!info) return null;
  const all = s.host.getAllTabs().filter((t) => (t.windowId ?? 1) === info.windowId);
  const index = info.index ?? Math.max(0, all.findIndex((t) => t.id === tabId));
  let width = 800;
  let height = 600;
  try {
    const win = s.host.getTabWindow?.(tabId);
    if (win) {
      width = win.innerWidth || width;
      height = win.innerHeight || height;
    }
  } catch {
  }
  const url = info.url;
  return {
    id: tabId,
    index,
    windowId: info.windowId,
    ...info.openerTabId !== void 0 ? { openerTabId: info.openerTabId } : {},
    highlighted: info.active,
    active: info.active,
    selected: info.active,
    pinned: info.pinned ?? false,
    audible: info.audible ?? false,
    discarded: false,
    autoDiscardable: true,
    frozen: false,
    mutedInfo: { muted: info.muted ?? false },
    url,
    title: info.title || url,
    favIconUrl: info.favIconUrl ?? "",
    status: info.status ?? "complete",
    incognito: info.incognito ?? false,
    width,
    height,
    groupId: -1,
    lastAccessed: lastAccessed.get(tabId) ?? Date.now()
  };
}
function buildWindow(s, windowId, populate) {
  const tabs = allTabInfos(s).filter((t) => t.windowId === windowId);
  const win = {
    id: windowId,
    focused: true,
    top: 0,
    left: 0,
    width: globalThis.innerWidth || 1280,
    height: globalThis.innerHeight || 800,
    incognito: false,
    type: "normal",
    state: document.fullscreenElement ? "fullscreen" : "normal",
    alwaysOnTop: false,
    sessionId: void 0
  };
  if (populate) win.tabs = tabs.map((t) => buildTab(s, t.id)).filter(Boolean);
  return win;
}
function windowIds(s) {
  const ids = /* @__PURE__ */ new Set();
  for (const t of s.host.getAllTabs()) ids.add(t.windowId ?? 1);
  if (!ids.size) ids.add(1);
  return [...ids].sort((a, b) => a - b);
}
function currentWindowId(s, tabId) {
  if (tabId !== null) {
    const t = s.host.getTab(tabId);
    if (t) return t.windowId ?? 1;
  }
  const active = s.host.getActiveTabId?.();
  if (active != null) return s.host.getTab(active)?.windowId ?? 1;
  return windowIds(s)[0];
}

// src/api/contextMenus.ts
var generatedId = 0;
function createContextMenus(env) {
  const { s, ctx, ext } = env;
  const mv = Number(ext.manifest.manifest_version) || 2;
  const withCallback = (cb, fn) => {
    try {
      fn();
      if (typeof cb === "function") queueMicrotask(() => invokeCallback(ctx, cb, []));
      return true;
    } catch (e) {
      const message = e.message;
      if (typeof cb === "function") queueMicrotask(() => invokeCallbackWithError(ctx, cb, message));
      else queueMicrotask(() => console.error(`[sapphire] ${ext.manifest.name}: Unchecked runtime.lastError: ${message}`));
      return false;
    }
  };
  const normalize = (props, base) => {
    const type = props.type ?? base?.type ?? "normal";
    return {
      id: base?.id ?? String(props.id),
      parentId: props.parentId !== void 0 ? String(props.parentId) : base?.parentId,
      title: props.title !== void 0 ? String(props.title) : base?.title ?? "",
      type,
      checked: props.checked !== void 0 ? !!props.checked : base?.checked ?? false,
      contexts: props.contexts ?? base?.contexts ?? ["page"],
      visible: props.visible !== void 0 ? !!props.visible : base?.visible ?? true,
      enabled: props.enabled !== void 0 ? !!props.enabled : base?.enabled ?? true,
      documentUrlPatterns: props.documentUrlPatterns ?? base?.documentUrlPatterns,
      targetUrlPatterns: props.targetUrlPatterns ?? base?.targetUrlPatterns,
      onclick: typeof props.onclick === "function" ? props.onclick : base?.onclick,
      onclickContext: typeof props.onclick === "function" ? ctx : base?.onclickContext
    };
  };
  return {
    create: (props = {}, cb) => {
      let id = props.id !== void 0 ? String(props.id) : "";
      withCallback(cb, () => {
        if (!id) {
          if (mv >= 3 && ctx.kind === "background" && ext.manifest.background?.service_worker) {
            throw new Error("Extensions using event pages or Service Workers must pass an id parameter to chrome.contextMenus.create");
          }
          id = String(++generatedId);
        }
        if (ext.contextMenuItems.has(id)) throw new Error(`Cannot create item with duplicate id ${id}`);
        if (props.parentId !== void 0 && !ext.contextMenuItems.has(String(props.parentId))) {
          throw new Error(`Cannot find menu item with id ${props.parentId}`);
        }
        const type = props.type ?? "normal";
        if (type !== "separator" && props.title === void 0) throw new Error("Title is required for non-separator menu items.");
        ext.contextMenuItems.set(id, normalize({ ...props, id }));
        s.registry.notifyChange();
      });
      return id;
    },
    update: (id, props = {}, cb) => {
      withCallback(cb, () => {
        const item = ext.contextMenuItems.get(String(id));
        if (!item) throw new Error(`Cannot find menu item with id ${id}`);
        ext.contextMenuItems.set(item.id, normalize(props, item));
        s.registry.notifyChange();
      });
      return toRealm(ctx, void 0);
    },
    remove: (id, cb) => {
      withCallback(cb, () => {
        const key = String(id);
        if (!ext.contextMenuItems.has(key)) throw new Error(`Cannot find menu item with id ${id}`);
        const drop = (target) => {
          ext.contextMenuItems.delete(target);
          for (const item of [...ext.contextMenuItems.values()]) if (item.parentId === target) drop(item.id);
        };
        drop(key);
        s.registry.notifyChange();
      });
    },
    removeAll: (cb) => {
      withCallback(cb, () => {
        ext.contextMenuItems.clear();
        s.registry.notifyChange();
      });
    },
    onClicked: ctx.events.api("contextMenus.onClicked"),
    ACTION_MENU_TOP_LEVEL_LIMIT: 6,
    ContextType: {
      ALL: "all",
      PAGE: "page",
      FRAME: "frame",
      SELECTION: "selection",
      LINK: "link",
      EDITABLE: "editable",
      IMAGE: "image",
      VIDEO: "video",
      AUDIO: "audio",
      LAUNCHER: "launcher",
      BROWSER_ACTION: "browser_action",
      PAGE_ACTION: "page_action",
      ACTION: "action"
    },
    ItemType: { NORMAL: "normal", CHECKBOX: "checkbox", RADIO: "radio", SEPARATOR: "separator" }
  };
}
function itemApplies(item, info) {
  if (!item.visible) return false;
  const contexts = item.contexts.includes("all") ? ["page", "frame", "selection", "link", "editable", "image", "video", "audio"] : item.contexts;
  if (!contexts.some((c) => info.contexts.includes(c))) return false;
  if (item.documentUrlPatterns?.length && !item.documentUrlPatterns.some((p) => matchPattern(p, info.frameUrl ?? info.pageUrl ?? ""))) return false;
  const target = info.linkUrl ?? info.srcUrl;
  if (item.targetUrlPatterns?.length && target && !item.targetUrlPatterns.some((p) => matchPattern(p, target))) return false;
  return true;
}
function contextMenuEntries(s, info) {
  const out = [];
  for (const ext of s.registry.list()) {
    if (!ext.enabled || !ext.contextMenuItems.size) continue;
    const build = (parentId) => [...ext.contextMenuItems.values()].filter((item) => item.parentId === parentId && itemApplies(item, info)).map((item) => ({
      extId: ext.id,
      extName: ext.manifest.name,
      id: item.id,
      title: item.title.replace(/%s/g, info.selectionText ?? ""),
      type: item.type,
      checked: item.checked,
      enabled: item.enabled,
      children: build(item.id)
    }));
    const top = build(void 0);
    if (top.length > 1) {
      out.push({ extId: ext.id, extName: ext.manifest.name, id: `__sapphire_root_${ext.id}`, title: ext.manifest.name, type: "normal", checked: false, enabled: true, children: top });
    } else out.push(...top);
  }
  return out;
}
function clickContextMenuItem(s, ext, itemId, info, tabId) {
  const item = ext.contextMenuItems.get(itemId);
  if (!item || !item.enabled) return;
  const wasChecked = item.checked;
  if (item.type === "checkbox") item.checked = !item.checked;
  if (item.type === "radio") {
    for (const other of ext.contextMenuItems.values()) if (other.type === "radio" && other.parentId === item.parentId) other.checked = false;
    item.checked = true;
  }
  const clickInfo = {
    menuItemId: /^\d+$/.test(item.id) && !ext.manifest.background?.service_worker ? Number(item.id) : item.id,
    editable: !!info.editable,
    pageUrl: info.pageUrl
  };
  if (item.parentId !== void 0) clickInfo.parentMenuItemId = item.parentId;
  if (info.frameUrl && info.frameUrl !== info.pageUrl) clickInfo.frameUrl = info.frameUrl;
  if (info.frameId !== void 0) clickInfo.frameId = info.frameId;
  if (info.linkUrl) clickInfo.linkUrl = info.linkUrl;
  if (info.srcUrl) clickInfo.srcUrl = info.srcUrl;
  if (info.mediaType) clickInfo.mediaType = info.mediaType;
  if (info.selectionText) clickInfo.selectionText = info.selectionText;
  if (item.type === "checkbox" || item.type === "radio") {
    clickInfo.wasChecked = wasChecked;
    clickInfo.checked = item.checked;
  }
  const tab = buildTab(s, tabId) ?? void 0;
  s.registry.dispatch(ext.id, "contextMenus.onClicked", (c) => [toRealm(c, clickInfo), toRealm(c, tab)]);
  if (item.onclick && item.onclickContext && s.registry.isAlive(item.onclickContext)) {
    const c = item.onclickContext;
    queueMicrotask(() => invokeCallback(c, item.onclick, [toRealm(c, clickInfo), toRealm(c, tab)]));
  }
  s.registry.notifyChange();
}

// src/api/cookies.ts
function jarCookies(s) {
  const jar = s.controller?.cookieJar;
  if (!jar) return [];
  try {
    return Object.values(JSON.parse(jar.dump())).filter((c) => c.expires === void 0 || c.expires > Date.now());
  } catch {
    return [];
  }
}
function toChrome(c) {
  const hostOnly = !!c.hostOnly;
  const domain = hostOnly ? String(c.domain ?? "").replace(/^\./, "") : String(c.domain ?? "");
  const ss = String(c.sameSite ?? "").toLowerCase();
  return {
    name: c.name,
    value: c.value,
    domain,
    hostOnly,
    path: c.path ?? "/",
    secure: !!c.secure,
    httpOnly: !!c.httpOnly,
    sameSite: ss === "none" ? "no_restriction" : ss === "strict" ? "strict" : ss === "lax" ? "lax" : "unspecified",
    session: c.expires === void 0,
    ...c.expires !== void 0 ? { expirationDate: c.expires / 1e3 } : {},
    storeId: "0"
  };
}
function domainMatch(cookieDomain, host, hostOnly) {
  const d = cookieDomain.replace(/^\./, "");
  return hostOnly ? host === d : host === d || host.endsWith(`.${d}`);
}
function pathMatch(requestPath, cookiePath) {
  if (requestPath === cookiePath) return true;
  if (!requestPath.startsWith(cookiePath)) return false;
  return cookiePath.endsWith("/") || requestPath[cookiePath.length] === "/";
}
function select(s, details) {
  let url = null;
  if (details.url) {
    try {
      url = new URL(details.url);
    } catch {
      throw new ApiError(`Invalid url: "${details.url}".`);
    }
  }
  return jarCookies(s).map(toChrome).filter((c) => {
    if (details.name !== void 0 && c.name !== details.name) return false;
    if (details.domain !== void 0) {
      const d = details.domain.replace(/^\./, "").toLowerCase();
      const cd = c.domain.replace(/^\./, "");
      if (cd !== d && !cd.endsWith(`.${d}`)) return false;
    }
    if (details.path !== void 0 && c.path !== details.path) return false;
    if (details.secure !== void 0 && c.secure !== details.secure) return false;
    if (details.session !== void 0 && c.session !== details.session) return false;
    if (url) {
      if (!domainMatch(c.domain, url.hostname, c.hostOnly)) return false;
      if (!pathMatch(url.pathname || "/", c.path)) return false;
    }
    return true;
  }).sort((a, b) => b.path.length - a.path.length);
}
async function writeCookie(s, url, header) {
  const controller = s.controller;
  if (!controller) throw new ApiError("No cookie store is available.");
  controller.cookieJar.setCookies(header, url);
  await controller.persistCookies();
  await controller.propagateCookieSync([{ url: url.href, cookie: header }]).catch(() => {
  });
}
function notifyCookieChange(s, cookie, removed, cause) {
  for (const ext of s.registry.list()) {
    if (!ext.enabled || !ext.grantedPermissions.has("cookies")) continue;
    s.registry.dispatch(ext.id, "cookies.onChanged", (ctx) => [toRealm(ctx, { removed, cookie, cause })]);
  }
}
function createCookies(env) {
  const { s, ctx } = env;
  return {
    get: asyncApi(ctx, (details) => select(s, { url: details?.url, name: details?.name })[0] ?? null),
    getAll: asyncApi(ctx, (details = {}) => select(s, details)),
    set: asyncApi(
      ctx,
      async (details) => {
        let url;
        try {
          url = new URL(details.url);
        } catch {
          throw new ApiError(`Invalid url: "${details?.url}".`);
        }
        let header = `${details.name ?? ""}=${details.value ?? ""}`;
        header += `; Path=${details.path ?? "/"}`;
        if (details.domain) header += `; Domain=${details.domain}`;
        if (details.secure) header += "; Secure";
        if (details.httpOnly) header += "; HttpOnly";
        if (details.sameSite && details.sameSite !== "unspecified") header += `; SameSite=${details.sameSite === "no_restriction" ? "None" : details.sameSite}`;
        if (details.expirationDate !== void 0) header += `; Expires=${new Date(details.expirationDate * 1e3).toUTCString()}`;
        await writeCookie(s, url, header);
        const cookie = select(s, { url: url.href, name: details.name ?? "" })[0] ?? null;
        if (cookie) notifyCookieChange(s, cookie, false, "explicit");
        return cookie;
      }
    ),
    remove: asyncApi(ctx, async (details) => {
      const url = new URL(details.url);
      const existing = select(s, { url: url.href, name: details.name })[0];
      if (!existing) return null;
      let header = `${details.name}=; Path=${existing.path}; Max-Age=0`;
      if (!existing.hostOnly) header += `; Domain=${existing.domain}`;
      await writeCookie(s, url, header);
      notifyCookieChange(s, existing, true, "explicit");
      return { url: details.url, name: details.name, storeId: "0" };
    }),
    getAllCookieStores: asyncApi(ctx, () => [{ id: "0", tabIds: s.host.getAllTabs().map((t) => t.id) }]),
    getPartitionKey: asyncApi(ctx, () => ({ partitionKey: {} })),
    onChanged: ctx.events.api("cookies.onChanged"),
    OnChangedCause: { EVICTED: "evicted", EXPIRED: "expired", EXPLICIT: "explicit", EXPIRED_OVERWRITE: "expired_overwrite", OVERWRITE: "overwrite" },
    SameSiteStatus: { NO_RESTRICTION: "no_restriction", LAX: "lax", STRICT: "strict", UNSPECIFIED: "unspecified" }
  };
}

// src/dnr.ts
var ALL_RESOURCE_TYPES = [
  "main_frame",
  "sub_frame",
  "stylesheet",
  "script",
  "image",
  "font",
  "object",
  "xmlhttprequest",
  "ping",
  "csp_report",
  "media",
  "websocket",
  "webtransport",
  "webbundle",
  "other"
];
var ACTION_RANK = {
  allow: 5,
  allowAllRequests: 4,
  block: 3,
  upgradeScheme: 2,
  redirect: 1,
  modifyHeaders: 0
};
var indexCache = /* @__PURE__ */ new WeakMap();
var MULTI_SUFFIXES = /* @__PURE__ */ new Set([
  "co.uk",
  "org.uk",
  "ac.uk",
  "gov.uk",
  "me.uk",
  "ltd.uk",
  "plc.uk",
  "net.uk",
  "com.au",
  "net.au",
  "org.au",
  "edu.au",
  "gov.au",
  "co.jp",
  "ne.jp",
  "or.jp",
  "ac.jp",
  "go.jp",
  "co.nz",
  "org.nz",
  "co.za",
  "co.in",
  "co.kr",
  "or.kr",
  "com.br",
  "com.cn",
  "com.mx",
  "com.ar",
  "com.tr",
  "com.tw",
  "com.hk",
  "com.sg",
  "com.my",
  "github.io",
  "gitlab.io",
  "blogspot.com",
  "herokuapp.com",
  "vercel.app",
  "netlify.app",
  "pages.dev",
  "workers.dev",
  "appspot.com",
  "cloudfront.net",
  "azurewebsites.net",
  "firebaseapp.com",
  "web.app"
]);
function registrableDomain(hostname) {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host) || host.includes(":")) return host;
  const labels = host.split(".");
  if (labels.length <= 2) return host;
  const lastTwo = labels.slice(-2).join(".");
  if (MULTI_SUFFIXES.has(lastTwo)) return labels.slice(-3).join(".");
  return lastTwo;
}
function domainMatches(host, domains) {
  for (const d of domains) {
    const dl = d.toLowerCase();
    if (host === dl || host.endsWith(`.${dl}`)) return true;
  }
  return false;
}
function urlFilterToRegExp(filter, caseSensitive) {
  let src = "";
  let i = 0;
  let pattern = filter;
  if (pattern.startsWith("||")) {
    src += "^[a-z][a-z0-9+.-]*:\\/\\/(?:[^\\/?#@]*@)?(?:[^\\/?#.]*\\.)*?";
    pattern = pattern.slice(2);
  } else if (pattern.startsWith("|")) {
    src += "^";
    pattern = pattern.slice(1);
  }
  let endAnchor = false;
  if (pattern.endsWith("|") && !pattern.endsWith("\\|")) {
    endAnchor = true;
    pattern = pattern.slice(0, -1);
  }
  for (i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === "*") src += ".*";
    else if (ch === "^") src += "(?:[^a-zA-Z0-9_\\-.%]|$)";
    else src += ch.replace(/[.+?${}()|[\]\\/]/g, "\\$&");
  }
  if (endAnchor) src += "$";
  return new RegExp(src, caseSensitive ? "" : "i");
}
var COMMON_TOKENS = /* @__PURE__ */ new Set(["http", "https", "www", "com", "net", "org", "html", "js", "css", "php"]);
function bestToken(filter) {
  const lower = filter.toLowerCase();
  const anchoredStart = lower.startsWith("|");
  const anchoredEnd = lower.endsWith("|");
  const re = /[a-z0-9]+/g;
  let best = null;
  let bestScore = -1;
  for (let m = re.exec(lower); m; m = re.exec(lower)) {
    const s = m.index;
    const e = s + m[0].length;
    const before = s === 0 ? anchoredStart ? "|" : "*" : lower[s - 1];
    const after = e === lower.length ? anchoredEnd ? "|" : "*" : lower[e];
    if (before === "*" || after === "*") continue;
    const token = m[0];
    if (token.length < 2) continue;
    const score = token.length + (COMMON_TOKENS.has(token) ? -100 : 0);
    if (score > bestScore) {
      best = token;
      bestScore = score;
    }
  }
  return best;
}
function compileRule(rule, rulesetId) {
  const cond = rule.condition ?? {};
  let types;
  if (cond.resourceTypes?.length) types = new Set(cond.resourceTypes);
  else {
    const excluded = new Set(cond.excludedResourceTypes ?? ["main_frame"]);
    types = new Set(ALL_RESOURCE_TYPES.filter((t) => !excluded.has(t)));
  }
  return {
    rule,
    rulesetId,
    priority: rule.priority ?? 1,
    rank: ACTION_RANK[rule.action?.type] ?? 0,
    regex: void 0,
    types,
    methods: cond.requestMethods?.length ? new Set(cond.requestMethods.map((m) => m.toLowerCase())) : null,
    excludedMethods: cond.excludedRequestMethods?.length ? new Set(cond.excludedRequestMethods.map((m) => m.toLowerCase())) : null
  };
}
function push(map, key, rule) {
  const list = map.get(key);
  if (list) list.push(rule);
  else map.set(key, [rule]);
}
function allRules(ext) {
  const out = [];
  for (const rule of ext.dnr.dynamicRules) out.push({ rule, rulesetId: "_dynamic" });
  for (const rule of ext.dnr.sessionRules) out.push({ rule, rulesetId: "_session" });
  for (const id of ext.dnr.enabledRulesets) {
    const disabled = ext.dnr.disabledStaticRules.get(id);
    for (const rule of ext.dnr.rulesets.get(id) ?? []) {
      if (disabled?.has(rule.id)) continue;
      out.push({ rule, rulesetId: id });
    }
  }
  return out;
}
function buildIndex(ext) {
  const cached = indexCache.get(ext);
  if (cached && cached.version === ext.dnr.version) return cached;
  const index = { version: ext.dnr.version, byToken: /* @__PURE__ */ new Map(), byDomain: /* @__PURE__ */ new Map(), generic: [], hasModifyHeaders: false };
  for (const { rule, rulesetId } of allRules(ext)) {
    if (!rule?.action?.type || !rule.condition) continue;
    const compiled = compileRule(rule, rulesetId);
    if (rule.action.type === "modifyHeaders") index.hasModifyHeaders = true;
    const cond = rule.condition;
    const token = cond.urlFilter && !cond.regexFilter ? bestToken(cond.urlFilter) : null;
    if (token) push(index.byToken, token, compiled);
    else if (!cond.urlFilter && !cond.regexFilter && cond.requestDomains?.length) {
      for (const d of cond.requestDomains) push(index.byDomain, d.toLowerCase(), compiled);
    } else index.generic.push(compiled);
  }
  indexCache.set(ext, index);
  return index;
}
function ruleMatches(c, req, urlString, host) {
  const cond = c.rule.condition;
  if (!c.types.has(req.type)) return false;
  const method = req.method.toLowerCase();
  if (c.methods && !c.methods.has(method)) return false;
  if (c.excludedMethods?.has(method)) return false;
  if (cond.tabIds && !cond.tabIds.includes(req.tabId)) return false;
  if (cond.excludedTabIds?.includes(req.tabId)) return false;
  if (cond.requestDomains?.length && !domainMatches(host, cond.requestDomains)) return false;
  if (cond.excludedRequestDomains?.length && domainMatches(host, cond.excludedRequestDomains)) return false;
  const initiatorDomains = cond.initiatorDomains ?? cond.domains;
  const excludedInitiatorDomains = cond.excludedInitiatorDomains ?? cond.excludedDomains;
  const initHost = req.initiator?.hostname.toLowerCase() ?? null;
  if (initiatorDomains?.length && (!initHost || !domainMatches(initHost, initiatorDomains))) return false;
  if (excludedInitiatorDomains?.length && initHost && domainMatches(initHost, excludedInitiatorDomains)) return false;
  if (cond.domainType) {
    const firstParty = initHost !== null && registrableDomain(initHost) === registrableDomain(host);
    if (cond.domainType === "firstParty" && !firstParty) return false;
    if (cond.domainType === "thirdParty" && (firstParty || initHost === null)) return false;
  }
  if (cond.urlFilter || cond.regexFilter) {
    if (c.regex === void 0) {
      try {
        c.regex = cond.regexFilter ? new RegExp(cond.regexFilter, cond.isUrlFilterCaseSensitive ? "" : "i") : urlFilterToRegExp(cond.urlFilter, cond.isUrlFilterCaseSensitive === true);
      } catch {
        c.regex = null;
      }
    }
    if (!c.regex || !c.regex.test(urlString)) return false;
  }
  return true;
}
function candidates(index, urlString, host) {
  const out = new Set(index.generic);
  if (index.byToken.size) {
    const seen = /* @__PURE__ */ new Set();
    for (const token of urlString.toLowerCase().split(/[^a-z0-9]+/)) {
      if (token.length < 2 || seen.has(token)) continue;
      seen.add(token);
      const list = index.byToken.get(token);
      if (list) for (const r of list) out.add(r);
    }
  }
  if (index.byDomain.size) {
    let h = host;
    for (; ; ) {
      const list = index.byDomain.get(h);
      if (list) for (const r of list) out.add(r);
      const dot = h.indexOf(".");
      if (dot === -1) break;
      h = h.slice(dot + 1);
    }
  }
  return out;
}
function applyTransform(url, t) {
  const u = new URL(url.href);
  if (t.scheme) u.protocol = `${t.scheme}:`;
  if (t.host !== void 0) u.hostname = t.host;
  if (t.port !== void 0) u.port = t.port;
  if (t.path !== void 0) u.pathname = t.path;
  if (t.query !== void 0) u.search = t.query;
  if (t.queryTransform) {
    const params = u.searchParams;
    for (const p of t.queryTransform.removeParams ?? []) params.delete(p);
    for (const { key, value, replaceOnly } of t.queryTransform.addOrReplaceParams ?? []) {
      if (replaceOnly && !params.has(key)) continue;
      params.set(key, value);
    }
  }
  if (t.fragment !== void 0) u.hash = t.fragment;
  if (t.username !== void 0) u.username = t.username;
  if (t.password !== void 0) u.password = t.password;
  return u.href;
}
function redirectTarget(ext, c, req, urlString) {
  const action = c.rule.action;
  if (action.type === "upgradeScheme") {
    const u = new URL(req.url.href);
    if (u.protocol === "http:") u.protocol = "https:";
    else if (u.protocol === "ws:") u.protocol = "wss:";
    else return null;
    return u.href;
  }
  const r = action.redirect;
  if (!r) return null;
  if (r.url) return r.url;
  if (r.extensionPath) return extensionUrl(ext.id, r.extensionPath);
  if (r.transform) return applyTransform(req.url, r.transform);
  if (r.regexSubstitution && c.rule.condition.regexFilter && c.regex) {
    const m = urlString.match(c.regex);
    if (!m) return null;
    return r.regexSubstitution.replace(/\\(\d)/g, (_, d) => m[Number(d)] ?? "");
  }
  return null;
}
function evaluateExtension(ext, req) {
  const index = buildIndex(ext);
  const urlString = req.url.href.split("#")[0];
  const host = req.url.hostname.toLowerCase();
  let best = null;
  const headerRules = [];
  const matched = [];
  let redirectUrl;
  for (const c of candidates(index, urlString, host)) {
    if (!ruleMatches(c, req, urlString, host)) continue;
    if (c.rule.action.type === "modifyHeaders") {
      headerRules.push(c);
      continue;
    }
    if (c.rule.action.type === "allowAllRequests" && req.type !== "main_frame" && req.type !== "sub_frame") continue;
    if (c.rule.action.type === "redirect" || c.rule.action.type === "upgradeScheme") {
      const target = redirectTarget(ext, c, req, urlString);
      if (!target || target === req.url.href) continue;
      if (!best || c.priority > best.priority || c.priority === best.priority && c.rank > best.rank) {
        best = c;
        redirectUrl = target;
      }
      continue;
    }
    if (!best || c.priority > best.priority || c.priority === best.priority && c.rank > best.rank) {
      best = c;
      redirectUrl = void 0;
    }
  }
  const inherited = req.allowAllPriority?.get(ext.id);
  if (inherited !== void 0 && (!best || inherited >= best.priority)) {
    best = { rule: { id: -1, condition: {}, action: { type: "allow" } }, rulesetId: "_inherited", priority: inherited, rank: ACTION_RANK.allow, regex: null, types: /* @__PURE__ */ new Set(), methods: null, excludedMethods: null };
    redirectUrl = void 0;
  }
  if (best) matched.push(best);
  const allowFloor = best && (best.rule.action.type === "allow" || best.rule.action.type === "allowAllRequests") ? best.priority : -Infinity;
  const effectiveHeaders = headerRules.filter((h) => h.priority > allowFloor).sort((a, b) => b.priority - a.priority);
  matched.push(...effectiveHeaders);
  return { best, headerRules: effectiveHeaders, matched, redirectUrl };
}
function mergeHeaderOps(target, ops) {
  for (const op of ops ?? []) {
    const name = op.header.toLowerCase();
    const prior = target.filter((t) => t.header.toLowerCase() === name);
    if (prior.some((p) => p.operation !== "append") && op.operation !== "append") continue;
    if (prior.some((p) => p.operation === "remove")) continue;
    target.push(op);
  }
}
function evaluateRequest(registry, req) {
  const outcome = { action: null, requestHeaders: [], responseHeaders: [], matched: [] };
  const exts = registry.list().filter((e) => e.enabled).sort((a, b) => b.installedAt - a.installedAt);
  let redirect;
  let blocked = false;
  let allowAll = false;
  for (const ext of exts) {
    const hasRules = ext.dnr.dynamicRules.length || ext.dnr.sessionRules.length || ext.dnr.enabledRulesets.size || req.allowAllPriority?.has(ext.id);
    if (!hasRules) continue;
    const r = evaluateExtension(ext, req);
    for (const c of r.matched) outcome.matched.push({ extId: ext.id, rulesetId: c.rulesetId, rule: c.rule });
    const type = r.best?.rule.action.type;
    if (type === "block") blocked = true;
    else if ((type === "redirect" || type === "upgradeScheme") && r.redirectUrl && redirect === void 0) redirect = r.redirectUrl;
    else if (type === "allowAllRequests") allowAll = true;
    for (const h of r.headerRules) {
      mergeHeaderOps(outcome.requestHeaders, h.rule.action.requestHeaders);
      mergeHeaderOps(outcome.responseHeaders, h.rule.action.responseHeaders);
    }
  }
  if (blocked) outcome.action = "block";
  else if (redirect) {
    outcome.action = "redirect";
    outcome.redirectUrl = redirect;
  } else if (allowAll) outcome.action = "allowAllRequests";
  else if (outcome.matched.length) outcome.action = "allow";
  return outcome;
}
function allowAllPriorities(outcome) {
  const map = /* @__PURE__ */ new Map();
  for (const m of outcome.matched) {
    if (m.rule.action.type !== "allowAllRequests") continue;
    const p = m.rule.priority ?? 1;
    map.set(m.extId, Math.max(map.get(m.extId) ?? -Infinity, p));
  }
  return map;
}
function applyHeaderOps(headers, ops) {
  let out = headers;
  for (const op of ops) {
    const name = op.header.toLowerCase();
    if (op.operation === "remove") out = out.filter(([k]) => k.toLowerCase() !== name);
    else if (op.operation === "set") out = [...out.filter(([k]) => k.toLowerCase() !== name), [op.header, op.value ?? ""]];
    else if (op.operation === "append") {
      const existing = out.find(([k]) => k.toLowerCase() === name);
      if (existing && name !== "set-cookie") existing[1] = `${existing[1]}; ${op.value ?? ""}`;
      else out = [...out, [op.header, op.value ?? ""]];
    }
  }
  return out;
}
function recomputeStaticRules(ext) {
  ext.dnr.version++;
}
function isRegexSupported(regex) {
  if (/\(\?[=!<]|\\[1-9]/.test(regex)) return { isSupported: false, reason: "syntaxError" };
  try {
    new RegExp(regex);
  } catch {
    return { isSupported: false, reason: "syntaxError" };
  }
  if (regex.length > 2048) return { isSupported: false, reason: "memoryLimitExceeded" };
  return { isSupported: true };
}
function validateRule(rule) {
  if (!rule || typeof rule.id !== "number" || !Number.isInteger(rule.id) || rule.id < 1) return `Rule with id ${rule?.id} must have a positive integer id.`;
  if (!rule.action?.type) return `Rule with id ${rule.id} does not specify an action type.`;
  if (!ACTION_RANK.hasOwnProperty(rule.action.type)) return `Rule with id ${rule.id} has an invalid action type.`;
  if (rule.condition?.urlFilter !== void 0 && rule.condition?.regexFilter !== void 0)
    return `Rule with id ${rule.id} specifies both "urlFilter" and "regexFilter".`;
  if (rule.condition?.regexFilter && !isRegexSupported(rule.condition.regexFilter).isSupported)
    return `Rule with id ${rule.id} specified a non-supported regex.`;
  if (rule.action.type === "redirect" && !rule.action.redirect) return `Rule with id ${rule.id} does not provide the "redirect" key.`;
  if (rule.action.type === "modifyHeaders" && !rule.action.requestHeaders?.length && !rule.action.responseHeaders?.length)
    return `Rule with id ${rule.id} does not specify the "requestHeaders" or "responseHeaders" key.`;
  return null;
}
function checkDeclarativeNetRequest(registry, requestUrl, initiatorUrl, resourceType2) {
  let url;
  try {
    url = new URL(requestUrl);
  } catch {
    return null;
  }
  let initiator = null;
  try {
    initiator = initiatorUrl ? new URL(initiatorUrl) : null;
  } catch {
    initiator = null;
  }
  const outcome = evaluateRequest(registry, {
    url,
    method: "GET",
    type: resourceType2 ?? "other",
    initiator,
    tabId: -1
  });
  if (outcome.action === "block") return { action: "block" };
  if (outcome.action === "redirect" && outcome.redirectUrl) return { action: "redirect", url: outcome.redirectUrl };
  if (outcome.requestHeaders.length || outcome.responseHeaders.length)
    return { action: "modifyHeaders", headers: outcome.requestHeaders, responseHeaders: outcome.responseHeaders };
  return null;
}

// src/api/dnr.ts
var MAX_DYNAMIC = 3e4;
var MAX_UNSAFE_DYNAMIC = 5e3;
var MAX_SESSION = 5e3;
function persistDnr(ext) {
  void dbPut(EXT_STATE_STORE, `${ext.id}/dnr`, {
    dynamicRules: ext.dnr.dynamicRules,
    enabledRulesets: [...ext.dnr.enabledRulesets],
    disabledStaticRules: Object.fromEntries([...ext.dnr.disabledStaticRules].map(([k, v]) => [k, [...v]]))
  }).catch(() => {
  });
}
function applyUpdate(list, options, max, label) {
  const remove = new Set(options?.removeRuleIds ?? []);
  const next = list.filter((r) => !remove.has(r.id));
  const ids = new Set(next.map((r) => r.id));
  for (const rule of options?.addRules ?? []) {
    const err = validateRule(rule);
    if (err) throw new ApiError(err);
    if (ids.has(rule.id)) throw new ApiError(`Rule with id ${rule.id} does not have a unique ID.`);
    ids.add(rule.id);
    next.push(rule);
  }
  if (next.length > max) throw new ApiError(`${label} rule count exceeded.`);
  return next;
}
function createDeclarativeNetRequest(env) {
  const { s, ctx, ext } = env;
  const bump = () => {
    recomputeStaticRules(ext);
    persistDnr(ext);
    s.registry.notifyChange();
  };
  const filterRules = (rules, filter) => filter?.ruleIds ? rules.filter((r) => filter.ruleIds.includes(r.id)) : rules;
  return {
    updateDynamicRules: asyncApi(ctx, (options) => {
      ext.dnr.dynamicRules = applyUpdate(ext.dnr.dynamicRules, options, MAX_DYNAMIC, "Dynamic");
      bump();
    }),
    getDynamicRules: asyncApi(ctx, (filter) => filterRules(ext.dnr.dynamicRules, filter)),
    updateSessionRules: asyncApi(ctx, (options) => {
      ext.dnr.sessionRules = applyUpdate(ext.dnr.sessionRules, options, MAX_SESSION, "Session");
      recomputeStaticRules(ext);
      s.registry.notifyChange();
    }),
    getSessionRules: asyncApi(ctx, (filter) => filterRules(ext.dnr.sessionRules, filter)),
    getEnabledRulesets: asyncApi(ctx, () => [...ext.dnr.enabledRulesets]),
    getAvailableStaticRuleCount: asyncApi(ctx, () => {
      let used = 0;
      for (const id of ext.dnr.enabledRulesets) used += ext.dnr.rulesets.get(id)?.length ?? 0;
      return Math.max(0, 3e5 - used);
    }),
    updateEnabledRulesets: asyncApi(ctx, async (options) => {
      await s.ensureRulesetsLoaded(ext, options?.enableRulesetIds ?? []);
      for (const id of [...options?.enableRulesetIds ?? [], ...options?.disableRulesetIds ?? []]) {
        if (!ext.dnr.rulesets.has(id)) throw new ApiError(`Invalid ruleset id: ${id}.`);
      }
      for (const id of options?.disableRulesetIds ?? []) ext.dnr.enabledRulesets.delete(id);
      for (const id of options?.enableRulesetIds ?? []) ext.dnr.enabledRulesets.add(id);
      bump();
    }),
    updateStaticRules: asyncApi(ctx, (options) => {
      if (!ext.dnr.rulesets.has(options?.rulesetId)) throw new ApiError(`Invalid ruleset id: ${options?.rulesetId}.`);
      const set = ext.dnr.disabledStaticRules.get(options.rulesetId) ?? /* @__PURE__ */ new Set();
      for (const id of options.disableRuleIds ?? []) set.add(id);
      for (const id of options.enableRuleIds ?? []) set.delete(id);
      ext.dnr.disabledStaticRules.set(options.rulesetId, set);
      bump();
    }),
    getDisabledRuleIds: asyncApi(ctx, (options) => [...ext.dnr.disabledStaticRules.get(options?.rulesetId) ?? []]),
    isRegexSupported: asyncApi(ctx, (options) => isRegexSupported(String(options?.regex ?? ""))),
    testMatchOutcome: asyncApi(ctx, (request) => {
      const outcome = evaluateRequest(s.registry, {
        url: new URL(request.url),
        initiator: request.initiator ? new URL(request.initiator) : null,
        method: request.method ?? "get",
        type: request.type,
        tabId: request.tabId ?? -1
      });
      return {
        matchedRules: outcome.matched.filter((m) => m.extId === ext.id && m.rule.id > 0).map((m) => ({ ruleId: m.rule.id, rulesetId: m.rulesetId }))
      };
    }),
    getMatchedRules: asyncApi(ctx, (filter) => ({
      rulesMatchedInfo: ext.dnr.matchedRules.filter(
        (m) => (filter?.tabId === void 0 || m.tabId === filter.tabId) && (filter?.minTimeStamp === void 0 || m.timeStamp >= filter.minTimeStamp)
      )
    })),
    setExtensionActionOptions: asyncApi(ctx, (options) => {
      if (options?.displayActionCountAsBadgeText !== void 0) ext.dnr.displayActionCountAsBadgeText = options.displayActionCountAsBadgeText;
      if (options?.tabUpdate) {
        const { tabId, increment } = options.tabUpdate;
        ext.dnr.tabActionCounts.set(tabId, Math.max(0, (ext.dnr.tabActionCounts.get(tabId) ?? 0) + increment));
      }
      s.registry.notifyChange();
    }),
    onRuleMatchedDebug: ctx.events.api("declarativeNetRequest.onRuleMatchedDebug"),
    MAX_NUMBER_OF_RULES: 3e4,
    GUARANTEED_MINIMUM_STATIC_RULES: 3e4,
    MAX_NUMBER_OF_DYNAMIC_RULES: MAX_DYNAMIC,
    MAX_NUMBER_OF_DYNAMIC_AND_SESSION_RULES: 5e3,
    MAX_NUMBER_OF_UNSAFE_DYNAMIC_RULES: MAX_UNSAFE_DYNAMIC,
    MAX_NUMBER_OF_SESSION_RULES: MAX_SESSION,
    MAX_NUMBER_OF_UNSAFE_SESSION_RULES: 5e3,
    MAX_NUMBER_OF_REGEX_RULES: 1e3,
    MAX_NUMBER_OF_STATIC_RULESETS: 100,
    MAX_NUMBER_OF_ENABLED_STATIC_RULESETS: 50,
    MAX_GETMATCHEDRULES_CALLS_PER_INTERVAL: 20,
    GETMATCHEDRULES_QUOTA_INTERVAL: 10,
    DYNAMIC_RULESET_ID: "_dynamic",
    SESSION_RULESET_ID: "_session",
    ResourceType: Object.fromEntries(
      ["main_frame", "sub_frame", "stylesheet", "script", "image", "font", "object", "xmlhttprequest", "ping", "csp_report", "media", "websocket", "webtransport", "webbundle", "other"].map((t) => [t.toUpperCase(), t])
    ),
    RuleActionType: { BLOCK: "block", REDIRECT: "redirect", ALLOW: "allow", UPGRADE_SCHEME: "upgradeScheme", MODIFY_HEADERS: "modifyHeaders", ALLOW_ALL_REQUESTS: "allowAllRequests" },
    HeaderOperation: { APPEND: "append", SET: "set", REMOVE: "remove" },
    DomainType: { FIRST_PARTY: "firstParty", THIRD_PARTY: "thirdParty" },
    RequestMethod: Object.fromEntries(["connect", "delete", "get", "head", "options", "patch", "post", "put", "other"].map((m) => [m.toUpperCase(), m])),
    UnsupportedRegexReason: { SYNTAX_ERROR: "syntaxError", MEMORY_LIMIT_EXCEEDED: "memoryLimitExceeded" }
  };
}

// src/api/i18n.ts
function uiLocaleFor(available, defaultLocale) {
  const langs = [...navigator.languages ?? [], navigator.language].filter(Boolean).map((l) => l.replace("-", "_"));
  for (const lang of langs) {
    if (available.includes(lang)) return lang;
    const base = lang.split("_")[0];
    if (available.includes(base)) return base;
  }
  return defaultLocale ?? available[0] ?? "en";
}
function lowerKeys(m) {
  const out = {};
  for (const [k, v] of Object.entries(m)) {
    if (!v || typeof v !== "object") continue;
    const placeholders = {};
    for (const [pk, pv] of Object.entries(v.placeholders ?? {})) placeholders[pk.toLowerCase()] = pv;
    out[k.toLowerCase()] = { message: String(v.message ?? ""), placeholders };
  }
  return out;
}
async function loadLocales(ext) {
  const files = await ext.files.listFiles();
  const locales = [...new Set(files.map((f) => f.match(/^_locales\/([^/]+)\/messages\.json$/)?.[1]).filter((l) => !!l))];
  ext.locales.clear();
  for (const locale of locales) {
    const text = await ext.files.readText(`_locales/${locale}/messages.json`);
    if (!text) continue;
    try {
      ext.locales.set(locale, lowerKeys(JSON.parse(text.replace(/^﻿/, ""))));
    } catch (e) {
      console.warn(`[sapphire] ${ext.manifest.name}: bad messages.json for ${locale}`, e);
    }
  }
  ext.uiLocale = uiLocaleFor(locales, ext.manifest.default_locale);
  const chain = [ext.manifest.default_locale, ext.uiLocale.split("_")[0], ext.uiLocale].filter((l) => !!l);
  const merged = {};
  for (const l of chain) Object.assign(merged, ext.locales.get(l) ?? {});
  ext.messages = merged;
}
var RTL = /* @__PURE__ */ new Set(["ar", "he", "fa", "ur", "yi", "ps", "sd", "ug", "dv"]);
function getMessage(ext, name, substitutions, options) {
  const key = String(name ?? "").toLowerCase();
  const locale = ext.uiLocale;
  const rtl = RTL.has(locale.split("_")[0]);
  const predefined = {
    "@@extension_id": ext.id,
    "@@ui_locale": locale,
    "@@bidi_dir": rtl ? "rtl" : "ltr",
    "@@bidi_reversed_dir": rtl ? "ltr" : "rtl",
    "@@bidi_start_edge": rtl ? "right" : "left",
    "@@bidi_end_edge": rtl ? "left" : "right"
  };
  if (key in predefined) return predefined[key];
  const entry = ext.messages[key];
  if (!entry) return "";
  const subs = substitutions === void 0 || substitutions === null ? [] : Array.isArray(substitutions) ? substitutions.map(String) : [String(substitutions)];
  if (subs.length > 9) return "";
  const fillNumbers = (text2) => text2.replace(/\$(\d)/g, (m, d) => Number(d) >= 1 ? subs[Number(d) - 1] ?? "" : m);
  let text = entry.message.replace(/\$([A-Za-z0-9_@]+)\$/g, (m, ph) => {
    const p = entry.placeholders?.[ph.toLowerCase()];
    return p ? fillNumbers(String(p.content ?? "")) : m;
  });
  text = fillNumbers(text).replace(/\$\$/g, "$");
  if (options?.escapeLt) text = text.replace(/</g, "&lt;");
  return text;
}
function localizeManifest(manifest, lookup) {
  const visit = (value) => {
    if (typeof value === "string") {
      return value.replace(/__MSG_([A-Za-z0-9_@]+)__/g, (m, name) => lookup(name) || m);
    }
    if (Array.isArray(value)) return value.map(visit);
    if (value && typeof value === "object") {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = visit(v);
      return out;
    }
    return value;
  };
  return visit(manifest);
}
function createI18n(env) {
  const { ctx, ext } = env;
  return {
    getMessage: (name, substitutions, options) => getMessage(ext, name, substitutions, options),
    getUILanguage: () => ext.uiLocale.replace("_", "-"),
    getAcceptLanguages: asyncApi(ctx, () => [...navigator.languages ?? [navigator.language]]),
    detectLanguage: asyncApi(ctx, (text) => {
      const sample = String(text ?? "");
      let language = "und";
      if (/[぀-ヿ]/.test(sample)) language = "ja";
      else if (/[一-鿿]/.test(sample)) language = "zh";
      else if (/[가-힯]/.test(sample)) language = "ko";
      else if (/[Ѐ-ӿ]/.test(sample)) language = "ru";
      else if (/[؀-ۿ]/.test(sample)) language = "ar";
      else if (/[֐-׿]/.test(sample)) language = "he";
      else if (/[a-z]/i.test(sample)) language = navigator.language.split("-")[0] || "en";
      return { isReliable: false, languages: language === "und" ? [] : [{ language, percentage: 100 }] };
    })
  };
}

// src/api/webNavigation.ts
function matchUrlFilter(f, input) {
  let u;
  try {
    u = new URL(input);
  } catch {
    return false;
  }
  const host = u.hostname;
  const path = u.pathname;
  const query = u.search.replace(/^\?/, "");
  const full = u.href.split("#")[0];
  if (f.hostContains !== void 0 && !`.${host}`.includes(f.hostContains)) return false;
  if (f.hostEquals !== void 0 && host !== f.hostEquals) return false;
  if (f.hostPrefix !== void 0 && !host.startsWith(f.hostPrefix)) return false;
  if (f.hostSuffix !== void 0 && !host.endsWith(f.hostSuffix)) return false;
  if (f.pathContains !== void 0 && !path.includes(f.pathContains)) return false;
  if (f.pathEquals !== void 0 && path !== f.pathEquals) return false;
  if (f.pathPrefix !== void 0 && !path.startsWith(f.pathPrefix)) return false;
  if (f.pathSuffix !== void 0 && !path.endsWith(f.pathSuffix)) return false;
  if (f.queryContains !== void 0 && !query.includes(f.queryContains)) return false;
  if (f.queryEquals !== void 0 && query !== f.queryEquals) return false;
  if (f.queryPrefix !== void 0 && !query.startsWith(f.queryPrefix)) return false;
  if (f.querySuffix !== void 0 && !query.endsWith(f.querySuffix)) return false;
  if (f.urlContains !== void 0 && !full.includes(f.urlContains)) return false;
  if (f.urlEquals !== void 0 && full !== f.urlEquals) return false;
  if (f.urlPrefix !== void 0 && !full.startsWith(f.urlPrefix)) return false;
  if (f.urlSuffix !== void 0 && !full.endsWith(f.urlSuffix)) return false;
  try {
    if (f.urlMatches !== void 0 && !new RegExp(f.urlMatches).test(full)) return false;
    if (f.originAndPathMatches !== void 0 && !new RegExp(f.originAndPathMatches).test(u.origin + path)) return false;
  } catch {
    return false;
  }
  if (f.schemes && !f.schemes.includes(u.protocol.slice(0, -1))) return false;
  if (f.ports) {
    const port = Number(u.port || (u.protocol === "https:" ? 443 : 80));
    if (!f.ports.some((p) => Array.isArray(p) ? port >= p[0] && port <= p[1] : port === p)) return false;
  }
  return true;
}
function dispatchNavigation(s, event, details) {
  for (const ext of s.registry.list()) {
    if (!ext.enabled || !ext.grantedPermissions.has("webNavigation")) continue;
    for (const ctx of s.registry.extensionContexts(ext.id)) {
      const ev = ctx.events.peek(`webNavigation.${event}`);
      if (!ev?.hasListeners()) continue;
      ev.dispatchFiltered(
        (entry) => {
          const filters = entry.extra[0]?.url;
          return !filters?.length || filters.some((f) => matchUrlFilter(f, String(details.url ?? "")));
        },
        () => [toRealm(ctx, details)]
      );
    }
  }
}
function createWebNavigation(env) {
  const { s, ctx } = env;
  const describe2 = (tabId, frameId) => {
    const frame = s.registry.liveFrames(tabId).find((f) => f.frameId === frameId);
    if (!frame) return null;
    const parent = s.registry.liveFrames(tabId).find((f) => f.frameId === frame.parentFrameId);
    return {
      errorOccurred: frame.errorOccurred,
      url: frame.url,
      parentFrameId: frame.parentFrameId,
      documentId: frame.documentId,
      documentLifecycle: frame.documentLifecycle,
      frameType: frame.frameId === 0 ? "outermost_frame" : "sub_frame",
      ...parent ? { parentDocumentId: parent.documentId } : {}
    };
  };
  const ns = {
    getFrame: asyncApi(ctx, (details) => {
      let tabId = details?.tabId;
      let frameId = details?.frameId;
      if (details?.documentId) {
        for (const [id] of s.registry.tabs) {
          const f = s.registry.liveFrames(id).find((fr) => fr.documentId === details.documentId);
          if (f) {
            tabId = id;
            frameId = f.frameId;
          }
        }
      }
      if (tabId === void 0 || frameId === void 0) throw new ApiError("Either documentId or both tabId and frameId must be specified.");
      return describe2(tabId, frameId);
    }),
    getAllFrames: asyncApi(ctx, (details) => {
      if (!s.host.getTab(details?.tabId)) return null;
      return s.registry.liveFrames(details.tabId).map((f) => ({ ...describe2(details.tabId, f.frameId), frameId: f.frameId, processId: 1 }));
    }),
    TransitionType: Object.fromEntries(
      ["link", "typed", "auto_bookmark", "auto_subframe", "manual_subframe", "generated", "start_page", "form_submit", "reload", "keyword", "keyword_generated"].map((t) => [t.toUpperCase(), t])
    ),
    TransitionQualifier: { CLIENT_REDIRECT: "client_redirect", SERVER_REDIRECT: "server_redirect", FORWARD_BACK: "forward_back", FROM_ADDRESS_BAR: "from_address_bar" }
  };
  for (const ev of ["onBeforeNavigate", "onCommitted", "onDOMContentLoaded", "onCompleted", "onErrorOccurred", "onCreatedNavigationTarget", "onReferenceFragmentUpdated", "onTabReplaced", "onHistoryStateUpdated"]) {
    ns[ev] = ctx.events.api(`webNavigation.${ev}`);
  }
  return ns;
}

// src/storage.ts
var QUOTAS = {
  local: { QUOTA_BYTES: 10485760 },
  sync: {
    QUOTA_BYTES: 102400,
    QUOTA_BYTES_PER_ITEM: 8192,
    MAX_ITEMS: 512,
    MAX_WRITE_OPERATIONS_PER_HOUR: 1800,
    MAX_WRITE_OPERATIONS_PER_MINUTE: 120,
    MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE: 1e6
  },
  session: { QUOTA_BYTES: 10485760 },
  managed: {}
};
function jsonClone(value) {
  if (value === void 0) return value;
  const s = JSON.stringify(value);
  return s === void 0 ? void 0 : JSON.parse(s);
}
var StorageArea = class {
  data = null;
  loading = null;
  writeChain = Promise.resolve();
  extId;
  area;
  persistent;
  constructor(extId, area, persistent) {
    this.extId = extId;
    this.area = area;
    this.persistent = persistent;
  }
  prefix() {
    return `${this.extId}/${this.area}/`;
  }
  async ensure() {
    if (this.data) return this.data;
    if (!this.loading) {
      this.loading = (async () => {
        const map = /* @__PURE__ */ new Map();
        if (this.persistent) {
          for (const [key, value] of await dbGetPrefix(EXT_STORAGE_STORE, this.prefix())) {
            map.set(key.slice(this.prefix().length), value);
          }
        }
        this.data = map;
      })();
    }
    await this.loading;
    return this.data;
  }
  persist(entries) {
    if (!this.persistent || !entries.length) return;
    const prefixed = entries.map(([k, v]) => [`${this.prefix()}${k}`, v]);
    this.writeChain = this.writeChain.then(() => dbWriteMany(EXT_STORAGE_STORE, prefixed)).catch((e) => console.error(`[sapphire] storage.${this.area} write failed`, e));
  }
  async get(keys) {
    const data = await this.ensure();
    const out = {};
    if (keys === null || keys === void 0) {
      for (const [k, v] of data) out[k] = jsonClone(v);
    } else if (typeof keys === "string") {
      if (data.has(keys)) out[keys] = jsonClone(data.get(keys));
    } else if (Array.isArray(keys)) {
      for (const k of keys) if (data.has(String(k))) out[String(k)] = jsonClone(data.get(String(k)));
    } else if (typeof keys === "object") {
      for (const [k, def] of Object.entries(keys)) {
        out[k] = data.has(k) ? jsonClone(data.get(k)) : def;
      }
    } else {
      throw new Error("Invalid value for argument 1. Expected null, string, array or object.");
    }
    return out;
  }
  async getKeys() {
    return [...(await this.ensure()).keys()];
  }
  async set(items) {
    if (!items || typeof items !== "object" || Array.isArray(items)) {
      throw new Error("Error in invocation of storage.set(object items, optional function callback): No matching signature.");
    }
    const data = await this.ensure();
    const changes = {};
    const writes = [];
    for (const [key, raw] of Object.entries(items)) {
      if (raw === void 0) continue;
      const value = jsonClone(raw);
      const had = data.has(key);
      const old = data.get(key);
      data.set(key, value);
      writes.push([key, value]);
      if (!had || JSON.stringify(old) !== JSON.stringify(value)) {
        changes[key] = had ? { oldValue: jsonClone(old), newValue: jsonClone(value) } : { newValue: jsonClone(value) };
      }
    }
    this.persist(writes);
    return changes;
  }
  async remove(keys) {
    const data = await this.ensure();
    const changes = {};
    const writes = [];
    for (const key of Array.isArray(keys) ? keys : [keys]) {
      if (!data.has(key)) continue;
      changes[key] = { oldValue: jsonClone(data.get(key)) };
      data.delete(key);
      writes.push([key, void 0]);
    }
    this.persist(writes);
    return changes;
  }
  async clear() {
    const data = await this.ensure();
    const changes = {};
    for (const [k, v] of data) changes[k] = { oldValue: jsonClone(v) };
    data.clear();
    if (this.persistent) {
      this.writeChain = this.writeChain.then(() => dbDeletePrefix(EXT_STORAGE_STORE, this.prefix())).catch(() => {
      });
    }
    return changes;
  }
  async bytesInUse(keys) {
    const data = await this.ensure();
    const selected = keys === null || keys === void 0 ? [...data.keys()] : Array.isArray(keys) ? keys.map(String) : [String(keys)];
    let total = 0;
    for (const k of selected) {
      if (!data.has(k)) continue;
      total += k.length + (JSON.stringify(data.get(k))?.length ?? 0);
    }
    return total;
  }
  /** Wipe persisted data (uninstall). */
  async destroy() {
    this.data = /* @__PURE__ */ new Map();
    if (this.persistent) await dbDeletePrefix(EXT_STORAGE_STORE, this.prefix());
  }
};

// src/content.ts
var worlds = /* @__PURE__ */ new WeakMap();
var CONTENT_NAMESPACES = ["runtime", "storage", "i18n", "extension", "dom"];
function contentWorldOf(win) {
  return worlds.get(win);
}
var V8Error = Error;
function stackExtension() {
  const holder = {};
  const limit = V8Error.stackTraceLimit;
  if (limit < 50) V8Error.stackTraceLimit = 50;
  V8Error.captureStackTrace(holder);
  V8Error.stackTraceLimit = limit;
  const stack = holder.stack ?? "";
  const suffix = extensionHostSuffix();
  let at = stack.indexOf(`.${suffix}/`);
  while (at !== -1) {
    const start = stack.lastIndexOf("https://", at);
    if (start !== -1 && at - start - 8 <= 64) {
      const host = stack.slice(start + 8, at + suffix.length + 1);
      const extId = isExtensionHost(host);
      if (extId) {
        const pathStart = at + suffix.length + 2;
        return { extId, user: stack.startsWith("__sapphire_user_script__/", pathStart) };
      }
    }
    at = stack.indexOf(`.${suffix}/`, at + 1);
  }
  const marker = "__sapphire_user_script__/";
  let m = stack.indexOf(`/${marker}`);
  while (m !== -1) {
    const start = stack.lastIndexOf("chrome-extension://", m);
    if (start !== -1 && m - start - "chrome-extension://".length <= 64) {
      const id = stack.slice(start + "chrome-extension://".length, m);
      if (/^[a-p]{32}$/.test(id)) return { extId: id, user: true };
    }
    m = stack.indexOf(`/${marker}`, m + 1);
  }
  return null;
}
function installContentWorld(s, win, info) {
  const existing = worlds.get(win);
  if (existing && existing.doc === win.document) return existing;
  let originalChrome;
  try {
    originalChrome = win.chrome;
  } catch {
    originalChrome = void 0;
  }
  const world = {
    win,
    doc: win.document,
    ...info,
    contexts: /* @__PURE__ */ new Map(),
    injecting: null,
    originalChrome,
    styles: [],
    injectedPhases: /* @__PURE__ */ new Set(),
    pageChrome: void 0
  };
  worlds.set(win, world);
  const nativeChrome = originalChrome && typeof originalChrome === "object" ? originalChrome : null;
  if (nativeChrome) {
    const pageValues = /* @__PURE__ */ new Map();
    for (const name of CONTENT_NAMESPACES) {
      const own = Object.getOwnPropertyDescriptor(nativeChrome, name);
      if (own && !own.configurable) continue;
      if (own) pageValues.set(name, own.get ? own.get.call(nativeChrome) : own.value);
      try {
        Object.defineProperty(nativeChrome, name, {
          configurable: true,
          enumerable: false,
          get() {
            let ctx = world.injecting;
            if (!ctx) {
              const found = stackExtension();
              if (found) ctx = world.contexts.get(found.user ? `${found.extId}:user` : found.extId) ?? null;
            }
            if (ctx && ctx.alive && ctx.chrome) return ctx.chrome[name];
            if (pageValues.has(name)) return pageValues.get(name);
            return name === "runtime" ? world.pageChrome?.runtime : void 0;
          },
          set(value) {
            pageValues.set(name, value);
          }
        });
      } catch (e) {
        console.warn("[sapphire] could not install chrome." + name + " accessor", e);
      }
    }
  }
  if (s.registry.contentScripts.some((cs) => cs.world === "MAIN")) hookDefineProperty(world);
  world.pageChrome = buildExternallyConnectableChrome(s, world);
  return world;
}
function contentContext(s, world, ext, kind = "ISOLATED") {
  const key = kind === "USER_SCRIPT" ? `${ext.id}:user` : ext.id;
  const existing = world.contexts.get(key);
  if (existing && existing.alive) return existing;
  const ctx = s.registry.createContext({
    ext,
    kind: "content",
    window: world.win,
    document: world.doc,
    tabId: world.tabId,
    frameId: world.frameId,
    documentId: world.documentId,
    url: world.url,
    world: kind
  });
  ctx.chrome = buildChromeApi(s, ctx);
  world.contexts.set(key, ctx);
  return ctx;
}
function appendTarget(doc) {
  return doc.head ?? doc.documentElement ?? null;
}
function patchTargets(win) {
  const w = win;
  const names = ["Document", "ShadowRoot", "Node", "Element", "HTMLElement", "EventTarget", "CSSStyleSheet", "CustomElementRegistry", "History", "HTMLStyleElement"];
  const out = [];
  for (const n of names) {
    const proto = w[n]?.prototype;
    if (proto) out.push(proto);
  }
  out.push(win);
  return out;
}
function snapshotDescriptors(win) {
  const map = /* @__PURE__ */ new Map();
  for (const target of patchTargets(win)) {
    const keys = /* @__PURE__ */ new Map();
    for (const key of Reflect.ownKeys(target)) {
      const d = Object.getOwnPropertyDescriptor(target, key);
      if (d && d.configurable) keys.set(key, d);
    }
    map.set(target, keys);
  }
  return map;
}
function sameDescriptor(a, b) {
  return a.value === b.value && a.get === b.get && a.set === b.set;
}
function isolatedCaller(world) {
  const injecting = world.injecting;
  if (injecting) return injecting.world !== "MAIN";
  return stackExtension() !== null;
}
function dispatchingDescriptor(world, orig, patched) {
  const dispatch = (fn, original) => typeof fn === "function" && typeof original === "function" ? new Proxy(fn, {
    apply(t, thisArg, args) {
      return Reflect.apply(isolatedCaller(world) ? original : t, thisArg, args);
    }
  }) : fn;
  if (patched.get || patched.set || orig.get || orig.set) {
    return {
      configurable: true,
      enumerable: patched.enumerable,
      get: dispatch(patched.get, orig.get) ?? orig.get,
      set: dispatch(patched.set, orig.set) ?? orig.set
    };
  }
  if (typeof patched.value === "function" && typeof orig.value === "function") {
    return { ...patched, value: dispatch(patched.value, orig.value) };
  }
  return null;
}
function isolatePatches(world, before) {
  for (const [target, keys] of before) {
    for (const [key, orig] of keys) {
      const now = Object.getOwnPropertyDescriptor(target, key);
      if (!now || !now.configurable || sameDescriptor(orig, now)) continue;
      const wrapped = dispatchingDescriptor(world, orig, now);
      if (!wrapped) continue;
      try {
        Object.defineProperty(target, key, wrapped);
      } catch {
      }
    }
  }
}
function hookDefineProperty(world) {
  const win = world.win;
  const targets = new WeakSet(patchTargets(win));
  const rewrite = (target, key, desc) => {
    if (!target || typeof target !== "object" || !targets.has(target)) return desc;
    const orig = Object.getOwnPropertyDescriptor(target, key);
    if (!orig || !orig.configurable) return desc;
    const holder = {};
    V8Error.captureStackTrace(holder);
    if (!(holder.stack ?? "").includes("chrome-extension://")) return desc;
    return dispatchingDescriptor(world, orig, desc) ?? desc;
  };
  const nativeDefine = win.Object.defineProperty;
  const nativeReflect = win.Reflect.defineProperty;
  try {
    win.Object.defineProperty = new Proxy(nativeDefine, {
      apply: (t, thisArg, args) => Reflect.apply(t, thisArg, [args[0], args[1], rewrite(args[0], args[1], args[2])])
    });
    win.Reflect.defineProperty = new Proxy(nativeReflect, {
      apply: (t, thisArg, args) => Reflect.apply(t, thisArg, [args[0], args[1], rewrite(args[0], args[1], args[2])])
    });
  } catch {
  }
}
function runScript(world, code, sourceUrl, ctx) {
  const doc = world.win.document;
  const target = appendTarget(doc);
  if (!target) return;
  const previous = world.injecting;
  world.injecting = ctx;
  const before = ctx === null ? snapshotDescriptors(world.win) : null;
  try {
    const script = doc.createElement("script");
    script.textContent = `${code}
//# sourceURL=${sourceUrl}`;
    target.appendChild(script);
    script.remove();
  } catch (e) {
    console.warn("[sapphire] content script injection failed", sourceUrl, e);
  } finally {
    world.injecting = previous;
    if (before) isolatePatches(world, before);
  }
}
function sourceUrlFor(ext, file, world) {
  if (world === "MAIN") return `chrome-extension://${ext.id}/${file.replace(/^\/+/, "")}`;
  if (world === "USER_SCRIPT") return `chrome-extension://${ext.id}/__sapphire_user_script__/${file.replace(/^\/+/, "")}`;
  return extensionUrl(ext.id, file);
}
function localizeCss(ext, css) {
  return css.replace(/__MSG_@@extension_id__/g, ext.id).replace(/__MSG_([A-Za-z0-9_@]+)__/g, (m, name) => ext.messages[name]?.message ?? ext.messages[name.toLowerCase()]?.message ?? m).replace(/chrome-extension:\/\/([a-z]{32})\//g, (_, id) => extensionUrl(id, ""));
}
function injectStyle(world, ext, css, key) {
  const doc = world.win.document;
  const target = appendTarget(doc);
  if (!target) return;
  try {
    const style = doc.createElement("style");
    style.textContent = localizeCss(ext, css);
    style.setAttribute("data-sapphire-extension", ext.id);
    target.appendChild(style);
    world.styles.push({ extId: ext.id, key, el: style });
  } catch (e) {
    console.warn("[sapphire] content style injection failed", e);
  }
}
function removeStyle(world, extId, key) {
  for (let i = world.styles.length - 1; i >= 0; i--) {
    const s = world.styles[i];
    if (s.extId === extId && s.key === key) {
      s.el.remove();
      world.styles.splice(i, 1);
    }
  }
}
function effectiveUrl(world, cs) {
  const url = world.url;
  if (/^(about:|data:|blob:|javascript:)/.test(url) || url === "") {
    if (!cs.matchAboutBlank) return null;
    try {
      const parent = world.win.parent !== world.win ? worlds.get(world.win.parent) : void 0;
      return parent?.url ?? null;
    } catch {
      return null;
    }
  }
  return url;
}
function matchingRegistrations(s, world) {
  const out = [];
  for (const cs of s.registry.contentScripts) {
    const ext = s.registry.get(cs.extId);
    if (!ext?.enabled) continue;
    if (!world.isTop && !cs.allFrames) continue;
    const url = effectiveUrl(world, cs);
    if (!url || !urlMatchesContentScript(url, cs)) continue;
    out.push(cs);
  }
  return out;
}
function injectRegistration(s, world, cs, phase) {
  const ext = s.registry.get(cs.extId);
  if (!ext) return;
  if (phase === "css") {
    for (const file of cs.css) {
      const css = ext.files.readTextSync(file);
      if (css !== null) injectStyle(world, ext, css, `manifest:${file}`);
    }
    return;
  }
  const ctx = cs.world === "MAIN" ? null : contentContext(s, world, ext, cs.world);
  cs.js.forEach((entry, i) => {
    let code;
    let name;
    if ("file" in entry) {
      code = ext.files.readTextSync(entry.file);
      name = entry.file;
    } else {
      code = entry.code;
      name = `${cs.id ?? "script"}-${i}.js`;
    }
    if (code === null) {
      console.warn(`[sapphire] ${ext.manifest.name}: content script ${name} was not preloaded`);
      return;
    }
    runScript(world, code, sourceUrlFor(ext, name, cs.world), ctx);
  });
}
function startContentScripts(s, world) {
  const regs = matchingRegistrations(s, world);
  if (!regs.length) return;
  const byPhase = { document_start: [], document_end: [], document_idle: [] };
  for (const cs of regs) {
    injectRegistration(s, world, cs, "css");
    byPhase[cs.runAt].push(cs);
  }
  const run = (phase) => {
    if (world.injectedPhases.has(phase)) return;
    if (worlds.get(world.win) !== world || world.win.document !== world.doc) return;
    world.injectedPhases.add(phase);
    for (const cs of byPhase[phase]) injectRegistration(s, world, cs, "js");
  };
  run("document_start");
  whenReady(world, "interactive", () => {
    run("document_end");
    let idleDone = false;
    const idle = () => {
      if (idleDone) return;
      idleDone = true;
      run("document_idle");
    };
    whenReady(world, "complete", idle);
    setTimeout(idle, 200);
  });
}
function whenReady(world, state, cb) {
  const doc = world.doc;
  const reached = () => doc.readyState === "complete" || state === "interactive" && doc.readyState === "interactive";
  if (reached()) {
    cb();
    return;
  }
  const onChange = () => {
    if (!reached()) return;
    doc.removeEventListener("readystatechange", onChange);
    cb();
  };
  doc.addEventListener("readystatechange", onChange);
}
function compiles(expression) {
  try {
    new Function(`return (${expression}
);`);
    return true;
  } catch {
    return false;
  }
}
function repairFunctionSource(src) {
  if (compiles(src)) return src;
  for (let cut = 1; cut <= Math.min(64, src.length - 1); cut++) {
    const candidate = src.slice(0, -cut).trimEnd();
    if (candidate && compiles(candidate)) return candidate;
  }
  if (compiles(`{${src}}`)) return `(${JSON.stringify("")}, {${src}})[Object.keys({${src}})[0]]`;
  return src;
}
function executeInWorld(s, world, ext, injection) {
  return new Promise((resolve) => {
    const go = () => {
      const ctx = injection.world === "MAIN" ? null : contentContext(s, world, ext, injection.world);
      if (injection.files) {
        for (const file of injection.files) {
          const code2 = ext.files.readTextSync(file);
          if (code2 !== null) runScript(world, code2, sourceUrlFor(ext, file, injection.world), ctx);
        }
        resolve(void 0);
        return;
      }
      const key = `__sapphire_result_${randomId(16)}`;
      let settled = false;
      const finish = (payload) => {
        if (settled) return;
        settled = true;
        try {
          delete world.win[key];
        } catch {
        }
        if (payload && "e" in payload && payload.e !== void 0) {
          try {
            world.win.console.error(payload.e);
          } catch {
          }
          resolve(void 0);
          return;
        }
        try {
          resolve(jsonClone(payload?.v));
        } catch {
          resolve(void 0);
        }
      };
      Object.defineProperty(world.win, key, { value: finish, configurable: true, enumerable: false });
      let expr;
      if (injection.func !== void 0) {
        expr = `(${repairFunctionSource(injection.func)})(...${JSON.stringify(injection.args ?? [])})`;
      } else {
        expr = `(0, eval)(${JSON.stringify(injection.code ?? "")})`;
      }
      const code = `(function(){var __f=window[${JSON.stringify(key)}];var __r;try{__r=${expr};}catch(e){__f({e:e&&e.stack||String(e)});return;}Promise.resolve(__r).then(function(v){__f({v:v});},function(e){__f({e:e&&e.stack||String(e)});});})();`;
      try {
        new Function(code);
      } catch (e) {
        finish({ e: `Error: ${e.message}` });
        return;
      }
      runScript(world, code, sourceUrlFor(ext, `__sapphire_execute_script__/${key}.js`, injection.world), ctx);
      if (!settled) setTimeout(() => finish({ v: void 0 }), 3e4);
    };
    if (injection.injectImmediately || world.doc.readyState !== "loading") go();
    else whenReady(world, "interactive", go);
  });
}
function buildExternallyConnectableChrome(s, world) {
  const exts = s.registry.list().filter((ext) => ext.enabled && ext.manifest.externally_connectable?.matches?.some((p) => matchPattern(p, world.url)));
  if (!exts.length) return void 0;
  return { runtime: s.externalRuntimeFor(world) };
}

// src/frames.ts
var closedRoots = /* @__PURE__ */ new WeakMap();
var hookedRealms = /* @__PURE__ */ new WeakSet();
var frameNavigation = /* @__PURE__ */ new WeakMap();
function shieldHistory(win) {
  const nav = frameNavigation.get(win);
  if (!nav) return;
  const within = (delta) => {
    try {
      const index = nav.currentEntry?.index ?? 0;
      const target = index + delta;
      return target >= 0 && target < nav.entries().length;
    } catch {
      return false;
    }
  };
  const history = win.history;
  const go = history.go.bind(history);
  const wrap = (name, fn) => {
    try {
      Object.defineProperty(history, name, { value: fn, writable: true, configurable: true });
    } catch {
    }
  };
  wrap("back", () => {
    if (within(-1)) go(-1);
  });
  wrap("forward", () => {
    if (within(1)) go(1);
  });
  wrap("go", (delta = 0) => {
    if (delta === 0) win.location.reload();
    else if (within(delta)) go(delta);
  });
}
var pageContainers = /* @__PURE__ */ new WeakMap();
function closedShadowRoot(el) {
  return closedRoots.get(el) ?? null;
}
function hookAttachShadow(win) {
  const realm = win;
  const proto = realm.Element?.prototype;
  if (!proto || hookedRealms.has(proto)) return;
  hookedRealms.add(proto);
  const original = proto.attachShadow;
  if (typeof original !== "function") return;
  const patched = {
    attachShadow(init) {
      const root = original.call(this, init);
      if (init?.mode === "closed") closedRoots.set(this, root);
      return root;
    }
  }.attachShadow;
  Object.defineProperty(proto, "attachShadow", { value: patched, writable: true, configurable: true, enumerable: true });
}
function contextKindFor(kind, isTop) {
  if (!isTop) return "iframe";
  if (kind === "background") return "background";
  if (kind === "popup") return "popup";
  if (kind === "offscreen") return "offscreen";
  if (kind === "sidepanel") return "sidepanel";
  return "tab";
}
function frameIds(s, tabId, win, isTop) {
  if (tabId === null) return { frameId: isTop ? 0 : -1, parentFrameId: -1 };
  const frameId = s.registry.frameIdFor(tabId, win, isTop);
  if (isTop) return { frameId, parentFrameId: -1 };
  let parentFrameId = 0;
  try {
    const parent = win.parent;
    const tab = s.registry.tab(tabId);
    const known = tab.frameIds.get(parent);
    if (known !== void 0) parentFrameId = known;
    else if (parent.frameElement && !parent.frameElement.ownerDocument.defaultView?.frameElement) parentFrameId = 0;
  } catch {
    parentFrameId = 0;
  }
  return { frameId, parentFrameId };
}
function sameWindow(a, b) {
  try {
    return a === b;
  } catch {
    return false;
  }
}
function unproxyUrl(ref) {
  const m = ref.match(/\/(https?%3A%2F%2F[^?#/]*)/i);
  if (!m) return ref;
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return ref;
  }
}
function installServiceWorkerShim(s, ctx) {
  const win = ctx.window;
  const ext = ctx.ext;
  const swPath = ext.manifest.background?.service_worker ?? "background.js";
  const scriptUrl = extensionUrl(ext.id, swPath);
  const importScripts = (...urls) => {
    for (const raw of urls) {
      const ref = unproxyUrl(String(raw));
      const parsed = parseExtensionUrl(ref, scriptUrl);
      const path = parsed && parsed.extId === ext.id ? parsed.path : /^[a-z]+:/i.test(ref) ? null : resolvePackagePath(ref, swPath);
      const code = path !== null ? ext.files.readTextSync(path) : null;
      if (code === null) {
        throw realmError(ctx, `Failed to execute 'importScripts' on 'WorkerGlobalScope': The script at '${ref}' failed to load.`);
      }
      const doc = win.document;
      const script = doc.createElement("script");
      script.textContent = `${code}
//# sourceURL=${extensionUrl(ext.id, path)}`;
      (doc.head ?? doc.documentElement).appendChild(script);
      script.remove();
    }
  };
  const makeClient = (c) => ({
    id: String(c.id),
    url: c.url,
    type: "window",
    frameType: c.kind === "iframe" ? "nested" : "top-level",
    focused: c.kind === "tab" && c.tabId === s.host.getActiveTabId?.(),
    visibilityState: "visible",
    postMessage: (message, transfer) => {
      try {
        const ports = (Array.isArray(transfer) ? transfer : transfer?.transfer ?? []).filter((t) => !!t && typeof t.postMessage === "function" && "onmessage" in t);
        const realm = c.window;
        const event = new realm.MessageEvent("message", { data: message, ports, origin: extensionUrl(ext.id, "").slice(0, -1) });
        const page = pageContainers.get(c);
        if (page) {
          page.target.dispatchEvent(event);
          const handler = page.container.onmessage;
          if (typeof handler === "function") handler.call(page.container, event);
        } else {
          c.window.dispatchEvent(event);
        }
      } catch {
      }
    },
    focus: () => Promise.resolve(makeClient(c)),
    navigate: (url) => {
      c.window.location.href = url;
      return Promise.resolve(makeClient(c));
    }
  });
  const clients = {
    matchAll: (opts = {}) => Promise.resolve(opts.type && opts.type !== "window" && opts.type !== "all" ? [] : s.registry.extensionContexts(ext.id).filter((c) => c !== ctx).map(makeClient)),
    get: (id) => Promise.resolve(s.registry.extensionContexts(ext.id).filter((c) => String(c.id) === id).map(makeClient)[0]),
    openWindow: async (url) => {
      const id = await s.openTab(parseExtensionUrl(url) ? url : new URL(url, scriptUrl).href, { active: true });
      return id === null ? null : { id: String(id), url, type: "window" };
    },
    claim: () => Promise.resolve()
  };
  const worker = { scriptURL: scriptUrl, state: "activated", postMessage: () => {
  }, onstatechange: null, addEventListener: () => {
  }, removeEventListener: () => {
  } };
  const registration = {
    scope: extensionUrl(ext.id, ""),
    active: worker,
    installing: null,
    waiting: null,
    updateViaCache: "imports",
    navigationPreload: { enable: () => Promise.resolve(), disable: () => Promise.resolve(), setHeaderValue: () => Promise.resolve(), getState: () => Promise.resolve({ enabled: false, headerValue: "" }) },
    showNotification: async (title, options = {}) => {
      s.host.showNotification?.(String(title), String(options.body ?? ""));
    },
    getNotifications: () => Promise.resolve([]),
    update: () => Promise.resolve(),
    unregister: () => Promise.resolve(false),
    addEventListener: () => {
    },
    removeEventListener: () => {
    }
  };
  const define2 = (name, value) => {
    try {
      Object.defineProperty(win, name, { value, writable: true, configurable: true, enumerable: false });
    } catch {
    }
  };
  define2("importScripts", importScripts);
  define2("clients", clients);
  define2("registration", registration);
  define2("serviceWorker", worker);
  define2("skipWaiting", () => Promise.resolve());
  const scopeCtor = function ServiceWorkerGlobalScope() {
    throw new TypeError("Illegal constructor");
  };
  Object.defineProperty(scopeCtor, Symbol.hasInstance, { value: (obj) => obj === win });
  const workerCtor = function WorkerGlobalScope() {
    throw new TypeError("Illegal constructor");
  };
  Object.defineProperty(workerCtor, Symbol.hasInstance, { value: (obj) => obj === win });
  define2("ServiceWorkerGlobalScope", scopeCtor);
  define2("WorkerGlobalScope", workerCtor);
  if (!("ExtendableEvent" in win)) {
    define2(
      "ExtendableEvent",
      class extends win.Event {
        waitUntil(_p) {
        }
        addRoutes() {
          return Promise.resolve();
        }
      }
    );
  }
}
function installPageServiceWorkerShim(s, ctx) {
  const win = ctx.window;
  const ext = ctx.ext;
  if (!ext.manifest.background?.service_worker) return;
  const scriptURL = extensionUrl(ext.id, ext.manifest.background.service_worker);
  const target = new win.EventTarget();
  const worker = Object.assign(new win.EventTarget(), {
    scriptURL,
    state: "activated",
    onstatechange: null,
    // page → its service worker: arrives as a `message` event (with any transferred ports) in the background realm.
    postMessage: (message, transfer) => {
      const bg = s.registry.contextsOf(ext.id, (c) => c.kind === "background")[0];
      if (!bg) return;
      const ports = (Array.isArray(transfer) ? transfer : transfer?.transfer ?? []).filter(
        (t) => !!t && typeof t.postMessage === "function" && "onmessage" in t
      );
      const bgWin = bg.window;
      const event = new bgWin.MessageEvent("message", { data: message, ports, origin: extensionUrl(ext.id, "").slice(0, -1) });
      setTimeout(() => bgWin.dispatchEvent(event), 0);
    }
  });
  const registration = Object.assign(new win.EventTarget(), {
    scope: extensionUrl(ext.id, ""),
    active: worker,
    installing: null,
    waiting: null,
    updateViaCache: "imports",
    update: () => Promise.resolve(registration),
    unregister: () => Promise.resolve(false),
    pushManager: { getSubscription: () => Promise.resolve(null) }
  });
  const container = {
    // Extension pages are always controlled by their own extension's (single) service worker.
    // Extension pages are always controlled by their own extension's (single) service worker.
    controller: worker,
    ready: Promise.resolve(registration),
    onmessage: null,
    oncontrollerchange: null,
    onmessageerror: null,
    register: () => Promise.resolve(registration),
    getRegistration: () => Promise.resolve(registration),
    getRegistrations: () => Promise.resolve([registration]),
    startMessages: () => {
    },
    addEventListener: target.addEventListener.bind(target),
    removeEventListener: target.removeEventListener.bind(target),
    dispatchEvent: target.dispatchEvent.bind(target)
  };
  pageContainers.set(ctx, { target, container });
  try {
    Object.defineProperty(win.navigator, "serviceWorker", { value: container, configurable: true, enumerable: true });
  } catch {
  }
  void s;
}
function dispatchServiceWorkerLifecycle(ctx) {
  const win = ctx.window;
  for (const type of ["install", "activate"]) {
    try {
      const ev = new win.Event(type);
      ev.waitUntil = () => {
      };
      ev.addRoutes = () => Promise.resolve();
      win.dispatchEvent(ev);
      const handler = win[`on${type}`];
      if (typeof handler === "function") handler.call(win, ev);
    } catch (e) {
      console.warn("[sapphire] service worker lifecycle dispatch failed", e);
    }
  }
}
function recordFrame(s, tabId, win, frameId, parentFrameId, documentId, url) {
  const tab = s.registry.tab(tabId);
  const record = { frameId, parentFrameId, window: win, url, documentId, documentLifecycle: "active", errorOccurred: false };
  tab.frames.set(frameId, record);
  return record;
}
function frameType(frameId) {
  return frameId === 0 ? "outermost_frame" : "sub_frame";
}
function frameTabId(info) {
  return info.kind === "tab" ? info.tabId : null;
}
function onInitPre(s, info, init) {
  const win = init.window;
  const isTop = init.isTopLevel;
  const url = String(init.client.url);
  const tabId = frameTabId(info);
  const { frameId, parentFrameId } = frameIds(s, tabId, win, isTop);
  const documentId = randomId(32);
  const parsed = parseExtensionUrl(url);
  try {
    const nav = win.navigation;
    if (nav) frameNavigation.set(win, nav);
  } catch {
  }
  if (s.registry.contentScripts.length) hookAttachShadow(win);
  if (tabId !== null) {
    const parentRecord = parentFrameId >= 0 ? s.registry.tab(tabId).frames.get(parentFrameId) : void 0;
    recordFrame(s, tabId, win, frameId, parentFrameId, documentId, url);
    const base = { tabId, frameId, parentFrameId, url, timeStamp: Date.now(), documentLifecycle: "active", frameType: frameType(frameId), ...parentRecord ? { parentDocumentId: parentRecord.documentId } : {} };
    if (isTop) {
      const tab = s.registry.tab(tabId);
      const changed = tab.url !== url;
      tab.url = url;
      tab.status = "loading";
      tab.title = "";
      tab.favIconUrl = "";
      s.tabUpdated(tabId, changed ? { status: "loading", url } : { status: "loading" });
    }
    dispatchNavigation(s, "onBeforeNavigate", { ...base, processId: -1 });
    dispatchNavigation(s, "onCommitted", { ...base, documentId, processId: 1, transitionType: isTop ? "link" : "auto_subframe", transitionQualifiers: [] });
  }
  if (parsed) {
    const ext = s.registry.get(parsed.extId);
    if (!ext || !ext.enabled) return;
    const kind = contextKindFor(info.kind, isTop);
    const ctx = s.registry.createContext({
      ext,
      kind,
      window: win,
      document: win.document,
      tabId,
      frameId,
      documentId,
      url,
      world: "ISOLATED"
    });
    ctx.chrome = buildChromeApi(s, ctx);
    try {
      win.chrome = ctx.chrome;
    } catch (e) {
      console.error("[sapphire] could not install chrome on extension page", e);
    }
    if (kind === "background" && ext.manifest.background?.service_worker) installServiceWorkerShim(s, ctx);
    else installPageServiceWorkerShim(s, ctx);
    win.addEventListener("pagehide", () => s.registry.destroyContext(ctx));
    if (kind === "background") s.onBackgroundContext(ext, ctx);
    return;
  }
  installContentWorld(s, win, { tabId, frameId, parentFrameId, documentId, url, isTop });
}
function onInitPost(s, info, init) {
  const win = init.window;
  const isTop = init.isTopLevel;
  const tabId = frameTabId(info);
  const world = contentWorldOf(win);
  const url = String(init.client.url);
  const parsed = parseExtensionUrl(url);
  if (world && world.doc === win.document) startContentScripts(s, world);
  if (parsed && isTop && (info.kind === "popup" || info.kind === "tab" || info.kind === "sidepanel")) {
    const extId = parsed.extId;
    const close = () => {
      if (info.kind === "popup") s.closePopup(extId);
      else if (tabId !== null) s.closeTab(tabId);
    };
    try {
      Object.defineProperty(win, "close", { value: close, writable: true, configurable: true });
    } catch {
    }
  }
  if (tabId !== null || parsed) shieldHistory(win);
  installKeyboardShortcuts(s, win, tabId);
  if (tabId !== null) {
    installContextMenuCapture(s, win, tabId, world);
    watchLifecycle(s, win, tabId, isTop, url, init.client);
  }
}
function watchLifecycle(s, win, tabId, isTop, url, client) {
  const doc = win.document;
  const tab = s.registry.tab(tabId);
  const frameRecord = () => [...tab.frames.values()].find((f) => sameWindow(f.window, win));
  const base = () => {
    const f = frameRecord();
    return { tabId, frameId: f?.frameId ?? 0, parentFrameId: f?.parentFrameId ?? -1, url: f?.url ?? url, timeStamp: Date.now(), documentId: f?.documentId, documentLifecycle: "active", frameType: frameType(f?.frameId ?? 0), processId: 1 };
  };
  const stillCurrent = () => {
    try {
      return win.document === doc;
    } catch {
      return false;
    }
  };
  doc.addEventListener("DOMContentLoaded", () => {
    if (stillCurrent()) dispatchNavigation(s, "onDOMContentLoaded", base());
  });
  win.addEventListener("load", () => {
    if (!stillCurrent()) return;
    dispatchNavigation(s, "onCompleted", base());
    if (!isTop) return;
    tab.status = "complete";
    const changes = { status: "complete" };
    const title = doc.title;
    if (title && title !== tab.title) {
      tab.title = title;
      changes.title = title;
    }
    s.tabUpdated(tabId, changes);
    const icon = doc.querySelector('link[rel~="icon"]')?.href;
    let favIconUrl = "";
    try {
      favIconUrl = icon ?? new URL("/favicon.ico", tab.url).href;
    } catch {
      favIconUrl = "";
    }
    if (favIconUrl && favIconUrl !== tab.favIconUrl && !parseExtensionUrl(tab.url)) {
      tab.favIconUrl = favIconUrl;
      s.tabUpdated(tabId, { favIconUrl });
    }
    s.recordHistory(tabId, tab.url, tab.title);
  });
  if (isTop) {
    const observeTitle = () => {
      const title = doc.title;
      if (title && title !== tab.title && stillCurrent()) {
        tab.title = title;
        s.tabUpdated(tabId, { title });
        s.browserData.updateTitle(tab.url, title);
      }
    };
    try {
      const Observer = win.MutationObserver;
      const mo = new Observer(observeTitle);
      mo.observe(doc, { subtree: true, childList: true, characterData: true });
      win.addEventListener("load", () => setTimeout(() => mo.disconnect(), 5e3), { once: true });
    } catch {
    }
    const onUrlChange = (event) => {
      if (!stillCurrent()) return;
      let current;
      try {
        current = String(client.url);
      } catch {
        return;
      }
      if (current === tab.url) return;
      tab.url = current;
      const f = frameRecord();
      if (f) f.url = current;
      s.tabUpdated(tabId, { url: current });
      dispatchNavigation(s, event, { ...base(), url: current, transitionType: "link", transitionQualifiers: [] });
    };
    try {
      const history = win.history;
      for (const method of ["pushState", "replaceState"]) {
        const original = history[method];
        history[method] = function(...args) {
          const result = original.apply(this, args);
          queueMicrotask(() => onUrlChange("onHistoryStateUpdated"));
          return result;
        };
      }
      win.addEventListener("popstate", () => onUrlChange("onHistoryStateUpdated"));
      win.addEventListener("hashchange", () => onUrlChange("onReferenceFragmentUpdated"));
    } catch {
    }
  }
}
function installKeyboardShortcuts(s, win, tabId) {
  try {
    win.addEventListener(
      "keydown",
      (e) => {
        if (s.handleKeyboardEvent(e, tabId)) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true
    );
  } catch {
  }
}
function installContextMenuCapture(s, win, tabId, world) {
  if (!s.host.showContextMenu) return;
  win.addEventListener(
    "contextmenu",
    (e) => {
      const target = e.target;
      const contexts = [];
      let linkUrl;
      let linkText;
      let srcUrl;
      let mediaType;
      const link = target?.closest?.("a[href]");
      if (link) {
        contexts.push("link");
        linkUrl = link.href;
        linkText = link.textContent ?? "";
      }
      const tag = target?.tagName?.toLowerCase();
      if (tag === "img" || tag === "video" || tag === "audio") {
        mediaType = tag === "img" ? "image" : tag;
        contexts.push(mediaType);
        srcUrl = target.currentSrc || target.src;
      }
      const selection = win.getSelection()?.toString() ?? "";
      if (selection) contexts.push("selection");
      const editable = !!target && (target.isContentEditable || tag === "input" || tag === "textarea");
      if (editable) contexts.push("editable");
      const isTop = world?.isTop ?? true;
      contexts.push(isTop ? "page" : "frame");
      const tab = s.registry.tab(tabId);
      const info = {
        contexts,
        pageUrl: tab.url,
        frameUrl: world?.url,
        frameId: world?.frameId,
        linkUrl,
        linkText,
        srcUrl,
        mediaType,
        selectionText: selection || void 0,
        editable
      };
      if (s.showContextMenu(tabId, world?.frameId ?? 0, info, e)) e.preventDefault();
    },
    true
  );
}

// src/events.ts
var ruleCounter = 0;
var ChromeEvent = class {
  entries = [];
  rules = [];
  name;
  label;
  validate;
  constructor(name, label = "", validate) {
    this.name = name;
    this.label = label;
    this.validate = validate;
  }
  addListener = (fn, ...extra) => {
    if (typeof fn !== "function") {
      throw new TypeError(`Error in invocation of ${this.name}.addListener: No matching signature.`);
    }
    this.validate?.(extra);
    if (!this.entries.some((e) => e.fn === fn)) this.entries.push({ fn, extra });
  };
  removeListener = (fn) => {
    const i = this.entries.findIndex((e) => e.fn === fn);
    if (i > -1) this.entries.splice(i, 1);
  };
  hasListener = (fn) => this.entries.some((e) => e.fn === fn);
  hasListeners = () => this.entries.length > 0;
  addRules = (rules, cb) => {
    const added = (rules ?? []).map((r) => ({ ...r, id: r.id ?? `_${++ruleCounter}`, priority: r.priority ?? 100 }));
    for (const rule of added) {
      const existing = this.rules.findIndex((r) => r.id === rule.id);
      if (existing > -1) this.rules.splice(existing, 1);
      this.rules.push(rule);
    }
    cb?.(added);
  };
  getRules = (idsOrCb, maybeCb) => {
    const ids = Array.isArray(idsOrCb) ? idsOrCb : null;
    const cb = typeof idsOrCb === "function" ? idsOrCb : maybeCb;
    cb?.(ids ? this.rules.filter((r) => ids.includes(r.id)) : [...this.rules]);
  };
  removeRules = (idsOrCb, maybeCb) => {
    const ids = Array.isArray(idsOrCb) ? idsOrCb : null;
    const cb = typeof idsOrCb === "function" ? idsOrCb : maybeCb;
    this.rules = ids ? this.rules.filter((r) => !ids.includes(r.id)) : [];
    cb?.();
  };
  /** Deliver asynchronously, one task per listener, like the browser does. */
  dispatch(...args) {
    this.dispatchFiltered(() => true, () => args);
  }
  dispatchFiltered(accept, makeArgs) {
    for (const entry of [...this.entries]) {
      if (!accept(entry)) continue;
      queueMicrotask(() => {
        if (!this.entries.includes(entry)) return;
        this.invoke(entry, makeArgs(entry));
      });
    }
  }
  /** Synchronous dispatch that collects return values (blocking webRequest, onMessage). */
  dispatchSync(accept, makeArgs) {
    const results = [];
    for (const entry of [...this.entries]) {
      if (!accept(entry)) continue;
      results.push(this.invoke(entry, makeArgs(entry)));
    }
    return results;
  }
  invoke(entry, args) {
    try {
      return entry.fn(...args);
    } catch (e) {
      console.error(`[sapphire]${this.label ? ` ${this.label}:` : ""} Error in event handler for ${this.name}:`, e);
      return void 0;
    }
  }
  clear() {
    this.entries = [];
  }
  toApi() {
    return {
      addListener: this.addListener,
      removeListener: this.removeListener,
      hasListener: this.hasListener,
      hasListeners: this.hasListeners,
      addRules: this.addRules,
      getRules: this.getRules,
      removeRules: this.removeRules
    };
  }
};
var EventTable = class {
  events = /* @__PURE__ */ new Map();
  label;
  constructor(label = "") {
    this.label = label;
  }
  get(name, validate) {
    let ev = this.events.get(name);
    if (!ev) {
      ev = new ChromeEvent(name, this.label, validate);
      this.events.set(name, ev);
    }
    return ev;
  }
  peek(name) {
    return this.events.get(name);
  }
  api(name, validate) {
    return this.get(name, validate).toApi();
  }
  clear() {
    for (const ev of this.events.values()) ev.clear();
    this.events.clear();
  }
};

// src/messaging.ts
var NO_RECEIVER = "Could not establish connection. Receiving end does not exist.";
var PORT_CLOSED = "The message port closed before a response was received.";
var NO_RESPONSE = /* @__PURE__ */ Symbol("sapphire.noResponse");
function originOf(url) {
  if (!url) return void 0;
  try {
    const u = new URL(url);
    return u.origin === "null" ? void 0 : u.origin;
  } catch {
    return void 0;
  }
}
function deliverMessage(targets, eventName, message, sender) {
  const receivers = targets.filter((t) => t.events.peek(eventName)?.hasListeners());
  if (!receivers.length) return Promise.reject(new ApiError(NO_RECEIVER));
  const payload = jsonClone(message === void 0 ? null : message);
  return new Promise((resolve, reject) => {
    let settled = false;
    let pending = 0;
    const respond = (value) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };
    const release = () => {
      pending--;
      if (!settled && pending <= 0) respond(NO_RESPONSE);
    };
    setTimeout(() => {
      for (const target of receivers) {
        if (!target.alive) continue;
        const ev = target.events.peek(eventName);
        if (!ev) continue;
        for (const entry of [...ev.entries]) {
          if (settled) break;
          let answered = false;
          const sendResponse = (response) => {
            if (answered || settled) return;
            answered = true;
            respond(response === void 0 ? void 0 : jsonClone(response));
          };
          const result = ev.invoke(entry, [jsonToRealm(target, payload), toRealm(target, sender), sendResponse]);
          if (result === true) {
            pending++;
            target.cleanup.push(() => {
              if (!answered) release();
            });
          } else if (result && typeof result.then === "function") {
            pending++;
            result.then(
              (value) => {
                if (value !== void 0) sendResponse(value);
                if (!answered) release();
              },
              (err) => {
                if (!settled) {
                  settled = true;
                  reject(new ApiError(err && typeof err === "object" && "message" in err ? String(err.message) : String(err)));
                }
              }
            );
          }
        }
      }
      if (!settled && pending === 0) respond(NO_RESPONSE);
    }, 0);
  });
}
var PortSide = class {
  onMessage;
  onDisconnect;
  peers = /* @__PURE__ */ new Set();
  connected = true;
  api;
  owner;
  name;
  constructor(owner, name, sender) {
    this.owner = owner;
    this.name = name;
    this.onMessage = new ChromeEvent("Port.onMessage", owner.ext.manifest.name);
    this.onDisconnect = new ChromeEvent("Port.onDisconnect", owner.ext.manifest.name);
    const realm = realmOf(owner);
    const api = new realm.Object();
    api.name = name;
    if (sender) api.sender = toRealm(owner, sender);
    api.onMessage = this.onMessage.toApi();
    api.onDisconnect = this.onDisconnect.toApi();
    api.postMessage = (message) => this.post(message);
    api.disconnect = () => this.disconnect();
    this.api = api;
    owner.ports.add(this);
  }
  post(message) {
    if (!this.connected) throw realmError(this.owner, "Attempting to use a disconnected port object");
    const payload = jsonClone(message === void 0 ? null : message);
    for (const peer of this.peers) peer.receive(payload);
  }
  receive(payload) {
    setTimeout(() => {
      if (!this.connected || !this.owner.alive) return;
      this.onMessage.dispatchSync(() => true, () => [jsonToRealm(this.owner, payload), this.api]);
    }, 0);
  }
  /** This side hangs up. The other side(s) see onDisconnect; this side doesn't. */
  disconnect() {
    if (!this.connected) return;
    this.connected = false;
    this.owner.ports.delete(this);
    for (const peer of this.peers) peer.peerGone(this);
    this.peers.clear();
  }
  disconnectFromRemote() {
    this.disconnect();
  }
  peerGone(peer, error) {
    this.peers.delete(peer);
    if (this.peers.size || !this.connected) return;
    this.connected = false;
    this.owner.ports.delete(this);
    this.fireDisconnect(error);
  }
  fireDisconnect(error) {
    setTimeout(() => {
      if (!this.owner.alive) return;
      const ctx = this.owner;
      const previous = ctx.lastError;
      if (error) {
        ctx.lastError = { message: error };
        ctx.lastErrorChecked = false;
      }
      try {
        this.onDisconnect.dispatchSync(() => true, () => [this.api]);
      } finally {
        ctx.lastError = previous;
      }
    }, 0);
  }
};
function openPort(registry, sender, targets, eventName, name, senderInfo) {
  const callerSide = new PortSide(sender, name, void 0);
  const receivers = targets.filter((t) => t !== sender && registry.isAlive(t) && t.events.peek(eventName)?.hasListeners());
  if (!receivers.length) {
    callerSide.connected = false;
    sender.ports.delete(callerSide);
    callerSide.fireDisconnect(NO_RECEIVER);
    return callerSide.api;
  }
  for (const target of receivers) {
    const remote = new PortSide(target, name, senderInfo);
    remote.peers.add(callerSide);
    callerSide.peers.add(remote);
    setTimeout(() => {
      if (!target.alive) return;
      target.events.peek(eventName)?.dispatchSync(() => true, () => [remote.api]);
    }, 0);
  }
  return callerSide.api;
}

// src/compat.ts
var TABLE = {
  // Tampermonkey: `sender.url.indexOf("chrome-extension://") === 0 && sender.origin === location.origin`
  dhdgffkkebhmkfjojejmpbldmpobfkfo: { senderUrlAsChromeExtension: true }
};
function compatFor(extId) {
  return TABLE[extId] ?? {};
}

// src/api/runtime.ts
function platformInfo() {
  const nav = navigator;
  const platform = (nav.userAgentData?.platform || navigator.platform || navigator.userAgent).toLowerCase();
  let os = "linux";
  if (platform.includes("win")) os = "win";
  else if (platform.includes("mac") || platform.includes("iphone") || platform.includes("ipad")) os = "mac";
  else if (platform.includes("cros") || navigator.userAgent.includes("CrOS")) os = "cros";
  else if (platform.includes("android")) os = "android";
  const arm = /arm|aarch64/i.test(navigator.userAgent) || /arm/i.test(navigator.platform);
  return { os, arch: arm ? "arm64" : "x86-64", nacl_arch: arm ? "arm" : "x86-64" };
}
function senderFor(env, ctx = env.ctx) {
  const sender = {
    id: ctx.ext.id,
    url: compatFor(ctx.ext.id).senderUrlAsChromeExtension ? displayExtensionUrl(ctx.url) : ctx.url,
    origin: originOf(ctx.url)
  };
  if (ctx.tabId !== null && (ctx.kind === "content" || ctx.kind === "tab" || ctx.kind === "iframe")) {
    sender.tab = buildTab(env.s, ctx.tabId) ?? void 0;
    sender.frameId = ctx.frameId;
  }
  if (ctx.kind !== "background") {
    sender.documentId = ctx.documentId;
    sender.documentLifecycle = "active";
  }
  return sender;
}
function normalizeSendMessageArgs(args) {
  const list = [...args];
  let cb;
  if (list.length && typeof list[list.length - 1] === "function") cb = list.pop();
  if (list.length >= 3) return { target: list[0] ?? null, message: list[1], cb };
  if (list.length === 2) {
    if (list[0] === null || list[0] === void 0 || typeof list[0] === "string") return { target: list[0] ?? null, message: list[1], cb };
    return { target: null, message: list[0], cb };
  }
  return { target: null, message: list[0], cb };
}
function completeMessage(ctx, p, cb) {
  if (cb) {
    p.then(
      (value) => {
        if (value === NO_RESPONSE) invokeCallbackWithError(ctx, cb, PORT_CLOSED);
        else invokeCallback(ctx, cb, [jsonToRealm(ctx, value)]);
      },
      (e) => invokeCallbackWithError(ctx, cb, errorMessage(e))
    );
    return void 0;
  }
  return realmPromise(
    ctx,
    p.then((value) => value === NO_RESPONSE ? void 0 : jsonToRealm(ctx, value)),
    true
  );
}
function messageTargets(env, targetId) {
  const { s, ctx } = env;
  if (targetId === ctx.ext.id) {
    return { contexts: s.registry.extensionContexts(targetId).filter((c) => c !== ctx), event: "runtime.onMessage" };
  }
  const target = s.registry.get(targetId);
  if (!target || !target.enabled) return { contexts: [], event: "runtime.onMessageExternal" };
  return { contexts: s.registry.extensionContexts(targetId), event: "runtime.onMessageExternal" };
}
function createRuntime(env, content) {
  const { s, ctx, ext } = env;
  const mv = Number(ext.manifest.manifest_version) || 2;
  const sendMessage = (...args) => {
    const { target, message, cb } = normalizeSendMessageArgs(args);
    const targetId = target ?? ext.id;
    const { contexts, event } = messageTargets(env, targetId);
    const p = contexts.length ? deliverMessage(contexts, event, message, senderFor(env)) : Promise.reject(new ApiError(NO_RECEIVER));
    return completeMessage(ctx, p, cb);
  };
  const connect = (idOrInfo, maybeInfo) => {
    const targetId = typeof idOrInfo === "string" ? idOrInfo : ext.id;
    const info = typeof idOrInfo === "string" ? maybeInfo : idOrInfo;
    const { contexts } = messageTargets(env, targetId);
    const event = targetId === ext.id ? "runtime.onConnect" : "runtime.onConnectExternal";
    return openPort(s.registry, ctx, contexts, event, String(info?.name ?? ""), senderFor(env));
  };
  const runtime = {
    id: ext.id,
    getManifest: () => toRealm(ctx, ext.manifest),
    getURL: (path) => extensionUrl(ext.id, path == null ? "" : String(path)),
    sendMessage,
    connect,
    onMessage: ctx.events.api("runtime.onMessage"),
    onConnect: ctx.events.api("runtime.onConnect"),
    // Messages/ports from a chrome.userScripts-world script land here, not onMessage/onConnect
    // (real Chrome keeps the two separate since USER_SCRIPT is a more restricted sandbox).
    onUserScriptMessage: ctx.events.api("runtime.onUserScriptMessage"),
    onUserScriptConnect: ctx.events.api("runtime.onUserScriptConnect"),
    OnInstalledReason: { INSTALL: "install", UPDATE: "update", CHROME_UPDATE: "chrome_update", SHARED_MODULE_UPDATE: "shared_module_update" },
    OnRestartRequiredReason: { APP_UPDATE: "app_update", OS_UPDATE: "os_update", PERIODIC: "periodic" },
    PlatformArch: { ARM: "arm", ARM64: "arm64", X86_32: "x86-32", X86_64: "x86-64", MIPS: "mips", MIPS64: "mips64", RISCV64: "riscv64" },
    PlatformNaclArch: { ARM: "arm", X86_32: "x86-32", X86_64: "x86-64", MIPS: "mips", MIPS64: "mips64" },
    PlatformOs: { MAC: "mac", WIN: "win", ANDROID: "android", CROS: "cros", LINUX: "linux", OPENBSD: "openbsd", FUCHSIA: "fuchsia" },
    RequestUpdateCheckStatus: { THROTTLED: "throttled", NO_UPDATE: "no_update", UPDATE_AVAILABLE: "update_available" },
    ContextType: { TAB: "TAB", POPUP: "POPUP", BACKGROUND: "BACKGROUND", OFFSCREEN_DOCUMENT: "OFFSCREEN_DOCUMENT", SIDE_PANEL: "SIDE_PANEL", DEVELOPER_TOOLS: "DEVELOPER_TOOLS" }
  };
  Object.defineProperty(runtime, "lastError", lastErrorGetter(ctx));
  if (content) {
    return runtime;
  }
  Object.assign(runtime, {
    onMessageExternal: ctx.events.api("runtime.onMessageExternal"),
    onConnectExternal: ctx.events.api("runtime.onConnectExternal"),
    onInstalled: ctx.events.api("runtime.onInstalled"),
    onStartup: ctx.events.api("runtime.onStartup"),
    onSuspend: ctx.events.api("runtime.onSuspend"),
    onSuspendCanceled: ctx.events.api("runtime.onSuspendCanceled"),
    onUpdateAvailable: ctx.events.api("runtime.onUpdateAvailable"),
    onRestartRequired: ctx.events.api("runtime.onRestartRequired"),
    onUserScriptMessage: ctx.events.api("runtime.onUserScriptMessage"),
    onUserScriptConnect: ctx.events.api("runtime.onUserScriptConnect"),
    onBrowserUpdateAvailable: ctx.events.api("runtime.onBrowserUpdateAvailable"),
    getPlatformInfo: asyncApi(ctx, () => platformInfo()),
    getBackgroundPage: asyncApi(
      ctx,
      async () => {
        if (mv >= 3 || ext.manifest.background?.service_worker) throw new ApiError("You do not have a background page.");
        await ext.backgroundReady;
        const bg = s.registry.contextsOf(ext.id, (c) => c.kind === "background")[0];
        if (!bg) throw new ApiError("You do not have a background page.");
        return bg.window;
      },
      { raw: true }
    ),
    openOptionsPage: asyncApi(ctx, () => {
      const page = ext.manifest.options_ui?.page ?? ext.manifest.options_page;
      if (!page) throw new ApiError("Could not create an options page.");
      s.openExtensionPage(ext.id, page, null);
    }),
    setUninstallURL: asyncApi(ctx, (url) => {
      if (url && !/^https?:\/\//i.test(url)) throw new ApiError("Invalid URL: " + url);
      ext.settings.set("uninstallUrl", url ?? "");
    }),
    reload: () => {
      setTimeout(() => void s.reloadExtension(ext.id), 0);
    },
    restart: () => {
      ctx.lastError = { message: "Function available only for ChromeOS kiosk mode." };
    },
    restartAfterDelay: asyncApi(ctx, () => {
      throw new ApiError("Function available only for ChromeOS kiosk mode.");
    }),
    requestUpdateCheck: asyncApi(ctx, () => ({ status: "no_update", version: "" }), {
      callbackArgs: (v) => mv >= 3 ? [v] : [v.status, {}]
    }),
    getPackageDirectoryEntry: asyncApi(ctx, () => {
      throw new ApiError("getPackageDirectoryEntry is not supported.");
    }),
    connectNative: (application) => {
      const side = new PortSide(ctx, String(application ?? ""), void 0);
      side.connected = false;
      ctx.ports.delete(side);
      side.fireDisconnect("Specified native messaging host not found.");
      return side.api;
    },
    sendNativeMessage: asyncApi(ctx, () => {
      throw new ApiError("Specified native messaging host not found.");
    }),
    getContexts: asyncApi(ctx, (filter = {}) => {
      return s.registry.extensionContexts(ext.id).filter((c) => c.kind !== "iframe").map((c) => ({
        contextType: c.kind === "background" ? "BACKGROUND" : c.kind === "popup" ? "POPUP" : c.kind === "offscreen" ? "OFFSCREEN_DOCUMENT" : c.kind === "sidepanel" ? "SIDE_PANEL" : c.kind === "devtools" ? "DEVELOPER_TOOLS" : "TAB",
        contextId: `${c.id}`,
        tabId: c.tabId ?? -1,
        windowId: c.tabId !== null ? s.host.getTab(c.tabId)?.windowId ?? 1 : -1,
        documentId: c.kind === "background" && ext.manifest.background?.service_worker ? void 0 : c.documentId,
        frameId: c.kind === "background" ? -1 : c.frameId,
        documentUrl: c.kind === "background" && ext.manifest.background?.service_worker ? void 0 : c.url,
        documentOrigin: c.kind === "background" && ext.manifest.background?.service_worker ? void 0 : originOf(c.url),
        incognito: false
      })).filter((info) => {
        for (const [key, values] of Object.entries(filter)) {
          if (!Array.isArray(values)) continue;
          const map = {
            contextTypes: "contextType",
            contextIds: "contextId",
            tabIds: "tabId",
            windowIds: "windowId",
            documentIds: "documentId",
            frameIds: "frameId",
            documentUrls: "documentUrl",
            documentOrigins: "documentOrigin"
          };
          const field = map[key];
          if (field && !values.includes(info[field])) return false;
          if (key === "incognito" && values.length) return false;
        }
        return true;
      });
    })
  });
  return runtime;
}
function createExtensionNamespace(env, runtime, content) {
  const { s, ctx, ext } = env;
  const mv = Number(ext.manifest.manifest_version) || 2;
  const ns = {
    inIncognitoContext: false,
    ViewType: { TAB: "tab", POPUP: "popup" }
  };
  if (mv < 3) {
    Object.defineProperty(ns, "lastError", lastErrorGetter(ctx));
    ns.getURL = runtime.getURL;
    ns.sendRequest = (...args) => runtime.sendMessage(...args);
    ns.onRequest = runtime.onMessage;
    if (!content) ns.onRequestExternal = runtime.onMessageExternal;
  }
  if (content) return ns;
  const views = (filter = {}) => {
    const realm = realmOf(ctx);
    const out = new realm.Array();
    for (const c of s.registry.extensionContexts(ext.id)) {
      if (c.kind === "iframe" || c.kind === "offscreen") continue;
      const type = c.kind === "popup" ? "popup" : c.kind === "tab" ? "tab" : c.kind === "background" ? "background" : "other";
      if (filter.type && filter.type !== type) continue;
      if (filter.tabId !== void 0 && filter.tabId !== c.tabId) continue;
      if (type === "background" && filter.type === void 0 && mv >= 3) continue;
      out.push(c.window);
    }
    return out;
  };
  Object.assign(ns, {
    getViews: (filter) => views(filter),
    getExtensionTabs: (windowId) => views({ type: "tab", windowId }),
    getBackgroundPage: () => {
      if (mv >= 3 || ext.manifest.background?.service_worker) return null;
      return s.registry.contextsOf(ext.id, (c) => c.kind === "background")[0]?.window ?? null;
    },
    isAllowedIncognitoAccess: asyncApi(ctx, () => false),
    isAllowedFileSchemeAccess: asyncApi(ctx, () => false),
    setUpdateUrlData: () => {
    }
  });
  return ns;
}
function createUserScriptRuntime(env) {
  const { s, ctx, ext } = env;
  const enabled = () => [...ext.userScriptWorlds.values()].some((w) => w.messaging);
  const runtime = {
    id: ext.id,
    onMessage: ctx.events.api("runtime.onMessage"),
    onConnect: ctx.events.api("runtime.onConnect"),
    sendMessage: (...args) => {
      const { message, cb } = normalizeSendMessageArgs(args);
      if (!enabled()) return completeMessage(ctx, Promise.reject(new ApiError(NO_RECEIVER)), cb);
      const targets = s.registry.extensionContexts(ext.id);
      return completeMessage(ctx, deliverMessage(targets, "runtime.onUserScriptMessage", message, senderFor(env)), cb);
    },
    connect: (info) => {
      const targets = enabled() ? s.registry.extensionContexts(ext.id) : [];
      return openPort(s.registry, ctx, targets, "runtime.onUserScriptConnect", String(info?.name ?? ""), senderFor(env));
    }
  };
  Object.defineProperty(runtime, "lastError", lastErrorGetter(ctx));
  return runtime;
}

// src/capture.ts
async function captureVisibleTab(s, tabId, format, quality) {
  if (s.host.captureTab) {
    const url = await s.host.captureTab(tabId, format, quality);
    if (url) return url;
  }
  if (!navigator.mediaDevices?.getDisplayMedia) throw new ApiError("Failed to capture tab: capture is not supported.");
  let stream = null;
  try {
    stream = await navigator.mediaDevices.getDisplayMedia({
      video: { displaySurface: "browser" },
      preferCurrentTab: true
    });
    const video = document.createElement("video");
    video.srcObject = stream;
    video.muted = true;
    await video.play();
    await new Promise((resolve) => {
      if (video.readyState >= 2) resolve();
      else video.addEventListener("loadeddata", () => resolve(), { once: true });
    });
    const canvas = document.createElement("canvas");
    const frameEl = tabId !== null ? s.host.getTabWindow?.(tabId)?.frameElement : null;
    const scaleX = video.videoWidth / window.innerWidth;
    const scaleY = video.videoHeight / window.innerHeight;
    const rect = frameEl?.getBoundingClientRect() ?? new DOMRect(0, 0, window.innerWidth, window.innerHeight);
    canvas.width = Math.max(1, Math.round(rect.width * scaleX));
    canvas.height = Math.max(1, Math.round(rect.height * scaleY));
    canvas.getContext("2d")?.drawImage(video, rect.left * scaleX, rect.top * scaleY, rect.width * scaleX, rect.height * scaleY, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL(format, quality !== void 0 ? quality / 100 : void 0);
  } catch (e) {
    throw new ApiError(`Failed to capture tab: ${e?.message ?? e}`);
  } finally {
    stream?.getTracks().forEach((t) => t.stop());
  }
}

// src/api/tabs.ts
function resolveCreateUrl(env, url) {
  if (!url) return "";
  if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) return extensionUrl(env.ext.id, url.replace(/^\.?\//, ""));
  return normalizeExtensionUrl(url);
}
function createTabs(env) {
  const { s, ctx, ext } = env;
  const callerTab = () => ctx.tabId !== null ? ctx.tabId : null;
  const requireTab = (id) => {
    const tabId = id === void 0 || id === null ? callerTab() ?? s.host.getActiveTabId?.() ?? null : Number(id);
    if (tabId === null || !buildTab(s, tabId)) throw new ApiError(`No tab with id: ${id}.`);
    return tabId;
  };
  const query = (q = {}) => {
    const current = currentWindowId(s, callerTab());
    const urlPatterns = q.url === void 0 ? null : Array.isArray(q.url) ? q.url : [q.url];
    return allTabInfos(s).map((t) => buildTab(s, t.id)).filter((t) => {
      if (!t) return false;
      if (q.active !== void 0 && t.active !== q.active) return false;
      if (q.highlighted !== void 0 && t.highlighted !== q.highlighted) return false;
      if (q.pinned !== void 0 && t.pinned !== q.pinned) return false;
      if (q.audible !== void 0 && t.audible !== q.audible) return false;
      if (q.muted !== void 0 && t.mutedInfo.muted !== q.muted) return false;
      if (q.discarded !== void 0 && t.discarded !== q.discarded) return false;
      if (q.autoDiscardable !== void 0 && t.autoDiscardable !== q.autoDiscardable) return false;
      if (q.frozen !== void 0 && t.frozen !== q.frozen) return false;
      if (q.status !== void 0 && t.status !== q.status) return false;
      if (q.index !== void 0 && t.index !== q.index) return false;
      if (q.groupId !== void 0 && t.groupId !== q.groupId) return false;
      if ((q.currentWindow === true || q.lastFocusedWindow === true) && t.windowId !== current) return false;
      if ((q.currentWindow === false || q.lastFocusedWindow === false) && t.windowId === current) return false;
      if (q.windowId !== void 0) {
        const wanted = q.windowId === -2 ? current : q.windowId;
        if (t.windowId !== wanted) return false;
      }
      if (q.windowType !== void 0 && q.windowType !== "normal") return false;
      if (typeof q.title === "string" && !matchGlob(q.title, t.title)) return false;
      if (urlPatterns && !urlPatterns.some((p) => matchPattern(p, t.url))) return false;
      return true;
    }).sort((a, b) => a.windowId - b.windowId || a.index - b.index);
  };
  const create = async (props = {}) => {
    const url = resolveCreateUrl(env, props.url);
    const active = props.active ?? props.selected ?? true;
    const id = await s.openTab(url, { active, openerTabId: props.openerTabId ?? callerTab() ?? void 0 });
    if (id === null) throw new ApiError("Unable to create tab.");
    return buildTab(s, id) ?? { id, index: 0, windowId: 1, active, url, pendingUrl: url, title: "", status: "loading" };
  };
  const update = async (tabIdOrProps, maybeProps) => {
    const tabId = requireTab(typeof tabIdOrProps === "number" ? tabIdOrProps : void 0);
    const props = (typeof tabIdOrProps === "number" ? maybeProps : tabIdOrProps) ?? {};
    if (props.url !== void 0) s.navigate(tabId, resolveCreateUrl(env, props.url));
    if (props.active || props.highlighted || props.selected) s.activateTab(tabId);
    return buildTab(s, tabId);
  };
  const sendMessage = (tabIdArg, ...rest) => {
    const tabId = Number(tabIdArg);
    const list = [...rest];
    let cb;
    if (list.length && typeof list[list.length - 1] === "function") cb = list.pop();
    const { message } = normalizeSendMessageArgs([null, list[0]]);
    const options = list[1] ?? {};
    const targets = s.registry.contextsOf(
      ext.id,
      (c) => c.kind === "content" && c.tabId === tabId && (options.frameId === void 0 || c.frameId === options.frameId) && (options.documentId === void 0 || c.documentId === options.documentId)
    );
    const p = targets.length ? deliverMessage(targets, "runtime.onMessage", message, senderFor(env)) : Promise.reject(new ApiError(NO_RECEIVER));
    return completeMessage(ctx, p, cb);
  };
  const connect = (tabIdArg, info = {}) => {
    const tabId = Number(tabIdArg);
    const targets = s.registry.contextsOf(
      ext.id,
      (c) => c.kind === "content" && c.tabId === tabId && (info.frameId === void 0 || c.frameId === info.frameId) && (info.documentId === void 0 || c.documentId === info.documentId)
    );
    return openPort(s.registry, ctx, targets, "runtime.onConnect", String(info.name ?? ""), senderFor(env));
  };
  const mv2Inject = (kind) => asyncApi(ctx, async (tabIdOrDetails, maybeDetails) => {
    const tabId = requireTab(typeof tabIdOrDetails === "number" ? tabIdOrDetails : void 0);
    const details = (typeof tabIdOrDetails === "number" ? maybeDetails : tabIdOrDetails) ?? {};
    if (!details.code && !details.file) throw new ApiError("Either 'code' or 'file' must be specified.");
    const target = { tabId, allFrames: details.allFrames, frameIds: details.frameId !== void 0 ? [details.frameId] : void 0 };
    if (kind === "js") {
      const results = await s.executeScript(ext, target, {
        world: "ISOLATED",
        code: details.code,
        files: details.file ? [details.file] : void 0,
        injectImmediately: details.runAt === "document_start"
      });
      return results.map((r) => r.result);
    }
    const css = details.code ?? (details.file ? await ext.files.readText(details.file) : null);
    if (css === null) throw new ApiError(`Failed to load file: "${details.file}".`);
    if (kind === "css") await s.insertCss(ext, target, css, details.file ? `file:${details.file}` : `code:${css}`);
    else await s.removeCss(ext, target, details.file ? `file:${details.file}` : `code:${css}`);
    return void 0;
  });
  return {
    query: asyncApi(ctx, query),
    get: asyncApi(ctx, (tabId) => {
      const tab = buildTab(s, Number(tabId));
      if (!tab) throw new ApiError(`No tab with id: ${tabId}.`);
      return tab;
    }),
    getCurrent: asyncApi(ctx, () => ctx.kind === "tab" || ctx.kind === "iframe" ? buildTab(s, ctx.tabId) ?? void 0 : void 0),
    getSelected: asyncApi(ctx, () => query({ active: true, currentWindow: true })[0]),
    getAllInWindow: asyncApi(ctx, (windowId) => query({ windowId: windowId ?? -2 })),
    create: asyncApi(ctx, create),
    duplicate: asyncApi(ctx, async (tabId) => {
      const tab = buildTab(s, requireTab(tabId));
      return create({ url: tab.url, active: true, openerTabId: tabId });
    }),
    update: asyncApi(ctx, update),
    remove: asyncApi(ctx, (ids) => {
      for (const id of Array.isArray(ids) ? ids : [ids]) {
        if (!buildTab(s, id)) throw new ApiError(`No tab with id: ${id}.`);
        s.closeTab(id);
      }
    }),
    reload: asyncApi(ctx, (tabIdOrProps) => {
      s.reloadTab(requireTab(typeof tabIdOrProps === "number" ? tabIdOrProps : void 0));
    }),
    goBack: asyncApi(ctx, (tabId) => s.historyGo(requireTab(tabId), -1)),
    goForward: asyncApi(ctx, (tabId) => s.historyGo(requireTab(tabId), 1)),
    discard: asyncApi(ctx, (tabId) => buildTab(s, requireTab(tabId))),
    highlight: asyncApi(ctx, (info) => {
      const list = Array.isArray(info.tabs) ? info.tabs : [info.tabs];
      const all = query({ windowId: info.windowId ?? -2 });
      const first = all.find((t) => t.index === list[0]);
      if (first) s.activateTab(first.id);
      return buildWindow(s, info.windowId ?? currentWindowId(s, callerTab()), true);
    }),
    move: asyncApi(ctx, (ids) => {
      const tabs = (Array.isArray(ids) ? ids : [ids]).map((id) => buildTab(s, id)).filter(Boolean);
      return Array.isArray(ids) ? tabs : tabs[0];
    }),
    group: asyncApi(ctx, () => {
      throw new ApiError("Tab groups are not supported in this browser.");
    }),
    ungroup: asyncApi(ctx, () => void 0),
    detectLanguage: asyncApi(ctx, (tabId) => {
      const win = s.host.getTabWindow?.(requireTab(tabId));
      let lang = "";
      try {
        lang = win?.document.documentElement.lang ?? "";
      } catch {
        lang = "";
      }
      return lang ? lang.split("-")[0] : "und";
    }),
    captureVisibleTab: asyncApi(ctx, (windowIdOrOpts, maybeOpts) => {
      const opts = typeof windowIdOrOpts === "object" && windowIdOrOpts ? windowIdOrOpts : maybeOpts;
      const tabId = callerTab() ?? s.host.getActiveTabId?.() ?? null;
      return captureVisibleTab(s, tabId, opts?.format === "jpeg" ? "image/jpeg" : "image/png", opts?.quality);
    }),
    getZoom: asyncApi(ctx, () => 1),
    setZoom: asyncApi(ctx, () => void 0),
    getZoomSettings: asyncApi(ctx, () => ({ mode: "automatic", scope: "per-origin", defaultZoomFactor: 1 })),
    setZoomSettings: asyncApi(ctx, () => void 0),
    sendMessage,
    sendRequest: sendMessage,
    connect,
    executeScript: mv2Inject("js"),
    insertCSS: mv2Inject("css"),
    removeCSS: mv2Inject("removeCss"),
    onCreated: ctx.events.api("tabs.onCreated"),
    onUpdated: ctx.events.api("tabs.onUpdated"),
    onRemoved: ctx.events.api("tabs.onRemoved"),
    onActivated: ctx.events.api("tabs.onActivated"),
    onHighlighted: ctx.events.api("tabs.onHighlighted"),
    onMoved: ctx.events.api("tabs.onMoved"),
    onDetached: ctx.events.api("tabs.onDetached"),
    onAttached: ctx.events.api("tabs.onAttached"),
    onReplaced: ctx.events.api("tabs.onReplaced"),
    onZoomChange: ctx.events.api("tabs.onZoomChange"),
    onSelectionChanged: ctx.events.api("tabs.onSelectionChanged"),
    onActiveChanged: ctx.events.api("tabs.onActiveChanged"),
    onHighlightChanged: ctx.events.api("tabs.onHighlightChanged"),
    TAB_ID_NONE: -1,
    TAB_INDEX_NONE: -1,
    MAX_CAPTURE_VISIBLE_TAB_CALLS_PER_SECOND: 2,
    TabStatus: { UNLOADED: "unloaded", LOADING: "loading", COMPLETE: "complete" },
    MutedInfoReason: { USER: "user", CAPTURE: "capture", EXTENSION: "extension" },
    WindowType: { NORMAL: "normal", POPUP: "popup", PANEL: "panel", APP: "app", DEVTOOLS: "devtools" },
    ZoomSettingsMode: { AUTOMATIC: "automatic", MANUAL: "manual", DISABLED: "disabled" },
    ZoomSettingsScope: { PER_ORIGIN: "per-origin", PER_TAB: "per-tab" }
  };
}
function createWindows(env) {
  const { s, ctx } = env;
  const callerWindow = () => currentWindowId(s, ctx.tabId);
  const getWindow = (id, populate) => {
    const wid = id === -2 ? callerWindow() : id;
    if (!windowIds(s).includes(wid)) throw new ApiError(`No window with id: ${id}.`);
    return buildWindow(s, wid, populate);
  };
  return {
    get: asyncApi(ctx, (id, opts) => getWindow(id, !!opts?.populate)),
    getCurrent: asyncApi(ctx, (opts) => getWindow(callerWindow(), !!opts?.populate)),
    getLastFocused: asyncApi(ctx, (opts) => getWindow(currentWindowId(s, null), !!opts?.populate)),
    getAll: asyncApi(ctx, (opts) => windowIds(s).map((id) => buildWindow(s, id, !!opts?.populate))),
    create: asyncApi(ctx, async (data = {}) => {
      const urls = data.url === void 0 ? [""] : Array.isArray(data.url) ? data.url : [data.url];
      let first = null;
      for (const url of urls) {
        const id = await s.openTab(resolveCreateUrl(env, url), { active: data.focused !== false, popup: data.type === "popup" });
        if (first === null) first = id;
      }
      const win = buildWindow(s, first !== null ? s.host.getTab(first)?.windowId ?? 1 : callerWindow(), true);
      return win;
    }),
    update: asyncApi(ctx, (id) => getWindow(id, false)),
    remove: asyncApi(ctx, (id) => {
      getWindow(id, false);
    }),
    onCreated: ctx.events.api("windows.onCreated"),
    onRemoved: ctx.events.api("windows.onRemoved"),
    onFocusChanged: ctx.events.api("windows.onFocusChanged"),
    onBoundsChanged: ctx.events.api("windows.onBoundsChanged"),
    WINDOW_ID_NONE: -1,
    WINDOW_ID_CURRENT: -2,
    WindowType: { NORMAL: "normal", POPUP: "popup", PANEL: "panel", APP: "app", DEVTOOLS: "devtools" },
    WindowState: { NORMAL: "normal", MINIMIZED: "minimized", MAXIMIZED: "maximized", FULLSCREEN: "fullscreen", LOCKED_FULLSCREEN: "locked-fullscreen" },
    CreateType: { NORMAL: "normal", POPUP: "popup", PANEL: "panel" }
  };
}

// src/api/permissions.ts
function isHostPattern(p) {
  return p === "<all_urls>" || /^(\*|https?|wss?|ftp|file|urn):\/\//.test(p);
}
function declaredPermissions(ext) {
  const all = [...ext.manifest.permissions ?? [], ...ext.manifest.optional_permissions ?? []];
  const origins = [...ext.manifest.host_permissions ?? [], ...ext.manifest.optional_host_permissions ?? [], ...all.filter(isHostPattern)];
  return { permissions: all.filter((p) => !isHostPattern(p)), origins };
}
function originCovered(ext, pattern) {
  if (ext.grantedOrigins.has(pattern) || ext.grantedOrigins.has("<all_urls>")) return true;
  const sample = pattern.replace("*://", "https://").replace("://*.", "://x.").replace(/\*/g, "x");
  for (const granted of ext.grantedOrigins) {
    if (matchPattern(granted, sample)) return true;
  }
  return false;
}
function hostAllowed(ext, url) {
  for (const granted of ext.grantedOrigins) if (matchPattern(granted, url)) return true;
  for (const p of ext.grantedPermissions) if (isHostPattern(p) && matchPattern(p, url)) return true;
  return false;
}
async function persistGrants(ext) {
  ext.meta.grantedPermissions = [...ext.grantedPermissions];
  ext.meta.grantedOrigins = [...ext.grantedOrigins];
  await dbPut(EXT_STORE, null, ext.meta).catch(() => {
  });
}
function createPermissions(env) {
  const { s, ctx, ext } = env;
  const split = (input = {}) => ({
    permissions: (input.permissions ?? []).filter((p) => !isHostPattern(p)),
    origins: [...input.origins ?? [], ...(input.permissions ?? []).filter(isHostPattern)]
  });
  const declared = declaredPermissions(ext);
  return {
    getAll: asyncApi(ctx, () => ({ permissions: [...ext.grantedPermissions].filter((p) => !isHostPattern(p)), origins: [...ext.grantedOrigins] })),
    contains: asyncApi(ctx, (input) => {
      const { permissions, origins } = split(input);
      return permissions.every((p) => ext.grantedPermissions.has(p)) && origins.every((o) => originCovered(ext, o));
    }),
    request: asyncApi(ctx, async (input) => {
      const { permissions, origins } = split(input);
      for (const p of permissions) {
        if (!declared.permissions.includes(p)) throw new ApiError(`Only permissions specified in the manifest may be requested.`);
      }
      const missingP = permissions.filter((p) => !ext.grantedPermissions.has(p));
      const missingO = origins.filter((o) => !originCovered(ext, o));
      if (!missingP.length && !missingO.length) return true;
      const granted = s.host.requestPermissions ? await s.host.requestPermissions(ext.id, missingP, missingO) : true;
      if (!granted) return false;
      for (const p of missingP) ext.grantedPermissions.add(p);
      for (const o of missingO) ext.grantedOrigins.add(o);
      await persistGrants(ext);
      s.registry.dispatch(ext.id, "permissions.onAdded", [{ permissions: missingP, origins: missingO }]);
      s.refreshApis(ext);
      return true;
    }),
    remove: asyncApi(ctx, async (input) => {
      const { permissions, origins } = split(input);
      const required = /* @__PURE__ */ new Set([...ext.manifest.permissions ?? [], ...ext.manifest.host_permissions ?? []]);
      if ([...permissions, ...origins].some((p) => required.has(p))) throw new ApiError("You cannot remove required permissions.");
      for (const p of permissions) ext.grantedPermissions.delete(p);
      for (const o of origins) ext.grantedOrigins.delete(o);
      await persistGrants(ext);
      s.registry.dispatch(ext.id, "permissions.onRemoved", [{ permissions, origins }]);
      return true;
    }),
    addHostAccessRequest: asyncApi(ctx, () => void 0),
    removeHostAccessRequest: asyncApi(ctx, () => void 0),
    onAdded: ctx.events.api("permissions.onAdded"),
    onRemoved: ctx.events.api("permissions.onRemoved")
  };
}

// src/api/misc.ts
function extensionInfo(s, ext) {
  const { permissions, origins } = declaredPermissions(ext);
  const icons = Object.entries(ext.manifest.icons ?? {}).map(([size, path]) => ({ size: Number(size), url: extensionUrl(ext.id, path) }));
  const options = ext.manifest.options_ui?.page ?? ext.manifest.options_page;
  void s;
  return {
    id: ext.id,
    name: ext.manifest.name,
    shortName: ext.manifest.short_name ?? ext.manifest.name,
    description: ext.manifest.description ?? "",
    version: ext.manifest.version ?? "",
    ...ext.manifest.version_name ? { versionName: ext.manifest.version_name } : {},
    mayDisable: true,
    mayEnable: true,
    enabled: ext.enabled,
    ...ext.enabled ? {} : { disabledReason: "unknown" },
    isApp: false,
    type: "extension",
    homepageUrl: typeof ext.manifest.homepage_url === "string" ? ext.manifest.homepage_url : "",
    updateUrl: "",
    offlineEnabled: false,
    optionsUrl: options ? extensionUrl(ext.id, options) : "",
    icons,
    permissions: permissions.filter((p) => ext.grantedPermissions.has(p)),
    hostPermissions: origins,
    installType: "normal"
  };
}
function createManagement(env) {
  const { s, ctx, ext } = env;
  const require2 = (id) => {
    const target = s.registry.get(id);
    if (!target) throw new ApiError(`Failed to find extension with id ${id}.`);
    return target;
  };
  return {
    getSelf: asyncApi(ctx, () => extensionInfo(s, ext)),
    get: asyncApi(ctx, (id) => extensionInfo(s, require2(id))),
    getAll: asyncApi(ctx, () => s.registry.list().map((e) => extensionInfo(s, e))),
    setEnabled: asyncApi(ctx, async (id, enabled) => {
      require2(id);
      if (id === ext.id) throw new ApiError("Cannot change the enabled state of the calling extension.");
      await s.setExtensionEnabled(id, !!enabled);
    }),
    uninstall: asyncApi(ctx, async (id) => {
      require2(id);
      await s.uninstallExtension(id);
    }),
    uninstallSelf: asyncApi(ctx, async () => {
      await s.uninstallExtension(ext.id);
    }),
    getPermissionWarningsById: asyncApi(ctx, () => []),
    getPermissionWarningsByManifest: asyncApi(ctx, () => []),
    launchApp: asyncApi(ctx, () => {
      throw new ApiError("Apps are not supported.");
    }),
    createAppShortcut: asyncApi(ctx, () => {
      throw new ApiError("Apps are not supported.");
    }),
    setLaunchType: asyncApi(ctx, () => void 0),
    generateAppForLink: asyncApi(ctx, () => {
      throw new ApiError("Apps are not supported.");
    }),
    onInstalled: ctx.events.api("management.onInstalled"),
    onUninstalled: ctx.events.api("management.onUninstalled"),
    onEnabled: ctx.events.api("management.onEnabled"),
    onDisabled: ctx.events.api("management.onDisabled"),
    ExtensionType: { EXTENSION: "extension", HOSTED_APP: "hosted_app", PACKAGED_APP: "packaged_app", LEGACY_PACKAGED_APP: "legacy_packaged_app", THEME: "theme", LOGIN_SCREEN_EXTENSION: "login_screen_extension" },
    ExtensionInstallType: { ADMIN: "admin", DEVELOPMENT: "development", NORMAL: "normal", SIDELOAD: "sideload", OTHER: "other" },
    ExtensionDisabledReason: { UNKNOWN: "unknown", PERMISSIONS_INCREASE: "permissions_increase" },
    LaunchType: { OPEN_AS_REGULAR_TAB: "OPEN_AS_REGULAR_TAB", OPEN_AS_PINNED_TAB: "OPEN_AS_PINNED_TAB", OPEN_AS_WINDOW: "OPEN_AS_WINDOW", OPEN_FULL_SCREEN: "OPEN_FULL_SCREEN" }
  };
}
function createManagementSelf(env) {
  const full = createManagement(env);
  return {
    getSelf: full.getSelf,
    uninstallSelf: full.uninstallSelf,
    getPermissionWarningsByManifest: full.getPermissionWarningsByManifest,
    ExtensionType: full.ExtensionType,
    ExtensionInstallType: full.ExtensionInstallType,
    ExtensionDisabledReason: full.ExtensionDisabledReason,
    LaunchType: full.LaunchType
  };
}
function commandShortcut(ext, name) {
  const key = ext.manifest.commands?.[name]?.suggested_key;
  if (!key) return "";
  const mac = /mac/i.test(navigator.platform);
  const raw = (mac ? key.mac : /cros/i.test(navigator.userAgent) ? key.chromeos : /linux/i.test(navigator.platform) ? key.linux : key.windows) ?? key.default ?? "";
  return raw.replace(/\bCommand\b/g, "\u2318").replace(/\bMacCtrl\b/g, "Ctrl");
}
function createCommands(env) {
  const { ctx, ext } = env;
  return {
    getAll: asyncApi(
      ctx,
      () => Object.entries(ext.manifest.commands ?? {}).map(([name, cmd]) => ({
        name,
        description: cmd.description ?? (name === "_execute_action" || name === "_execute_browser_action" || name === "_execute_page_action" ? "" : ""),
        shortcut: commandShortcut(ext, name)
      }))
    ),
    onCommand: ctx.events.api("commands.onCommand")
  };
}
function createOmnibox(env) {
  const { ctx, ext } = env;
  return {
    setDefaultSuggestion: asyncApi(ctx, (suggestion) => {
      ext.omniboxDefaultSuggestion = { description: String(suggestion?.description ?? "") };
    }),
    onInputStarted: ctx.events.api("omnibox.onInputStarted"),
    onInputChanged: ctx.events.api("omnibox.onInputChanged"),
    onInputEntered: ctx.events.api("omnibox.onInputEntered"),
    onInputCancelled: ctx.events.api("omnibox.onInputCancelled"),
    onDeleteSuggestion: ctx.events.api("omnibox.onDeleteSuggestion"),
    OnInputEnteredDisposition: { CURRENT_TAB: "currentTab", NEW_FOREGROUND_TAB: "newForegroundTab", NEW_BACKGROUND_TAB: "newBackgroundTab" },
    DescriptionStyleType: { URL: "url", MATCH: "match", DIM: "dim" }
  };
}
function createIdentity(env) {
  const { s, ctx, ext } = env;
  return {
    getRedirectURL: (path) => `https://${ext.id}.chromiumapp.org/${String(path ?? "").replace(/^\/+/, "")}`,
    launchWebAuthFlow: asyncApi(ctx, (details) => s.launchWebAuthFlow(ext, details?.url, !!details?.interactive)),
    getAuthToken: asyncApi(ctx, () => {
      throw new ApiError("OAuth2 not granted or revoked.");
    }),
    removeCachedAuthToken: asyncApi(ctx, () => void 0),
    clearAllCachedAuthTokens: asyncApi(ctx, () => void 0),
    getProfileUserInfo: asyncApi(ctx, () => ({ email: "", id: "" })),
    getAccounts: asyncApi(ctx, () => []),
    onSignInChanged: ctx.events.api("identity.onSignInChanged"),
    AccountStatus: { SYNC: "SYNC", ANY: "ANY" }
  };
}
function createIdle(env) {
  const { s, ctx, ext } = env;
  return {
    queryState: asyncApi(ctx, (interval) => s.idleState(Number(interval) || 60)),
    setDetectionInterval: (interval) => {
      ext.settings.set("idle.interval", Math.max(15, Number(interval) || 60));
    },
    getAutoLockDelay: asyncApi(ctx, () => 0),
    onStateChanged: ctx.events.api("idle.onStateChanged"),
    IdleState: { ACTIVE: "active", IDLE: "idle", LOCKED: "locked" }
  };
}
function createPower() {
  return {
    requestKeepAwake: () => {
    },
    releaseKeepAwake: () => {
    },
    reportActivity: () => Promise.resolve(),
    Level: { SYSTEM: "system", DISPLAY: "display" }
  };
}
function createSystem(env, which) {
  const { ctx } = env;
  if (which === "cpu") {
    return {
      getInfo: asyncApi(ctx, () => ({
        numOfProcessors: navigator.hardwareConcurrency || 4,
        archName: /arm/i.test(navigator.userAgent) ? "arm64" : "x86_64",
        modelName: "",
        features: [],
        processors: Array.from({ length: navigator.hardwareConcurrency || 4 }, () => ({ usage: { user: 0, kernel: 0, idle: 0, total: 0 } })),
        temperatures: []
      }))
    };
  }
  if (which === "memory") {
    const gb = (navigator.deviceMemory ?? 8) * 1024 ** 3;
    return { getInfo: asyncApi(ctx, () => ({ capacity: gb, availableCapacity: Math.round(gb / 2) })) };
  }
  if (which === "storage") {
    return {
      getInfo: asyncApi(ctx, () => []),
      ejectDevice: asyncApi(ctx, () => "no_such_device"),
      getAvailableCapacity: asyncApi(ctx, () => ({ id: "", availableCapacity: 0 })),
      onAttached: ctx.events.api("system.storage.onAttached"),
      onDetached: ctx.events.api("system.storage.onDetached")
    };
  }
  return {
    getInfo: asyncApi(ctx, () => [
      {
        id: "0",
        name: "Display",
        isPrimary: true,
        isInternal: false,
        isEnabled: true,
        isUnified: false,
        dpiX: 96 * devicePixelRatio,
        dpiY: 96 * devicePixelRatio,
        rotation: 0,
        bounds: { left: 0, top: 0, width: screen.width, height: screen.height },
        workArea: { left: 0, top: 0, width: screen.availWidth, height: screen.availHeight },
        overscan: { left: 0, top: 0, right: 0, bottom: 0 },
        modes: [],
        hasTouchSupport: navigator.maxTouchPoints > 0,
        availableDisplayZoomFactors: [1],
        displayZoomFactor: 1
      }
    ]),
    getDisplayLayout: asyncApi(ctx, () => []),
    onDisplayChanged: ctx.events.api("system.display.onDisplayChanged")
  };
}
function createTts(env) {
  const { ctx } = env;
  const synth = typeof speechSynthesis !== "undefined" ? speechSynthesis : null;
  return {
    speak: asyncApi(ctx, (utterance, options = {}) => {
      if (!synth) throw new ApiError("Text-to-speech is not available.");
      if (!options.enqueue) synth.cancel();
      const u = new SpeechSynthesisUtterance(String(utterance ?? ""));
      if (options.lang) u.lang = String(options.lang);
      if (options.rate !== void 0) u.rate = Number(options.rate);
      if (options.pitch !== void 0) u.pitch = Number(options.pitch);
      if (options.volume !== void 0) u.volume = Number(options.volume);
      if (options.voiceName) {
        const voice = synth.getVoices().find((v) => v.name === options.voiceName);
        if (voice) u.voice = voice;
      }
      const onEvent = typeof options.onEvent === "function" ? options.onEvent : null;
      const emit = (type, extra = {}) => {
        const event = { type, charIndex: 0, ...extra };
        if (onEvent) invokeCallback(ctx, onEvent, [toRealm(ctx, event)]);
        ctx.events.peek("tts.onEvent")?.dispatch(toRealm(ctx, event));
      };
      u.onstart = () => emit("start");
      u.onend = () => emit("end", { charIndex: String(utterance ?? "").length });
      u.onerror = (e) => emit(e.error === "interrupted" || e.error === "canceled" ? "interrupted" : "error", { errorMessage: e.error });
      u.onboundary = (e) => emit(e.name === "sentence" ? "sentence" : "word", { charIndex: e.charIndex, length: e.charLength });
      synth.speak(u);
    }),
    stop: () => synth?.cancel(),
    pause: () => synth?.pause(),
    resume: () => synth?.resume(),
    isSpeaking: asyncApi(ctx, () => !!synth?.speaking),
    getVoices: asyncApi(
      ctx,
      () => (synth?.getVoices() ?? []).map((v) => ({ voiceName: v.name, lang: v.lang, remote: !v.localService, extensionId: "", eventTypes: ["start", "end", "word", "sentence", "error", "interrupted"] }))
    ),
    onEvent: ctx.events.api("tts.onEvent"),
    onVoicesChanged: ctx.events.api("tts.onVoicesChanged"),
    EventType: Object.fromEntries(["start", "end", "word", "sentence", "marker", "interrupted", "cancelled", "error", "pause", "resume"].map((t) => [t.toUpperCase(), t])),
    VoiceGender: { MALE: "male", FEMALE: "female" }
  };
}
function chromeSetting(env, key, defaultValue) {
  const { s, ctx, ext } = env;
  const eventName = `setting.${key}.onChange`;
  return {
    get: asyncApi(ctx, () => {
      const override = s.settings.get(key);
      const controlled = override && override.extId === ext.id;
      return {
        value: override ? override.value : defaultValue,
        levelOfControl: override ? controlled ? "controlled_by_this_extension" : "controlled_by_other_extensions" : "controllable_by_this_extension"
      };
    }),
    set: asyncApi(ctx, (details) => {
      s.settings.set(key, { extId: ext.id, value: details?.value });
      s.registry.dispatchAll(eventName, [{ value: details?.value, levelOfControl: "controlled_by_this_extension" }]);
    }),
    clear: asyncApi(ctx, () => {
      if (s.settings.get(key)?.extId === ext.id) s.settings.delete(key);
      s.registry.dispatchAll(eventName, [{ value: defaultValue, levelOfControl: "controllable_by_this_extension" }]);
    }),
    onChange: ctx.events.api(eventName)
  };
}
function createPrivacy(env) {
  const setting = (k, v) => chromeSetting(env, `privacy.${k}`, v);
  return {
    network: {
      networkPredictionEnabled: setting("network.networkPredictionEnabled", true),
      webRTCIPHandlingPolicy: setting("network.webRTCIPHandlingPolicy", "default")
    },
    services: {
      alternateErrorPagesEnabled: setting("services.alternateErrorPagesEnabled", true),
      autofillAddressEnabled: setting("services.autofillAddressEnabled", true),
      autofillCreditCardEnabled: setting("services.autofillCreditCardEnabled", true),
      passwordSavingEnabled: setting("services.passwordSavingEnabled", true),
      safeBrowsingEnabled: setting("services.safeBrowsingEnabled", true),
      safeBrowsingExtendedReportingEnabled: setting("services.safeBrowsingExtendedReportingEnabled", false),
      searchSuggestEnabled: setting("services.searchSuggestEnabled", true),
      spellingServiceEnabled: setting("services.spellingServiceEnabled", false),
      translationServiceEnabled: setting("services.translationServiceEnabled", true)
    },
    websites: {
      doNotTrackEnabled: setting("websites.doNotTrackEnabled", false),
      hyperlinkAuditingEnabled: setting("websites.hyperlinkAuditingEnabled", true),
      protectedContentEnabled: setting("websites.protectedContentEnabled", true),
      referrersEnabled: setting("websites.referrersEnabled", true),
      thirdPartyCookiesAllowed: setting("websites.thirdPartyCookiesAllowed", true),
      topicsEnabled: setting("websites.topicsEnabled", false),
      fledgeEnabled: setting("websites.fledgeEnabled", false),
      adMeasurementEnabled: setting("websites.adMeasurementEnabled", false),
      relatedWebsiteSetsEnabled: setting("websites.relatedWebsiteSetsEnabled", false)
    },
    IPHandlingPolicy: { DEFAULT: "default", DEFAULT_PUBLIC_AND_PRIVATE_INTERFACES: "default_public_and_private_interfaces", DEFAULT_PUBLIC_INTERFACE_ONLY: "default_public_interface_only", DISABLE_NON_PROXIED_UDP: "disable_non_proxied_udp" }
  };
}
function createProxy(env) {
  return {
    settings: chromeSetting(env, "proxy.settings", { mode: "system" }),
    onProxyError: env.ctx.events.api("proxy.onProxyError"),
    Mode: { DIRECT: "direct", AUTO_DETECT: "auto_detect", PAC_SCRIPT: "pac_script", FIXED_SERVERS: "fixed_servers", SYSTEM: "system" },
    Scheme: { HTTP: "http", HTTPS: "https", QUIC: "quic", SOCKS4: "socks4", SOCKS5: "socks5" }
  };
}
function createContentSettings(env) {
  const { s, ctx } = env;
  const types = {
    cookies: "allow",
    images: "allow",
    javascript: "allow",
    location: "ask",
    popups: "block",
    notifications: "ask",
    microphone: "ask",
    camera: "ask",
    automaticDownloads: "ask",
    clipboard: "ask",
    sound: "allow",
    autoVerify: "allow",
    unsandboxedPlugins: "block",
    plugins: "block"
  };
  const ns = {
    ContentSetting: {},
    CookiesContentSetting: { ALLOW: "allow", BLOCK: "block", SESSION_ONLY: "session_only" },
    Scope: { REGULAR: "regular", INCOGNITO_SESSION_ONLY: "incognito_session_only" }
  };
  for (const [type, def] of Object.entries(types)) {
    const key = `contentSettings.${type}`;
    ns[type] = {
      get: asyncApi(ctx, (details) => {
        const rules = s.settings.get(key)?.value ?? [];
        const match = rules.find((r) => {
          try {
            return new RegExp(`^${r.pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`).test(details?.primaryUrl ?? "") || r.pattern === "<all_urls>";
          } catch {
            return false;
          }
        });
        return { setting: match?.setting ?? def };
      }),
      set: asyncApi(ctx, (details) => {
        const rules = (s.settings.get(key)?.value ?? []).filter((r) => r.pattern !== details.primaryPattern);
        rules.unshift({ pattern: details.primaryPattern, setting: details.setting });
        s.settings.set(key, { extId: env.ext.id, value: rules });
      }),
      clear: asyncApi(ctx, () => {
        s.settings.delete(key);
      }),
      getResourceIdentifiers: asyncApi(ctx, () => void 0)
    };
  }
  return ns;
}
function createFontSettings(env) {
  const { ctx } = env;
  const fonts = ["Arial", "Arial Black", "Comic Sans MS", "Courier New", "Georgia", "Impact", "Segoe UI", "Tahoma", "Times New Roman", "Trebuchet MS", "Verdana", "Roboto", "Noto Sans"];
  const sizeSetting = (name, def) => ({
    [`get${name}`]: asyncApi(ctx, () => ({ pixelSize: env.s.settings.get(`font.${name}`)?.value ?? def, levelOfControl: "controllable_by_this_extension" })),
    [`set${name}`]: asyncApi(ctx, (d) => {
      env.s.settings.set(`font.${name}`, { extId: env.ext.id, value: d?.pixelSize });
    }),
    [`clear${name}`]: asyncApi(ctx, () => {
      env.s.settings.delete(`font.${name}`);
    })
  });
  return {
    getFont: asyncApi(ctx, (d) => ({
      fontId: env.s.settings.get(`font.${d?.genericFamily}`)?.value ?? (d?.genericFamily === "fixed" ? "Courier New" : d?.genericFamily === "sansserif" ? "Arial" : "Times New Roman"),
      levelOfControl: "controllable_by_this_extension"
    })),
    setFont: asyncApi(ctx, (d) => {
      env.s.settings.set(`font.${d?.genericFamily}`, { extId: env.ext.id, value: d?.fontId });
    }),
    clearFont: asyncApi(ctx, (d) => {
      env.s.settings.delete(`font.${d?.genericFamily}`);
    }),
    getFontList: asyncApi(ctx, () => fonts.map((fontId) => ({ fontId, displayName: fontId }))),
    ...sizeSetting("DefaultFontSize", 16),
    ...sizeSetting("DefaultFixedFontSize", 13),
    ...sizeSetting("MinimumFontSize", 0),
    onFontChanged: ctx.events.api("fontSettings.onFontChanged"),
    onDefaultFontSizeChanged: ctx.events.api("fontSettings.onDefaultFontSizeChanged"),
    onDefaultFixedFontSizeChanged: ctx.events.api("fontSettings.onDefaultFixedFontSizeChanged"),
    onMinimumFontSizeChanged: ctx.events.api("fontSettings.onMinimumFontSizeChanged"),
    GenericFamily: { STANDARD: "standard", SANSSERIF: "sansserif", SERIF: "serif", FIXED: "fixed", CURSIVE: "cursive", FANTASY: "fantasy", MATH: "math" },
    ScriptCode: {}
  };
}
function historyResult(h) {
  return { id: h.id, url: h.url, title: h.title, lastVisitTime: h.lastVisitTime, visitCount: h.visitCount, typedCount: h.typedCount };
}
function createHistory(env) {
  const { s, ctx } = env;
  const data = s.browserData;
  return {
    search: asyncApi(ctx, async (query) => {
      await data.load();
      const text = String(query?.text ?? "").toLowerCase();
      const start = query?.startTime ?? Date.now() - 24 * 3600 * 1e3;
      const end = query?.endTime ?? Infinity;
      const words = text.split(/\s+/).filter(Boolean);
      return data.history.filter((h) => h.lastVisitTime >= start && h.lastVisitTime <= end).filter((h) => words.every((w) => h.url.toLowerCase().includes(w) || h.title.toLowerCase().includes(w))).slice(0, query?.maxResults === 0 ? void 0 : query?.maxResults ?? 100).map(historyResult);
    }),
    getVisits: asyncApi(ctx, async (details) => {
      await data.load();
      const h = data.history.find((x) => x.url === details?.url);
      return (h?.visits ?? []).map((v) => ({ id: h.id, ...v, isLocal: true }));
    }),
    addUrl: asyncApi(ctx, async (details) => {
      await data.load();
      const { item } = data.recordVisit(details.url, details.title ?? "", details.transition ?? "link");
      s.registry.dispatchAll("history.onVisited", [historyResult(item)]);
    }),
    deleteUrl: asyncApi(ctx, async (details) => {
      await data.load();
      data.history = data.history.filter((h) => h.url !== details?.url);
      data.save();
      s.registry.dispatchAll("history.onVisitRemoved", [{ allHistory: false, urls: [details?.url] }]);
    }),
    deleteRange: asyncApi(ctx, async (range) => {
      await data.load();
      const removed = data.history.filter((h) => h.lastVisitTime >= range.startTime && h.lastVisitTime <= range.endTime).map((h) => h.url);
      data.history = data.history.filter((h) => !removed.includes(h.url));
      data.save();
      s.registry.dispatchAll("history.onVisitRemoved", [{ allHistory: false, urls: removed }]);
    }),
    deleteAll: asyncApi(ctx, async () => {
      await data.load();
      data.history = [];
      data.save();
      s.registry.dispatchAll("history.onVisitRemoved", [{ allHistory: true, urls: [] }]);
    }),
    onVisited: ctx.events.api("history.onVisited"),
    onVisitRemoved: ctx.events.api("history.onVisitRemoved"),
    TransitionType: Object.fromEntries(
      ["link", "typed", "auto_bookmark", "auto_subframe", "manual_subframe", "generated", "auto_toplevel", "form_submit", "reload", "keyword", "keyword_generated"].map((t) => [t.toUpperCase(), t])
    )
  };
}
function strip(node, deep) {
  const { children, ...rest } = node;
  if (node.url !== void 0) return rest;
  return { ...rest, ...deep ? { children: (children ?? []).map((c) => strip(c, true)) } : {} };
}
function createBookmarks(env) {
  const { s, ctx } = env;
  const data = s.browserData;
  const need = (id) => {
    const node = data.findBookmark(String(id));
    if (!node) throw new ApiError("Can't find bookmark for id.");
    return node;
  };
  const parentOf = (node) => node.parentId ? data.findBookmark(node.parentId) : null;
  const emit = (event, args) => s.registry.dispatchAll(`bookmarks.${event}`, args);
  return {
    get: asyncApi(ctx, async (ids) => {
      await data.load();
      return (Array.isArray(ids) ? ids : [ids]).map((id) => strip(need(id), false));
    }),
    getChildren: asyncApi(ctx, async (id) => {
      await data.load();
      return (need(id).children ?? []).map((c) => strip(c, false));
    }),
    getRecent: asyncApi(ctx, async (n) => {
      await data.load();
      const all = [];
      data.walkBookmarks((node) => {
        if (node.url) all.push(node);
      });
      return all.sort((a, b) => b.dateAdded - a.dateAdded).slice(0, n).map((c) => strip(c, false));
    }),
    getTree: asyncApi(ctx, async () => {
      await data.load();
      return [strip(data.bookmarks, true)];
    }),
    getSubTree: asyncApi(ctx, async (id) => {
      await data.load();
      return [strip(need(id), true)];
    }),
    search: asyncApi(ctx, async (query) => {
      await data.load();
      const q = typeof query === "string" ? { query } : query ?? {};
      const words = String(q.query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
      const out = [];
      data.walkBookmarks((node) => {
        if (node.id === "0") return;
        if (q.url !== void 0 && node.url !== q.url) return;
        if (q.title !== void 0 && node.title !== q.title) return;
        if (words.length && !words.every((w) => node.title.toLowerCase().includes(w) || (node.url ?? "").toLowerCase().includes(w))) return;
        out.push(strip(node, false));
      });
      return out;
    }),
    create: asyncApi(ctx, async (props) => {
      await data.load();
      const parent = need(props?.parentId ?? "2");
      if (parent.url !== void 0) throw new ApiError("Parameter 'parentId' does not specify a folder.");
      const node = { id: data.id(), parentId: parent.id, title: props?.title ?? "", dateAdded: Date.now(), syncing: false };
      if (props?.url !== void 0) node.url = props.url;
      else node.children = [];
      parent.children ??= [];
      parent.children.splice(props?.index ?? parent.children.length, 0, node);
      data.reindex(parent);
      data.save();
      emit("onCreated", [node.id, strip(node, false)]);
      return strip(node, false);
    }),
    move: asyncApi(ctx, async (id, dest) => {
      await data.load();
      const node = need(id);
      const oldParent = parentOf(node);
      const oldIndex = node.index ?? 0;
      const newParent = need(dest?.parentId ?? oldParent.id);
      oldParent.children = (oldParent.children ?? []).filter((c) => c !== node);
      newParent.children ??= [];
      newParent.children.splice(Math.min(dest?.index ?? newParent.children.length, newParent.children.length), 0, node);
      node.parentId = newParent.id;
      data.reindex(oldParent);
      data.reindex(newParent);
      data.save();
      emit("onMoved", [node.id, { parentId: newParent.id, index: node.index, oldParentId: oldParent.id, oldIndex }]);
      return strip(node, false);
    }),
    update: asyncApi(ctx, async (id, changes) => {
      await data.load();
      const node = need(id);
      if (changes?.title !== void 0) node.title = changes.title;
      if (changes?.url !== void 0 && node.url !== void 0) node.url = changes.url;
      data.save();
      emit("onChanged", [node.id, { title: node.title, ...node.url !== void 0 ? { url: node.url } : {} }]);
      return strip(node, false);
    }),
    remove: asyncApi(ctx, async (id) => {
      await data.load();
      const node = need(id);
      if (node.children?.length) throw new ApiError("Can't remove non-empty folder (use recursive to force).");
      const parent = parentOf(node);
      if (!parent || ["0", "1", "2"].includes(node.id)) throw new ApiError("Can't modify the root bookmark folders.");
      parent.children = (parent.children ?? []).filter((c) => c !== node);
      data.reindex(parent);
      data.save();
      emit("onRemoved", [node.id, { parentId: parent.id, index: node.index, node: strip(node, true) }]);
    }),
    removeTree: asyncApi(ctx, async (id) => {
      await data.load();
      const node = need(id);
      const parent = parentOf(node);
      if (!parent || ["0", "1", "2"].includes(node.id)) throw new ApiError("Can't modify the root bookmark folders.");
      parent.children = (parent.children ?? []).filter((c) => c !== node);
      data.reindex(parent);
      data.save();
      emit("onRemoved", [node.id, { parentId: parent.id, index: node.index, node: strip(node, true) }]);
    }),
    onCreated: ctx.events.api("bookmarks.onCreated"),
    onRemoved: ctx.events.api("bookmarks.onRemoved"),
    onChanged: ctx.events.api("bookmarks.onChanged"),
    onMoved: ctx.events.api("bookmarks.onMoved"),
    onChildrenReordered: ctx.events.api("bookmarks.onChildrenReordered"),
    onImportBegan: ctx.events.api("bookmarks.onImportBegan"),
    onImportEnded: ctx.events.api("bookmarks.onImportEnded"),
    MAX_WRITE_OPERATIONS_PER_HOUR: 1e6,
    MAX_SUSTAINED_WRITE_OPERATIONS_PER_MINUTE: 1e6,
    BookmarkTreeNodeUnmodifiable: { MANAGED: "managed" },
    FolderType: { BOOKMARKS_BAR: "bookmarks-bar", OTHER: "other", MOBILE: "mobile", MANAGED: "managed" }
  };
}
function createTopSites(env) {
  const { s, ctx } = env;
  return {
    get: asyncApi(ctx, async () => {
      await s.browserData.load();
      return [...s.browserData.history].sort((a, b) => b.visitCount - a.visitCount).slice(0, 10).map((h) => ({ url: h.url, title: h.title }));
    })
  };
}
function createSessions(env) {
  const { s, ctx } = env;
  return {
    getRecentlyClosed: asyncApi(
      ctx,
      (filter) => s.browserData.closedTabs.slice(0, filter?.maxResults ?? 25).map((t) => ({
        lastModified: Math.floor(t.lastModified / 1e3),
        tab: { sessionId: t.sessionId, url: t.url, title: t.title, index: 0, windowId: 1, active: false, pinned: false, highlighted: false, incognito: false, selected: false, discarded: false, autoDiscardable: true, groupId: -1 }
      }))
    ),
    getDevices: asyncApi(ctx, () => []),
    restore: asyncApi(ctx, async (sessionId) => {
      const list = s.browserData.closedTabs;
      const idx = sessionId ? list.findIndex((t) => t.sessionId === sessionId) : 0;
      if (idx < 0 || !list[idx]) throw new ApiError(`Invalid session id: "${sessionId}".`);
      const [entry] = list.splice(idx, 1);
      const id = await s.openTab(entry.url, { active: true });
      return { lastModified: Math.floor(Date.now() / 1e3), tab: buildTab(s, id) ?? void 0 };
    }),
    setTabValue: asyncApi(ctx, (tabId, key, value) => {
      env.ext.settings.set(`session.tab.${tabId}.${key}`, value);
    }),
    getTabValue: asyncApi(ctx, (tabId, key) => env.ext.settings.get(`session.tab.${tabId}.${key}`)),
    removeTabValue: asyncApi(ctx, (tabId, key) => {
      env.ext.settings.delete(`session.tab.${tabId}.${key}`);
    }),
    setWindowValue: asyncApi(ctx, () => void 0),
    getWindowValue: asyncApi(ctx, () => void 0),
    removeWindowValue: asyncApi(ctx, () => void 0),
    onChanged: ctx.events.api("sessions.onChanged"),
    MAX_SESSION_RESULTS: 25
  };
}
function createSearch(env) {
  const { s, ctx } = env;
  return {
    query: asyncApi(ctx, (info) => {
      const disposition = info?.disposition ?? (info?.tabId !== void 0 ? "CURRENT_TAB" : "NEW_TAB");
      const tabId = info?.tabId ?? (disposition === "CURRENT_TAB" ? s.host.getActiveTabId?.() ?? null : null);
      if (s.host.search) s.host.search(String(info?.text ?? ""), tabId, disposition);
      else {
        const url = `https://www.google.com/search?q=${encodeURIComponent(String(info?.text ?? ""))}`;
        if (tabId !== null && disposition === "CURRENT_TAB") s.navigate(tabId, url);
        else void s.openTab(url, { active: true });
      }
    }),
    Disposition: { CURRENT_TAB: "CURRENT_TAB", NEW_TAB: "NEW_TAB", NEW_WINDOW: "NEW_WINDOW" }
  };
}
function createSidePanel(env) {
  const { s, ctx, ext } = env;
  const sp = ext.sidePanel;
  return {
    setOptions: asyncApi(ctx, (options) => {
      if (options?.tabId !== void 0) {
        sp.tabOptions.set(options.tabId, { ...sp.tabOptions.get(options.tabId) ?? {}, ...options.path !== void 0 ? { path: options.path } : {}, ...options.enabled !== void 0 ? { enabled: options.enabled } : {} });
      } else {
        if (options?.path !== void 0) sp.path = options.path;
        if (options?.enabled !== void 0) sp.enabled = options.enabled;
      }
      s.registry.notifyChange();
    }),
    getOptions: asyncApi(ctx, (options) => {
      const tab = options?.tabId !== void 0 ? sp.tabOptions.get(options.tabId) : void 0;
      return { enabled: tab?.enabled ?? sp.enabled, ...tab?.path ?? sp.path ? { path: tab?.path ?? sp.path } : {} };
    }),
    setPanelBehavior: asyncApi(ctx, (behavior) => {
      if (behavior?.openPanelOnActionClick !== void 0) sp.openOnActionClick = behavior.openPanelOnActionClick;
    }),
    getPanelBehavior: asyncApi(ctx, () => ({ openPanelOnActionClick: sp.openOnActionClick })),
    open: asyncApi(ctx, (options) => {
      const tabId = options?.tabId ?? ctx.tabId ?? s.host.getActiveTabId?.() ?? null;
      const tabOpts = tabId !== null ? sp.tabOptions.get(tabId) : void 0;
      const path = tabOpts?.path ?? sp.path;
      if (!path || (tabOpts?.enabled ?? sp.enabled) === false) throw new ApiError("No active side panel for tabId.");
      if (!s.host.openSidePanel) throw new ApiError("Side panels are not supported by this browser.");
      s.host.openSidePanel(ext.id, path, tabId);
      s.registry.dispatch(ext.id, "sidePanel.onOpened", [{ path, windowId: 1, ...tabId !== null ? { tabId } : {} }]);
    }),
    close: asyncApi(ctx, () => void 0),
    getLayout: asyncApi(ctx, () => ({ side: "right" })),
    onOpened: ctx.events.api("sidePanel.onOpened"),
    onClosed: ctx.events.api("sidePanel.onClosed"),
    Side: { LEFT: "left", RIGHT: "right" }
  };
}
function createOffscreen(env) {
  const { s, ctx, ext } = env;
  return {
    createDocument: asyncApi(ctx, async (params) => {
      if (ext.offscreen) throw new ApiError("Only a single offscreen document may be created.");
      if (!params?.url) throw new ApiError("Offscreen document URL is required.");
      const parsed = parseExtensionUrl(resolveCreateUrl(env, params.url));
      if (!parsed || parsed.extId !== ext.id) throw new ApiError("Offscreen documents must be extension URLs.");
      await s.createOffscreen(ext, parsed.path + parsed.search, params.reasons ?? []);
    }),
    closeDocument: asyncApi(ctx, () => {
      if (!ext.offscreen) throw new ApiError("No current offscreen document.");
      s.closeOffscreen(ext);
    }),
    hasDocument: asyncApi(ctx, () => !!ext.offscreen),
    Reason: Object.fromEntries(
      ["TESTING", "AUDIO_PLAYBACK", "IFRAME_SCRIPTING", "DOM_SCRAPING", "BLOBS", "DOM_PARSER", "USER_MEDIA", "DISPLAY_MEDIA", "WEB_RTC", "CLIPBOARD", "LOCAL_STORAGE", "WORKERS", "BATTERY_STATUS", "MATCH_MEDIA", "GEOLOCATION"].map((r) => [r, r])
    )
  };
}
function createTabGroups(env) {
  const { ctx } = env;
  return {
    get: asyncApi(ctx, (id) => {
      throw new ApiError(`No group with id: ${id}.`);
    }),
    query: asyncApi(ctx, () => []),
    update: asyncApi(ctx, (id) => {
      throw new ApiError(`No group with id: ${id}.`);
    }),
    move: asyncApi(ctx, (id) => {
      throw new ApiError(`No group with id: ${id}.`);
    }),
    onCreated: ctx.events.api("tabGroups.onCreated"),
    onUpdated: ctx.events.api("tabGroups.onUpdated"),
    onMoved: ctx.events.api("tabGroups.onMoved"),
    onRemoved: ctx.events.api("tabGroups.onRemoved"),
    TAB_GROUP_ID_NONE: -1,
    Color: Object.fromEntries(["grey", "blue", "red", "yellow", "green", "pink", "purple", "cyan", "orange"].map((c) => [c.toUpperCase(), c]))
  };
}
function createDeclarativeContent(env) {
  const { ctx } = env;
  const ctor = (instanceType) => function(options) {
    Object.assign(this, options ?? {});
    this.instanceType = `declarativeContent.${instanceType}`;
  };
  return {
    onPageChanged: ctx.events.api("declarativeContent.onPageChanged"),
    PageStateMatcher: ctor("PageStateMatcher"),
    ShowAction: ctor("ShowAction"),
    ShowPageAction: ctor("ShowPageAction"),
    SetIcon: ctor("SetIcon"),
    RequestContentScript: ctor("RequestContentScript"),
    PageStateMatcherInstanceType: { DECLARATIVE_CONTENT_PAGE_STATE_MATCHER: "declarativeContent.PageStateMatcher" },
    ShowActionInstanceType: { DECLARATIVE_CONTENT_SHOW_ACTION: "declarativeContent.ShowAction" },
    ShowPageActionInstanceType: { DECLARATIVE_CONTENT_SHOW_PAGE_ACTION: "declarativeContent.ShowPageAction" },
    SetIconInstanceType: { DECLARATIVE_CONTENT_SET_ICON: "declarativeContent.SetIcon" },
    RequestContentScriptInstanceType: { DECLARATIVE_CONTENT_REQUEST_CONTENT_SCRIPT: "declarativeContent.RequestContentScript" }
  };
}
function createDom(env) {
  void env;
  return {
    openOrClosedShadowRoot: (element) => {
      if (!element || typeof element !== "object") return null;
      return element.shadowRoot ?? closedShadowRoot(element) ?? null;
    }
  };
}
function createBrowsingData(env) {
  const { s, ctx } = env;
  const clearCookies = async () => {
    const controller = s.controller;
    if (!controller) return;
    controller.cookieJar.clear();
    await controller.persistCookies();
    await controller.propagateCookieSync([], { clear: true }).catch(() => {
    });
  };
  const clearHistory = async () => {
    await s.browserData.load();
    s.browserData.history = [];
    s.browserData.save();
  };
  const remove = async (_options, types) => {
    if (types?.cookies) await clearCookies();
    if (types?.history) await clearHistory();
  };
  const single = (fn) => asyncApi(ctx, fn);
  return {
    remove: asyncApi(ctx, remove),
    removeCookies: single(clearCookies),
    removeHistory: single(clearHistory),
    removeAppcache: single(async () => {
    }),
    removeCache: single(async () => {
    }),
    removeCacheStorage: single(async () => {
    }),
    removeDownloads: single(async () => {
    }),
    removeFileSystems: single(async () => {
    }),
    removeFormData: single(async () => {
    }),
    removeIndexedDB: single(async () => {
    }),
    removeLocalStorage: single(async () => {
    }),
    removePasswords: single(async () => {
    }),
    removeServiceWorkers: single(async () => {
    }),
    removeWebSQL: single(async () => {
    }),
    settings: asyncApi(ctx, () => ({ options: { since: 0 }, dataToRemove: {}, dataRemovalPermitted: { cookies: true, history: true } }))
  };
}
function createDownloads(env) {
  const { s, ctx, ext } = env;
  return {
    download: asyncApi(
      ctx,
      (options) => s.download(ext, options)
    ),
    search: asyncApi(ctx, (query = {}) => s.downloads.filter((d) => query?.id === void 0 || d.id === query.id)),
    pause: asyncApi(ctx, () => void 0),
    resume: asyncApi(ctx, () => void 0),
    cancel: asyncApi(ctx, () => void 0),
    erase: asyncApi(ctx, (query = {}) => {
      const removed = s.downloads.filter((d) => query?.id === void 0 || d.id === query.id).map((d) => d.id);
      s.downloads = s.downloads.filter((d) => !removed.includes(d.id));
      return removed;
    }),
    removeFile: asyncApi(ctx, () => void 0),
    open: asyncApi(ctx, () => void 0),
    show: () => true,
    showDefaultFolder: () => {
    },
    getFileIcon: asyncApi(ctx, () => ""),
    acceptDanger: asyncApi(ctx, () => void 0),
    setShelfEnabled: () => {
    },
    setUiOptions: asyncApi(ctx, () => void 0),
    onCreated: ctx.events.api("downloads.onCreated"),
    onChanged: ctx.events.api("downloads.onChanged"),
    onErased: ctx.events.api("downloads.onErased"),
    onDeterminingFilename: ctx.events.api("downloads.onDeterminingFilename"),
    State: { IN_PROGRESS: "in_progress", INTERRUPTED: "interrupted", COMPLETE: "complete" },
    FilenameConflictAction: { UNIQUIFY: "uniquify", OVERWRITE: "overwrite", PROMPT: "prompt" },
    DangerType: { FILE: "file", URL: "url", CONTENT: "content", UNCOMMON: "uncommon", HOST: "host", UNWANTED: "unwanted", SAFE: "safe", ACCEPTED: "accepted" }
  };
}
function createReadingList(env) {
  const { s, ctx } = env;
  const list = s.settings.get("readingList")?.value ?? [];
  s.settings.set("readingList", { extId: "", value: list });
  return {
    addEntry: asyncApi(ctx, (entry) => {
      if (list.some((e) => e.url === entry.url)) throw new ApiError("Duplicate URL.");
      const now = Date.now();
      list.push({ ...entry, creationTime: now, lastUpdateTime: now });
    }),
    query: asyncApi(
      ctx,
      (info = {}) => list.filter((e) => (info.url === void 0 || e.url === info.url) && (info.title === void 0 || e.title === info.title) && (info.hasBeenRead === void 0 || e.hasBeenRead === info.hasBeenRead))
    ),
    removeEntry: asyncApi(ctx, (info) => {
      const i = list.findIndex((e) => e.url === info.url);
      if (i < 0) throw new ApiError("URL not found.");
      list.splice(i, 1);
    }),
    updateEntry: asyncApi(ctx, (info) => {
      const e = list.find((x) => x.url === info.url);
      if (!e) throw new ApiError("URL not found.");
      Object.assign(e, info, { lastUpdateTime: Date.now() });
    }),
    onEntryAdded: ctx.events.api("readingList.onEntryAdded"),
    onEntryRemoved: ctx.events.api("readingList.onEntryRemoved"),
    onEntryUpdated: ctx.events.api("readingList.onEntryUpdated")
  };
}
function createUnsupported(env, name, methods, events = []) {
  const { ctx } = env;
  const ns = {};
  for (const m of methods) {
    ns[m] = asyncApi(ctx, () => {
      throw new ApiError(`chrome.${name}.${m} is not supported in this browser.`);
    });
  }
  for (const e of events) ns[e] = ctx.events.api(`${name}.${e}`);
  return ns;
}
function createInstanceId(env) {
  const { ctx, ext } = env;
  const id = () => {
    let v = ext.settings.get("instanceID");
    if (!v) {
      v = Array.from(crypto.getRandomValues(new Uint8Array(11)), (b) => b.toString(36)).join("").slice(0, 11);
      ext.settings.set("instanceID", v);
    }
    return v;
  };
  return {
    getID: asyncApi(ctx, id),
    getCreationTime: asyncApi(ctx, () => ext.installedAt / 1e3),
    getToken: asyncApi(ctx, () => {
      throw new ApiError("Asynchronous operation is pending.");
    }),
    deleteToken: asyncApi(ctx, () => void 0),
    deleteID: asyncApi(ctx, () => {
      ext.settings.delete("instanceID");
    }),
    onTokenRefresh: ctx.events.api("instanceID.onTokenRefresh")
  };
}

// src/api/notifications.ts
var counter = 0;
async function resolveImage(ext, url, fromPath) {
  if (!url) return void 0;
  if (/^(data|blob|https?):/i.test(url) && !parseExtensionUrl(url)) return url;
  const parsed = parseExtensionUrl(url);
  const path = parsed && parsed.extId === ext.id ? parsed.path : resolvePackagePath(url, fromPath);
  return await ext.files.dataUrl(path) ?? void 0;
}
function show(s, ext, id, options) {
  const callbacks = {
    click: () => s.registry.dispatch(ext.id, "notifications.onClicked", [id]),
    close: (byUser) => {
      ext.notifications.delete(id);
      s.registry.dispatch(ext.id, "notifications.onClosed", [id, byUser]);
    },
    buttonClick: (index) => s.registry.dispatch(ext.id, "notifications.onButtonClicked", [id, index])
  };
  if (s.host.createNotification) {
    s.host.createNotification(ext.id, id, options, callbacks);
    return;
  }
  if (typeof Notification !== "undefined" && Notification.permission === "granted") {
    try {
      const n = new Notification(options.title ?? ext.manifest.name, {
        body: [options.message, options.contextMessage].filter(Boolean).join("\n"),
        icon: options.iconUrl,
        tag: `${ext.id}:${id}`,
        requireInteraction: options.requireInteraction,
        silent: options.silent
      });
      n.onclick = () => callbacks.click();
      n.onclose = () => callbacks.close(true);
      return;
    } catch {
    }
  }
  s.host.showNotification?.(options.title ?? ext.manifest.name, options.message ?? "");
}
function createNotifications(env) {
  const { s, ctx, ext } = env;
  const fromPath = ctx.kind === "background" ? "" : parseExtensionUrl(ctx.url)?.path ?? "";
  return {
    create: asyncApi(ctx, async (idOrOptions, maybeOptions) => {
      let id = typeof idOrOptions === "string" ? idOrOptions : "";
      const raw = (typeof idOrOptions === "string" || idOrOptions === void 0 ? maybeOptions : idOrOptions) ?? {};
      if (!raw.type || !raw.iconUrl || raw.title === void 0 || raw.message === void 0) {
        throw new ApiError("Some of the required properties are missing: type, iconUrl, title and message.");
      }
      if (!id) id = `${Date.now()}-${++counter}`;
      const options = {
        ...raw,
        iconUrl: await resolveImage(ext, raw.iconUrl, fromPath),
        imageUrl: await resolveImage(ext, raw.imageUrl, fromPath),
        buttons: raw.buttons ? await Promise.all(raw.buttons.map(async (b) => ({ ...b, iconUrl: await resolveImage(ext, b.iconUrl, fromPath) }))) : void 0
      };
      if (ext.notifications.has(id)) s.host.clearNotification?.(ext.id, id);
      ext.notifications.set(id, { id, options });
      show(s, ext, id, options);
      return id;
    }),
    update: asyncApi(ctx, async (id, options) => {
      const existing = ext.notifications.get(id);
      if (!existing) return false;
      const merged = { ...existing.options, ...options };
      if (options.iconUrl) merged.iconUrl = await resolveImage(ext, options.iconUrl, fromPath);
      existing.options = merged;
      show(s, ext, id, merged);
      return true;
    }),
    clear: asyncApi(ctx, (id) => {
      if (!ext.notifications.delete(id)) return false;
      s.host.clearNotification?.(ext.id, id);
      s.registry.dispatch(ext.id, "notifications.onClosed", [id, false]);
      return true;
    }),
    getAll: asyncApi(ctx, () => Object.fromEntries([...ext.notifications.keys()].map((k) => [k, true]))),
    getPermissionLevel: asyncApi(ctx, () => "granted"),
    onClicked: ctx.events.api("notifications.onClicked"),
    onClosed: ctx.events.api("notifications.onClosed"),
    onButtonClicked: ctx.events.api("notifications.onButtonClicked"),
    onPermissionLevelChanged: ctx.events.api("notifications.onPermissionLevelChanged"),
    onShowSettings: ctx.events.api("notifications.onShowSettings"),
    TemplateType: { BASIC: "basic", IMAGE: "image", LIST: "list", PROGRESS: "progress" },
    PermissionLevel: { GRANTED: "granted", DENIED: "denied" }
  };
}

// src/api/scripting.ts
function validateTarget(target) {
  if (!target || typeof target.tabId !== "number") throw new TypeError("Error in invocation of scripting: target.tabId is required.");
  if (target.allFrames && (target.frameIds || target.documentIds)) throw new ApiError("Cannot specify both 'allFrames' and 'frameIds' or 'documentIds'.");
  return target;
}
function toRegistration(extId, input, source, existing) {
  const js = (input.js ?? existing?.js ?? []).map((entry) => {
    if (typeof entry === "string") return { file: entry.replace(/^\/+/, "") };
    if ("file" in entry && typeof entry.file === "string") return { file: entry.file.replace(/^\/+/, "") };
    if ("code" in entry && typeof entry.code === "string") return { code: entry.code };
    throw new ApiError("Each script source must specify exactly one of 'file' or 'code'.");
  });
  const matches = input.matches ?? existing?.matches ?? [];
  for (const m of matches) if (!isValidMatchPattern(m)) throw new ApiError(`Script with ID '${input.id}' has invalid value for matches: ${m}`);
  return {
    extId,
    id: input.id,
    source,
    matches,
    excludeMatches: input.excludeMatches ?? existing?.excludeMatches ?? [],
    includeGlobs: input.includeGlobs ?? existing?.includeGlobs ?? [],
    excludeGlobs: input.excludeGlobs ?? existing?.excludeGlobs ?? [],
    js,
    css: (input.css ?? existing?.css ?? []).map((c) => c.replace(/^\/+/, "")),
    runAt: input.runAt ?? existing?.runAt ?? "document_idle",
    allFrames: input.allFrames ?? existing?.allFrames ?? false,
    matchAboutBlank: input.matchOriginAsFallback ?? existing?.matchAboutBlank ?? false,
    world: input.world ?? existing?.world ?? (source === "userScripts" ? "USER_SCRIPT" : "ISOLATED"),
    worldId: input.worldId ?? existing?.worldId,
    persistAcrossSessions: input.persistAcrossSessions ?? existing?.persistAcrossSessions ?? true
  };
}
function describe(cs, source) {
  if (source === "userScripts") {
    return {
      id: cs.id,
      matches: cs.matches,
      excludeMatches: cs.excludeMatches,
      includeGlobs: cs.includeGlobs,
      excludeGlobs: cs.excludeGlobs,
      js: cs.js,
      runAt: cs.runAt,
      allFrames: cs.allFrames,
      world: cs.world,
      ...cs.worldId ? { worldId: cs.worldId } : {}
    };
  }
  return {
    id: cs.id,
    matches: cs.matches,
    excludeMatches: cs.excludeMatches,
    js: cs.js.map((j) => "file" in j ? j.file : ""),
    css: cs.css,
    runAt: cs.runAt,
    allFrames: cs.allFrames,
    matchOriginAsFallback: cs.matchAboutBlank,
    world: cs.world,
    persistAcrossSessions: cs.persistAcrossSessions ?? true
  };
}
function registrationApi(env, source) {
  const { s, ctx, ext } = env;
  const mine = () => s.registry.contentScripts.filter((cs) => cs.extId === ext.id && cs.source === source);
  const register = async (scripts) => {
    const ids = new Set(mine().map((cs) => cs.id));
    const seen = /* @__PURE__ */ new Set();
    const regs = (scripts ?? []).map((input) => {
      if (!input?.id) throw new ApiError("Script ID must not be empty.");
      if (input.id.startsWith("_")) throw new ApiError(`Script's ID '${input.id}' must not start with '_'`);
      if (ids.has(input.id) || seen.has(input.id)) throw new ApiError(`Duplicate script ID '${input.id}'`);
      seen.add(input.id);
      if (!input.matches?.length) throw new ApiError(`Script with ID '${input.id}' must specify 'matches'.`);
      const reg = toRegistration(ext.id, input, source);
      if (!reg.js.length && !reg.css.length) throw new ApiError(`Script with ID '${input.id}' must specify at least one js or css file.`);
      return reg;
    });
    await s.addContentScripts(ext, regs);
  };
  const update = async (scripts) => {
    const current = mine();
    const regs = (scripts ?? []).map((input) => {
      const existing = current.find((cs) => cs.id === input.id);
      if (!existing) throw new ApiError(`Script with ID '${input.id}' does not exist.`);
      return toRegistration(ext.id, input, source, existing);
    });
    await s.removeContentScripts(ext, source, regs.map((r) => r.id));
    await s.addContentScripts(ext, regs);
  };
  const unregister = async (filter) => {
    if (filter?.ids) {
      const known = new Set(mine().map((cs) => cs.id));
      for (const id of filter.ids) if (!known.has(id)) throw new ApiError(`Nonexistent script ID '${id}'`);
    }
    await s.removeContentScripts(ext, source, filter?.ids ?? null);
  };
  const get = (filter) => mine().filter((cs) => !filter?.ids || filter.ids.includes(cs.id)).map((cs) => describe(cs, source));
  return {
    register: asyncApi(ctx, register),
    update: asyncApi(ctx, update),
    unregister: asyncApi(ctx, unregister),
    get: asyncApi(ctx, get)
  };
}
function createScripting(env) {
  const { s, ctx, ext } = env;
  const reg = registrationApi(env, "scripting");
  return {
    executeScript: asyncApi(
      ctx,
      async (injection) => {
        const target = validateTarget(injection?.target);
        const func = injection.func ?? injection.function;
        if (!!func === !!injection.files?.length) throw new ApiError("Exactly one of 'func' and 'files' must be specified");
        if (injection.files) {
          for (const f of injection.files) {
            if (await ext.files.readText(f) === null) throw new ApiError(`Could not load file: '${f}'.`);
          }
        }
        return s.executeScript(ext, target, {
          func: func ? String(func) : void 0,
          args: injection.args,
          files: injection.files?.map((f) => f.replace(/^\/+/, "")),
          world: injection.world ?? "ISOLATED",
          injectImmediately: injection.injectImmediately
        });
      }
    ),
    insertCSS: asyncApi(ctx, async (injection) => {
      const target = validateTarget(injection?.target);
      if (!!injection.css === !!injection.files?.length) throw new ApiError("Exactly one of 'css' and 'files' must be specified.");
      if (injection.css !== void 0) return s.insertCss(ext, target, injection.css, `code:${injection.css}`);
      for (const f of injection.files) {
        const css = await ext.files.readText(f);
        if (css === null) throw new ApiError(`Could not load file: '${f}'.`);
        await s.insertCss(ext, target, css, `file:${f.replace(/^\/+/, "")}`);
      }
    }),
    removeCSS: asyncApi(ctx, async (injection) => {
      const target = validateTarget(injection?.target);
      if (injection.css !== void 0) return s.removeCss(ext, target, `code:${injection.css}`);
      for (const f of injection.files ?? []) await s.removeCss(ext, target, `file:${f.replace(/^\/+/, "")}`);
    }),
    registerContentScripts: reg.register,
    updateContentScripts: reg.update,
    unregisterContentScripts: reg.unregister,
    getRegisteredContentScripts: reg.get,
    ExecutionWorld: { ISOLATED: "ISOLATED", MAIN: "MAIN" },
    StyleOrigin: { AUTHOR: "AUTHOR", USER: "USER" }
  };
}
function createUserScripts(env) {
  const { s, ctx, ext } = env;
  const reg = registrationApi(env, "userScripts");
  return {
    register: reg.register,
    update: reg.update,
    unregister: reg.unregister,
    getScripts: reg.get,
    configureWorld: asyncApi(ctx, (config) => {
      ext.userScriptWorlds.set(config?.worldId ?? "", { csp: config?.csp, messaging: config?.messaging });
    }),
    getWorldConfigurations: asyncApi(ctx, () => [...ext.userScriptWorlds].map(([worldId, c]) => ({ ...c, ...worldId ? { worldId } : {} }))),
    resetWorldConfiguration: asyncApi(ctx, (worldId) => {
      ext.userScriptWorlds.delete(worldId ?? "");
    }),
    execute: asyncApi(
      ctx,
      async (injection) => {
        const target = validateTarget(injection?.target);
        const results = [];
        for (const source of injection.js ?? []) {
          results.push(
            await s.executeScript(ext, target, {
              code: source.code,
              files: source.file ? [source.file] : void 0,
              world: injection.world ?? "USER_SCRIPT",
              injectImmediately: injection.injectImmediately
            })
          );
        }
        return results[results.length - 1] ?? [];
      }
    ),
    ExecutionWorld: { MAIN: "MAIN", USER_SCRIPT: "USER_SCRIPT" }
  };
}

// src/api/storage.ts
function broadcastStorageChange(registry, ext, area, changes) {
  if (!Object.keys(changes).length) return;
  for (const ctx of registry.contextsOf(ext.id)) {
    if (area === "session" && ctx.kind === "content" && ext.settings.get("session.accessLevel") !== "TRUSTED_AND_UNTRUSTED_CONTEXTS") continue;
    ctx.events.peek("storage.onChanged")?.dispatchFiltered(() => true, () => [toRealm(ctx, changes), area]);
    ctx.events.peek(`storage.${area}.onChanged`)?.dispatchFiltered(() => true, () => [toRealm(ctx, changes)]);
  }
}
function createStorage(env, content) {
  const { s, ctx, ext } = env;
  const area = (name) => {
    const backend = ext.storage[name];
    const readonly = name === "managed";
    const guardSession = () => {
      if (name === "session" && content && ext.settings.get("session.accessLevel") !== "TRUSTED_AND_UNTRUSTED_CONTEXTS") {
        throw new ApiError("Access to storage is not allowed from this context.");
      }
    };
    const write = async (op) => {
      if (readonly) throw new ApiError("This is a read-only store.");
      guardSession();
      const changes = await op();
      broadcastStorageChange(s.registry, ext, name, changes);
    };
    const ns = {
      get: asyncApi(ctx, (keys) => {
        guardSession();
        return backend.get(keys);
      }),
      getKeys: asyncApi(ctx, () => {
        guardSession();
        return backend.getKeys();
      }),
      set: asyncApi(ctx, (items) => write(() => backend.set(items))),
      remove: asyncApi(ctx, (keys) => write(() => backend.remove(keys))),
      clear: asyncApi(ctx, () => write(() => backend.clear())),
      getBytesInUse: asyncApi(ctx, (keys) => backend.bytesInUse(keys)),
      onChanged: ctx.events.api(`storage.${name}.onChanged`),
      ...QUOTAS[name]
    };
    if (name === "session") {
      ns.setAccessLevel = asyncApi(ctx, (opts) => {
        if (content) throw new ApiError("Access to storage is not allowed from this context.");
        ext.settings.set("session.accessLevel", opts?.accessLevel ?? "TRUSTED_CONTEXTS");
      });
    } else if (!readonly) {
      ns.setAccessLevel = asyncApi(ctx, () => {
        throw new ApiError("This StorageArea does not support setAccessLevel.");
      });
    }
    return ns;
  };
  return {
    local: area("local"),
    sync: area("sync"),
    session: area("session"),
    managed: area("managed"),
    onChanged: ctx.events.api("storage.onChanged"),
    AccessLevel: { TRUSTED_AND_UNTRUSTED_CONTEXTS: "TRUSTED_AND_UNTRUSTED_CONTEXTS", TRUSTED_CONTEXTS: "TRUSTED_CONTEXTS" }
  };
}

// src/api/webRequest.ts
var STAGES = [
  "onBeforeRequest",
  "onBeforeSendHeaders",
  "onSendHeaders",
  "onHeadersReceived",
  "onAuthRequired",
  "onResponseStarted",
  "onBeforeRedirect",
  "onCompleted",
  "onErrorOccurred"
];
function validateFilter(extra) {
  const filter = extra[0];
  if (!filter || !Array.isArray(filter.urls)) {
    throw new TypeError("Error in invocation of webRequest.addListener: filter must contain 'urls'.");
  }
}
function filterMatches(filter, details) {
  if (!filter) return false;
  if (filter.urls && !filter.urls.some((p) => matchPattern(p, details.url))) return false;
  if (filter.types && !filter.types.includes(details.type)) return false;
  if (filter.tabId !== void 0 && filter.tabId !== details.tabId) return false;
  return true;
}
function hasWebRequestListeners(s) {
  for (const ctx of s.registry.contexts) {
    for (const stage of STAGES) if (ctx.events.peek(`webRequest.${stage}`)?.hasListeners()) return true;
  }
  return false;
}
function dispatchWebRequest(s, stage, details) {
  const outcome = { cancel: false };
  const contexts = [];
  for (const ext of [...s.registry.list()].sort((a, b) => a.installedAt - b.installedAt)) {
    if (!ext.enabled || !ext.grantedPermissions.has("webRequest")) continue;
    if (!hostAllowed(ext, details.url)) continue;
    for (const ctx of s.registry.extensionContexts(ext.id)) contexts.push(ctx);
  }
  for (const ctx of contexts) {
    const ev = ctx.events.peek(`webRequest.${stage}`);
    if (!ev?.hasListeners()) continue;
    for (const entry of [...ev.entries]) {
      const filter = entry.extra[0];
      if (!filterMatches(filter, details)) continue;
      const spec = entry.extra[1] ?? [];
      const shaped = { ...details };
      if (!spec.includes("requestHeaders")) delete shaped.requestHeaders;
      if (!spec.includes("responseHeaders")) delete shaped.responseHeaders;
      if (!spec.includes("requestBody")) delete shaped.requestBody;
      if (spec.includes("blocking")) {
        const result = ev.invoke(entry, [toRealm(ctx, shaped)]);
        if (result && typeof result === "object") {
          if (result.cancel) outcome.cancel = true;
          if (result.redirectUrl && !outcome.redirectUrl) outcome.redirectUrl = String(result.redirectUrl);
          if (Array.isArray(result.requestHeaders)) outcome.requestHeaders = result.requestHeaders.map((h) => ({ name: String(h.name), value: h.value === void 0 ? void 0 : String(h.value) }));
          if (Array.isArray(result.responseHeaders)) outcome.responseHeaders = result.responseHeaders.map((h) => ({ name: String(h.name), value: h.value === void 0 ? void 0 : String(h.value) }));
        }
      } else {
        const snapshot = toRealm(ctx, shaped);
        queueMicrotask(() => ev.invoke(entry, [snapshot]));
      }
    }
  }
  return outcome;
}
function createWebRequest(env) {
  const { ctx } = env;
  const ns = {
    handlerBehaviorChanged: asyncApi(ctx, () => void 0),
    MAX_HANDLER_BEHAVIOR_CHANGED_CALLS_PER_10_MINUTES: 20,
    ResourceType: Object.fromEntries(
      ["main_frame", "sub_frame", "stylesheet", "script", "image", "font", "object", "xmlhttprequest", "ping", "csp_report", "media", "websocket", "webbundle", "other"].map((t) => [t.toUpperCase(), t])
    ),
    OnBeforeRequestOptions: { BLOCKING: "blocking", REQUEST_BODY: "requestBody", EXTRA_HEADERS: "extraHeaders" },
    OnBeforeSendHeadersOptions: { REQUEST_HEADERS: "requestHeaders", BLOCKING: "blocking", EXTRA_HEADERS: "extraHeaders" },
    OnSendHeadersOptions: { REQUEST_HEADERS: "requestHeaders", EXTRA_HEADERS: "extraHeaders" },
    OnHeadersReceivedOptions: { BLOCKING: "blocking", RESPONSE_HEADERS: "responseHeaders", EXTRA_HEADERS: "extraHeaders" },
    OnResponseStartedOptions: { RESPONSE_HEADERS: "responseHeaders", EXTRA_HEADERS: "extraHeaders" },
    OnCompletedOptions: { RESPONSE_HEADERS: "responseHeaders", EXTRA_HEADERS: "extraHeaders" },
    OnErrorOccurredOptions: { EXTRA_HEADERS: "extraHeaders" }
  };
  for (const stage of STAGES) ns[stage] = ctx.events.api(`webRequest.${stage}`, validateFilter);
  return ns;
}

// src/api/index.ts
var PERMISSION_NAMESPACES = [
  ["storage", "storage", (env) => createStorage(env, false)],
  ["alarms", "alarms", createAlarms],
  ["contextMenus", "contextMenus", createContextMenus],
  ["notifications", "notifications", createNotifications],
  ["cookies", "cookies", createCookies],
  ["webRequest", "webRequest", createWebRequest],
  ["webNavigation", "webNavigation", createWebNavigation],
  ["declarativeNetRequest", ["declarativeNetRequest", "declarativeNetRequestWithHostAccess", "declarativeNetRequestFeedback"], createDeclarativeNetRequest],
  ["declarativeContent", "declarativeContent", createDeclarativeContent],
  ["userScripts", "userScripts", createUserScripts],
  ["history", "history", createHistory],
  ["bookmarks", "bookmarks", createBookmarks],
  ["topSites", "topSites", createTopSites],
  ["sessions", "sessions", createSessions],
  ["downloads", "downloads", createDownloads],
  ["identity", "identity", createIdentity],
  ["idle", "idle", createIdle],
  ["tts", "tts", createTts],
  ["fontSettings", "fontSettings", createFontSettings],
  ["privacy", "privacy", createPrivacy],
  ["proxy", "proxy", createProxy],
  ["contentSettings", "contentSettings", createContentSettings],
  ["search", "search", createSearch],
  ["sidePanel", "sidePanel", createSidePanel],
  ["offscreen", "offscreen", createOffscreen],
  ["tabGroups", "tabGroups", createTabGroups],
  ["browsingData", "browsingData", createBrowsingData],
  ["readingList", "readingList", createReadingList],
  ["power", "power", () => createPower()],
  ["management", "management", createManagement],
  ["instanceID", ["gcm", "instanceID"], createInstanceId],
  ["gcm", "gcm", (env) => createUnsupported(env, "gcm", ["register", "unregister", "send"], ["onMessage", "onMessagesDeleted", "onSendError"])],
  ["debugger", "debugger", (env) => createUnsupported(env, "debugger", ["attach", "detach", "sendCommand", "getTargets"], ["onEvent", "onDetach"])],
  ["pageCapture", "pageCapture", (env) => createUnsupported(env, "pageCapture", ["saveAsMHTML"])],
  ["desktopCapture", "desktopCapture", (env) => ({ ...createUnsupported(env, "desktopCapture", ["chooseDesktopMedia"]), cancelChooseDesktopMedia: () => {
  } })],
  ["tabCapture", "tabCapture", (env) => createUnsupported(env, "tabCapture", ["capture", "getCapturedTabs", "getMediaStreamId"], ["onStatusChanged"])],
  ["ttsEngine", "ttsEngine", (env) => createUnsupported(env, "ttsEngine", ["updateVoices", "updateLanguage", "sendTtsEvent", "sendTtsAudio"], ["onSpeak", "onStop", "onPause", "onResume"])]
];
function has(ctx, permission) {
  const list = Array.isArray(permission) ? permission : [permission];
  return list.some((p) => ctx.ext.grantedPermissions.has(p));
}
function nativeChromeExtras(win) {
  const out = {};
  try {
    const native = win.chrome;
    if (native && typeof native === "object") {
      for (const key of ["app", "csi", "loadTimes"]) if (key in native) out[key] = native[key];
    }
  } catch {
  }
  return out;
}
function buildNamespaces(s, ctx) {
  const env = { s, ctx, ext: ctx.ext };
  const manifest = ctx.ext.manifest;
  const mv = Number(manifest.manifest_version) || 2;
  if (ctx.kind === "content") {
    if (ctx.world === "USER_SCRIPT") return { runtime: createUserScriptRuntime(env) };
    const runtime2 = createRuntime(env, true);
    const api2 = {
      runtime: runtime2,
      i18n: createI18n(env),
      extension: createExtensionNamespace(env, runtime2, true),
      dom: createDom(env)
    };
    if (has(ctx, "storage")) api2.storage = createStorage(env, true);
    return api2;
  }
  const runtime = createRuntime(env, false);
  const api = {
    ...nativeChromeExtras(ctx.window),
    runtime,
    extension: createExtensionNamespace(env, runtime, false),
    i18n: createI18n(env),
    tabs: createTabs(env),
    windows: createWindows(env),
    permissions: createPermissions(env),
    management: createManagementSelf(env),
    commands: createCommands(env),
    dom: createDom(env)
  };
  if (mv >= 3 && manifest.action) api.action = createAction(env, "action");
  if (mv < 3 && manifest.browser_action) api.browserAction = createAction(env, "browserAction");
  if (mv < 3 && manifest.page_action) api.pageAction = createAction(env, "pageAction");
  if (manifest.omnibox) api.omnibox = createOmnibox(env);
  if (mv >= 3 ? has(ctx, "scripting") : has(ctx, "scripting")) api.scripting = createScripting(env);
  for (const [name, permission, build] of PERMISSION_NAMESPACES) {
    if (!has(ctx, permission)) continue;
    try {
      api[name] = build(env);
    } catch (e) {
      console.error(`[sapphire] failed to build chrome.${name}`, e);
    }
  }
  const system = {};
  for (const part of ["cpu", "memory", "storage", "display"]) {
    if (has(ctx, `system.${part}`)) system[part] = createSystem(env, part);
  }
  if (Object.keys(system).length) api.system = system;
  for (const permission of ctx.ext.grantedPermissions) {
    const name = permission.split(".")[0];
    if (!/^[a-zA-Z]+$/.test(name) || name in api || NON_NAMESPACE_PERMISSIONS.has(name)) continue;
    api[name] = withMissingMemberFallback({});
  }
  return api;
}
var NON_NAMESPACE_PERMISSIONS = /* @__PURE__ */ new Set([
  "activeTab",
  "background",
  "clipboardRead",
  "clipboardWrite",
  "geolocation",
  "tabs",
  "unlimitedStorage",
  "webRequestBlocking",
  "webRequestAuthProvider",
  "declarativeNetRequestFeedback",
  "declarativeNetRequestWithHostAccess",
  "nativeMessaging",
  "system",
  "favicon",
  "sidePanel",
  "offscreen"
]);
function buildChromeApi(s, ctx) {
  const realm = ctx.window;
  const api = buildNamespaces(s, ctx);
  let target;
  try {
    target = new realm.Object();
  } catch {
    target = {};
  }
  for (const [key, value] of Object.entries(api)) {
    Object.defineProperty(target, key, { value, writable: true, enumerable: true, configurable: true });
  }
  return target;
}
function refreshChromeApi(s, ctx) {
  if (!ctx.chrome) return;
  const fresh = buildNamespaces(s, ctx);
  for (const [key, value] of Object.entries(fresh)) {
    if (!(key in ctx.chrome)) Object.defineProperty(ctx.chrome, key, { value, writable: true, enumerable: true, configurable: true });
  }
}

// src/browserData.ts
var MAX_HISTORY = 5e3;
var BrowserData = class _BrowserData {
  history = [];
  bookmarks;
  closedTabs = [];
  nextId = 1;
  nextVisit = 1;
  loaded = null;
  saveTimer = null;
  constructor() {
    this.bookmarks = _BrowserData.emptyTree();
  }
  static emptyTree() {
    const now = Date.now();
    return {
      id: "0",
      title: "",
      dateAdded: now,
      syncing: false,
      children: [
        { id: "1", parentId: "0", index: 0, title: "Bookmarks bar", dateAdded: now, folderType: "bookmarks-bar", syncing: false, children: [] },
        { id: "2", parentId: "0", index: 1, title: "Other bookmarks", dateAdded: now, folderType: "other", syncing: false, children: [] }
      ]
    };
  }
  load() {
    if (!this.loaded) {
      this.loaded = (async () => {
        const stored = await dbGet(EXT_STATE_STORE, "__browser/data").catch(() => void 0);
        if (stored) {
          this.history = stored.history ?? [];
          this.bookmarks = stored.bookmarks ?? _BrowserData.emptyTree();
          this.nextId = stored.nextId ?? 100;
          this.nextVisit = stored.nextVisit ?? 1;
        } else {
          this.nextId = 100;
        }
      })();
    }
    return this.loaded;
  }
  save() {
    if (this.saveTimer) return;
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      void dbPut(EXT_STATE_STORE, "__browser/data", { history: this.history, bookmarks: this.bookmarks, nextId: this.nextId, nextVisit: this.nextVisit }).catch(() => {
      });
    }, 500);
  }
  id() {
    return String(this.nextId++);
  }
  recordVisit(url, title, transition = "link") {
    const now = Date.now();
    let item = this.history.find((h) => h.url === url);
    const isNew = !item;
    if (!item) {
      item = { id: this.id(), url, title, lastVisitTime: now, visitCount: 0, typedCount: 0, visits: [] };
      this.history.unshift(item);
      if (this.history.length > MAX_HISTORY) this.history.length = MAX_HISTORY;
    }
    item.visitCount++;
    item.lastVisitTime = now;
    if (title) item.title = title;
    if (transition === "typed") item.typedCount++;
    item.visits.push({ visitId: String(this.nextVisit++), visitTime: now, referringVisitId: "0", transition });
    if (item.visits.length > 50) item.visits.splice(0, item.visits.length - 50);
    this.history.sort((a, b) => b.lastVisitTime - a.lastVisitTime);
    this.save();
    return { item, isNew };
  }
  updateTitle(url, title) {
    const item = this.history.find((h) => h.url === url);
    if (item && title && item.title !== title) {
      item.title = title;
      this.save();
    }
  }
  findBookmark(id, node = this.bookmarks) {
    if (node.id === id) return node;
    for (const child of node.children ?? []) {
      const found = this.findBookmark(id, child);
      if (found) return found;
    }
    return null;
  }
  walkBookmarks(fn, node = this.bookmarks) {
    fn(node);
    for (const child of node.children ?? []) this.walkBookmarks(fn, child);
  }
  reindex(parent) {
    (parent.children ?? []).forEach((c, i) => c.index = i);
  }
};

// src/commands.ts
var NAMED_KEYS = {
  comma: [","],
  period: ["."],
  home: ["home"],
  end: ["end"],
  pageup: ["pageup"],
  pagedown: ["pagedown"],
  space: [" ", "spacebar"],
  insert: ["insert"],
  delete: ["delete", "del"],
  up: ["arrowup", "up"],
  down: ["arrowdown", "down"],
  left: ["arrowleft", "left"],
  right: ["arrowright", "right"],
  medianexttrack: ["mediatracknext", "medianexttrack"],
  mediaprevioustrack: ["mediatrackprevious", "mediaprevioustrack"],
  mediaplaypause: ["mediaplaypause"],
  mediastop: ["mediastop"]
};
function isMac() {
  return /mac/i.test(navigator.platform);
}
function shortcutFor(suggested) {
  if (!suggested) return "";
  const platform = isMac() ? "mac" : /cros/i.test(navigator.userAgent) ? "chromeos" : /linux/i.test(navigator.platform) ? "linux" : "windows";
  return suggested[platform] ?? suggested.default ?? "";
}
function shortcutMatches(shortcut, e) {
  if (!shortcut) return false;
  const parts = shortcut.split("+").map((p) => p.trim().toLowerCase());
  const mac = isMac();
  const needMeta = mac && (parts.includes("command") || parts.includes("ctrl"));
  const needCtrl = mac ? parts.includes("macctrl") : parts.includes("ctrl") || parts.includes("command") || parts.includes("macctrl");
  const key = parts.find((p) => !["ctrl", "shift", "alt", "command", "macctrl"].includes(p));
  if (!key) return false;
  if (e.ctrlKey !== needCtrl) return false;
  if (mac && e.metaKey !== needMeta) return false;
  if (e.shiftKey !== parts.includes("shift") || e.altKey !== parts.includes("alt")) return false;
  const pressed = e.key.toLowerCase();
  const candidates2 = NAMED_KEYS[key] ?? [key];
  if (candidates2.includes(pressed)) return true;
  if (e.code) {
    const code = e.code.toLowerCase();
    if (code === `key${key}` || code === `digit${key}`) return true;
  }
  return false;
}
function findMatchingCommand(registry, e) {
  for (const ext of registry.list()) {
    if (!ext.enabled) continue;
    for (const [name, cmd] of Object.entries(ext.manifest.commands ?? {})) {
      const shortcut = shortcutFor(cmd.suggested_key);
      if (shortcutMatches(shortcut, e)) return { extId: ext.id, name };
    }
  }
  return null;
}
function triggerCommand(registry, extId, name, tab) {
  registry.dispatch(extId, "commands.onCommand", tab === void 0 ? [name] : [name, tab]);
}

// src/extensions.ts
var import_jszip = __toESM(require_jszip_min(), 1);

// src/crx.ts
function parseCrx(buffer) {
  const view = new DataView(buffer);
  if (buffer.byteLength < 12) return { zip: buffer, crxId: null, publicKey: null };
  const magic = String.fromCharCode(view.getUint8(0), view.getUint8(1), view.getUint8(2), view.getUint8(3));
  if (magic !== "Cr24") return { zip: buffer, crxId: null, publicKey: null };
  const version = view.getUint32(4, true);
  if (version === 2) {
    const pubKeyLen = view.getUint32(8, true);
    const sigLen = view.getUint32(12, true);
    const publicKey = new Uint8Array(buffer.slice(16, 16 + pubKeyLen));
    return { zip: buffer.slice(16 + pubKeyLen + sigLen), crxId: null, publicKey };
  }
  if (version === 3) {
    const headerSize = view.getUint32(8, true);
    const header = new Uint8Array(buffer, 12, headerSize);
    return { zip: buffer.slice(12 + headerSize), crxId: crx3Id(header), publicKey: null };
  }
  throw new Error(`unknown CRX version: ${version}`);
}
function crx3Id(header) {
  const signed = protoField(header, 1e4);
  if (!signed) return null;
  const crxId = protoField(signed, 1);
  if (!crxId || crxId.length !== 16) return null;
  return bytesToExtensionId(crxId);
}
function readVarint(buf, pos) {
  let result = 0;
  let shift = 0;
  while (pos < buf.length) {
    const b = buf[pos++];
    result += (b & 127) * 2 ** shift;
    if (!(b & 128)) break;
    shift += 7;
  }
  return [result, pos];
}
function protoField(buf, wanted) {
  let pos = 0;
  while (pos < buf.length) {
    const [key, afterKey] = readVarint(buf, pos);
    pos = afterKey;
    const field = Math.floor(key / 8);
    const wire = key & 7;
    if (wire === 2) {
      const [len, afterLen] = readVarint(buf, pos);
      if (field === wanted) return buf.subarray(afterLen, afterLen + len);
      pos = afterLen + len;
    } else if (wire === 0) {
      pos = readVarint(buf, pos)[1];
    } else if (wire === 1) {
      pos += 8;
    } else if (wire === 5) {
      pos += 4;
    } else {
      return null;
    }
  }
  return null;
}
function bytesToExtensionId(bytes) {
  let id = "";
  for (let i = 0; i < 16; i++) {
    id += String.fromCharCode(97 + (bytes[i] >> 4)) + String.fromCharCode(97 + (bytes[i] & 15));
  }
  return id;
}
async function extensionIdFromPublicKey(key) {
  const bytes = typeof key === "string" ? Uint8Array.from(atob(key.replace(/\s+/g, "")), (c) => c.charCodeAt(0)) : key;
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  return bytesToExtensionId(digest);
}
async function extensionIdFromSeed(seed) {
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(seed)));
  return bytesToExtensionId(digest);
}
var MIME_TYPES = {
  js: "application/javascript",
  mjs: "application/javascript",
  cjs: "application/javascript",
  css: "text/css",
  html: "text/html",
  htm: "text/html",
  xhtml: "application/xhtml+xml",
  json: "application/json",
  map: "application/json",
  txt: "text/plain",
  xml: "application/xml",
  csv: "text/csv",
  md: "text/markdown",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  svg: "image/svg+xml",
  webp: "image/webp",
  avif: "image/avif",
  bmp: "image/bmp",
  ico: "image/x-icon",
  cur: "image/x-icon",
  woff: "font/woff",
  woff2: "font/woff2",
  ttf: "font/ttf",
  otf: "font/otf",
  eot: "application/vnd.ms-fontobject",
  wasm: "application/wasm",
  mp3: "audio/mpeg",
  wav: "audio/wav",
  ogg: "audio/ogg",
  oga: "audio/ogg",
  m4a: "audio/mp4",
  flac: "audio/flac",
  mp4: "video/mp4",
  webm: "video/webm",
  ogv: "video/ogg",
  pdf: "application/pdf",
  zip: "application/zip"
};
function guessMime(path) {
  const ext = path.split(/[?#]/)[0].split(".").pop()?.toLowerCase() ?? "";
  return MIME_TYPES[ext] ?? "application/octet-stream";
}
function isTextMime(mime) {
  return /^text\/|javascript|json|xml|svg/.test(mime);
}

// src/files.ts
var decoder = new TextDecoder();
var PackageFiles = class _PackageFiles {
  bytes = /* @__PURE__ */ new Map();
  text = /* @__PURE__ */ new Map();
  list = null;
  extId;
  constructor(extId, fileList) {
    this.extId = extId;
    if (fileList?.length) this.list = new Set(fileList);
  }
  static normalize(path) {
    return path.replace(/^(?:\.?\/)+/, "").replace(/\/{2,}/g, "/").replace(/\/\.\//g, "/");
  }
  async listFiles() {
    if (!this.list) {
      const prefix = `${this.extId}/`;
      const keys = await dbGetAllKeysPrefix(EXT_FILES_STORE, prefix);
      this.list = new Set(keys.map((k) => k.slice(prefix.length)));
    }
    return [...this.list];
  }
  has(path) {
    return this.list ? this.list.has(_PackageFiles.normalize(path)) : null;
  }
  async read(path) {
    const p = _PackageFiles.normalize(path);
    if (this.bytes.has(p)) return this.bytes.get(p);
    if (this.list && !this.list.has(p)) return null;
    const ab = await dbGet(EXT_FILES_STORE, `${this.extId}/${p}`) ?? null;
    this.bytes.set(p, ab);
    return ab;
  }
  async readText(path) {
    const p = _PackageFiles.normalize(path);
    if (this.text.has(p)) return this.text.get(p);
    const ab = await this.read(p);
    const text = ab ? decoder.decode(ab) : null;
    this.text.set(p, text);
    if (text !== null) this.bytes.delete(p);
    return text;
  }
  readTextSync(path) {
    return this.text.get(_PackageFiles.normalize(path)) ?? null;
  }
  async preload(paths) {
    await Promise.all(paths.map((p) => this.readText(p)));
  }
  async preloadMatching(test) {
    const files = await this.listFiles();
    await this.preload(files.filter(test));
  }
  async blobUrl(path) {
    const ab = await this.read(path);
    if (!ab) return null;
    return URL.createObjectURL(new Blob([ab], { type: guessMime(path) }));
  }
  async dataUrl(path) {
    const ab = await this.read(path);
    if (!ab) return null;
    const bytes = new Uint8Array(ab);
    let binary = "";
    for (let i = 0; i < bytes.length; i += 32768) binary += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return `data:${guessMime(path)};base64,${btoa(binary)}`;
  }
};

// src/registry.ts
function defaultActionFor(manifest) {
  const action = manifest.action ?? manifest.browser_action ?? manifest.page_action;
  return {
    title: action?.default_title ?? manifest.name,
    badgeText: "",
    badgeColor: null,
    badgeTextColor: null,
    iconUrl: null,
    popup: action?.default_popup ?? "",
    enabled: manifest.page_action ? false : true
  };
}
var contextCounter = 0;
var SapphireRegistry = class {
  extensions = /* @__PURE__ */ new Map();
  contentScripts = [];
  contexts = /* @__PURE__ */ new Set();
  tabs = /* @__PURE__ */ new Map();
  changeListeners = /* @__PURE__ */ new Set();
  createExtensionState(meta) {
    const manifest = meta.manifest;
    const state = {
      id: meta.id,
      meta,
      manifest,
      enabled: meta.enabled !== false,
      installedAt: meta.installedAt,
      filename: meta.filename,
      files: new PackageFiles(meta.id, meta.fileList),
      locales: /* @__PURE__ */ new Map(),
      uiLocale: "en",
      messages: {},
      storage: {
        local: new StorageArea(meta.id, "local", true),
        sync: new StorageArea(meta.id, "sync", true),
        session: new StorageArea(meta.id, "session", false),
        managed: new StorageArea(meta.id, "managed", false)
      },
      dnr: {
        dynamicRules: [],
        sessionRules: [],
        rulesets: /* @__PURE__ */ new Map(),
        enabledRulesets: /* @__PURE__ */ new Set(),
        disabledStaticRules: /* @__PURE__ */ new Map(),
        displayActionCountAsBadgeText: false,
        tabActionCounts: /* @__PURE__ */ new Map(),
        matchedRules: [],
        version: 0
      },
      defaultAction: defaultActionFor(manifest),
      tabAction: /* @__PURE__ */ new Map(),
      iconUrl: null,
      contextMenuItems: /* @__PURE__ */ new Map(),
      alarms: /* @__PURE__ */ new Map(),
      notifications: /* @__PURE__ */ new Map(),
      background: null,
      backgroundReady: null,
      offscreen: null,
      sidePanel: {
        path: manifest.side_panel?.default_path ?? null,
        enabled: true,
        openOnActionClick: false,
        tabOptions: /* @__PURE__ */ new Map()
      },
      grantedPermissions: new Set(meta.grantedPermissions ?? manifest.permissions ?? []),
      grantedOrigins: new Set(meta.grantedOrigins ?? manifest.host_permissions ?? []),
      omniboxDefaultSuggestion: null,
      userScriptWorlds: /* @__PURE__ */ new Map(),
      settings: /* @__PURE__ */ new Map()
    };
    this.extensions.set(meta.id, state);
    return state;
  }
  get(id) {
    return this.extensions.get(id);
  }
  remove(id) {
    const ext = this.extensions.get(id);
    if (!ext) return;
    for (const alarm of ext.alarms.values()) clearTimeout(alarm.timer);
    ext.alarms.clear();
    for (const ctx of [...this.contexts]) if (ctx.ext === ext) this.destroyContext(ctx);
    this.extensions.delete(id);
  }
  list() {
    return [...this.extensions.values()];
  }
  onChange(cb) {
    this.changeListeners.add(cb);
    return () => this.changeListeners.delete(cb);
  }
  notifyChange() {
    for (const cb of this.changeListeners) {
      try {
        cb();
      } catch (e) {
        console.error("[sapphire] change listener threw", e);
      }
    }
  }
  // ---- contexts ----------------------------------------------------------
  createContext(init) {
    const ctx = {
      ...init,
      id: ++contextCounter,
      events: new EventTable(init.ext.manifest.name),
      alive: true,
      lastError: null,
      lastErrorChecked: false,
      chrome: null,
      ports: /* @__PURE__ */ new Set(),
      cleanup: []
    };
    this.contexts.add(ctx);
    return ctx;
  }
  isAlive(ctx) {
    if (!ctx.alive) return false;
    try {
      if (ctx.window.closed || ctx.document && ctx.window.document !== ctx.document) {
        this.destroyContext(ctx);
        return false;
      }
    } catch {
      this.destroyContext(ctx);
      return false;
    }
    return true;
  }
  destroyContext(ctx) {
    if (!ctx.alive) return;
    ctx.alive = false;
    this.contexts.delete(ctx);
    for (const port of [...ctx.ports]) {
      try {
        port.disconnectFromRemote();
      } catch {
      }
    }
    ctx.ports.clear();
    for (const fn of ctx.cleanup) {
      try {
        fn();
      } catch {
      }
    }
    ctx.events.clear();
  }
  contextsOf(extId, pred = () => true) {
    const out = [];
    for (const ctx of [...this.contexts]) {
      if (ctx.ext.id !== extId) continue;
      if (!this.isAlive(ctx)) continue;
      if (pred(ctx)) out.push(ctx);
    }
    return out;
  }
  /** Extension (non content-script) contexts: background, pages, popups, offscreen. */
  extensionContexts(extId) {
    return this.contextsOf(extId, (c) => c.kind !== "content");
  }
  dispatch(extId, event, args, includeContent = false) {
    const ext = this.extensions.get(extId);
    if (!ext || !ext.enabled) return;
    for (const ctx of this.contextsOf(extId, (c) => includeContent || c.kind !== "content")) {
      const ev = ctx.events.peek(event);
      if (!ev?.hasListeners()) continue;
      ev.dispatch(...typeof args === "function" ? args(ctx) : args);
    }
  }
  dispatchAll(event, args) {
    for (const ext of this.extensions.values()) this.dispatch(ext.id, event, args);
  }
  // ---- tabs --------------------------------------------------------------
  tab(tabId) {
    let tab = this.tabs.get(tabId);
    if (!tab) {
      tab = {
        id: tabId,
        url: "",
        title: "",
        status: "complete",
        favIconUrl: "",
        nextFrameId: 1,
        frames: /* @__PURE__ */ new Map(),
        frameIds: /* @__PURE__ */ new WeakMap()
      };
      this.tabs.set(tabId, tab);
    }
    return tab;
  }
  frameIdFor(tabId, win, isTop) {
    const tab = this.tab(tabId);
    if (isTop) return 0;
    let id = tab.frameIds.get(win);
    if (id === void 0) {
      id = tab.nextFrameId++;
      tab.frameIds.set(win, id);
    }
    return id;
  }
  liveFrames(tabId) {
    const tab = this.tabs.get(tabId);
    if (!tab) return [];
    const out = [];
    for (const [id, frame] of tab.frames) {
      let alive = false;
      try {
        alive = !frame.window.closed && !!frame.window.document;
      } catch {
        alive = false;
      }
      if (alive) out.push(frame);
      else tab.frames.delete(id);
    }
    return out.sort((a, b) => a.frameId - b.frameId);
  }
};

// src/extensions.ts
function parseManifestText(text) {
  const src = text.replace(/^﻿/, "");
  try {
    return JSON.parse(src);
  } catch {
    let out = "";
    let inString = false;
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (inString) {
        out += ch;
        if (ch === "\\") {
          out += src[++i] ?? "";
        } else if (ch === '"') inString = false;
        continue;
      }
      if (ch === '"') {
        inString = true;
        out += ch;
      } else if (ch === "/" && src[i + 1] === "/") {
        while (i < src.length && src[i] !== "\n") i++;
        out += "\n";
      } else if (ch === "/" && src[i + 1] === "*") {
        i += 2;
        while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++;
        i++;
      } else out += ch;
    }
    return JSON.parse(out.replace(/,(\s*[}\]])/g, "$1"));
  }
}
function getDefaultIcon(manifest) {
  const icons = manifest.action?.default_icon ?? manifest.browser_action?.default_icon ?? manifest.page_action?.default_icon ?? manifest.icons;
  if (!icons) return null;
  if (typeof icons === "string") return icons;
  const sizes = Object.keys(icons).map(Number).filter((n) => !Number.isNaN(n)).sort((a, b) => b - a);
  const preferred = sizes.find((n) => n <= 48) ?? sizes[sizes.length - 1];
  if (preferred !== void 0) return icons[String(preferred)] ?? null;
  const firstKey = Object.keys(icons)[0];
  return firstKey ? icons[firstKey] : null;
}
function manifestContentScripts(ext) {
  return (ext.manifest.content_scripts ?? []).map((cs) => ({
    extId: ext.id,
    source: "manifest",
    matches: cs.matches ?? [],
    excludeMatches: cs.exclude_matches ?? [],
    includeGlobs: cs.include_globs ?? [],
    excludeGlobs: cs.exclude_globs ?? [],
    js: (cs.js ?? []).map((file) => ({ file: file.replace(/^\/+/, "") })),
    css: (cs.css ?? []).map((file) => file.replace(/^\/+/, "")),
    runAt: cs.run_at ?? "document_idle",
    allFrames: cs.all_frames ?? false,
    matchAboutBlank: cs.match_about_blank ?? cs.match_origin_as_fallback ?? false,
    world: cs.world ?? "ISOLATED"
  }));
}
function registrationFiles(regs) {
  const files = [];
  for (const r of regs) {
    for (const j of r.js) if ("file" in j) files.push(j.file);
    files.push(...r.css);
  }
  return files;
}
async function loadRuleset(ext, id) {
  if (ext.dnr.rulesets.has(id)) return true;
  const resource = ext.manifest.declarative_net_request?.rule_resources?.find((r) => r.id === id);
  if (!resource?.path) return false;
  const text = await ext.files.readText(resource.path);
  if (!text) {
    ext.dnr.rulesets.set(id, []);
    return true;
  }
  try {
    const rules = JSON.parse(text);
    ext.dnr.rulesets.set(id, Array.isArray(rules) ? rules : []);
  } catch (e) {
    console.warn(`[sapphire] ${ext.manifest.name}: failed to parse rule set ${resource.path}`, e);
    ext.dnr.rulesets.set(id, []);
  }
  return true;
}
async function loadDnr(ext) {
  const resources = ext.manifest.declarative_net_request?.rule_resources ?? [];
  const persisted = await dbGet(EXT_STATE_STORE, `${ext.id}/dnr`).catch(() => void 0);
  const enabled = persisted?.enabledRulesets ?? resources.filter((r) => r.enabled !== false && r.id).map((r) => r.id);
  for (const r of resources) if (r.id && !enabled.includes(r.id)) ext.dnr.rulesets.set(r.id, ext.dnr.rulesets.get(r.id) ?? []);
  for (const id of enabled) {
    ext.dnr.rulesets.delete(id);
    if (await loadRuleset(ext, id)) ext.dnr.enabledRulesets.add(id);
  }
  ext.dnr.dynamicRules = persisted?.dynamicRules ?? [];
  for (const [k, v] of Object.entries(persisted?.disabledStaticRules ?? {})) ext.dnr.disabledStaticRules.set(k, new Set(v));
  recomputeStaticRules(ext);
}
async function loadExtension(s, meta) {
  const ext = s.registry.createExtensionState(meta);
  await loadLocales(ext);
  ext.manifest = localizeManifest(meta.manifest, (name) => getMessage(ext, name));
  ext.defaultAction = defaultActionFor(ext.manifest);
  ext.sidePanel.path = ext.manifest.side_panel?.default_path ?? null;
  const iconPath = getDefaultIcon(ext.manifest);
  if (iconPath) ext.iconUrl = await ext.files.dataUrl(iconPath.replace(/^\/+/, "")).catch(() => null);
  await loadDnr(ext);
  const manifestScripts = manifestContentScripts(ext);
  const stored = await dbGet(EXT_STATE_STORE, `${ext.id}/scripts`).catch(() => void 0);
  const dynamic = (stored ?? []).map((r) => ({ ...r, extId: ext.id }));
  s.registry.contentScripts.push(...manifestScripts, ...dynamic);
  await ext.files.preload(registrationFiles([...manifestScripts, ...dynamic]));
  if (ext.manifest.background?.service_worker) await ext.files.preloadMatching((p) => /\.m?js$/.test(p));
  await restoreAlarms(s, ext);
  return ext;
}
function unregisterContentScripts(s, extId) {
  const list = s.registry.contentScripts;
  for (let i = list.length - 1; i >= 0; i--) if (list[i].extId === extId) list.splice(i, 1);
}
async function persistRegisteredScripts(s, extId) {
  const regs = s.registry.contentScripts.filter((cs) => cs.extId === extId && cs.source !== "manifest" && cs.persistAcrossSessions !== false);
  await dbPut(EXT_STATE_STORE, `${extId}/scripts`, regs).catch(() => {
  });
}
async function unpackExtension(buffer, filename) {
  const crx = parseCrx(buffer);
  const zip = await import_jszip.default.loadAsync(crx.zip);
  let root = "";
  if (!zip.file("manifest.json")) {
    const candidates2 = Object.keys(zip.files).filter((p) => p.endsWith("/manifest.json") && !p.startsWith("__MACOSX/"));
    candidates2.sort((a, b) => a.split("/").length - b.split("/").length);
    if (!candidates2.length) throw new Error("no manifest.json found in extension");
    root = candidates2[0].slice(0, -"manifest.json".length);
  }
  const manifestText = await zip.file(`${root}manifest.json`).async("text");
  let manifest;
  try {
    manifest = parseManifestText(manifestText);
  } catch (e) {
    throw new Error(`invalid manifest: ${e.message}`);
  }
  if (!manifest || typeof manifest !== "object" || !manifest.name) throw new Error("invalid manifest: missing name");
  const files = /* @__PURE__ */ new Map();
  const reads = [];
  zip.forEach((path, file) => {
    if (file.dir || !path.startsWith(root) || path.startsWith("__MACOSX/") || path.startsWith("_metadata/")) return;
    const rel = path.slice(root.length);
    reads.push(file.async("arraybuffer").then((ab) => void files.set(rel, ab)));
  });
  await Promise.all(reads);
  let id;
  if (typeof manifest.key === "string" && manifest.key) id = await extensionIdFromPublicKey(manifest.key);
  else if (crx.crxId) id = crx.crxId;
  else if (crx.publicKey) id = await extensionIdFromPublicKey(crx.publicKey);
  else id = await extensionIdFromSeed(`${manifest.name}
${filename.replace(/[-_ ]?v?\d+(\.\d+)*\.(zip|crx)$/i, "")}`);
  return { manifest, files, id };
}
async function storePackage(pkg, filename, previous) {
  await dbDeletePrefix(EXT_FILES_STORE, `${pkg.id}/`);
  const entries = [...pkg.files].map(([path, ab]) => [`${pkg.id}/${path}`, ab]);
  for (let i = 0; i < entries.length; i += 200) await dbWriteMany(EXT_FILES_STORE, entries.slice(i, i + 200));
  const meta = {
    id: pkg.id,
    manifest: pkg.manifest,
    enabled: previous?.enabled ?? true,
    installedAt: previous?.installedAt ?? Date.now(),
    filename,
    fileList: [...pkg.files.keys()],
    lastRunVersion: previous?.lastRunVersion
  };
  await dbPut(EXT_STORE, null, meta);
  return meta;
}
async function storedMetas() {
  return dbGetAll(EXT_STORE);
}
async function storedMeta(id) {
  return dbGet(EXT_STORE, id);
}
async function saveMeta(meta) {
  await dbPut(EXT_STORE, null, meta);
}
async function deletePackage(ext) {
  await dbDelete(EXT_STORE, ext.id);
  await dbDeletePrefix(EXT_FILES_STORE, `${ext.id}/`);
  await dbDeletePrefix(EXT_STATE_STORE, `${ext.id}/`);
  await ext.storage.local.destroy();
  await ext.storage.sync.destroy();
}

// src/SapphirePlugin.ts
import { ManagedPlugin } from "@mercuryworkshop/scramjet-controller";

// src/network.ts
var BLOCKED_HEADER = "x-sapphire-blocked";
var GENERATED_BACKGROUND = "_generated_background_page.html";
var states = /* @__PURE__ */ new WeakMap();
var requestCounter = 0;
var allowAllDocs = /* @__PURE__ */ new Map();
function resourceType(parsed, request) {
  const dest = parsed.destination || request.destination || "";
  switch (dest) {
    case "document":
    case "iframe":
    case "frame":
      return parsed.isIframe ? "sub_frame" : "main_frame";
    case "script":
    case "worker":
    case "sharedworker":
    case "serviceworker":
    case "audioworklet":
    case "paintworklet":
    case "xslt":
      return "script";
    case "style":
      return "stylesheet";
    case "image":
      return "image";
    case "font":
      return "font";
    case "object":
    case "embed":
      return "object";
    case "audio":
    case "video":
    case "track":
      return "media";
    case "report":
      return "csp_report";
    case "manifest":
    case "webidentity":
      return "other";
    case "":
      return "xmlhttprequest";
    default:
      return "other";
  }
}
function safeUrl(u) {
  if (!u) return null;
  try {
    return new URL(String(u));
  } catch {
    return null;
  }
}
function headersToChrome(raw) {
  return raw.map(([name, value]) => ({ name, value }));
}
function chromeToHeaders(list) {
  return list.filter((h) => h.value !== void 0).map((h) => [h.name, String(h.value)]);
}
function blockedResponse(type, url) {
  if (type === "main_frame" || type === "sub_frame") {
    const host = safeUrl(url)?.hostname ?? url;
    const escaped = host.replace(/[<>&"]/g, (c) => `&#${c.charCodeAt(0)};`);
    return new Response(
      `<!doctype html><html><head><meta charset="utf-8"><title>${escaped}</title><style>body{font:14px system-ui,sans-serif;color:#5f6368;display:flex;align-items:center;justify-content:center;height:100vh;margin:0}main{max-width:520px;padding:24px}h1{font-size:22px;color:#202124;font-weight:500}</style></head><body><main><h1>This page has been blocked by an extension</h1><p>${escaped} was blocked. Try disabling your extensions.</p><p style="font-size:12px">ERR_BLOCKED_BY_CLIENT</p></main></body></html>`,
      { status: 200, headers: { "content-type": "text/html; charset=utf-8", [BLOCKED_HEADER]: "document" } }
    );
  }
  return new Response("", { status: 403, statusText: "Blocked by client", headers: { [BLOCKED_HEADER]: "1" } });
}
function redirectResponse(location2) {
  return new Response(null, { status: 307, statusText: "Internal Redirect", headers: { location: location2, "non-authoritative-reason": "WebRequest API" } });
}
function generatedBackgroundPage(ext) {
  const bg = ext.manifest.background ?? {};
  const scripts = bg.service_worker ? [bg.service_worker] : bg.scripts ?? [];
  const type = bg.service_worker && bg.type === "module" ? ' type="module"' : "";
  const tags = scripts.map((src) => `<script${type} src="/${String(src).replace(/^\/+/, "").replace(/"/g, "&quot;")}"><\/script>`).join("");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${bg.service_worker ? "Service Worker" : "Background Page"}</title></head><body>${tags}</body></html>`;
}
async function serveExtensionResource(s, extId, url, method) {
  const ext = s.registry.get(extId);
  const base = { "access-control-allow-origin": "*", "cache-control": "no-cache", "cross-origin-resource-policy": "cross-origin" };
  if (!ext || !ext.enabled) {
    return new Response("", { status: 404, headers: { ...base, [BLOCKED_HEADER]: "1" } });
  }
  let path = url.pathname.replace(/^\/+/, "");
  try {
    path = decodeURIComponent(path);
  } catch {
  }
  if (path === GENERATED_BACKGROUND && !await ext.files.read(path)) {
    return new Response(method === "HEAD" ? null : generatedBackgroundPage(ext), { status: 200, headers: { ...base, "content-type": "text/html; charset=utf-8" } });
  }
  const mime = guessMime(path);
  if (!path || path.endsWith("/")) {
    return new Response("", { status: 404, headers: base });
  }
  if (mime === "text/css") {
    const css = await ext.files.readText(path);
    if (css === null) return new Response("", { status: 404, headers: base });
    return new Response(method === "HEAD" ? null : localizeCss(ext, css), { status: 200, headers: { ...base, "content-type": "text/css; charset=utf-8" } });
  }
  const bytes = await ext.files.read(path);
  if (!bytes) return new Response("", { status: 404, headers: base });
  return new Response(method === "HEAD" ? null : bytes, {
    status: 200,
    headers: { ...base, "content-type": isTextMime(mime) ? `${mime}; charset=utf-8` : mime }
  });
}
function recordMatches(s, outcome, tabId, details) {
  const now = Date.now();
  const counted = /* @__PURE__ */ new Set();
  for (const m of outcome.matched) {
    if (m.rule.id < 0) continue;
    const ext = s.registry.get(m.extId);
    if (!ext) continue;
    const type = m.rule.action.type;
    if (ext.grantedPermissions.has("declarativeNetRequestFeedback")) {
      ext.dnr.matchedRules.push({ rule: { ruleId: m.rule.id, rulesetId: m.rulesetId }, tabId, timeStamp: now });
      if (ext.dnr.matchedRules.length > 5e3) ext.dnr.matchedRules.splice(0, 1e3);
      s.registry.dispatch(ext.id, "declarativeNetRequest.onRuleMatchedDebug", (ctx) => [
        toRealm(ctx, {
          request: { requestId: details.requestId, url: details.url, method: details.method, frameId: details.frameId, partentFrameId: details.parentFrameId, parentFrameId: details.parentFrameId, tabId, type: details.type, initiator: details.initiator, documentId: details.documentId },
          rule: { ruleId: m.rule.id, rulesetId: m.rulesetId }
        })
      ]);
    }
    if ((type === "block" || type === "redirect" || type === "upgradeScheme") && tabId >= 0 && !counted.has(ext.id)) {
      counted.add(ext.id);
      ext.dnr.tabActionCounts.set(tabId, (ext.dnr.tabActionCounts.get(tabId) ?? 0) + 1);
      if (ext.dnr.displayActionCountAsBadgeText) s.scheduleChange();
    }
  }
}
function frameIdFor(s, tabId, parsed, type) {
  if (tabId < 0) return { frameId: -1, parentFrameId: -1 };
  if (type === "main_frame") return { frameId: 0, parentFrameId: -1 };
  const client = parsed.clientUrl?.href;
  const frames = s.registry.liveFrames(tabId);
  const owner = client ? frames.filter((f) => f.url === client).sort((a, b) => b.frameId - a.frameId)[0] : void 0;
  if (type === "sub_frame") return { frameId: -1, parentFrameId: owner?.frameId ?? 0 };
  return { frameId: owner?.frameId ?? 0, parentFrameId: owner?.parentFrameId ?? -1, documentId: owner?.documentId };
}
async function onFetchRequest(s, info, ctx, props) {
  const url = props.url;
  const extId = isExtensionHost(url.hostname);
  if (extId) {
    props.earlyResponse = await serveExtensionResource(s, extId, url, ctx.request.method);
    return;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return;
  if (url.hostname.endsWith(".chromiumapp.org") && s.completeAuthFlow(url)) {
    props.earlyResponse = new Response("<!doctype html><title>Signed in</title>", { status: 200, headers: { "content-type": "text/html" } });
    return;
  }
  const initiator = safeUrl(ctx.parsed.clientUrl);
  if (initiator && isExtensionHost(initiator.hostname)) return;
  const dnrActive = s.hasDnrRules();
  const wrActive = hasWebRequestListeners(s);
  if (!dnrActive && !wrActive) return;
  const tabId = info.kind === "tab" ? info.tabId ?? -1 : -1;
  const type = resourceType(ctx.parsed, ctx.request);
  const frame = frameIdFor(s, tabId, ctx.parsed, type);
  const details = {
    requestId: String(++requestCounter),
    url: url.href,
    method: (ctx.request.method || "GET").toUpperCase(),
    frameId: frame.frameId === -1 && type === "sub_frame" ? 0 : frame.frameId,
    parentFrameId: frame.parentFrameId,
    tabId,
    type,
    timeStamp: Date.now(),
    ...initiator && type !== "main_frame" ? { initiator: initiator.origin } : {},
    ...frame.documentId ? { documentId: frame.documentId } : {},
    documentLifecycle: "active",
    frameType: frame.frameId === 0 ? "outermost_frame" : "sub_frame"
  };
  const state = { details, dnr: null, watched: wrActive };
  states.set(ctx.request, state);
  if (dnrActive) {
    const docKey = initiator ? `${tabId} ${initiator.href}` : "";
    const outcome = evaluateRequest(s.registry, {
      url,
      method: details.method.toLowerCase(),
      type,
      initiator: type === "main_frame" ? null : initiator,
      tabId,
      allowAllPriority: type === "main_frame" ? void 0 : allowAllDocs.get(docKey)
    });
    state.dnr = outcome;
    if (type === "main_frame" || type === "sub_frame") {
      const priorities = allowAllPriorities(outcome);
      const key = `${tabId} ${url.href}`;
      if (priorities.size) allowAllDocs.set(key, priorities);
      else allowAllDocs.delete(key);
      if (allowAllDocs.size > 500) allowAllDocs.delete(allowAllDocs.keys().next().value);
    }
    if (outcome.matched.length) recordMatches(s, outcome, tabId, details);
    if (outcome.action === "block") {
      props.earlyResponse = blockedResponse(type, url.href);
      if (wrActive) dispatchWebRequest(s, "onErrorOccurred", { ...details, error: "net::ERR_BLOCKED_BY_CLIENT" });
      return;
    }
    if (outcome.action === "redirect" && outcome.redirectUrl) {
      props.earlyResponse = redirectResponse(outcome.redirectUrl);
      if (wrActive) dispatchWebRequest(s, "onBeforeRedirect", { ...details, redirectUrl: outcome.redirectUrl, statusCode: 307 });
      return;
    }
    if (outcome.requestHeaders.length) props.init.headers = applyHeaderOps(props.init.headers ?? [], outcome.requestHeaders);
  }
  if (wrActive) {
    const before = dispatchWebRequest(s, "onBeforeRequest", details);
    if (before.cancel) {
      props.earlyResponse = blockedResponse(type, url.href);
      dispatchWebRequest(s, "onErrorOccurred", { ...details, error: "net::ERR_BLOCKED_BY_CLIENT" });
      return;
    }
    if (before.redirectUrl) {
      props.earlyResponse = redirectResponse(before.redirectUrl);
      dispatchWebRequest(s, "onBeforeRedirect", { ...details, redirectUrl: before.redirectUrl, statusCode: 307 });
      return;
    }
    const sendHeaders = dispatchWebRequest(s, "onBeforeSendHeaders", { ...details, requestHeaders: headersToChrome(props.init.headers ?? []) });
    if (sendHeaders.cancel) {
      props.earlyResponse = blockedResponse(type, url.href);
      dispatchWebRequest(s, "onErrorOccurred", { ...details, error: "net::ERR_BLOCKED_BY_CLIENT" });
      return;
    }
    if (sendHeaders.requestHeaders) props.init.headers = chromeToHeaders(sendHeaders.requestHeaders);
    dispatchWebRequest(s, "onSendHeaders", { ...details, requestHeaders: headersToChrome(props.init.headers ?? []) });
  }
}
function onFetchPreresponse(s, ctx, props) {
  const state = states.get(ctx.request);
  if (!state) return;
  const response = props.response;
  if (state.dnr?.responseHeaders.length) response.rawHeaders = applyHeaderOps(response.rawHeaders, state.dnr.responseHeaders);
  if (!state.watched) return;
  const received = dispatchWebRequest(s, "onHeadersReceived", {
    ...state.details,
    statusCode: response.status,
    statusLine: `HTTP/1.1 ${response.status} ${response.statusText ?? ""}`.trim(),
    responseHeaders: headersToChrome(response.rawHeaders)
  });
  if (received.cancel) {
    const blocked = blockedResponse(state.details.type, state.details.url);
    Object.assign(props, { response: Object.assign(blocked, { rawHeaders: [...blocked.headers] }) });
    dispatchWebRequest(s, "onErrorOccurred", { ...state.details, error: "net::ERR_BLOCKED_BY_CLIENT" });
    state.watched = false;
    return;
  }
  if (received.redirectUrl) {
    const redirect = redirectResponse(received.redirectUrl);
    Object.assign(props, { response: Object.assign(redirect, { rawHeaders: [...redirect.headers] }) });
    dispatchWebRequest(s, "onBeforeRedirect", { ...state.details, redirectUrl: received.redirectUrl, statusCode: 307 });
    state.watched = false;
    return;
  }
  if (received.responseHeaders) response.rawHeaders = chromeToHeaders(received.responseHeaders);
  if (response.status >= 300 && response.status < 400) {
    const location2 = response.rawHeaders.find(([k]) => k.toLowerCase() === "location")?.[1];
    if (location2) {
      dispatchWebRequest(s, "onBeforeRedirect", { ...state.details, redirectUrl: new URL(location2, state.details.url).href, statusCode: response.status });
      state.watched = false;
    }
  }
}
function onFetchResponse(s, ctx, props) {
  const state = states.get(ctx.request);
  if (!state?.watched) return;
  const raw = props.response.headers?.toRawHeaders?.() ?? [];
  const extra = { statusCode: props.response.status, statusLine: `HTTP/1.1 ${props.response.status} ${props.response.statusText ?? ""}`.trim(), responseHeaders: headersToChrome(raw), fromCache: false, ip: "" };
  dispatchWebRequest(s, "onResponseStarted", { ...state.details, ...extra });
  dispatchWebRequest(s, "onCompleted", { ...state.details, ...extra });
}

// src/SapphirePlugin.ts
var SapphirePlugin = class extends ManagedPlugin {
  sapphire;
  info;
  constructor(sapphire, tabIdOrOptions = null) {
    super("sapphire", []);
    this.sapphire = sapphire;
    this.info = tabIdOrOptions !== null && typeof tabIdOrOptions === "object" ? { kind: tabIdOrOptions.kind ?? "tab", tabId: tabIdOrOptions.tabId ?? null } : { kind: "tab", tabId: tabIdOrOptions };
  }
  install(frame) {
    super.install(frame);
    const s = this.sapphire;
    this.tap(frame.hooks.init.pre, (ctx) => {
      if (!ctx?.window) return;
      try {
        onInitPre(s, this.info, ctx);
      } catch (e) {
        console.error("[sapphire] frame init (pre) failed", e);
      }
    });
    this.tap(frame.hooks.init.post, (ctx) => {
      if (!ctx?.window) return;
      try {
        onInitPost(s, this.info, ctx);
      } catch (e) {
        console.error("[sapphire] frame init (post) failed", e);
      }
    });
    this.tap(frame.hooks.fetch.request, async (ctx, props) => {
      try {
        await onFetchRequest(s, this.info, ctx, props);
      } catch (e) {
        console.error("[sapphire] request hook failed", e);
      }
    });
    this.tap(frame.hooks.fetch.preresponse, (ctx, props) => {
      try {
        onFetchPreresponse(s, ctx, props);
      } catch (e) {
        console.error("[sapphire] preresponse hook failed", e);
      }
    });
    this.tap(frame.hooks.fetch.response, (ctx, props) => {
      try {
        onFetchResponse(s, ctx, props);
      } catch (e) {
        console.error("[sapphire] response hook failed", e);
      }
    });
  }
};
var SapphireContentScriptPlugin = class extends SapphirePlugin {
  constructor(sapphire, tabId) {
    super(sapphire, { kind: "tab", tabId });
  }
};

// src/sapphire.ts
var Sapphire = class {
  registry = new SapphireRegistry();
  host;
  browserData = new BrowserData();
  settings = /* @__PURE__ */ new Map();
  downloads = [];
  controller = null;
  backgroundRoot;
  ready = null;
  popupFrames = /* @__PURE__ */ new WeakMap();
  openPopups = /* @__PURE__ */ new Map();
  authFlows = /* @__PURE__ */ new Map();
  lastActivity = Date.now();
  idleTimer = null;
  lastIdleState = "active";
  changeTimer = null;
  downloadCounter = 0;
  startupPhase = true;
  externalContexts = /* @__PURE__ */ new WeakMap();
  constructor(options) {
    this.host = options.host;
    this.backgroundRoot = options.backgroundRoot ?? null;
    if (options.extensionHostSuffix) setExtensionHostSuffix(options.extensionHostSuffix);
    if (options.controller) this.controller = options.controller;
    if (typeof document !== "undefined") {
      for (const type of ["pointerdown", "keydown", "wheel", "touchstart"]) {
        document.addEventListener(type, () => this.noteActivity(), { capture: true, passive: true });
      }
    }
  }
  // ---- setup --------------------------------------------------------------
  /** A plugin for a browser tab's Scramjet frame. */
  createPlugin(tabId, options = {}) {
    return new SapphirePlugin(this, { ...options, tabId });
  }
  controllerWaiters = [];
  /** Resolves once a controller is attached, asking the host to boot one if needed. */
  waitForController() {
    if (this.controller) return Promise.resolve(this.controller);
    const p = new Promise((resolve) => this.controllerWaiters.push(resolve));
    this.host.ensureController?.();
    return p;
  }
  attachController(controller) {
    if (this.controller === controller) return;
    this.controller = controller;
    for (const resolve of this.controllerWaiters.splice(0)) resolve(controller);
    for (const ext of this.registry.list()) if (ext.enabled) void this.startBackground(ext);
  }
  init() {
    if (!this.ready) {
      this.ready = (async () => {
        const metas = await storedMetas();
        for (const meta of metas) {
          try {
            const ext = await loadExtension(this, meta);
            if (ext.enabled) void this.startBackground(ext);
          } catch (e) {
            console.error(`[sapphire] failed to load stored extension ${meta.id}`, e);
          }
        }
        this.registry.notifyChange();
        setTimeout(() => this.startupPhase = false, 0);
        if (metas.some((m) => m.enabled !== false) && !this.controller) this.host.ensureController?.();
        return metas.length;
      })();
    }
    return this.ready;
  }
  onChange(cb) {
    return this.registry.onChange(cb);
  }
  scheduleChange() {
    if (this.changeTimer) return;
    this.changeTimer = setTimeout(() => {
      this.changeTimer = null;
      this.registry.notifyChange();
    }, 50);
  }
  // ---- install / uninstall ----------------------------------------------
  async installExtension(buffer, filename = "extension.crx") {
    const pkg = await unpackExtension(buffer, filename);
    const existing = this.registry.get(pkg.id);
    const previousMeta = existing?.meta ?? await storedMeta(pkg.id);
    if (existing) this.unloadExtension(existing);
    const meta = await storePackage(pkg, filename, previousMeta);
    const ext = await loadExtension(this, meta);
    if (!this.controller) this.host.ensureController?.();
    if (ext.enabled) await this.startBackground(ext);
    this.registry.dispatchAll("management.onInstalled", (ctx) => [toRealm(ctx, extensionInfo(this, ext))]);
    this.registry.notifyChange();
    return ext.id;
  }
  unloadExtension(ext) {
    this.stopBackground(ext);
    this.closeOffscreen(ext);
    clearAlarms(ext);
    unregisterContentScripts(this, ext.id);
    const popup = this.openPopups.get(ext.id);
    if (popup) this.unmountFrame(popup);
    for (const world of this.allContentWorlds()) {
      for (const style of [...world.styles]) if (style.extId === ext.id) removeStyle(world, ext.id, style.key);
    }
    this.registry.remove(ext.id);
  }
  async uninstallExtension(extId) {
    const ext = this.registry.get(extId);
    if (!ext) return;
    const uninstallUrl = ext.settings.get("uninstallUrl");
    this.unloadExtension(ext);
    await deletePackage(ext);
    this.registry.dispatchAll("management.onUninstalled", [extId]);
    if (uninstallUrl) void this.openTab(uninstallUrl, { active: true });
    this.registry.notifyChange();
  }
  async setExtensionEnabled(extId, enabled) {
    const ext = this.registry.get(extId);
    if (!ext || ext.enabled === enabled) return;
    ext.enabled = enabled;
    ext.meta.enabled = enabled;
    await saveMeta(ext.meta);
    if (enabled) {
      await this.startBackground(ext);
      this.registry.dispatchAll("management.onEnabled", (ctx) => [toRealm(ctx, extensionInfo(this, ext))]);
    } else {
      this.stopBackground(ext);
      this.closeOffscreen(ext);
      for (const ctx of this.registry.contextsOf(ext.id)) this.registry.destroyContext(ctx);
      this.registry.dispatchAll("management.onDisabled", (ctx) => [toRealm(ctx, extensionInfo(this, ext))]);
    }
    this.registry.notifyChange();
  }
  async reloadExtension(extId) {
    const ext = this.registry.get(extId);
    if (!ext) return;
    const meta = ext.meta;
    this.unloadExtension(ext);
    const reloaded = await loadExtension(this, meta);
    if (reloaded.enabled) await this.startBackground(reloaded);
    this.registry.notifyChange();
  }
  getInstalledExtensions(tabId = this.host.getActiveTabId?.() ?? null) {
    return this.registry.list().map((ext) => {
      const action = effectiveAction(ext, tabId);
      const options = ext.manifest.options_ui?.page ?? ext.manifest.options_page;
      return {
        id: ext.id,
        name: ext.manifest.name,
        version: ext.manifest.version,
        description: ext.manifest.description ?? "",
        enabled: ext.enabled,
        manifest: ext.manifest,
        iconUrl: action.iconUrl,
        title: action.title,
        badgeText: action.badgeText,
        badgeColor: colorToCss(action.badgeColor),
        badgeTextColor: colorToCss(action.badgeTextColor),
        hasPopup: !!action.popup,
        popupUrl: action.popup ? extensionUrl(ext.id, action.popup) : null,
        actionEnabled: action.enabled,
        optionsUrl: options ? extensionUrl(ext.id, options) : null
      };
    });
  }
  // ---- frames ------------------------------------------------------------
  extensionUrl(extId, path = "") {
    return extensionUrl(extId, path);
  }
  /** Alias origin URL → chrome-extension:// for an address bar. */
  displayUrl(url) {
    return displayExtensionUrl(url);
  }
  /** chrome-extension:// URL typed or linked by the user → the URL to load in a Scramjet frame. */
  resolveUrl(url) {
    return normalizeExtensionUrl(url);
  }
  requireController() {
    if (!this.controller) throw new Error("sapphire: no Scramjet controller attached (pass `controller` or call attachController())");
    return this.controller;
  }
  createFrame(element, options) {
    const controller = this.requireController();
    const frame = controller.createFrame(element, { plugins: [new SapphirePlugin(this, options)] });
    return {
      element,
      go: (url) => frame.go(url),
      destroy: () => {
        const i = controller.frames.indexOf(frame);
        if (i > -1) controller.frames.splice(i, 1);
      }
    };
  }
  hiddenFrame() {
    const frame = document.createElement("iframe");
    frame.style.cssText = "position:fixed;width:0;height:0;border:0;opacity:0;pointer-events:none;left:-10px;top:-10px;";
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    (this.backgroundRoot ?? document.body).appendChild(frame);
    return frame;
  }
  mountFrame(element, extId, path, options) {
    const ext = this.registry.get(extId);
    if (!ext || !ext.enabled || !this.controller) return false;
    this.popupFrames.get(element)?.destroy();
    const handle = this.createFrame(element, options);
    this.popupFrames.set(element, handle);
    handle.go(extensionUrl(extId, path));
    return true;
  }
  unmountFrame(element) {
    const handle = this.popupFrames.get(element);
    if (!handle) return;
    handle.destroy();
    this.popupFrames.delete(element);
    try {
      element.src = "about:blank";
    } catch {
    }
  }
  getExtensionPopupPage(extId, tabId = null) {
    const ext = this.registry.get(extId);
    if (!ext) return null;
    return effectiveAction(ext, tabId).popup || null;
  }
  async mountExtensionPopup(frame, extId, tabId) {
    const popup = this.getExtensionPopupPage(extId, tabId);
    if (!popup) return false;
    await this.waitForController();
    const ok = this.mountFrame(frame, extId, popup, { kind: "popup", tabId });
    if (ok) this.openPopups.set(extId, frame);
    return ok;
  }
  /** Tear down a popup the host is hiding, so its ports disconnect like Chrome's. */
  unmountExtensionPopup(frame) {
    for (const [extId, el] of this.openPopups) if (el === frame) this.openPopups.delete(extId);
    this.unmountFrame(frame);
  }
  async mountExtensionPage(frame, extId, page, tabId, kind = "tab") {
    await this.waitForController();
    return this.mountFrame(frame, extId, page.replace(/^\/+/, ""), { kind, tabId });
  }
  async mountSidePanel(frame, extId, tabId) {
    const ext = this.registry.get(extId);
    if (!ext) return false;
    const path = (tabId !== null ? ext.sidePanel.tabOptions.get(tabId)?.path : void 0) ?? ext.sidePanel.path;
    if (!path) return false;
    await this.waitForController();
    return this.mountFrame(frame, extId, path, { kind: "sidepanel", tabId });
  }
  getNewTabOverride() {
    const winner = this.registry.list().filter((ext) => ext.enabled && typeof ext.manifest.chrome_url_overrides?.newtab === "string").sort((a, b) => b.installedAt - a.installedAt)[0];
    if (!winner) return null;
    const page = winner.manifest.chrome_url_overrides.newtab.replace(/^\/+/, "");
    return { extId: winner.id, page, url: extensionUrl(winner.id, page) };
  }
  async mountNewTabPage(frame, extId, page, tabId) {
    return this.mountExtensionPage(frame, extId, page, tabId, "tab");
  }
  // ---- background / offscreen ----------------------------------------------
  backgroundPath(ext) {
    const bg = ext.manifest.background;
    if (!bg) return null;
    if (bg.service_worker) return GENERATED_BACKGROUND;
    if (bg.page) return bg.page.replace(/^\/+/, "");
    if (bg.scripts?.length) return GENERATED_BACKGROUND;
    return null;
  }
  async startBackground(ext) {
    if (ext.background || !this.controller || !ext.enabled) return ext.backgroundReady ?? void 0;
    const path = this.backgroundPath(ext);
    if (!path) {
      this.fireLifecycle(ext);
      return;
    }
    let resolveReady;
    ext.backgroundReady = new Promise((r) => resolveReady = r);
    ext.resolveBackground = resolveReady;
    const element = this.hiddenFrame();
    element.name = `sapphire-background-${ext.id}`;
    const handle = this.createFrame(element, { kind: "background", tabId: null });
    ext.background = {
      element,
      go: handle.go,
      destroy: () => {
        handle.destroy();
        element.remove();
      }
    };
    handle.go(extensionUrl(ext.id, path));
    setTimeout(resolveReady, 15e3);
    return ext.backgroundReady;
  }
  stopBackground(ext) {
    if (!ext.background) return;
    for (const ctx of this.registry.contextsOf(ext.id, (c) => c.kind === "background")) {
      ctx.events.peek("runtime.onSuspend")?.dispatchSync(() => true, () => []);
      this.registry.destroyContext(ctx);
    }
    ext.background.destroy();
    ext.background = null;
    ext.backgroundReady = null;
  }
  /** Called from the frame init hook when a background document starts. */
  onBackgroundContext(ext, ctx) {
    const win = ctx.window;
    const done = () => {
      setTimeout(() => {
        if (!ctx.alive) return;
        if (ext.manifest.background?.service_worker) dispatchServiceWorkerLifecycle(ctx);
        this.fireLifecycle(ext);
        ext.resolveBackground?.();
      }, 0);
    };
    if (win.document.readyState === "complete") done();
    else win.addEventListener("load", done, { once: true });
  }
  fireLifecycle(ext) {
    const version = ext.manifest.version ?? "";
    const last = ext.meta.lastRunVersion;
    if (last === void 0) {
      this.registry.dispatch(ext.id, "runtime.onInstalled", [{ reason: "install" }]);
    } else if (last !== version) {
      this.registry.dispatch(ext.id, "runtime.onInstalled", [{ reason: "update", previousVersion: last }]);
    } else if (this.startupPhase) {
      this.registry.dispatch(ext.id, "runtime.onStartup", []);
    }
    if (last !== version) {
      ext.meta.lastRunVersion = version;
      void saveMeta(ext.meta);
    }
  }
  async createOffscreen(ext, path, reasons) {
    const element = this.hiddenFrame();
    const handle = this.createFrame(element, { kind: "offscreen", tabId: null });
    const loaded = new Promise((resolve) => {
      element.addEventListener("load", () => resolve(), { once: true });
      setTimeout(resolve, 1e4);
    });
    ext.offscreen = {
      handle: {
        element,
        go: handle.go,
        destroy: () => {
          handle.destroy();
          element.remove();
        }
      },
      url: extensionUrl(ext.id, path),
      reasons
    };
    handle.go(extensionUrl(ext.id, path));
    await loaded;
  }
  closeOffscreen(ext) {
    if (!ext.offscreen) return;
    for (const ctx of this.registry.contextsOf(ext.id, (c) => c.kind === "offscreen")) this.registry.destroyContext(ctx);
    ext.offscreen.handle.destroy();
    ext.offscreen = null;
  }
  // ---- tabs (called by APIs) ----------------------------------------------
  async openTab(url, options = {}) {
    const active = options.active ?? true;
    const before = new Set(this.host.getAllTabs().map((t) => t.id));
    const parsed = parseExtensionUrl(url);
    if (this.host.createTab) {
      const id = await this.host.createTab(url, { active, openerTabId: options.openerTabId });
      if (id !== null && id !== void 0) return id;
    } else if (parsed && this.host.openExtensionTab) {
      this.host.openExtensionTab(parsed.extId, parsed.path + parsed.search + parsed.hash, null);
    } else if (this.host.navigateTab) {
      this.host.navigateTab(null, url);
    } else {
      return null;
    }
    for (let i = 0; i < 20; i++) {
      const created = this.host.getAllTabs().find((t) => !before.has(t.id));
      if (created) return created.id;
      await new Promise((r) => setTimeout(r, i < 5 ? 0 : 16));
    }
    return this.host.getActiveTabId?.() ?? null;
  }
  navigate(tabId, url) {
    const parsed = parseExtensionUrl(url);
    if (parsed && this.host.openExtensionTab && !this.host.createTab) {
      this.host.openExtensionTab(parsed.extId, parsed.path + parsed.search + parsed.hash, tabId);
      return;
    }
    if (this.host.navigateTab) {
      this.host.navigateTab(tabId, url);
      return;
    }
    const win = this.host.getTabWindow?.(tabId);
    if (win) win.location.href = url;
  }
  openExtensionPage(extId, page, tabId) {
    const url = extensionUrl(extId, page);
    if (this.host.openExtensionTab) this.host.openExtensionTab(extId, page.replace(/^\/+/, ""), tabId);
    else if (tabId !== null) this.navigate(tabId, url);
    else void this.openTab(url, { active: true });
  }
  closeTab(tabId) {
    this.host.closeTab?.(tabId);
  }
  reloadTab(tabId) {
    if (this.host.reloadTab) this.host.reloadTab(tabId);
    else this.host.getTabWindow?.(tabId)?.location.reload();
  }
  activateTab(tabId) {
    this.host.activateTab?.(tabId);
  }
  historyGo(tabId, delta) {
    if (delta < 0 && this.host.goBack) return this.host.goBack(tabId);
    if (delta > 0 && this.host.goForward) return this.host.goForward(tabId);
    this.host.getTabWindow?.(tabId)?.history.go(delta);
  }
  tabUpdated(tabId, changes) {
    const tab = buildTab(this, tabId);
    if (!tab) return;
    this.registry.dispatchAll("tabs.onUpdated", (ctx) => [tabId, toRealm(ctx, changes), toRealm(ctx, tab)]);
    if ("url" in changes) {
      for (const ext of this.registry.list()) {
        if (changes.status === "loading") {
          ext.tabAction.delete(tabId);
          ext.dnr.tabActionCounts.delete(tabId);
        }
      }
      this.scheduleChange();
    }
  }
  recordHistory(tabId, url, title) {
    if (!/^https?:/i.test(url) || parseExtensionUrl(url)) return;
    void this.browserData.load().then(() => {
      const { item } = this.browserData.recordVisit(url, title);
      const result = { id: item.id, url: item.url, title: item.title, lastVisitTime: item.lastVisitTime, visitCount: item.visitCount, typedCount: item.typedCount };
      for (const ext of this.registry.list()) {
        if (ext.grantedPermissions.has("history")) this.registry.dispatch(ext.id, "history.onVisited", (ctx) => [toRealm(ctx, result)]);
      }
    });
    void tabId;
  }
  // ---- script injection (scripting / tabs.executeScript) ---------------------
  targetFrames(target) {
    const frames = this.registry.liveFrames(target.tabId);
    if (!frames.length) {
      if (!this.host.getTab(target.tabId)) throw new ApiError(`No tab with id: ${target.tabId}`);
      throw new ApiError("Cannot access contents of the page. Extension manifest must request permission to access the respective host.");
    }
    let selected = frames;
    if (target.frameIds) {
      selected = frames.filter((f) => target.frameIds.includes(f.frameId));
      const missing = target.frameIds.find((id) => !frames.some((f) => f.frameId === id));
      if (missing !== void 0) throw new ApiError(`No frame with id ${missing} in tab with id ${target.tabId}`);
    } else if (target.documentIds) {
      selected = frames.filter((f) => target.documentIds.includes(f.documentId));
    } else if (!target.allFrames) {
      selected = frames.filter((f) => f.frameId === 0);
    }
    return selected;
  }
  async executeScript(ext, target, injection) {
    if (injection.files) await ext.files.preload(injection.files);
    const frames = this.targetFrames(target);
    const results = [];
    let injected = 0;
    for (const frame of frames) {
      const world = contentWorldOf(frame.window);
      if (!world) {
        if (frame.frameId === 0 && !target.allFrames) {
          throw new ApiError(`Cannot access contents of url "${displayExtensionUrl(frame.url)}". Extension manifest must request permission to access this host.`);
        }
        continue;
      }
      injected++;
      const result = await executeInWorld(this, world, ext, injection);
      results.push({ frameId: frame.frameId, documentId: frame.documentId, ...result !== void 0 ? { result } : { result: null } });
    }
    if (!injected) throw new ApiError("Cannot access contents of the page.");
    return results;
  }
  async insertCss(ext, target, css, key) {
    for (const frame of this.targetFrames(target)) {
      const world = contentWorldOf(frame.window);
      if (world) injectStyle(world, ext, css, key);
    }
  }
  async removeCss(ext, target, key) {
    for (const frame of this.targetFrames(target)) {
      const world = contentWorldOf(frame.window);
      if (world) removeStyle(world, ext.id, key);
    }
  }
  allContentWorlds() {
    const out = [];
    for (const tabId of this.registry.tabs.keys()) {
      for (const frame of this.registry.liveFrames(tabId)) {
        const world = contentWorldOf(frame.window);
        if (world) out.push(world);
      }
    }
    return out;
  }
  async addContentScripts(ext, regs) {
    await ext.files.preload(registrationFiles(regs));
    this.registry.contentScripts.push(...regs);
    await persistRegisteredScripts(this, ext.id);
  }
  async removeContentScripts(ext, source, ids) {
    const list = this.registry.contentScripts;
    for (let i = list.length - 1; i >= 0; i--) {
      const cs = list[i];
      if (cs.extId !== ext.id || cs.source !== source) continue;
      if (ids && !ids.includes(cs.id)) continue;
      list.splice(i, 1);
    }
    await persistRegisteredScripts(this, ext.id);
  }
  // ---- DNR ------------------------------------------------------------------
  async ensureRulesetsLoaded(ext, ids) {
    for (const id of ids) {
      if (ext.dnr.rulesets.get(id)?.length) continue;
      ext.dnr.rulesets.delete(id);
      if (!await loadRuleset(ext, id)) ext.dnr.rulesets.delete(id);
    }
  }
  hasDnrRules() {
    for (const ext of this.registry.extensions.values()) {
      if (!ext.enabled) continue;
      if (ext.dnr.dynamicRules.length || ext.dnr.sessionRules.length || ext.dnr.enabledRulesets.size) return true;
    }
    return false;
  }
  checkDeclarativeNetRequest(requestUrl, initiatorUrl, resourceType2) {
    return checkDeclarativeNetRequest(this.registry, requestUrl, initiatorUrl, resourceType2);
  }
  refreshApis(ext) {
    for (const ctx of this.registry.contextsOf(ext.id)) refreshChromeApi(this, ctx);
  }
  // ---- host UI → extensions ------------------------------------------------
  /** Toolbar button click: opens the popup if there is one, otherwise fires action.onClicked. */
  clickAction(extId, tabId = this.host.getActiveTabId?.() ?? null) {
    const ext = this.registry.get(extId);
    if (!ext || !ext.enabled) return null;
    return clickAction(this, ext, tabId);
  }
  /** Legacy: always fire onClicked (hosts that render the popup themselves). */
  triggerActionClicked(extId, tabId) {
    const ext = this.registry.get(extId);
    if (ext) this.dispatchActionClicked(ext, tabId);
  }
  dispatchActionClicked(ext, tabId) {
    const tab = buildTab(this, tabId);
    const mv = Number(ext.manifest.manifest_version) || 2;
    const event = mv >= 3 ? "action.onClicked" : ext.manifest.page_action ? "pageAction.onClicked" : "browserAction.onClicked";
    this.registry.dispatch(ext.id, event, (ctx) => [toRealm(ctx, tab)]);
  }
  getActionState(extId, tabId) {
    const ext = this.registry.get(extId);
    if (!ext) return null;
    const a = effectiveAction(ext, tabId);
    return { ...a, badgeColor: colorToCss(a.badgeColor), badgeTextColor: colorToCss(a.badgeTextColor) };
  }
  openPopup(extId, tabId) {
    if (!this.getExtensionPopupPage(extId, tabId)) return false;
    const result = this.host.openPopup?.(extId, tabId);
    return result !== false && !!this.host.openPopup;
  }
  closePopup(extId) {
    const frame = this.openPopups.get(extId);
    this.host.closePopup?.(extId);
    if (frame) this.unmountExtensionPopup(frame);
  }
  triggerCommand(extId, name, tabId = this.host.getActiveTabId?.() ?? null) {
    const ext = this.registry.get(extId);
    if (!ext || !ext.enabled) return;
    if (name === "_execute_action" || name === "_execute_browser_action" || name === "_execute_page_action") {
      clickAction(this, ext, tabId);
      return;
    }
    if (name === "_execute_side_panel" && ext.sidePanel.path) {
      this.host.openSidePanel?.(ext.id, ext.sidePanel.path, tabId);
      return;
    }
    const tab = buildTab(this, tabId);
    triggerCommand(this.registry, extId, name, tab ?? void 0);
  }
  /** Returns true when the key event matched an extension shortcut and was consumed. */
  handleKeyboardEvent(e, tabId = this.host.getActiveTabId?.() ?? null) {
    if (!e.ctrlKey && !e.altKey && !e.metaKey && !/^(Media|F\d)/.test(e.key)) return false;
    const match = findMatchingCommand(this.registry, e);
    if (!match) return false;
    this.triggerCommand(match.extId, match.name, tabId);
    return true;
  }
  getContextMenuItems(info) {
    return contextMenuEntries(this, info);
  }
  clickContextMenuItem(extId, itemId, info, tabId) {
    const ext = this.registry.get(extId);
    if (ext) clickContextMenuItem(this, ext, itemId, info, tabId);
  }
  showContextMenu(tabId, frameId, info, e) {
    if (!this.host.showContextMenu) return false;
    const items = contextMenuEntries(this, info);
    if (!items.length) return false;
    let x = e.clientX;
    let y = e.clientY;
    try {
      let win = e.target?.ownerDocument?.defaultView ?? null;
      while (win && win.frameElement) {
        const rect = win.frameElement.getBoundingClientRect();
        x += rect.left;
        y += rect.top;
        win = win.parent === win ? null : win.parent;
      }
    } catch {
    }
    this.host.showContextMenu({
      tabId,
      frameId,
      x,
      y,
      items,
      select: (entry) => this.clickContextMenuItem(entry.extId, entry.id, info, tabId)
    });
    return true;
  }
  // Omnibox: the host calls these while the user types "<keyword> text".
  getOmniboxKeywords() {
    return this.registry.list().filter((e) => e.enabled && e.manifest.omnibox?.keyword).map((e) => ({ extId: e.id, keyword: e.manifest.omnibox.keyword, name: e.manifest.name }));
  }
  omniboxInputStarted(extId) {
    this.registry.dispatch(extId, "omnibox.onInputStarted", []);
  }
  omniboxInputChanged(extId, text) {
    return new Promise((resolve) => {
      let settled = false;
      const suggest = (suggestions) => {
        if (settled) return;
        settled = true;
        resolve(JSON.parse(JSON.stringify(suggestions ?? [])));
      };
      this.registry.dispatch(extId, "omnibox.onInputChanged", [text, suggest]);
      setTimeout(() => suggest([]), 3e3);
    });
  }
  omniboxInputEntered(extId, text, disposition = "currentTab") {
    this.registry.dispatch(extId, "omnibox.onInputEntered", [text, disposition]);
  }
  omniboxInputCancelled(extId) {
    this.registry.dispatch(extId, "omnibox.onInputCancelled", []);
  }
  omniboxDefaultSuggestion(extId) {
    return this.registry.get(extId)?.omniboxDefaultSuggestion?.description ?? null;
  }
  // Tab lifecycle notifications from the host.
  notifyTabCreated(tabId) {
    const tab = buildTab(this, tabId);
    if (tab) this.registry.dispatchAll("tabs.onCreated", (ctx) => [toRealm(ctx, tab)]);
  }
  notifyTabUpdated(tabId, changeInfo) {
    const tracked = this.registry.tab(tabId);
    const changes = {};
    if (changeInfo.url && changeInfo.url !== tracked.url) {
      tracked.url = changeInfo.url;
      changes.url = changeInfo.url;
    }
    if (changeInfo.title && changeInfo.title !== tracked.title) {
      tracked.title = changeInfo.title;
      changes.title = changeInfo.title;
    }
    if (changeInfo.status && changeInfo.status !== tracked.status) {
      tracked.status = changeInfo.status;
      changes.status = changeInfo.status;
    }
    if (Object.keys(changes).length) this.tabUpdated(tabId, changes);
  }
  notifyTabRemoved(tabId, windowId = 1) {
    const tracked = this.registry.tabs.get(tabId);
    if (tracked?.url && /^https?:/.test(tracked.url) && !parseExtensionUrl(tracked.url)) {
      this.browserData.closedTabs.unshift({ sessionId: `${tabId}-${Date.now()}`, lastModified: Date.now(), url: tracked.url, title: tracked.title });
      if (this.browserData.closedTabs.length > 25) this.browserData.closedTabs.length = 25;
    }
    for (const ctx of [...this.registry.contexts]) if (ctx.tabId === tabId) this.registry.destroyContext(ctx);
    this.registry.tabs.delete(tabId);
    for (const ext of this.registry.list()) {
      ext.tabAction.delete(tabId);
      ext.dnr.tabActionCounts.delete(tabId);
    }
    this.registry.dispatchAll("tabs.onRemoved", [tabId, { windowId, isWindowClosing: false }]);
  }
  notifyTabActivated(tabId, windowId = 1) {
    touchTab(tabId);
    this.registry.dispatchAll("tabs.onActivated", [{ tabId, windowId }]);
    this.registry.dispatchAll("tabs.onHighlighted", [{ tabIds: [tabId], windowId }]);
    this.scheduleChange();
  }
  // ---- misc services used by APIs -------------------------------------------
  noteActivity() {
    this.lastActivity = Date.now();
    if (this.lastIdleState !== "active") this.checkIdle();
  }
  idleState(intervalSeconds) {
    this.ensureIdleWatch();
    return Date.now() - this.lastActivity >= intervalSeconds * 1e3 ? "idle" : "active";
  }
  ensureIdleWatch() {
    if (this.idleTimer) return;
    this.idleTimer = setInterval(() => this.checkIdle(), 15e3);
  }
  checkIdle() {
    for (const ext of this.registry.list()) {
      if (!ext.grantedPermissions.has("idle")) continue;
      const interval = ext.settings.get("idle.interval") ?? 60;
      const state = Date.now() - this.lastActivity >= interval * 1e3 ? "idle" : "active";
      const key = "idle.lastState";
      if (ext.settings.get(key) !== state) {
        ext.settings.set(key, state);
        this.registry.dispatch(ext.id, "idle.onStateChanged", [state]);
      }
    }
    this.lastIdleState = Date.now() - this.lastActivity >= 6e4 ? "idle" : "active";
  }
  launchWebAuthFlow(ext, url, interactive) {
    if (!url) return Promise.reject(new ApiError("Authorization page could not be loaded."));
    if (!this.controller) return Promise.reject(new ApiError("Authorization page could not be loaded."));
    this.authFlows.get(ext.id)?.reject(new ApiError("Authorization page could not be loaded."));
    return new Promise((resolve, reject) => {
      const overlay = document.createElement("div");
      overlay.style.cssText = interactive ? "position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center" : "position:fixed;width:0;height:0;overflow:hidden;opacity:0;pointer-events:none";
      const panel = document.createElement("div");
      panel.style.cssText = "position:relative;width:min(520px,95vw);height:min(680px,90vh);background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.4)";
      const close = document.createElement("button");
      close.textContent = "\xD7";
      close.setAttribute("aria-label", "Cancel sign-in");
      close.style.cssText = "position:absolute;top:6px;right:8px;z-index:1;border:0;background:#eee;border-radius:50%;width:28px;height:28px;font-size:18px;cursor:pointer";
      const iframe = document.createElement("iframe");
      iframe.style.cssText = "width:100%;height:100%;border:0";
      panel.append(close, iframe);
      overlay.append(panel);
      document.body.append(overlay);
      const handle = this.createFrame(iframe, { kind: "auth", tabId: null });
      const cleanup = () => {
        this.authFlows.delete(ext.id);
        handle.destroy();
        overlay.remove();
      };
      const timeout = interactive ? null : setTimeout(() => flow.reject(new ApiError("User interaction required.")), 3e4);
      const flow = {
        extId: ext.id,
        resolve: (u) => {
          if (timeout) clearTimeout(timeout);
          cleanup();
          resolve(u);
        },
        reject: (err) => {
          if (timeout) clearTimeout(timeout);
          cleanup();
          reject(err);
        },
        close: cleanup
      };
      close.onclick = () => flow.reject(new ApiError("The user did not approve access."));
      this.authFlows.set(ext.id, flow);
      handle.go(url);
    });
  }
  /** From the request hook: a navigation reached https://<id>.chromiumapp.org/. */
  completeAuthFlow(url) {
    const extId = url.hostname.replace(/\.chromiumapp\.org$/, "");
    const flow = this.authFlows.get(extId);
    if (!flow) return false;
    setTimeout(() => flow.resolve(url.href), 0);
    return true;
  }
  async download(ext, options) {
    if (!options?.url) throw new ApiError("Invalid URL.");
    const id = ++this.downloadCounter;
    const item = {
      id,
      url: options.url,
      finalUrl: options.url,
      filename: options.filename ?? "",
      mime: "",
      state: "in_progress",
      danger: "safe",
      paused: false,
      canResume: false,
      bytesReceived: 0,
      totalBytes: -1,
      fileSize: -1,
      startTime: (/* @__PURE__ */ new Date()).toISOString(),
      exists: true,
      incognito: false,
      byExtensionId: ext.id,
      byExtensionName: ext.manifest.name
    };
    this.downloads.push(item);
    this.registry.dispatchAll("downloads.onCreated", (ctx) => [toRealm(ctx, item)]);
    void (async () => {
      try {
        let response;
        const parsed = parseExtensionUrl(options.url);
        if (parsed) response = await serveExtensionResource(this, parsed.extId, new URL(extensionUrl(parsed.extId, parsed.path)), "GET");
        else if (/^(blob|data):/i.test(options.url)) response = await fetch(options.url);
        else {
          const transport = this.controller?.transport;
          if (!transport) throw new Error("NETWORK_FAILED");
          const r = await transport.request(new URL(options.url), options.method ?? "GET", options.body ?? null, (options.headers ?? []).map((h) => [h.name, h.value]), void 0);
          response = new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers });
        }
        if (!response.ok) throw new Error("SERVER_FAILED");
        const blob = await response.blob();
        const disposition = response.headers.get("content-disposition") ?? "";
        const fromHeader = disposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i)?.[1];
        const name = (options.filename || (fromHeader ? decodeURIComponent(fromHeader) : "") || new URL(options.url, location.href).pathname.split("/").pop() || "download").split("/").pop();
        const objectUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = objectUrl;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 6e4);
        Object.assign(item, { state: "complete", filename: name, mime: blob.type, bytesReceived: blob.size, totalBytes: blob.size, fileSize: blob.size, endTime: (/* @__PURE__ */ new Date()).toISOString() });
        this.registry.dispatchAll("downloads.onChanged", (ctx) => [toRealm(ctx, { id, state: { previous: "in_progress", current: "complete" }, filename: { current: name } })]);
      } catch (e) {
        const error = e.message?.match(/^[A-Z_]+$/) ? e.message : "NETWORK_FAILED";
        Object.assign(item, { state: "interrupted", error, endTime: (/* @__PURE__ */ new Date()).toISOString() });
        this.registry.dispatchAll("downloads.onChanged", (ctx) => [toRealm(ctx, { id, state: { previous: "in_progress", current: "interrupted" }, error: { current: error } })]);
      }
    })();
    return id;
  }
  /** chrome.runtime for web pages matched by some extension's externally_connectable. */
  externalRuntimeFor(world) {
    const s = this;
    const contextFor = (extId) => {
      const ext = s.registry.get(extId);
      if (!ext || !ext.enabled) return null;
      if (!ext.manifest.externally_connectable?.matches?.some((p) => matchPattern(p, world.url))) return null;
      let map = s.externalContexts.get(world.win);
      if (!map) {
        map = /* @__PURE__ */ new Map();
        s.externalContexts.set(world.win, map);
      }
      let ctx = map.get(extId);
      if (!ctx || !ctx.alive) {
        ctx = s.registry.createContext({ ext, kind: "content", window: world.win, document: world.doc, tabId: world.tabId, frameId: world.frameId, documentId: world.documentId, url: world.url, world: "MAIN" });
        map.set(extId, ctx);
      }
      return ctx;
    };
    const sender = () => ({ url: world.url, origin: originOf(world.url), tab: buildTab(s, world.tabId) ?? void 0, frameId: world.frameId, documentId: world.documentId, documentLifecycle: "active" });
    const realm = world.win;
    const runtime = new realm.Object();
    runtime.sendMessage = (...args) => {
      const { target, message, cb } = normalizeSendMessageArgs(args);
      if (!target) throw new realm.TypeError("chrome.runtime.sendMessage() called from a webpage must specify an Extension ID (string) for its first argument.");
      const ctx = contextFor(target);
      if (!ctx) {
        const err = new realm.Error(`Invalid extension id: '${target}'`);
        if (cb) queueMicrotask(() => cb());
        else return realm.Promise.reject(err);
        return void 0;
      }
      const targets = s.registry.extensionContexts(target);
      const p = targets.length ? deliverMessage(targets, "runtime.onMessageExternal", message, sender()) : Promise.reject(new ApiError(NO_RECEIVER));
      return completeMessage(ctx, p, cb);
    };
    runtime.connect = (extId, info) => {
      const ctx = contextFor(String(extId));
      if (!ctx) throw new realm.TypeError(`Invalid extension id: '${extId}'`);
      return openPort(s.registry, ctx, s.registry.extensionContexts(ctx.ext.id), "runtime.onConnectExternal", String(info?.name ?? ""), sender());
    };
    Object.defineProperty(runtime, "lastError", {
      get: () => {
        for (const ctx of s.externalContexts.get(world.win)?.values() ?? []) {
          if (ctx.lastError) {
            ctx.lastErrorChecked = true;
            return ctx.lastError;
          }
        }
        return void 0;
      }
    });
    return runtime;
  }
  /** Ensure a content-script context exists for `ext` in `win` (debug/host tooling). */
  contentContextFor(win, extId) {
    const world = contentWorldOf(win);
    const ext = this.registry.get(extId);
    if (!world || !ext) return null;
    return contentContext(this, world, ext);
  }
};
export {
  BLOCKED_HEADER,
  Sapphire,
  SapphireContentScriptPlugin,
  SapphirePlugin,
  displayExtensionUrl,
  extensionOrigin,
  extensionUrl,
  findMatchingCommand,
  matchPattern,
  normalizeExtensionUrl,
  parseExtensionUrl,
  shortcutMatches,
  triggerCommand,
  urlMatchesPatterns
};
/*! Bundled license information:

jszip/dist/jszip.min.js:
  (*!
  
  JSZip v3.10.2 - A JavaScript class for generating and reading zip files
  <http://stuartk.com/jszip>
  
  (c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
  Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.
  
  JSZip uses the library pako released under the MIT license :
  https://github.com/nodeca/pako/blob/main/LICENSE
  *)
*/
