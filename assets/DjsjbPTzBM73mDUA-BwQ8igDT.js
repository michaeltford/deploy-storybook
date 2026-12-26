const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./CbuXquA5lPTUHhkn-BqG-Mj7g.js","./rolldown-runtime-DkW27tQK.js","./DzW8f-fNgyfdlwFC-BjaAR614.js","./preload-helper-wdlQj8DP.js","./WX7O88Yc4slOz6LW-CW_pKlB3.js","./DRDx8bnqbQ2SpzbU-CXp8m93-.js","./BUMdNsdQIIY0ySQP-BxG57fIp.js","./esm-B2Ss0Oem.js","./BxiAkxNyUQseLNBv-BShQESXm.js","./BUbGrQ9PEMhxInap-CRl1i6O5.js","./B9-Mib4BKGJHZqxG-CWKQRtO-.js","./esm-CiNYcOug.js","./DsrfuxZcQobz6vIr-Ccrlxwsl.js","./lrxtbMe6LSnKVegt-COHxvdo-.js","./4VkvY2rXOd49uHcQ-DulsxhUb.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./preload-helper-wdlQj8DP.js";function r(e){let t;try{if(t=c&&(self.URL||self.webkitURL).createObjectURL(c),!t)throw``;let n=new Worker(t,{type:`module`,name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(s),{type:`module`,name:e?.name})}}async function i(){if(globalThis.process?.versions?.node&&typeof Worker>`u`)return await l(!1);if(typeof Worker<`u`){let e=new a(()=>new r);try{await e.start();let{loadCompilerFiles:t}=await n(async()=>{let{loadCompilerFiles:e}=await import(`./CbuXquA5lPTUHhkn-BqG-Mj7g.js`);return{loadCompilerFiles:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);return await e.execute({$compilerFiles:await t()}),e}catch(t){e.terminate(),console.error(`Failed to start TypescriptCompiler worker reverting to fallback:`,t)}}return await l(!0)}var a,o,s,c,l;function u(){return(u=e((()=>{t(),a=class{constructor(e){this._worker=null,this._nextId=1,this._pendingRequests=new Map,this._workerFactory=e}start(){if(typeof Worker>`u`)throw Error(`Web Workers are not supported in this environment.`);return this._worker||(this._worker=this._workerFactory(),this._worker.onmessage=e=>{let{id:t,result:n,error:r}=e.data,i=this._pendingRequests.get(t);if(i){if(this._pendingRequests.delete(t),r){let e=Error(r.message);e.stack=r.stack,r.cause&&(e.cause=r.cause),i.reject(e)}else i.resolve(n)}},this._worker.onerror=e=>{console.error(`Worker error:`,e),this._pendingRequests.forEach(t=>{t.reject(Error(`Worker failed: ${e.message}`))}),this._pendingRequests.clear(),this._worker=null}),Promise.resolve()}execute(e){if(!this._worker)throw Error(`Worker is not initialized. Call start() first.`);let t=this._nextId++;return new Promise((n,r)=>{this._pendingRequests.set(t,{resolve:n,reject:r}),this._worker.postMessage({id:t,params:e})})}terminate(){this._worker&&=(this._worker.terminate(),null)}},o=class{constructor(e){this._onExecute=e}execute(e){return this._onExecute(e)}start(){return Promise.resolve()}terminate(){}},s=`var Pt = Object.defineProperty, ct = (e, t, r) => () => {
	if (r) throw r[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (n) {
		throw r = [n], n;
	}
}, _r = (e, t) => {
	let r = {};
	for (var n in e) Pt(r, n, {
		get: e[n],
		enumerable: !0
	});
	return t || Pt(r, Symbol.toStringTag, { value: "Module" }), r;
};
function In(e) {
	nt = e;
}
function Tt(e) {
	return nt ? nt(e) : Promise.reject(/* @__PURE__ */ new Error(\`The script compiler's files were not provided ('\${e}').\`));
}
var nt, kt = ct((() => {
	nt = null;
}));
kt();
var Ut = Object.defineProperty, ge = (e, t) => {
	let r = {};
	for (var n in e) Ut(r, n, {
		get: e[n],
		enumerable: !0
	});
	return t || Ut(r, Symbol.toStringTag, { value: "Module" }), r;
}, ae = {
	Column: "column",
	Row: "row"
};
({ ...ae });
function et(e, t) {
	if (e === t) return !0;
	if (e && t && typeof e == "object" && typeof t == "object") {
		if (e.constructor !== t.constructor) return !1;
		let r, n, a;
		if (Array.isArray(e)) {
			if (r = e.length, r != t.length) return !1;
			for (n = r; n-- !== 0;) if (!et(e[n], t[n])) return !1;
			return !0;
		}
		if (e instanceof Map && t instanceof Map) {
			if (e.size !== t.size) return !1;
			for (n of e.entries()) if (!t.has(n[0])) return !1;
			for (n of e.entries()) if (!et(n[1], t.get(n[0]))) return !1;
			return !0;
		}
		if (e instanceof Set && t instanceof Set) {
			if (e.size !== t.size) return !1;
			for (n of e.entries()) if (!t.has(n[0])) return !1;
			return !0;
		}
		if (ArrayBuffer.isView(e) && ArrayBuffer.isView(t)) {
			if (r = e.length, r != t.length) return !1;
			for (n = r; n-- !== 0;) if (e[n] !== t[n]) return !1;
			return !0;
		}
		if (e.constructor === RegExp) return e.source === t.source && e.flags === t.flags;
		if (e.valueOf !== Object.prototype.valueOf) return e.valueOf() === t.valueOf();
		if (e.toString !== Object.prototype.toString) return e.toString() === t.toString();
		if (a = Object.keys(e), r = a.length, r !== Object.keys(t).length) return !1;
		for (n = r; n-- !== 0;) if (!Object.prototype.hasOwnProperty.call(t, a[n])) return !1;
		for (n = r; n-- !== 0;) {
			let o = a[n];
			if ((o !== "_owner" || !e.$$typeof) && !et(e[o], t[o])) return !1;
		}
		return !0;
	}
	return e != e && t != t;
}
function Rn(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object RegExp]" || t === "[object Date]" || (function(r) {
		return r.$$typeof === $n;
	})(e);
}
var $n = typeof Symbol == "function" && Symbol.for ? /* @__PURE__ */ Symbol.for("react.element") : 60103;
function kn(e) {
	return /* @__PURE__ */ (function(t) {
		return !!t && typeof t == "object";
	})(e) && !Rn(e);
}
function Be(e, t) {
	return t.clone !== !1 && t.isMergeableObject(e) ? Ee((r = e, Array.isArray(r) ? [] : {}), e, t) : e;
	var r;
}
function Ln(e, t, r) {
	return e.concat(t).map(function(n) {
		return Be(n, r);
	});
}
function jt(e) {
	return Object.keys(e).concat((function(t) {
		return Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(t).filter(function(r) {
			return Object.propertyIsEnumerable.call(t, r);
		}) : [];
	})(e));
}
function Bt(e, t) {
	try {
		return t in e;
	} catch {
		return !1;
	}
}
function Nn(e, t, r) {
	let n = {};
	return r.isMergeableObject(e) && jt(e).forEach(function(a) {
		n[a] = Be(e[a], r);
	}), jt(t).forEach(function(a) {
		(function(o, l) {
			return Bt(o, l) && !(Object.hasOwnProperty.call(o, l) && Object.propertyIsEnumerable.call(o, l));
		})(e, a) || (Bt(e, a) && r.isMergeableObject(t[a]) ? n[a] = (function(o, l) {
			if (!l.customMerge) return Ee;
			let s = l.customMerge(o);
			return typeof s == "function" ? s : Ee;
		})(a, r)(e[a], t[a], r) : n[a] = Be(t[a], r));
	}), n;
}
function Ee(e, t, r) {
	(r ||= {}).arrayMerge = r.arrayMerge || Ln, r.isMergeableObject = r.isMergeableObject || kn, r.cloneUnlessOtherwiseSpecified = Be;
	let n = Array.isArray(t);
	return n === Array.isArray(e) ? n ? r.arrayMerge(e, t, r) : Nn(e, t, r) : Be(t, r);
}
Ee.all = function(e, t) {
	if (!Array.isArray(e)) throw Error("first argument should be an array");
	return e.reduce(function(r, n) {
		return Ee(r, n, t);
	}, {});
};
var xr = ge({
	DonePromise: () => On,
	EmptyArray: () => Ke,
	EmptyObject: () => Mn,
	OSType: () => se,
	arrayMove: () => Zn,
	asNumber: () => Un,
	camelToPrettyCase: () => Fn,
	castToString: () => Qn,
	cloneObject: () => zn,
	consoleWithNoSource: () => la,
	deepEqual: () => et,
	deepFreeze: () => Nr,
	deepMerge: () => Ee,
	diffValues: () => Jn,
	findEqualOrGreater: () => Yn,
	findEqualOrLesser: () => qn,
	getFromPath: () => oa,
	getPlatform: () => Ie,
	isDefined: () => ea,
	isEmpty: () => ta,
	isEqualArrays: () => Cr,
	isEqualBounds: () => Xn,
	isNullOrUndefined: () => kr,
	isNumeric: () => jn,
	isObject: () => ze,
	isPromiseLike: () => ra,
	isRectInsideRect: () => na,
	isRectIntersect: () => Lr,
	mergeContentful: () => Wn,
	removeEmptyProperties: () => Ar,
	removeEqualValues: () => Rr,
	removeEqualValuesLayered: () => $r,
	removeListenerAll: () => Gn,
	roundAccurately: () => Kn,
	setToPath: () => ia,
	splitNumber: () => Bn,
	subtractRect: () => aa,
	textToKey: () => Pn,
	toSafeJSON: () => Ct,
	transpose: () => Hn,
	uuidV4: () => tt,
	validEnumValue: () => Dn
}), Ke = Object.freeze([]), Mn = Object.freeze({}), On = Promise.resolve(), Tr = (e) => e;
function Dn(e, t) {
	if (!Object.values(e).includes(t)) throw Error(\`Invalid type: \${t ?? "null"}. Must be one of: \${Object.values(e).join(", ")}.\`);
}
function Fn(e) {
	return e ? e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").replace(/^./, (t) => t.toUpperCase()) : "";
}
function Pn(e) {
	return e.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
}
var le = Array.from({ length: 256 }, (e, t) => (t + 256).toString(16).slice(1));
function tt() {
	let e = globalThis.crypto;
	if (e?.randomUUID) return e.randomUUID();
	if (e?.getRandomValues) {
		let t = e.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
		return t[6] = 15 & t[6] | 64, t[8] = 63 & t[8] | 128, le[t[0]] + le[t[1]] + le[t[2]] + le[t[3]] + "-" + le[t[4]] + le[t[5]] + "-" + le[t[6]] + le[t[7]] + "-" + le[t[8]] + le[t[9]] + "-" + le[t[10]] + le[t[11]] + le[t[12]] + le[t[13]] + le[t[14]] + le[t[15]];
	}
	return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(t) {
		let r = 16 * Math.random() | 0;
		return (t === "x" ? r : 3 & r | 8).toString(16);
	});
}
function Un(e) {
	let t = (function(r) {
		return 1 * r;
	})(e);
	return Number.isFinite(t) ? t : 0;
}
function jn(e) {
	let t = 1 * e;
	return Number.isFinite(t) && typeof t == "number";
}
var ft = [
	1,
	10,
	100,
	1e3,
	1e4,
	1e5,
	1e6,
	1e7,
	1e8,
	1e9,
	1e10,
	1e11,
	0xe8d4a51000,
	0x9184e72a000,
	0x5af3107a4000,
	0x38d7ea4c68000,
	0x2386f26fc10000
];
function Bn(e) {
	let t = Math.abs(e);
	if (!Number.isFinite(t)) return null;
	let r = Math.trunc(t), n = t - r, a;
	r > 2 ** 53 - 1 ? a = Number(r.toExponential().split("e")[1]) + 1 : (a = Math.ceil(Math.log10(r + 1)), ft[a] <= r && a++);
	let o = 0, l = 0, s = 15 - a;
	if (n > 0 && s > 0) {
		let c = ft[s];
		if (o = Math.round(n * c), o === c) r++, o = 0, r >= ft[a] && a++;
		else if (o > 0) for (l = s; o % 10 == 0;) o /= 10, l--;
	}
	return {
		ip: e < 0 ? -r : r,
		fp: o,
		ipLength: a,
		fpLength: l
	};
}
function Kn(e, t = 0) {
	if (e == null || !isFinite(e)) return null;
	let r = 10 ** t;
	return Number(Math.round(e * r) / r);
}
function zn(e) {
	return kr(e) ? e : JSON.parse(JSON.stringify(e));
}
var Vn = (e, t) => e === t;
function Cr(e, t, r) {
	if (e === t) return !0;
	if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length) return !1;
	r ||= Vn;
	let n = e.length;
	for (let a = 0; a < n; a++) if (!r(e[a], t[a])) return !1;
	return !0;
}
function Xn(e, t) {
	return e === t || !(!e || !t) && e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function ze(e) {
	return typeof e == "object" && !Array.isArray(e) && e !== null;
}
function Ar(e) {
	if (typeof e != "object" || Array.isArray(e) || e === null) return e;
	let t = e;
	return Object.keys(t).forEach(function(r) {
		t[r] && typeof t[r] == "object" ? Ar(t[r]) : t[r] !== null && t[r] !== void 0 || delete t[r], typeof t[r] == "object" && Object.keys(t[r]).length === 0 && delete t[r];
	}), Object.keys(e).length === 0 ? null : e;
}
function Gn(e, t) {
	if (!e) return Ke;
	let r = e.length;
	for (let n = 0; n < r; n++) {
		let a = e[n];
		a && a(t);
	}
	return Ke;
}
function Hn(e) {
	if (!e) return e;
	let t = e.length, r = e[0].length, n = [];
	for (let a = 0; a < r; a++) n[a] = Array(t);
	for (let a = 0; a < t; a++) {
		let o = e[a];
		for (let l = 0; l < r; l++) n[l][a] = o[l];
	}
	return n;
}
var Ir = (e, t) => !(e !== t && !Cr(e, t)) || !!e.isEqual?.(t);
function Rr(e, t, r = Ir) {
	if (e == null || e === t) return null;
	if (!e || typeof e != "object" || Array.isArray(e) || e.isImmutable?.()) return r(e, t) ? null : e;
	let n = Object.keys(e), a = n.length;
	if (a === 0) return null;
	let o = !1;
	for (let l = 0; l < a; l++) {
		let s = n[l];
		Rr(e[s], t?.[s], r) === null && (o = !0, delete e[s]);
	}
	return o && Object.keys(e).length === 0 ? null : void 0;
}
function $r(e, t, r = Ir) {
	if (e == null) return !0;
	if (!e || typeof e != "object" || Array.isArray(e) || e.isImmutable?.()) {
		let s, c = !1;
		for (let d = 0; !c && d < t.length; d++) t[d] !== void 0 && (c = !0, s = t[d]);
		return c && (e === s || r(e, s));
	}
	let n = Object.keys(e), a = n.length;
	if (a === 0) return !0;
	let o = t.length, l = !1;
	for (let s = 0; s < a; s++) {
		let c = n[s], d = [];
		for (let m = 0; m < o; m++) {
			let i = t[m]?.[c];
			i !== void 0 && d.push(i);
		}
		$r(e[c], d, r) && (l = !0, delete e[c]);
	}
	return l && Object.keys(e).length === 0;
}
function Wn(...e) {
	let t = e.length;
	if (t > 0 && e[t - 1] !== void 0 && !ze(e[t - 1])) return e[t - 1];
	let r = e[0] || {};
	for (let n = 1; n < t; n++) r = Ee(r, e[n] || {}, { arrayMerge: (a, o) => [...o] });
	return r;
}
function Jn(e, t) {
	let r = {}, n = Object.keys(t), a = n.length;
	for (let o = 0; o < a; o++) {
		let l = n[o], s = e[l], c = t[l];
		s !== c && (r[l] = s === void 0 ? c : s);
	}
	return Object.keys(r).length === 0 ? null : r;
}
function Yn(e, t, r = Tr) {
	let n = 0, a = e.length - 1;
	for (; n <= a;) {
		let o = Math.floor((n + a) / 2), l = r(e[o]);
		if (l === t) return o;
		l < t ? n = o + 1 : a = o - 1;
	}
	return n;
}
function qn(e, t, r = Tr) {
	let n = e.length - 1, a = 0;
	for (; n >= a;) {
		let o = Math.floor((n + a) / 2), l = r(e[o]);
		if (l === t) return o;
		l > t ? n = o - 1 : a = o + 1;
	}
	return n;
}
function Zn(e, t, r) {
	let n = e.slice();
	return n.splice(r < 0 ? n.length + r : r, 0, n.splice(t, 1)[0]), n;
}
function Qn(e) {
	return e == null || e === void 0 ? "" : typeof e == "string" ? e : "" + e;
}
function kr(e) {
	return e == null;
}
function ea(e) {
	return e != null;
}
function ta(e) {
	return e == null || e === "";
}
function ra(e) {
	return !!e && typeof e.then == "function";
}
function Lr(e, t) {
	return !(t.left > e.right || t.right < e.left || t.top > e.bottom || t.bottom < e.top);
}
function na(e, t) {
	return e.top >= t.top && e.bottom <= t.bottom && e.left >= t.left && e.right <= t.right;
}
function aa(e, t, r = !1) {
	if (!t) return [e];
	if (!Lr(e, t)) return [];
	let n = [], a = e, o = () => {
		t.top > a.top && t.top < a.bottom && (n.push({
			...a,
			bottom: t.top
		}), a = {
			...a,
			top: t.top
		});
	}, l = () => {
		t.bottom > a.top && t.bottom < a.bottom && (n.push({
			...a,
			top: t.bottom
		}), a = {
			...a,
			bottom: t.bottom
		});
	}, s = () => {
		t.right > a.left && t.right < a.right && (n.push({
			...a,
			left: t.right
		}), a = {
			...a,
			right: t.right
		});
	}, c = () => {
		t.left > a.left && t.left < a.right && (n.push({
			...a,
			right: t.left
		}), a = {
			...a,
			left: t.left
		});
	};
	return r ? (c(), s(), o(), l()) : (o(), l(), s(), c()), n;
}
function oa(e, t) {
	let r = t.split("."), n = e, a = r.length;
	for (let o = 0; o < a; o++) {
		let l = r[o];
		if (!n) return null;
		let s = n[l];
		if (typeof s == "function" && (s = s.bind(n)()), !s || !ze(s)) return s;
		n = s;
	}
	return n ?? null;
}
function ia(e, t, r) {
	let n = t.split("."), a = e;
	if (!a) throw Error("Can not set path to a null path.");
	let o = n.length;
	for (let l = 0; a && l < o - 1; l++) {
		let s = n[l], c = a[s];
		if (c ?? (c = {}, a[s] = c), !ze(c)) throw Error("Can not set path to a non object path.");
		a = c;
	}
	if (typeof r != "number" && typeof r != "boolean" && typeof r != "string" && !ze(r)) throw Error(\`Can not set path to \${r} that is not a a supported primitive.\`);
	return a[n[o - 1]] = r, e;
}
function la(...e) {
	return new Promise((t) => {
		setTimeout(() => {
			Function("console.log.apply(console, arguments)").apply(null, e), t();
		});
	});
}
var se = {
	Windows: "windows",
	MacOS: "macos",
	IOS: "ios",
	Linux: "linux",
	Android: "android",
	Safari: "safari",
	Firefox: "firefox",
	Unknown: "unknown"
};
function Ie() {
	let e = globalThis.navigator !== void 0 && globalThis.navigator.userAgent ? globalThis.navigator.userAgent.toLowerCase() : "";
	return e ? /(win32|win64|windows|wince)/i.test(e) ? se.Windows : /(macintosh|macintel|macppc|mac68k|macos)/i.test(e) ? se.MacOS : /(iphone|ipad|ipod)/i.test(e) ? se.IOS : /android/.test(e) ? se.Android : /linux/.test(e) ? se.Linux : /^((?!chrome|android|).)*safari/i.test(e) ? se.Safari : /^((?!chrome|android|Seamonkey).)*firefox/i.test(e) ? se.Firefox : se.Unknown : se.Unknown;
}
function Nr(e) {
	Object.freeze(e);
	let t = e;
	return Object.keys(t).forEach((r) => {
		typeof t[r] != "object" || t[r] === null || Object.isFrozen(t[r]) || Nr(t[r]);
	}), e;
}
function Ct(e) {
	if (typeof e != "object" || !e) return e;
	if (typeof e.toJSON == "function") return e.toJSON();
	if (Array.isArray(e)) return e.map((r) => Ct(r));
	if (typeof e.toString == "function" && e.toString !== Object.prototype.toString) return e.toString();
	let t = {};
	for (let r in e) e.hasOwnProperty(r) && (t[r] = Ct(e[r]));
	return t;
}
ge({
	EmptyCell: () => Mr,
	EmptyRange: () => sa,
	EmptyRanges: () => ca,
	EmptySelection: () => ua,
	InsertCutShift: () => ve,
	cellToRange: () => pa,
	classifyInsertCut: () => _a,
	columnFirstCellComparator: () => Ur,
	columnFirstRangeComparator: () => Or,
	createCellComparator: () => Vr,
	createConflatingRanges: () => Ea,
	createRangeComparator: () => zr,
	defaultRange: () => ba,
	extendRangeToIntersectingRanges: () => Yr,
	extendRangeToUnionRanges: () => ga,
	intersectRanges: () => Wr,
	isCellWithinRange: () => da,
	isEqualCells: () => Xr,
	isEqualRanges: () => Lt,
	isEqualRangesArrays: () => Hr,
	isEqualSelectionCoords: () => Jr,
	isRangeWithinRange: () => Gr,
	isRangesIntersect: () => Nt,
	isRefusedInsertCut: () => xa,
	isSingleCell: () => fa,
	isValidRange: () => ma,
	mergeRangeCoordValues: () => Zr,
	reverseColumnFirstCellComparator: () => Kr,
	reverseColumnFirstRangeComparator: () => Pr,
	reverseRowFirstCellComparator: () => Br,
	reverseRowFirstRangeComparator: () => Fr,
	rowFirstCellComparator: () => jr,
	rowFirstRangeComparator: () => Dr,
	sanitizeRange: () => qr,
	sanitizeRangeArray: () => wa,
	translateRange: () => ya,
	unionRanges: () => At,
	unionRangesArrays: () => ha
});
var Mr = Object.freeze({
	colIndex: 0,
	rowIndex: 0
}), sa = Object.freeze({
	colStart: 0,
	rowStart: 0,
	colEnd: 0,
	rowEnd: 0
}), ca = Ke, ua = Object.freeze({
	cell: Mr,
	ranges: Ke,
	rangeIndex: -1
});
function Or(e, t) {
	return e.colStart === t.colStart ? e.rowStart - t.rowStart : e.colStart - t.colStart;
}
function Dr(e, t) {
	return e.rowStart === t.rowStart ? e.colStart - t.colStart : e.rowStart - t.rowStart;
}
function Fr(e, t) {
	return e.rowEnd === t.rowEnd ? t.colEnd - e.colEnd : t.rowEnd - e.rowEnd;
}
function Pr(e, t) {
	return e.colEnd === t.colEnd ? t.rowEnd - e.rowEnd : t.colEnd - e.colEnd;
}
function Ur(e, t) {
	return e.colIndex === t.colIndex ? e.rowIndex - t.rowIndex : e.colIndex - t.colIndex;
}
function jr(e, t) {
	return e.rowIndex === t.rowIndex ? e.colIndex - t.colIndex : e.rowIndex - t.rowIndex;
}
function Br(e, t) {
	return e.rowIndex === t.rowIndex ? t.colIndex - e.colIndex : t.rowIndex - e.rowIndex;
}
function Kr(e, t) {
	return e.colIndex === t.colIndex ? t.rowIndex - e.rowIndex : t.colIndex - e.colIndex;
}
function zr(e = ae.Row, t = !1) {
	return t ? e === ae.Column ? Pr : Fr : e === ae.Column ? Or : Dr;
}
function Vr(e = ae.Row, t = !1) {
	return t ? e === ae.Column ? Kr : Br : e === ae.Column ? Ur : jr;
}
function Xr(e, t) {
	return e === t || !(!e || !t) && e.rowIndex === t.rowIndex && e.colIndex === t.colIndex && e.scope === t.scope;
}
function Lt(e, t) {
	return e === t || !(!e || !t) && e.rowStart === t.rowStart && e.rowEnd === t.rowEnd && e.colStart === t.colStart && e.colEnd === t.colEnd && e.scope === t.scope;
}
function da(e, t) {
	if (!e || !t) return !1;
	let r = e.rowIndex;
	if (r < t.rowStart || r > t.rowEnd) return !1;
	let n = e.colIndex;
	return !(n < t.colStart || n > t.colEnd);
}
function Gr(e, t) {
	return !(!e || !t) && !(e.rowStart < t.rowStart || e.rowEnd > t.rowEnd) && !(e.colStart < t.colStart || e.colEnd > t.colEnd);
}
function Nt(e, t) {
	return !(!e || !t) && !(e.colStart > t.colEnd || t.colStart > e.colEnd) && !(e.rowStart > t.rowEnd || t.rowStart > e.rowEnd);
}
function Hr(e, t) {
	if (e === t) return !0;
	if (!e || !t || e.length !== t.length) return !1;
	for (let r = 0; r < e.length; r++) if (!Lt(e[r], t[r])) return !1;
	return !0;
}
function fa(e) {
	return !!e && e.rowEnd === e.rowStart && e.colStart === e.colEnd;
}
function pa(e, t) {
	if (!e) return null;
	let r = t;
	return r || (r = { ...e }, delete r.colIndex, delete r.rowIndex), r.colStart = e.colIndex ?? 0, r.rowStart = e.rowIndex ?? 0, r.colEnd = e.colIndex ?? 0, r.rowEnd = e.rowIndex ?? 0, r;
}
function Wr(e, t, r) {
	if (!e) return r ? t : { ...t };
	if (!t) return r ? e : { ...e };
	if (!e && !t || e.rowStart > t.rowEnd || e.rowEnd < t.rowStart || e.colStart > t.colEnd || e.colEnd < t.colStart) return null;
	let n = Math.max(e.colStart, t.colStart), a = Math.max(e.rowStart, t.rowStart), o = Math.min(e.colEnd, t.colEnd), l = Math.min(e.rowEnd, t.rowEnd), s = r;
	return s ? (s.colStart = n, s.rowStart = a, s.colEnd = o, s.rowEnd = l) : s = {
		colStart: n,
		rowStart: a,
		colEnd: o,
		rowEnd: l
	}, s;
}
function At(e, t, r) {
	if (!e && !t) return null;
	if (!e) return r ? t : { ...t };
	if (!t) return r ? e : { ...e };
	let n = Math.min(e.colStart, t.colStart), a = Math.min(e.rowStart, t.rowStart), o = Math.max(e.colEnd, t.colEnd), l = Math.max(e.rowEnd, t.rowEnd), s = r;
	return s ? (s.colStart = n, s.rowStart = a, s.colEnd = o, s.rowEnd = l) : s = {
		colStart: n,
		rowStart: a,
		colEnd: o,
		rowEnd: l
	}, s;
}
function Jr(e, t) {
	return e === t || !(!e || !t) && e.rangeIndex === t.rangeIndex && !!Xr(e.cell, t.cell) && Hr(e.ranges, t.ranges);
}
function ha(e, t, r) {
	if (!e || e.length === 0) return null;
	if (e.length === 1 && !t) return e[0];
	let n = e[0];
	for (let a = 1; a < e.length; a++) n = At(n, e[a], r);
	return t && (n = At(n, t, r)), n;
}
function ma(e) {
	return !!e && !(typeof e.colStart != "number" || e.colStart < 0) && !(typeof e.colEnd != "number" || e.colEnd < e.colStart) && !(typeof e.rowStart != "number" || e.rowStart < 0) && !(typeof e.rowEnd != "number" || e.rowEnd < e.rowStart);
}
function ga(e, t) {
	if (!t || t.length === 0) return e;
	let r = e, n = null;
	for (; !Lt(r, n);) n = r, r = Yr(n, t);
	return r;
}
function Yr(e, t) {
	if (!t || t.length === 0) return e;
	let r = { ...e };
	for (let n = 0; n < t.length; n++) {
		let a = t[n];
		Nt(r, a) && (r.rowStart = Math.min(r.rowStart, a.rowStart), r.colStart = Math.min(r.colStart, a.colStart), r.rowEnd = Math.max(r.rowEnd, a.rowEnd), r.colEnd = Math.max(r.colEnd, a.colEnd));
	}
	return r;
}
function ya(e, t = -e.rowStart, r = -e.colStart, n) {
	return n ? (n.colStart = e.colStart + r, n.rowStart = e.rowStart + t, n.colEnd = e.colEnd + r, n.rowEnd = e.rowEnd + t, n) : {
		colStart: e.colStart + r,
		rowStart: e.rowStart + t,
		colEnd: e.colEnd + r,
		rowEnd: e.rowEnd + t
	};
}
function qr(e, t) {
	return e ? e.scope ? {
		colStart: e.colIndex ?? e.colStart ?? t?.colStart ?? 0,
		rowStart: e.rowIndex ?? e.rowStart ?? t?.rowStart ?? 0,
		colEnd: e.colIndex ?? e.colEnd ?? t?.colEnd ?? 0,
		rowEnd: e.rowIndex ?? e.rowEnd ?? t?.rowEnd ?? 0,
		scope: e.scope
	} : {
		colStart: e.colIndex ?? e.colStart ?? t?.colStart ?? 0,
		rowStart: e.rowIndex ?? e.rowStart ?? t?.rowStart ?? 0,
		colEnd: e.colIndex ?? e.colEnd ?? t?.colEnd ?? 0,
		rowEnd: e.rowIndex ?? e.rowEnd ?? t?.rowEnd ?? 0
	} : null;
}
function wa(e, t) {
	if (!e) return null;
	let r = e.length, n = Array(r);
	for (let a = 0; a < r; a++) n[a] = qr(e[a], t);
	return n;
}
function ba(e, t, r) {
	return e ? r ? (r.colStart = e.colStart ?? t.colStart, r.rowStart = e.rowStart ?? t.rowStart, r.colEnd = e.colEnd ?? t.colEnd, r.rowEnd = e.rowEnd ?? t.rowEnd, r) : {
		colStart: e.colStart ?? t.colStart,
		rowStart: e.rowStart ?? t.rowStart,
		colEnd: e.colEnd ?? t.colEnd,
		rowEnd: e.rowEnd ?? t.rowEnd
	} : t;
}
var Sa = [null, null], va = (e, t, r) => {
	if (e[0].value === e[1].value) return t;
};
function Zr(e, t = 2, r, n = ae.Row, a) {
	let o = [...e];
	if (t <= 0 || e.length <= 1) return o;
	let l = n === ae.Column, s = 0, c = !1;
	do {
		let d = o.sort(zr(l ? ae.Row : ae.Column));
		o = [], o.push(d[0]);
		let m = d.length, i = 0, f = d[0], b = f.colStart, S = f.rowStart, L = f.colEnd, C = f.rowEnd;
		for (let h = 1; h < m; h++) {
			let y = d[h], w = !1;
			if (w = l ? f && S === y.rowStart && C === y.rowEnd && L + 1 === y.colStart : f && b === y.colStart && L === y.colEnd && C + 1 === y.rowStart, w) {
				let D = {
					colStart: b,
					rowStart: S,
					colEnd: l ? y.colEnd : L,
					rowEnd: l ? C : y.rowEnd
				};
				if (f.value !== void 0 && (D.value = f.value), r) {
					let z = a ?? [null, null];
					z[0] = f, z[1] = y, D = r(z, D, n);
				}
				if (D) {
					o[i] = D, c = !0, f = D, b = f.colStart, S = f.rowStart, L = f.colEnd, C = f.rowEnd;
					continue;
				}
			}
			o[++i] = y, f = y, b = f.colStart, S = f.rowStart, L = f.colEnd, C = f.rowEnd;
		}
		s++, l = !l, s === 1 && (c = !0);
	} while (s < t && c && o.length > 1);
	return o;
}
function Ea(e, t = !1) {
	let r = [], n, a = null, o = -(2 ** 53 - 1), l = -(2 ** 53 - 1);
	return {
		append: (s, c, d) => {
			let m = !0, i = d !== void 0;
			if (i) {
				let S = e ? e(n, d, t) : n === d ? d : void 0;
				S === void 0 ? m = !1 : d = S;
			}
			if (m && c === l + 1 && s === o) return t ? a.rowEnd = c : a.colEnd = c, l = c, void (n = d);
			a && r.push(a);
			let f = t ? s : c, b = t ? c : s;
			a = {
				colStart: f,
				rowStart: b,
				colEnd: f,
				rowEnd: b
			}, i && (a.value = d), o = s, l = c, n = d;
		},
		done: (s) => (a &&= (r.push(a), null), s ? Zr(r, 3, s === !0 ? va : s, t ? ae.Column : ae.Row, Sa) : r)
	};
}
var ve = {
	Close: "close",
	Blank: "blank",
	Inside: "inside",
	Tear: "tear"
};
function _a(e, t, r) {
	let n = r === ae.Row;
	return (n ? e.colStart === t.colStart && e.colEnd === t.colEnd : e.rowStart === t.rowStart && e.rowEnd === t.rowEnd) ? (n ? t.rowStart > e.rowStart && t.rowStart <= e.rowEnd : t.colStart > e.colStart && t.colStart <= e.colEnd) ? ve.Inside : ve.Close : (n ? e.rowEnd >= t.rowStart && e.colStart <= t.colEnd && e.colEnd >= t.colStart : e.colEnd >= t.colStart && e.rowStart <= t.rowEnd && e.rowEnd >= t.rowStart) ? ve.Tear : ve.Blank;
}
function xa(e) {
	return e === ve.Inside || e === ve.Tear;
}
var q = {
	Up: "up",
	Down: "down",
	Left: "left",
	Right: "right"
}, G = {
	Html: "text/html",
	Plain: "text/plain",
	Png: "image/png"
};
ge({
	findNextCellWithinSelection: () => Qr,
	traverseHiddenHeaders: () => pe
});
function pe(e, t, r, n) {
	if (!e) return t;
	let a = t, o = r === q.Right || r === q.Down;
	for (;;) {
		let l = e(a, !o);
		if (l === 0) return a;
		let s = o ? a + l : a - l;
		if (n !== void 0 && (o ? s > n : s < n)) return n;
		a = s;
	}
}
function Qr(e, t = q.Right, r, n, a, o = null) {
	if (o && Jr(o, e)) return e;
	let l = e.ranges, s = e.rangeIndex, c = l[s];
	if (!Nt({
		rowStart: e.cell.rowIndex,
		colStart: e.cell.colIndex,
		rowEnd: e.cell.rowIndex,
		colEnd: e.cell.colIndex
	}, c)) return e;
	let d = { ...e.cell }, m = s;
	switch (t) {
		case q.Right:
			d.colIndex = pe(a, d.colIndex + 1, t, c.colEnd + 1);
			break;
		case q.Left:
			d.colIndex = pe(a, d.colIndex - 1, t, c.colStart - 1);
			break;
		case q.Down:
			d.rowIndex = pe(n, d.rowIndex + 1, t, c.rowEnd + 1);
			break;
		case q.Up: d.rowIndex = pe(n, d.rowIndex - 1, t, c.rowStart - 1);
	}
	let i = (S) => {
		if (S) {
			m = s >= l.length - 1 ? 0 : s + 1;
			let L = l[m];
			d = {
				colIndex: L.colStart,
				rowIndex: L.rowStart
			};
		} else {
			m = s <= 0 ? l.length - 1 : s - 1;
			let L = l[m];
			d = {
				colIndex: L.colEnd,
				rowIndex: L.rowEnd
			};
		}
	};
	if (t === q.Right && d.colIndex > c.colEnd && d.rowIndex === c.rowEnd) i(!0);
	else if (t === q.Left && d.colIndex < c.colStart && d.rowIndex === c.rowStart) i(!1);
	else if (t === q.Down && d.colIndex === c.colEnd && d.rowIndex > c.rowEnd) i(!0);
	else if (t === q.Up && d.colIndex === c.colStart && d.rowIndex < c.rowStart) i(!1);
	else {
		let S = d.rowIndex, L = d.colIndex;
		switch (t) {
			case q.Right:
				L > c.colEnd && (S = pe(n, S + 1, t, c.rowEnd + 1), L = c.colStart, S > c.rowEnd && (S = c.rowStart));
				break;
			case q.Left:
				L < c.colStart && (S = pe(n, S - 1, t, c.rowStart - 1), L = c.colEnd, S < c.rowStart && (S = c.rowEnd));
				break;
			case q.Down:
				S > c.rowEnd && (L = pe(a, L + 1, t, c.colEnd + 1), S = c.rowStart, L > c.colEnd && (L = c.colStart));
				break;
			case q.Up: S < c.rowStart && (L = pe(a, L - 1, t, c.colStart - 1), S = c.rowEnd, L < c.colStart && (L = c.colEnd));
		}
		d = {
			rowIndex: S,
			colIndex: L
		};
	}
	let f = r(d);
	if (!Gr(f, c)) {
		let S = Wr(f, c);
		S && (f = S);
	}
	let b = {
		rowStart: pe(n, f.rowStart, q.Down, f.rowEnd),
		colStart: pe(a, f.colStart, q.Right, f.colEnd),
		rowEnd: pe(n, f.rowEnd, q.Up, f.rowStart),
		colEnd: pe(a, f.colEnd, q.Left, f.colStart)
	};
	if (b.rowStart !== d.rowIndex || b.colStart !== d.colIndex) {
		switch (t) {
			case q.Right:
				l[m].colStart === b.colStart && l[m].colEnd === b.colEnd && (d.rowIndex = b.rowEnd), d.colIndex = b.colEnd;
				break;
			case q.Left:
				l[m].colStart === b.colStart && l[m].colEnd === b.colEnd && (d.rowIndex = b.rowStart), d.rowIndex === b.rowStart ? d.colIndex = b.colStart + 1 : d.colIndex = b.colStart;
				break;
			case q.Down:
				l[m].rowStart === b.rowStart && l[m].rowEnd === b.rowEnd && (d.colIndex = b.colEnd), d.rowIndex = b.rowEnd;
				break;
			case q.Up: l[m].rowStart === b.rowStart && l[m].rowEnd === b.rowEnd && (d.colIndex = b.colStart), d.colIndex === b.colStart ? d.rowIndex = b.rowStart + 1 : d.rowIndex = b.rowStart;
		}
		return Qr({
			cell: d,
			ranges: e.ranges,
			rangeIndex: m
		}, t, r, n, a, o ?? e);
	}
	return {
		ranges: e.ranges,
		cell: d,
		rangeIndex: m
	};
}
var Ta, Le = (e, t) => {
	if (e.length >= t) return e;
	let r = new Int32Array(Math.max(t, 2 * e.length));
	return r.set(e), r;
}, Ne = /* @__PURE__ */ new Int32Array(1024), pt = (e) => (Ne.length < e && (Ne = new Int32Array(Math.max(e, 2 * Ne.length))), Ne.fill(0, 0, e), Ne), Ca = class {
	constructor(e, t, r, n) {
		this._nextOrder = 0, this._activeLen = 0, this._events = /* @__PURE__ */ new Int32Array(64), this._hasBand = !1, this._bandStart = 0, this._bandEnd = 0, this._rMinS = /* @__PURE__ */ new Int32Array(64), this._rMinE = /* @__PURE__ */ new Int32Array(64), this._rOff = /* @__PURE__ */ new Int32Array(65), this._rCount = 0, this._pool = /* @__PURE__ */ new Int32Array(256), this._overlaps = /* @__PURE__ */ new Int32Array(16), this._rInter = null, this._region = -1, this._major = 0, this._minor = 0, this._done = !1, this.rowStart = 0, this.rowEnd = 0, this.colStart = 0, this.colEnd = 0, this.cellRow = 0, this.cellCol = 0, this.intersection = null, this._isColumn = r, this._isReverse = n, this._store = e;
		let a = e.count;
		this._n = a;
		let o = new Int32Array(a), l = new Int32Array(a), s = new Int32Array(a), c = new Int32Array(a), d = r ? e.colS : e.rowS, m = r ? e.colE : e.rowE, i = r ? e.rowS : e.colS, f = r ? e.rowE : e.colE;
		for (let h = 0; h < a; h++) n ? (o[h] = -m[h], l[h] = -d[h], s[h] = -f[h], c[h] = -i[h]) : (o[h] = d[h], l[h] = m[h], s[h] = i[h], c[h] = f[h]);
		this._M0 = o, this._M1 = l, this._m0 = s, this._m1 = c;
		let b = r ? t.colStart : t.rowStart, S = r ? t.colEnd : t.rowEnd, L = S - b + 1, C = new Int32Array(a);
		if (a < 256 || L > 16 * a) {
			for (let h = 0; h < a; h++) C[h] = h;
			C.sort((h, y) => o[h] - o[y] || h - y);
		} else {
			let h = n ? -S : b, y = pt(L + 1);
			for (let w = 0; w < a; w++) y[o[w] - h + 1]++;
			for (let w = 1; w <= L; w++) y[w] += y[w - 1];
			for (let w = 0; w < a; w++) C[y[o[w] - h]++] = w;
		}
		this._order = C, this._active = new Int32Array(Math.min(2 * a, 1024)), this._scratch = new Int32Array(this._active.length);
	}
	_stable(e) {
		return this._isReverse ? this._n - 1 - e : e;
	}
	_compareEvents(e, t) {
		let r = e >> 1, n = t >> 1, a = 1 & e, o = 1 & t, l = this._m0, s = this._m1, c = a ? s[r] : l[r], d = o ? s[n] : l[n];
		if (c !== d) return c - d;
		if (a !== o) return a - o;
		let m = a ? l[r] : s[r], i = o ? l[n] : s[n];
		return m === i ? this._stable(r) - this._stable(n) : m - i;
	}
	_sortEvents(e, t, r, n) {
		let a = n - r + 1;
		if (t < 256 || a > 16 * t) return e.subarray(0, t).sort((i, f) => this._compareEvents(i, f)), e;
		let o = this._m0, l = this._m1, s = e, c = this._scratch;
		c.length < t && (c = this._scratch = new Int32Array(t));
		let d = pt(a + 1);
		for (let i = 0; i < t; i++) {
			let f = s[i];
			d[(1 & f ? o[f >> 1] : l[f >> 1]) - r + 1]++;
		}
		for (let i = 1; i <= a; i++) d[i] += d[i - 1];
		for (let i = 0; i < t; i++) {
			let f = s[i];
			c[d[(1 & f ? o[f >> 1] : l[f >> 1]) - r]++] = f;
		}
		let m = 0;
		for (let i = 0; i < t; i++) 1 & c[i] || (s[m++] = c[i]);
		for (let i = 0; i < t; i++) 1 & ~c[i] || (s[m++] = c[i]);
		d = pt(a + 1);
		for (let i = 0; i < t; i++) {
			let f = s[i];
			d[(1 & f ? l[f >> 1] : o[f >> 1]) - r + 1]++;
		}
		for (let i = 1; i <= a; i++) d[i] += d[i - 1];
		for (let i = 0; i < t; i++) {
			let f = s[i];
			c[d[(1 & f ? l[f >> 1] : o[f >> 1]) - r]++] = f;
		}
		return this._scratch = s, this._events = c, c;
	}
	_advanceBand() {
		let e = this._n, t = this._M0, r = this._M1, n = this._order, a, o = this._active, l = this._activeLen;
		if (this._hasBand) {
			let i = this._bandEnd, f = 0;
			for (let b = 0; b < l; b++) {
				let S = o[b];
				r[S >> 1] > i && (o[f++] = S);
			}
			l = f;
		}
		let s = this._nextOrder;
		if (l > 0) a = this._bandEnd + 1;
		else {
			if (s >= e) return this._activeLen = 0, this._done = !0, !1;
			a = t[n[s]];
		}
		let c = s;
		for (; c < e && t[n[c]] === a;) c++;
		let d = c - s;
		if (d > 0) {
			let i = 2 * d, f = this._events;
			f.length < i && (f = this._events = new Int32Array(Math.max(i, 2 * f.length)));
			let b = this._m0, S = this._m1, L = 2 ** 53 - 1, C = -(2 ** 53 - 1), h = 0;
			if (this._isReverse) for (let z = c - 1; z >= s; z--) {
				let N = n[z];
				f[h++] = N << 1, f[h++] = N << 1 | 1, b[N] < L && (L = b[N]), S[N] > C && (C = S[N]);
			}
			else for (let z = s; z < c; z++) {
				let N = n[z];
				f[h++] = N << 1, f[h++] = N << 1 | 1, b[N] < L && (L = b[N]), S[N] > C && (C = S[N]);
			}
			let y = this._sortEvents(f, i, L, C), w = l + i, D = this._scratch;
			if ((D === y || D.length < w) && (D = new Int32Array(Math.max(w, 2 * o.length))), l === 0) D.set(y.subarray(0, i));
			else {
				let z = 0, N = 0, R = 0;
				for (; z < l && N < i;) this._compareEvents(o[z], y[N]) <= 0 ? D[R++] = o[z++] : D[R++] = y[N++];
				for (; z < l;) D[R++] = o[z++];
				for (; N < i;) D[R++] = y[N++];
			}
			this._scratch = o.length >= D.length ? o : new Int32Array(D.length), o = this._active = D, l = w;
		}
		this._activeLen = l, this._nextOrder = c;
		let m = c < e ? t[n[c]] - 1 : 2 ** 53 - 1;
		for (let i = 0; i < l; i++) {
			let f = r[o[i] >> 1];
			f < m && (m = f);
		}
		return this._bandStart = a, this._bandEnd = m, this._hasBand = !0, this._sweepBand(), !0;
	}
	_sweepBand() {
		let e = this._active, t = this._activeLen, r = this._m0, n = this._m1, a = this._rMinS, o = this._rMinE, l = this._rOff, s = this._pool, c = this._overlaps, d = 0, m = 0, i = 0, f = 0, b = (S, L) => {
			i >= a.length && (a = this._rMinS = Le(a, i + 1), o = this._rMinE = Le(o, i + 1), l = this._rOff = Le(l, a.length + 1)), a[i] = S, o[i] = L, l[i] = m, i++, m + d > s.length && (s = this._pool = Le(s, m + d));
			for (let C = 0; C < d; C++) s[m++] = c[C];
		};
		for (let S = 0; S < t; S++) {
			let L = e[S], C = L >> 1;
			if (1 & L) {
				let h = n[C];
				f <= h && b(f, h);
				let y = d - 1;
				for (; y >= 0 && c[y] !== C;) y--;
				if (y !== -1) {
					for (let w = y + 1; w < d; w++) c[w - 1] = c[w];
					d--;
				}
				f = h + 1;
			} else {
				let h = r[C];
				d > 0 && f < h && b(f, h - 1), d >= c.length && (c = this._overlaps = Le(c, d + 1));
				let y = d;
				for (; y > 0 && c[y - 1] > C;) c[y] = c[y - 1], y--;
				c[y] = C, d++, f = h;
			}
		}
		l[i] = m, this._rCount = i, this._region = -1, this._rInter = null;
	}
	_setRegion(e) {
		let t = this._isReverse, r = t ? 0 - this._bandEnd : this._bandStart, n = t ? 0 - this._bandStart : this._bandEnd, a = this._rMinS[e], o = this._rMinE[e], l = t ? 0 - o : a, s = t ? 0 - a : o;
		this._isColumn ? (this.colStart = r, this.colEnd = n, this.rowStart = l, this.rowEnd = s) : (this.rowStart = r, this.rowEnd = n, this.colStart = l, this.colEnd = s);
		let c = this._rInter;
		if (c) {
			let d = c[e];
			d ||= c[e] = this._materialize(e), this.intersection = d;
		} else this.intersection = this._materialize(e);
	}
	nextRegion() {
		if (this._done) return !1;
		let e = this._region + 1;
		for (; !this._hasBand || e >= this._rCount;) {
			if (!this._advanceBand()) return !1;
			e = 0;
		}
		return this._region = e, this._setRegion(e), !0;
	}
	_setCell(e) {
		let t = this._isReverse, r = t ? 0 - this._major : this._major, n = t ? 0 - this._minor : this._minor;
		this._isColumn ? (this.cellCol = r, this.cellRow = n) : (this.cellRow = r, this.cellCol = n), e !== this._region && (this._region = e, this._setRegion(e));
	}
	_enterBandByCell() {
		this._rInter = this._bandEnd > this._bandStart ? Array(this._rCount) : null, this._major = this._bandStart;
	}
	nextCell() {
		if (this._done) return !1;
		let e = this._region;
		if (!this._hasBand || e < 0) {
			if (!this._hasBand) {
				if (!this._advanceBand()) return !1;
				this._enterBandByCell();
			}
			return this._minor = this._rMinS[0], this._setCell(0), !0;
		}
		let t = this._minor + 1;
		if (t <= this._rMinE[e]) return this._minor = t, this._setCell(e), !0;
		if (e++, e >= this._rCount && (e = 0, ++this._major > this._bandEnd)) {
			if (!this._advanceBand()) return !1;
			this._enterBandByCell();
		}
		return this._minor = this._rMinS[e], this._setCell(e), !0;
	}
	seekCell(e, t) {
		if (this._done) return !1;
		let r = this._isReverse, n = this._isColumn ? t : e, a = this._isColumn ? e : t;
		if (r && (n = -n, a = -a), this._hasBand && this._region >= 0 && (n < this._major || n === this._major && a <= this._minor)) return this.nextCell();
		for (;;) {
			if (!this._hasBand || n > this._bandEnd) {
				if (!this._advanceBand()) return !1;
				this._enterBandByCell();
				continue;
			}
			if (n < this._bandStart) return this._major = this._bandStart, this._minor = this._rMinS[0], this._setCell(0), !0;
			this._major = n;
			let o = this._rMinE, l = 0, s = this._rCount;
			for (; l < s;) {
				let c = l + s >>> 1;
				o[c] < a ? l = c + 1 : s = c;
			}
			if (l < this._rCount) {
				let c = this._rMinS[l];
				return this._minor = c > a ? c : a, this._setCell(l), !0;
			}
			if (!(++this._major > this._bandEnd)) return this._minor = this._rMinS[0], this._setCell(0), !0;
			if (!this._advanceBand()) return !1;
			this._enterBandByCell();
		}
	}
}, He = Object.freeze({
	done: !0,
	value: void 0
});
(function(e) {
	class t extends Ca {
		constructor(...a) {
			super(...a), this._reuseOverlaps = null;
		}
		_materialize(a) {
			let o = this._rOff, l = this._pool, s = this._store.value, c = o[a], d = o[a + 1], m = this._reuseOverlaps;
			m ? m.length = 0 : m = [];
			for (let i = c; i < d; i++) m.push(s[l[i]]);
			return m;
		}
	}
	class r {
		constructor(a, o) {
			if (this._sweep = null, this._isByCell = !1, this._cellComparator = null, this._lastCell = null, this._reuse = null, !a || a.length === 0) return;
			let l, s = !0, c = !1, d = !1;
			if (o && (s = (o.axis ?? ae.Column) !== ae.Row, c = o.reverse ?? !1, d = o.byCell ?? !1, l = o.reuseIterator), this._isByCell = d, l) {
				let y = typeof l == "boolean" ? {
					done: !1,
					value: {
						cell: null,
						range: null,
						overlaps: null
					}
				} : l;
				y.done = !1;
				let w = y.value;
				w ||= y.value = {
					cell: null,
					range: null,
					overlaps: null
				}, w.range || (w.range = {
					colStart: 0,
					rowStart: 0,
					colEnd: 0,
					rowEnd: 0
				}), w.cell = d ? w.cell ?? {
					colIndex: -1,
					rowIndex: -1
				} : null, this._reuse = y;
			}
			let m = a.length, i = {
				count: m,
				rowS: new Int32Array(m),
				rowE: new Int32Array(m),
				colS: new Int32Array(m),
				colE: new Int32Array(m),
				type: new Uint16Array(m),
				value: [],
				keys: ["range"]
			}, f = 2 ** 53 - 1, b = -(2 ** 53 - 1), S = 2 ** 53 - 1, L = -(2 ** 53 - 1);
			for (let y = 0; y < m; y++) {
				let w = a[y];
				i.rowS[y] = w.rowStart, i.rowE[y] = w.rowEnd, i.colS[y] = w.colStart, i.colE[y] = w.colEnd, i.value.push(w), w.rowStart < f && (f = w.rowStart), w.rowEnd > b && (b = w.rowEnd), w.colStart < S && (S = w.colStart), w.colEnd > L && (L = w.colEnd);
			}
			let C = {
				rowStart: f,
				rowEnd: b,
				colStart: S,
				colEnd: L
			}, h = this._sweep = new t(i, C, s, c);
			d ? this._cellComparator = Vr(s ? ae.Column : ae.Row, c) : l && (h._reuseOverlaps = []);
		}
		next(a) {
			let o = this._sweep;
			if (!o) return He;
			let l = this._isByCell, s;
			if (a) {
				if (!l) throw Error("nextCell is only supported when byCell is true");
				let i = this._lastCell;
				if (i && this._cellComparator(i, a) >= 0) throw Error("nextCell must be after the current iteration cell");
				s = o.seekCell(a.rowIndex, a.colIndex);
			} else s = l ? o.nextCell() : o.nextRegion();
			if (!s) return this._sweep = null, He;
			let c = this._reuse;
			if (c) {
				let i = c.value;
				c.done = !1;
				let f = i.range;
				if (f.colStart = o.colStart, f.rowStart = o.rowStart, f.colEnd = o.colEnd, f.rowEnd = o.rowEnd, l) {
					let b = i.cell;
					b.colIndex = o.cellCol, b.rowIndex = o.cellRow;
					let S = this._lastCell;
					S ||= this._lastCell = {
						colIndex: 0,
						rowIndex: 0
					}, S.colIndex = o.cellCol, S.rowIndex = o.cellRow;
				}
				return i.overlaps = o.intersection, c;
			}
			let d = null, m = o.intersection;
			return l && (d = this._lastCell = {
				colIndex: o.cellCol,
				rowIndex: o.cellRow
			}, m = m.slice()), {
				done: !1,
				value: {
					cell: d,
					range: {
						colStart: o.colStart,
						rowStart: o.rowStart,
						colEnd: o.colEnd,
						rowEnd: o.rowEnd
					},
					overlaps: m
				}
			};
		}
		return(a) {
			return He;
		}
		throw(a) {
			return He;
		}
		[Symbol.iterator]() {
			return this;
		}
	}
	e.IteratorInstance = r;
})(Ta ||= {});
var Aa = class {
	constructor() {
		this._onceMessageKeys = /* @__PURE__ */ new Set(), this._overrides = null;
	}
	setOverrides(e) {
		this._overrides = e ?? null;
	}
	getOverrides() {
		return this._overrides;
	}
	_write(e, t, r) {
		if (r?.onceKey) {
			let o = this._onceMessageKeys;
			if (o.has(r.onceKey)) return;
			o.add(r.onceKey);
		}
		let n = r?.meta, a = this._overrides;
		if (a) {
			let o = a[e];
			if (o) return void o.bind(a)(t, r);
		}
		n === void 0 ? console[e](t) : console[e](t, n);
	}
	log(e, t) {
		return this._write("log", e, t);
	}
	error(e, t) {
		return this._write("error", e, t);
	}
	warn(e, t) {
		return this._write("warn", e, t);
	}
	debug(e, t) {
		return this._write("debug", e, t);
	}
};
new Aa();
var ht;
ge({
	EmptyBounds: () => $a,
	EmptyRect: () => Ra,
	EmptyTopLeft: () => Ia
});
var Ia = Object.freeze({
	left: 0,
	top: 0
}), Ra = Object.freeze({
	left: 0,
	top: 0,
	bottom: 0,
	right: 0
}), $a = Object.freeze({
	x: 0,
	y: 0,
	width: 0,
	height: 0
});
ge({
	canUseDOM: () => en,
	getDPI: () => Ma,
	hasFocus: () => tn,
	isFollowableAddress: () => La,
	openFileDialog: () => Na,
	scrollIntoContainer: () => Oa,
	whenFocus: () => Da
});
var en = !(typeof window > "u" || !window.document || !window.document.createElement), ka = /* @__PURE__ */ new Set([
	"javascript",
	"vbscript",
	"data",
	"blob",
	"view-source"
]), La = (e) => {
	let t = e.replace(/^[\\0- ]+/, "").replace(/[\\t\\n\\r]/g, ""), r = /^([a-z][a-z0-9+.-]*):/i.exec(t)?.[1].toLowerCase();
	return r === void 0 || !ka.has(r);
}, Na = (e = "*.*") => new Promise((t, r) => {
	if (!en) return void r("Unable to open dialog with no dom.");
	let n = document.createElement("input");
	n.type = "file", n.accept = e;
	let a = null, o = !1;
	globalThis.addEventListener?.("focus", () => {
		setTimeout(() => {
			a || o || (o = !0, t(null));
		}, 1e3);
	}, {
		once: !0,
		passive: !0
	}), n.onchange = () => {
		if (a = n.files?.[0] ?? null, a) {
			if (o) return void console.warn("File open detected after faux cancel.", a);
			t(a);
		}
	}, n.autofocus = !0, n.click();
}), Ma = () => {
	let e = 1;
	return typeof window == "object" && (e = window.devicePixelRatio || 1), e;
}, tn = (e, t = !1) => (document.hasFocus() || t) && (e === document.activeElement || e?.contains(document.activeElement)), Oa = (e, t, r = "auto") => {
	if ((() => {
		if (ht === void 0) {
			let c = !1;
			try {
				document.createElement("div").scrollIntoView({ get container() {
					return c = !0, "nearest";
				} });
			} catch {}
			ht = c;
		}
		return ht;
	})()) return void t.scrollIntoView({
		block: "nearest",
		inline: "nearest",
		behavior: r,
		container: "nearest"
	});
	let n = e.getBoundingClientRect(), a = t.getBoundingClientRect(), o = n.top + e.clientTop, l = o + e.clientHeight, s = 0;
	a.top < o ? s = a.top - o : a.bottom > l && (s = Math.min(a.bottom - l, a.top - o)), s !== 0 && e.scrollBy({
		top: s,
		behavior: r
	});
}, Da = async (e, t = !1) => new Promise((r) => {
	tn(e, t) ? r(!0) : e.addEventListener("focusin", () => {
		r(!0);
	}, { once: !0 }), e.focus();
});
ge({
	cancelTimeout: () => Ka,
	debounce: () => Ua,
	nextTick: () => Ba,
	rafThrottle: () => ja,
	requestTimeout: () => za,
	throttle: () => Pa
});
var Ve = globalThis.requestAnimationFrame, Fa = globalThis.cancelAnimationFrame;
function Pa(e, t) {
	let r = null;
	return (...n) => {
		let a = Date.now();
		(!r || a - r >= t) && (r = a, e(...n));
	};
}
function Ua(e, t = 300, r = !1) {
	let n, a, o, l = null, s = 0;
	function c() {
		let m = Date.now() - s;
		m < t && m >= 0 ? l = setTimeout(c, t - m) : (l = null, r || (o = e.apply(a, n), a = n = null));
	}
	t ??= 100;
	let d = function() {
		a = globalThis, n = arguments, s = Date.now();
		var m = r && !l;
		return l ||= setTimeout(c, t), m && (o = e.apply(a, n), a = n = null), o;
	};
	return d.clear = function() {
		l &&= (clearTimeout(l), null);
	}, d.flush = function() {
		l &&= (o = e.apply(a, n), a = n = null, clearTimeout(l), null);
	}, d;
}
var ja = (e) => {
	let t, r = !1, n = function() {
		r = !1, e(t);
	};
	return function(a) {
		t = a, t && t.persist && t.persist(), r || (r = !0, Ve(n));
	};
}, Ba = (e) => {
	if (typeof Ve == "function") Ve(() => {
		e();
	});
	else {
		let t = globalThis.setImmediate;
		(typeof t == "function" ? t : setTimeout)(() => {
			e();
		});
	}
}, Kt = typeof performance == "object" && typeof performance.now == "function" ? () => performance.now() : () => Date.now(), Ka = (e) => {
	Fa(e.id);
}, za = (e, t) => {
	let r = Kt(), n = { id: Ve(function a() {
		Kt() - r >= t ? e.call(null) : n.id = Ve(a);
	}) };
	return n;
};
ge({ MESSAGE_ERROR_INVALID_ARG: () => Va });
var Va = (e) => \`Invalid argument: '\${e}'.\`;
ge({
	APP_MIME_TYPE: () => Xa,
	DEFAULT_MIME_TYPE: () => "*/*",
	JSONStableStringify: () => Ya,
	arrayBufferToBase64: () => rn,
	base64ToArrayBuffer: () => Ja,
	blobToString: () => at,
	isLittleEndian: () => Wa,
	isNodeBuffer: () => Ga,
	isSharedArrayBufferSupported: () => Ha
});
var Xa = "application/octet-stream", Re = globalThis.Buffer, Ga = (e) => Re?.isBuffer(e) ?? !1, Ha = typeof SharedArrayBuffer == "function" && (globalThis.crossOriginIsolated === void 0 || globalThis.crossOriginIsolated === !0), Wa = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1, zt = globalThis.FileReader, Ja = (e) => {
	let t = typeof globalThis.atob == "function" ? globalThis.atob(e) : Re.from(e, "base64").toString("binary"), r = t.length, n = new Uint8Array(r);
	for (let a = 0; a < r; a++) n[a] = t.charCodeAt(a);
	return n.buffer;
}, rn = (e) => {
	let t = new Uint8Array(e), r = t.byteLength, n = "";
	for (let a = 0; a < r; a++) n += String.fromCharCode(t[a]);
	if (typeof globalThis.btoa == "function") return globalThis.btoa(n);
	if (Re) return Re.from(n, "binary").toString("base64");
	throw Error("Unsupported environment");
}, at = (e) => new Promise((t, r) => {
	if (e) if (zt) {
		let n = new zt();
		n.onload = () => {
			t(n.result);
		}, n.onerror = () => {
			r(n.error);
		}, n.readAsText(e);
	} else if (Re) {
		let n = (a) => Re.from(a).toString("utf-8");
		e.arrayBuffer().then((a) => {
			t(n(a));
		}).catch((a) => {
			r(a);
		});
	} else r(/* @__PURE__ */ Error("Unsupported environment"));
	else t("");
});
function Ya(e, t) {
	t ||= {}, typeof t == "function" && (t = { cmp: t });
	let r = typeof t.cycles == "boolean" && t.cycles, n = t.cmp && (a = t.cmp, function(l) {
		return function(s, c) {
			return a({
				key: s,
				value: l[s]
			}, {
				key: c,
				value: l[c]
			});
		};
	});
	var a;
	let o = [];
	return (function l(s) {
		if (s && s.toJSON && typeof s.toJSON == "function" && (s = s.toJSON()), s === void 0) return;
		if (typeof s == "number") return isFinite(s) ? "" + s : "null";
		if (typeof s != "object") return JSON.stringify(s);
		let c;
		if (Array.isArray(s)) {
			c = "[";
			for (let i = 0; i < s.length; i++) i && (c += ","), c += l(s[i]) || "null";
			return c + "]";
		}
		if (s === null) return "null";
		if (o.indexOf(s) !== -1) {
			if (r) return JSON.stringify("__cycle__");
			throw TypeError("Converting circular structure to JSON");
		}
		let d = o.push(s) - 1, m = Object.keys(s).sort(n && n(s));
		c = "";
		for (let i = 0; i < m.length; i++) {
			let f = m[i], b = l(s[f]);
			b && (c && (c += ","), c += JSON.stringify(f) + ":" + b);
		}
		return o.splice(d, 1), "{" + c + "}";
	})(e);
}
var qa;
ge({
	DATA_URL_PNG_PREFIX: () => nn,
	getImageDataUrl: () => Za,
	getPngStatedSize: () => Qa,
	loadImageDetails: () => eo
});
var nn = "data:image/png;base64,", an = "Unable to resolve image.", Vt = (e) => new Promise(async (t, r) => {
	let n = null;
	try {
		let a = n = new Image();
		a.src = e, a.addEventListener("load", function() {
			t({
				width: a.naturalWidth,
				height: a.naturalHeight
			});
		}, { once: !0 }), a.addEventListener("error", function(o) {
			URL.revokeObjectURL(e);
			let l = o?.error?.message ?? "";
			l &&= \`: \${l}\`, r(\`Invalid Image\${l}\`);
		}, { once: !0 }), await a.decode();
	} catch {
		n?.src && URL.revokeObjectURL(n.src);
	}
	n || r(Error(an));
}), Za = (e, t = 1) => new Promise(async (r, n) => {
	let a = null;
	try {
		let o = a = new Image();
		o.src = e, o.addEventListener("load", function() {
			try {
				let l = document.createElement("canvas");
				l.width = o.naturalWidth, l.height = o.naturalHeight;
				let s = l.getContext("2d");
				if (!s) throw Error("Unable to create 2d context");
				s.drawImage(o, 0, 0);
				let c = l.toDataURL("image/png", t);
				r({
					elemImg: o,
					dataUrl: c
				});
			} catch (l) {
				URL.revokeObjectURL(e), n(l);
			}
		}, { once: !0 }), o.addEventListener("error", function() {
			URL.revokeObjectURL(e), n("Invalid Image");
		}, { once: !0 }), await o.decode();
	} catch {
		a?.src && URL.revokeObjectURL(a.src);
	}
	a || n(Error(an));
}), Xt = [2303741511, 218765834], Gt = 96 / .0254, Qa = (e) => {
	let t = new DataView(e);
	if (t.byteLength < 24 || t.getUint32(0) !== Xt[0] || t.getUint32(4) !== Xt[1]) return null;
	let r = 8;
	for (; r + 8 <= t.byteLength;) {
		let n = t.getUint32(r), a = t.getUint32(r + 4);
		if (a === 1229209940) return null;
		if (a === 1883789683) {
			if (n !== 9 || r + 17 > t.byteLength) return null;
			let o = t.getUint32(r + 8), l = t.getUint32(r + 12);
			return t.getUint8(r + 16) === 1 && o && l ? {
				width: Math.max(1, Math.round(t.getUint32(16) * Gt / o)),
				height: Math.max(1, Math.round(t.getUint32(20) * Gt / l))
			} : null;
		}
		r += 12 + n;
	}
	return null;
}, mt = "image/svg+xml", eo = async (e, t = null) => {
	let r = null, n = async () => {
		try {
			let o = t ?? "image/*", l = URL.createObjectURL(new Blob([e], { type: o }));
			r = {
				mimeType: o,
				naturalSize: await Vt(l),
				asUrl: l
			};
		} catch {}
	}, a = async () => {
		try {
			let o = new TextDecoder().decode(e), l = URL.createObjectURL(new Blob([o], { type: mt })), s = await Vt(l);
			r = {
				mimeType: t ?? mt,
				naturalSize: s,
				asUrl: l,
				asSVGText: o
			};
		} catch {}
	};
	if (t === mt ? await a() : t?.startsWith("image/") ? await n() : (await n(), r || await a()), !r) throw Error("Failed to load image");
	return r;
}, Ht = /* @__PURE__ */ new Set(), to = (e) => {
	Ht.has(e) || (Ht.add(e), console.warn(\`Unknown property '\${e}' in update; ignoring.\`));
};
(function(e) {
	e.PassThrough = Object.freeze({});
	let t = e.resolveTypedUpdates = (r, n, a, o, l = !1) => {
		if (r === null) return r;
		if (r === void 0) return o;
		let s = r;
		if (n?.shorthand) {
			let i = n?.shorthand(r, a);
			i !== void 0 && (s = i);
		}
		if (s !== null && n?.getSubType) {
			let i = n.getSubType(s, o);
			i && (n = i);
		}
		let c = n?.properties, d = n?.arrayType ?? !1, m = s;
		if (n && n.merge && m && o) m = n.merge(m, o, a);
		else if (!d && c) {
			let i = Object.keys({
				...s,
				...o
			});
			m = null;
			let f = i.length;
			for (let b = 0; b < f; b++) {
				let S = i[b], L, C = s?.[S];
				if (C !== void 0) {
					let h = c[S];
					if (!h) {
						to(S);
						continue;
					}
					L = t(C, h, a, o?.[S], l);
				} else L = o?.[S];
				L == null ? l && C === null && (m ??= {}, m[S] = null) : (m ??= {}, m[S] = L);
			}
		}
		return m;
	};
})(qa ||= {});
var Wt = (e) => {
	let t = e;
	return !!t?.tagName && (t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA");
}, ro = class {
	constructor() {
		this._kept = null, this._target = null, this._keys = {
			ctrlKey: !0,
			metaKey: !1,
			shiftKey: !1
		}, this._replays = /* @__PURE__ */ new WeakSet(), this._remove = null;
	}
	get enabled() {
		return this._remove !== null;
	}
	enable() {
		if (this._remove || typeof document > "u" || typeof window > "u") return;
		let e = (r) => {
			if (this._replays.has(r) || !((a) => (a.ctrlKey || a.metaKey) && !a.altKey && a.key?.toLowerCase() === "v")(r)) return;
			let n = r.composedPath?.()[0] ?? r.target;
			Wt(n) || (this._kept = null, this._target = n, this._keys = {
				ctrlKey: r.ctrlKey,
				metaKey: r.metaKey,
				shiftKey: r.shiftKey
			}, r.stopImmediatePropagation());
		}, t = (r) => {
			let n = r.composedPath?.()[0] ?? r.target, a = r.clipboardData;
			if (Wt(n) || !a) return;
			let o = {};
			for (let d of a.types) d !== "Files" && (o[d] = new Blob([a.getData(d)], { type: d }));
			let l = [];
			Object.keys(o).length > 0 && l.push(Jt(o));
			for (let d of Array.from(a.files ?? [])) l.push(Jt({ [d.type]: d }));
			this._kept = {
				at: Date.now(),
				items: l
			}, r.preventDefault();
			let s = this._target?.isConnected ? this._target : document.activeElement ?? document.body;
			this._target = null;
			let c = new KeyboardEvent("keydown", {
				key: "v",
				code: "KeyV",
				...this._keys,
				bubbles: !0,
				cancelable: !0,
				composed: !0
			});
			Object.defineProperty(c, "keyCode", { get: () => 86 }), Object.defineProperty(c, "which", { get: () => 86 }), this._replays.add(c), s.dispatchEvent(c);
		};
		window.addEventListener("keydown", e, !0), document.addEventListener("paste", t, !0), this._remove = () => {
			window.removeEventListener("keydown", e, !0), document.removeEventListener("paste", t, !0);
		};
	}
	items() {
		return this._kept ? Date.now() - this._kept.at > 5e3 ? (this._kept = null, null) : this._kept.items : null;
	}
	forget() {
		this._kept = null;
	}
	close() {
		this._remove?.(), this._remove = null, this._kept = null;
	}
}, Jt = (e) => ({
	types: Object.keys(e),
	presentationStyle: "unspecified",
	getType: async (t) => {
		let r = e[t];
		if (!r) throw new DOMException(\`No \${t} on the clipboard\`, "NotFoundError");
		return r;
	}
}), Mt = {
	code: "safari",
	message: \`The Safari browser does not support advanced copy and paste.
Copy and paste will be limited to within the browser tab.

Please use Chrome or Edge if external copy and paste is required.\`
}, on = {
	code: "perms",
	message: \`You do not have permissions to access the clipboard.
All copy and paste operations will be limited to the browser tab.\`
}, no = {
	code: "pasteShortcut",
	message: \`This page is not allowed to read the clipboard.
Press Ctrl+V (⌘V on a Mac) to paste.\`
}, Yt = Ie() === se.Safari ? Mt : on, Ue = {
	Safari: Mt,
	Perms: on,
	PermsWrite: Yt,
	PermsRead: Yt,
	PasteShortcut: no
}, We = (e, t) => Object.assign(new Event(e), { info: t }), ot = (e) => !!e?.message?.includes("Document is not focused"), gt = async () => new Promise((e) => {
	document.hasFocus() ? e() : globalThis.addEventListener?.("focus", () => {
		e();
	}, { once: !0 }), document.activeElement.focus?.();
}), yt = async (e, t, r, n = !1) => {
	if (Ie() === se.Safari) return await r(Error(Mt.message));
	try {
		let a = async (s) => {
			try {
				return await s("prompt");
			} catch (c) {
				if (c.message?.includes("Document is not focused")) return !1;
				throw c;
			}
		}, o = await globalThis?.navigator?.permissions?.query({
			name: e,
			allowWithoutGesture: !0,
			allowWithoutSanitization: !0
		}), l = !1;
		if (o.state === "prompt" && (l = await a(t)), !l && (o.state === "granted" || n && o.state === "denied") && (l = await t(o.state)), !l) return await r(Error(o.state));
	} catch (a) {
		return a.message === "No valid data on clipboard" || a.name === "DataError" ? void 0 : await r(a);
	}
}, ln = async (e) => {
	if (!e) return null;
	try {
		return await e.read({ unsanitized: [G.Html] });
	} catch {}
	return await e.read();
}, ao = async (e, t) => {
	if (!e) return null;
	let r = await ln(e), n = !1;
	for (let a = 0; !n && r && a < r.length; a++) if (n = r[a].types.includes(t), n) return await r[a].getType(t);
	return null;
};
if (!globalThis.ClipboardItem) {
	let e = (r, n) => new Blob([n], { type: r });
	class t {
		constructor(n, a) {
			this._items = {}, this._types = Object.keys(n);
			let o = {}, l = Object.keys(n);
			for (let s = 0; s < l.length; s++) {
				let c = l[s], d = n[c];
				o[c] = typeof d == "string" ? e(c, d) : d;
			}
			this._items = o, this._presentationStyle = a?.presentationStyle ?? "unspecified";
		}
		get types() {
			return this._types;
		}
		getType(n) {
			return Promise.resolve(this._items[n]);
		}
		supports(n) {
			return !0;
		}
	}
	globalThis.ClipboardItem = t;
}
var qt, It = async (e, t = G.Html) => new Promise(async (r, n) => {
	try {
		let a = await ao(e, t);
		if (a) {
			let o = new FileReader();
			o.onload = () => {
				r(o.result);
			}, o.onerror = () => {
				r("");
			}, o.readAsText(a);
		} else r("");
	} catch (a) {
		n(a);
	}
}), Zt = async (e, t = G.Html) => {
	let r = await It(e, t);
	if (!r) return null;
	let n = null;
	try {
		n = new DOMParser().parseFromString(r, G.Html);
	} catch {
		console.warn("Can't parse html from clipboard.");
	}
	return n;
}, oo = async (e) => {
	e && await e.writeText("");
}, io = [
	G.Plain,
	G.Html,
	G.Png
], lo = async (e, t, r) => {
	if (!r) try {
		return await e.write([t]), !0;
	} catch (o) {
		if (ot(o)) throw o;
	}
	let n = t.types.filter((o) => io.includes(o));
	if (!r && n.length > 0 && n.length < t.types.length) try {
		let o = {};
		for (let l of n) o[l] = await t.getType(l);
		return await e.write([new ClipboardItem(o)]), !0;
	} catch (o) {
		if (ot(o)) throw o;
	}
	let a = {};
	for (let o of [G.Plain, G.Html]) t.types.includes(o) && (a[o] = await at(await t.getType(o)));
	return ((o) => {
		if (typeof document > "u" || Object.keys(o).length === 0) return !1;
		let l = (s) => {
			for (let c of Object.keys(o)) s.clipboardData?.setData(c, o[c]);
			s.preventDefault(), s.stopImmediatePropagation();
		};
		document.addEventListener("copy", l, !0);
		try {
			return document.execCommand("copy");
		} catch {
			return !1;
		} finally {
			document.removeEventListener("copy", l, !0);
		}
	})(a);
}, Xe = "clipboard-uuid", je = "web text/uuid", Qt = (e) => \`<div style="display:none" \${Xe}="\${e}"/>\`, er = { type: G.Plain }, tr = { type: G.Html }, rr = { type: je }, so = (e, t) => {
	let r = null;
	try {
		let n = new DOMParser().parseFromString(t, G.Html);
		n.body.firstElementChild?.setAttribute(Xe, e), r = n.getElementsByTagName("body")[0].innerHTML;
	} catch (n) {
		console.warn("Can't embed uuid.", n);
	}
	return r;
}, nr = (e, t) => {
	if (!t || !e) return !1;
	try {
		let r = t.querySelectorAll(\`[\${Xe}="\${e}"]\`);
		if (r && r.length === 1) return !0;
		if (t.querySelector("parsererror")) throw Error("We are unable to parse node");
		return !1;
	} catch {
		return !1;
	}
}, ar = class {
	constructor(e) {
		if (this._state = null, this._nativeClipboard = null, this._onFocus = null, this._onBlur = null, this._pasteEvents = new ro(), e?.nativeClipboard === void 0 || e?.nativeClipboard === !0) try {
			this._nativeClipboard = globalThis?.navigator.clipboard;
		} catch {
			e?.nativeClipboard === !0 && console.warn("NativeClipboard option set to true but no native clipboard available.");
		}
		else this._nativeClipboard = e?.nativeClipboard === !1 ? null : e?.nativeClipboard ?? null;
		this._disableCheckOnFocus = e?.disableCheckOnFocus ?? !1, this._init();
	}
	async _checkForChanges() {
		this._nativeClipboard && this._state && !this._disableCheckOnFocus && await yt("clipboard-read", async () => {
			await gt();
			let e = await It(this._nativeClipboard, je);
			if (!this._state || e && e === this._state.uuid) return !0;
			let t = await Zt(this._nativeClipboard, G.Html);
			return !this._state || (nr(this._state.uuid, t) || this.clear(), !0);
		}, async (e) => {
			e?.message === "denied" || e.message?.includes("Document is not focused") || Ie() === se.Safari || console.warn("Unable to detect clipboard changes: ", e);
		});
	}
	_init() {
		let e = this;
		if (this._listeners = /* @__PURE__ */ new Map(), this._listenersCapture = /* @__PURE__ */ new Map(), this._state = null, this._nativeClipboard) {
			if (Ie() !== se.Safari) try {
				globalThis.navigator?.permissions?.query({ name: "clipboard-read" }).then((t) => {
					t.state === "denied" && e._pasteEvents.enable();
				}, () => {});
			} catch {}
			this._onFocus = () => {
				e._checkForChanges();
			}, this._onBlur = () => {
				globalThis.addEventListener?.("focus", e._onFocus, { once: !0 });
			}, globalThis.addEventListener?.("blur", this._onBlur), this._nativeClipboard.addEventListener("clipboardchange", (t) => {
				e._checkForChanges();
			});
		}
	}
	async read() {
		if (!this._nativeClipboard) return this._state?.items ?? null;
		let e = this._pasteEvents.items();
		return e ? (await this._readFrom((t = e, { read: async () => t })), this._state?.items ?? []) : (await yt("clipboard-read", async () => (await gt(), await this._readFrom(this._nativeClipboard), !0), async (r) => {
			((n) => n?.message === "denied" || n?.name === "NotAllowedError" && !ot(n))(r) && Ie() !== se.Safari ? (this._pasteEvents.enable(), this._state || this.dispatchEvent(We("clipboarderrorread", Ue.PasteShortcut))) : this.dispatchEvent(We("clipboarderrorread", Ue.PermsRead));
		}), this._state?.items ?? []);
		var t;
	}
	async _readFrom(e) {
		if (this._state?.uuid) {
			let t = await It(e, je);
			if (t && t === this._state?.uuid) return;
			let r = await Zt(e, G.Html);
			if (nr(this._state?.uuid, r)) return;
		}
		this._state = {
			items: await ln(e),
			uuid: null,
			ref: null
		}, this.dispatchEvent(new Event("clipboardread"));
	}
	async write(e) {
		return this._write({
			uuid: tt(),
			items: e,
			ref: null
		});
	}
	async _write(e) {
		if (!this._nativeClipboard) return this._state = e, this.dispatchEvent(new Event("clipboardwrite")), void this.dispatchEvent(new Event("clipboardchange"));
		let t = this;
		this._pasteEvents.forget();
		let r = [], n = e.uuid, a = e.items ?? [], o = () => {
			t._state = {
				uuid: n,
				ref: e.ref,
				items: r
			}, t.dispatchEvent(new Event("clipboardwrite")), t.dispatchEvent(new Event("clipboardchange"));
		};
		await yt("clipboard-write", async (l) => {
			await gt(), n && a.length === 0 && (a.push(new ClipboardItem({ [je]: new Blob([n], rr) })), a.push(new ClipboardItem({ [G.Html]: new Blob([Qt(n)], tr) })));
			for (let c = 0; c < Math.min(1, a.length); c++) {
				let d = a[c], m = d.types.indexOf(G.Html), i = null;
				if (m !== -1 && (i = await at(await d.getType(G.Html)), i &&= so(n, i)), !i && d.types.includes(G.Plain)) {
					let C = await d.getType(G.Plain);
					if (C) {
						let h = null;
						typeof C == "string" ? (console.warn("text as string", C), h = C) : h = await at(C), h && (i = \`<div \${Xe}="\${n}">\${h}</div>\`);
					}
				}
				if (!i && d.types.includes(G.Png)) {
					let C = rn(await (await d.getType(G.Png)).arrayBuffer());
					i = \`<div \${Xe}="\${n}"><img src="\${nn + C}"/></div>\`;
				}
				!i && n && (i = Qt(n));
				let f = new Blob([i ?? ""], tr), b = {}, S = d.types, L = S.length;
				for (let C = 0; C < L; C++) {
					let h = S[C];
					b[h] = C === m ? f : d.getType(h);
				}
				i && m === -1 && (b[G.Html] = f), n && (b[je] = new Blob([n], rr)), r.push(new ClipboardItem(b));
			}
			let s = !0;
			try {
				r && r.length !== 0 ? s = await lo(this._nativeClipboard, r[0], l === "denied") : await oo(this._nativeClipboard);
			} catch (c) {
				ot(c) || console.warn("Unable to write to native clipboard: ", c);
			}
			return s || this.dispatchEvent(We("clipboarderrorwrite", Ue.PermsWrite)), o(), !0;
		}, async (l) => {
			this.dispatchEvent(We("clipboarderrorwrite", Ue.PermsWrite)), o();
		}, !0);
	}
	async writeReference(e) {
		if (!e) return void this.clear();
		let t = null, r = {};
		try {
			let a = await e.toText?.() ?? null;
			a && (r[G.Plain] = new Blob([a ?? ""], er));
		} catch (a) {
			t = a;
		}
		try {
			let a = await e.toHtml?.() ?? null;
			a && (r[G.Html] = new Blob([a], { type: G.Html }));
		} catch (a) {
			t = a, console.warn("export to html", a);
		}
		try {
			let a = await e.toImage?.() ?? null;
			a && (r[G.Png] = a);
		} catch (a) {
			t = a, console.warn("export to png", a);
		}
		let n = this._write({
			uuid: tt(),
			ref: e,
			items: Object.keys(r).length > 0 ? [new ClipboardItem(r)] : null
		});
		if (t) throw t;
		return n;
	}
	clear(e = !1) {
		this._state && (this._state = e || !this._state.items?.length ? null : {
			...this._state,
			ref: null
		}, e && this._write({
			uuid: null,
			ref: null,
			items: null
		}), this.dispatchEvent(new Event("clipboardwrite")), this.dispatchEvent(new Event("clipboardchange")));
	}
	async readReference() {
		return await this.read(), this._state?.ref ?? null;
	}
	readText() {
		return new Promise(async (e, t) => {
			let r = await this.read(), n = null, a = r ? r.length : 0;
			for (let l = 0; !n && l < a; l++) {
				let s = r[l];
				s.types.includes(G.Plain) && (n = await s.getType(G.Plain));
			}
			if (!n) return void e("");
			let o = new FileReader();
			o.onload = () => {
				e(o.result);
			}, o.readAsText(n), o.onerror = (l) => {
				t(l);
			};
		});
	}
	async writeText(e) {
		let t = [new ClipboardItem({ [G.Plain]: new Blob([e], er) })];
		return this._write({
			uuid: tt(),
			items: t,
			ref: null
		});
	}
	addEventListener(e, t, r = {}) {
		let n = r?.capture ? this._listenersCapture : this._listeners, a = n.get(e);
		a || (a = /* @__PURE__ */ new Map(), n.set(e, a)), t && a.set(t, typeof r == "boolean" ? {} : r);
	}
	dispatchEvent(e) {
		if (!e) return !1;
		let t = (r) => {
			let n = r.get(e.type);
			n && n.forEach((a, o) => {
				try {
					typeof o == "function" ? o(e) : o.handleEvent && o.handleEvent(e), a.once && n.delete(o);
				} catch (l) {
					console.warn(l);
				}
			});
		};
		return t(this._listenersCapture), t(this._listeners), !0;
	}
	removeEventListener(e, t, r) {
		let n = r?.capture ? this._listenersCapture : this._listeners, a = n.get(e);
		a && t && (a.delete(t), a.size === 0 && n.delete(e));
	}
	close() {
		this._onFocus && globalThis.removeEventListener?.("focus", this._onFocus), this._onBlur && globalThis.removeEventListener?.("blur", this._onBlur), this._pasteEvents.close();
	}
};
(qt = ar ||= {}).ErrorMessages = Ue, qt.Global = new ar();
Object.freeze({});
new TextDecoder();
const E = Object.freeze({
	/** Exported function has no body. */
	NoBody: "SXL1001",
	/** Anonymous exported function is not allowed. */
	Anonymous: "SXL1002",
	/** Internal parse failure while analyzing the module. */
	ParseError: "SXL1003",
	/** Invalid parameter type. */
	InvalidParamType: "SXL2001",
	/** Invalid return type. */
	InvalidReturnType: "SXL2002",
	/** \`undefined\` / \`null\` / \`void\` is not valid as an input type. */
	UndefinedInput: "SXL2003",
	/** A type annotation is required but missing. */
	MissingType: "SXL2004",
	/** An \`Array\` must be typed (e.g. \`number[]\`, not bare \`[]\`). */
	UntypedArray: "SXL2005",
	/** A generic type must be supplied exactly one type argument. */
	GenericArity: "SXL2006",
	/** A context parameter must be the first parameter. */
	ContextNotFirst: "SXL2010",
	/** More than one \`Lambda\` parameter. */
	MultipleLambda: "SXL2020",
	/** A \`Lambda\` parameter must be the last parameter. */
	LambdaNotLast: "SXL2021",
	/** A \`Lambda\` parameter/return scalar type mismatch. */
	LambdaScalarMismatch: "SXL2022",
	/** \`Lambda\` is not valid as a return type. */
	LambdaReturn: "SXL2023",
	/** A bare function type is not valid as a return type. */
	FunctionReturn: "SXL2024",
	/** A \`Lambda\` function type has the wrong number of parameters. */
	LambdaArity: "SXL2025",
	/** Arrays of more than 2 dimensions are not supported. */
	ArrayDepth: "SXL2030",
	/** \`Repeating<T>\` used somewhere it cannot be (a return type, a rest parameter, nested in an array). */
	RepeatingPosition: "SXL2040",
	/** More than one \`Repeating<T>\` parameter. */
	MultipleRepeating: "SXL2041",
	/** A \`Repeating<T>\` group's slots are malformed (unlabelled tuple member, or a 1-element tuple). */
	RepeatingSlots: "SXL2042",
	/** An optional parameter/slot where a repeating group does not allow one. */
	RepeatingOptional: "SXL2043",
	/** \`Repeating<T, Max>\`'s maximum argument count is not a whole number in range. */
	RepeatingMax: "SXL2044",
	/** An enum mixes number and string members. */
	EnumMixed: "SXL2050",
	/** An enum member is not a constant number or string. */
	EnumMemberNotConstant: "SXL2051",
	/** A parameter type that is not declared in this module, so an enum behind it cannot be read. */
	EnumNotLocal: "SXL2052",
	/** An \`as const\` object used as a parameter type without its same-name type alias. */
	EnumMissingAlias: "SXL2053",
	/** An enum where no single argument is coerced to it (\`IRange<E>\`, \`Lazy<E>\`). */
	EnumPosition: "SXL2054",
	/** \`Omittable<E, V>\` whose \`V\` is neither a member of \`E\` nor \`null\`. */
	EnumOmittedValue: "SXL2055",
	/** No exported functions found in the module. */
	NoExports: "SXL3001",
	/** A \`@param\` tag references a parameter that does not exist. */
	UnknownParam: "SXL3002",
	/** A calculation function takes a built-in function's name. */
	BuiltInName: "SXL3003",
	/** A \`@returnKind\` tag names a value kind that does not exist, or names none at all. */
	UnknownReturnKind: "SXL3005",
	/** A calculation function's name (its \`@name\`, or else its own) is not a name a formula can call. */
	InvalidName: "SXL3006",
	/** Two functions in one module register under the same name (an \`@name\` repeats another's). */
	DuplicateName: "SXL3007",
	/** A module imports a module or package that is not available where modules run. */
	UnknownImport: "SXL3008",
	/** A function has no JSDoc description. */
	MissingSummary: "SXL9001",
	/** A \`@param\` is missing a description. */
	MissingParamDescription: "SXL9002",
	/**
	* Missing \`@returns\` on a non-void function.
	* @deprecated Retained for code stability but no longer emitted - Excel-style tooltips describe
	* behavior via the summary, so a standalone \`@returns\` warning is noise.
	*/
	MissingReturns: "SXL9003",
	/** Two enum members share a value. */
	EnumDuplicateValue: "SXL9004",
	/** An enum member has no doc comment. */
	EnumMemberUndocumented: "SXL9005"
});
var yo;
(function(e) {
	e.MAX_TEXT_LENGTH = 32767;
	let t = e.MAX_SIGNIFICANT_DIGITS = 15;
	e.truncateNumberText = function(n) {
		let a = n.length;
		if (a <= t) return n;
		let o = 0, l = null;
		for (let s = 0; s < a; s++) {
			let c = n.charCodeAt(s);
			if (c >= 48 && c <= 57) {
				if (o === 0 && c === 48) continue;
				o++, o > t && ((l ??= n.split(""))[s] = "0");
			} else if ((c === 69 || c === 101) && o > 0) break;
		}
		return l === null ? n : l.join("");
	};
	let r = e.MIN_NUMBER = 22250738585072014e-324;
	e.flushSubnormal = function(n) {
		return n > -r && n < r ? 0 : n;
	}, e.isNumberTextInRange = function(n, a = ".") {
		let o = n.length;
		if (o < 309 && n.indexOf("E") < 0 && n.indexOf("e") < 0) return !0;
		let l = a.charCodeAt(0), s = !1, c = !1, d = !1, m = 0, i = 0, f = 0, b = 0;
		for (; b < o; b++) {
			let C = n.charCodeAt(b);
			if (C >= 48 && C <= 57) s = !0, c ? (f++, d || (C === 48 ? i++ : d = !0)) : (d || C !== 48) && (d = !0, m++);
			else if (C === l) c = !0;
			else if ((C === 69 || C === 101) && s) break;
		}
		let S = 0;
		if (b < o) {
			let C = b + 1, h = !1, y = n.charCodeAt(C);
			y === 45 ? (h = !0, C++) : y === 43 && C++;
			let w = 0;
			for (; C < o; C++) {
				let D = n.charCodeAt(C);
				if (D < 48 || D > 57) break;
				S = 10 * S + (D - 48), w++;
			}
			if (w === 0) return !0;
			h && (S = -S);
		}
		if (d) {
			let C = (m > 0 ? m - 1 : -(i + 1)) + S;
			return C >= -309 && C <= 307;
		}
		let L = S - f;
		return L >= -308 && L <= 308;
	};
})(yo ||= {});
var cr, wt, wo, T, he = {
	Number: "number",
	String: "string",
	Boolean: "boolean",
	Error: "error",
	RichData: "richData",
	Null: "null"
}, ur = {
	...he,
	Date: "date"
}, dr = {
	...he,
	Reference: "reference",
	Array: "array",
	Lambda: "lambda",
	Omitted: "omitted"
};
(wt = cr ||= {}).Axis = {
	Column: "column",
	Row: "row"
}, wt.AxisSelection = {
	...cr.Axis,
	Both: "both"
}, wt.Direction = {
	Up: "up",
	Down: "down",
	Left: "left",
	Right: "right"
}, (wo ||= {}).Aggregate = {
	Count: "count",
	NumericalCount: "numericalCount",
	Sum: "sum",
	Average: "average",
	StdDev: "stdDev",
	PopulationStdDev: "stdDevP",
	Variance: "var",
	PopulationVariance: "varP",
	Min: "min",
	Max: "max"
}, (function(e) {
	let t = e.Code = {
		Parse: 0,
		Null: 1,
		Div0: 2,
		Value: 3,
		Ref: 4,
		Name: 5,
		Num: 6,
		NA: 7,
		GettingData: 8,
		Spill: 9,
		Connect: 10,
		Blocked: 11,
		Unknown: 12,
		Field: 13,
		Calc: 14,
		Busy: 16,
		Python: 19,
		Timeout: 20
	}, r = e.Label = {
		Parse: "#PARSE!",
		Null: "#NULL!",
		Div0: "#DIV/0!",
		Value: "#VALUE!",
		Ref: "#REF!",
		Name: "#NAME?",
		Num: "#NUM!",
		NA: "#N/A",
		GettingData: "#GETTING_DATA",
		Spill: "#SPILL!",
		Connect: "#CONNECT!",
		Blocked: "#BLOCKED!",
		Unknown: "#UNKNOWN!",
		Field: "#FIELD!",
		Calc: "#CALC!",
		Busy: "#BUSY!",
		Python: "#PYTHON!",
		Timeout: "#TIMEOUT!"
	};
	class n extends Error {
		constructor(R, F, fe, we) {
			super(fe, we), this._label = F, this._code = R, this.details = we;
		}
		static {
			this.code = T.Code.Unknown;
		}
		get isFormulaError() {
			return !0;
		}
		getLabel() {
			return this._label;
		}
		getCode() {
			return this._code;
		}
		equals(R) {
			return !!R && (this._code === R._code || this._code === R.code);
		}
		get [Symbol.toStringTag]() {
			return "[FormulaError]";
		}
		toString() {
			return this._label;
		}
	}
	e.Known = n;
	class a extends n {
		constructor(R, F) {
			super(t.Parse, r.Parse, R, F);
		}
		static {
			this.code = T.Code.Parse;
		}
		getDetails() {
			let R = this.details;
			return {
				line: R?.line ?? 1,
				column: R?.column ?? 1,
				offset: R?.offset ?? 0,
				length: R?.length ?? 0
			};
		}
	}
	e.Parse = a;
	class o extends n {
		constructor(R, F) {
			super(t.Null, r.Null, R, F);
		}
		static {
			this.code = T.Code.Null;
		}
	}
	e.Null = o;
	class l extends n {
		constructor(R, F) {
			super(t.Div0, r.Div0, R, F);
		}
		static {
			this.code = T.Code.Div0;
		}
	}
	e.Div0 = l;
	class s extends n {
		constructor(R, F) {
			super(t.Value, r.Value, R, F);
		}
		static {
			this.code = T.Code.Value;
		}
	}
	e.Value = s;
	class c extends n {
		constructor(R, F) {
			super(t.Ref, r.Ref, R, F);
		}
		static {
			this.code = T.Code.Ref;
		}
	}
	e.Ref = c;
	class d extends n {
		constructor(R, F) {
			super(t.Name, r.Name, R, F);
		}
		static {
			this.code = T.Code.Name;
		}
	}
	e.Name = d;
	class m extends n {
		constructor(R, F) {
			super(t.Num, r.Num, R, F);
		}
		static {
			this.code = T.Code.Num;
		}
	}
	e.Num = m;
	class i extends n {
		constructor(R, F) {
			super(t.NA, r.NA, R, F);
		}
		static {
			this.code = T.Code.NA;
		}
	}
	e.NA = i;
	class f extends n {
		constructor(R, F) {
			super(t.GettingData, r.GettingData, R, F);
		}
		static {
			this.code = T.Code.GettingData;
		}
	}
	e.GettingData = f;
	class b extends n {
		constructor(R, F) {
			super(t.Spill, r.Spill, R, F);
		}
		static {
			this.code = T.Code.Spill;
		}
	}
	e.Spill = b;
	class S extends n {
		constructor(R, F) {
			super(t.Connect, r.Connect, R, F);
		}
		static {
			this.code = T.Code.Connect;
		}
	}
	e.Connect = S;
	class L extends n {
		constructor(R, F) {
			super(t.Blocked, r.Blocked, R, F);
		}
		static {
			this.code = T.Code.Blocked;
		}
	}
	e.Blocked = L;
	class C extends n {
		constructor(R, F) {
			super(t.Unknown, r.Unknown, R, F);
		}
		static {
			this.code = T.Code.Unknown;
		}
	}
	e.Unknown = C;
	class h extends n {
		constructor(R, F) {
			super(t.Field, r.Field, R, F);
		}
		static {
			this.code = T.Code.Field;
		}
	}
	e.Field = h;
	class y extends n {
		constructor(R, F) {
			super(t.Calc, r.Calc, R, F);
		}
		static {
			this.code = T.Code.Calc;
		}
	}
	e.Calc = y;
	class w extends n {
		constructor(R, F) {
			super(t.Busy, r.Busy, R, F);
		}
		static {
			this.code = T.Code.Busy;
		}
	}
	e.Busy = w;
	class D extends n {
		constructor(R, F) {
			super(t.Python, r.Python, R, F);
		}
		static {
			this.code = T.Code.Python;
		}
	}
	e.Python = D;
	class z extends n {
		constructor(R, F) {
			super(t.Timeout, r.Timeout, R, F);
		}
		static {
			this.code = T.Code.Timeout;
		}
	}
	e.Timeout = z;
})(T ||= {});
var ee = {};
ee[T.Code.Parse] = T.Parse, ee[T.Code.Null] = T.Null, ee[T.Code.Div0] = T.Div0, ee[T.Code.Value] = T.Value, ee[T.Code.Ref] = T.Ref, ee[T.Code.Name] = T.Name, ee[T.Code.Num] = T.Num, ee[T.Code.NA] = T.NA, ee[T.Code.GettingData] = T.GettingData, ee[T.Code.Spill] = T.Spill, ee[T.Code.Connect] = T.Connect, ee[T.Code.Blocked] = T.Blocked, ee[T.Code.Unknown] = T.Unknown, ee[T.Code.Field] = T.Field, ee[T.Code.Calc] = T.Calc, ee[T.Code.Busy] = T.Busy, ee[T.Code.Python] = T.Python, ee[T.Code.Timeout] = T.Timeout;
var un = /* @__PURE__ */ new Map(), dn = /* @__PURE__ */ new Map(), fn = /* @__PURE__ */ new Map(), pn = /* @__PURE__ */ new Map(), fr = Object.keys(ee);
for (let e = 0; e < fr.length; e++) {
	let t = ee[fr[e]], r = new t();
	fn.set(r.getLabel(), t), pn.set(r.getCode(), t), un.set(r.getLabel(), r), dn.set(r.getCode(), r);
}
(function(e) {
	let t = e.getBuiltInByCode = (r) => dn.get(r);
	e.BuiltIn = {
		Parse: t(T.Code.Parse),
		Null: t(T.Code.Null),
		Div0: t(T.Code.Div0),
		Value: t(T.Code.Value),
		Ref: t(T.Code.Ref),
		Name: t(T.Code.Name),
		Num: t(T.Code.Num),
		NA: t(T.Code.NA),
		GettingData: t(T.Code.GettingData),
		Spill: t(T.Code.Spill),
		Connect: t(T.Code.Connect),
		Blocked: t(T.Code.Blocked),
		Unknown: t(T.Code.Unknown),
		Field: t(T.Code.Field),
		Calc: t(T.Code.Calc),
		Busy: t(T.Code.Busy),
		Python: t(T.Code.Python),
		Timeout: t(T.Code.Timeout)
	}, e.newTypedError = (r, n, a) => {
		let o;
		return o = typeof r == "string" ? fn.get(r) : pn.get(r), o ||= T.Unknown, new o(n, a);
	}, e.getBuiltInByLabel = (r) => un.get(r), e.isError = function(r, n) {
		return !!r && r.isFormulaError === !0 && (n === void 0 || r.getCode() === n);
	};
})(T ||= {});
var bo = class {
	createRange(e, t, r) {
		throw oe("createRange");
	}
	flattenAreas(e) {
		throw oe("flattenAreas");
	}
	getReference(e, t) {
		throw oe("getReference");
	}
	getResizedReference(e, t, r) {
		throw oe("getResizedReference");
	}
	getNumberFormat(e, t) {
		throw oe("getNumberFormat");
	}
	fromSerialDate(e, t) {
		throw oe("fromSerialDate");
	}
	toSerialDate(e, t) {
		throw oe("toSerialDate");
	}
	getDateParts(e, t) {
		throw oe("getDateParts");
	}
	getSerialDate(e, t, r, n, a, o, l) {
		throw oe("getSerialDate");
	}
	getNow() {
		throw oe("getNow");
	}
	getRandom() {
		return Math.random();
	}
	getValueAt(e, t, r, n) {
		return null;
	}
	getEntireCoords() {
		return mn;
	}
	isValidDate(e, t) {
		return e instanceof Date || Object.prototype.toString.call(e) === "[object Date]" ? !isNaN(e.getTime()) : !t && typeof e == "number" && !(e < 0 || e > Eo);
	}
	getRow() {
		return 0;
	}
	getColumn() {
		return 0;
	}
	isImplicitIntersect() {
		return !1;
	}
	getFormulaAt(e, t, r) {
		return null;
	}
	getSpillAt(e, t, r) {
		return null;
	}
	getSheetIndex(e) {
		return -1;
	}
	getSheetCount() {
		return 1;
	}
	defer(e, t, r) {}
	formatResults(e, t) {}
	filterHidden(e, t) {
		return e;
	}
	filterTotals(e) {
		return e;
	}
	getFunction(e) {
		return null;
	}
	getAddress(e, t) {
		throw oe("getAddress");
	}
	parseAsSerialDate(e, t) {
		throw oe("parseAsSerialDate");
	}
	parseAsDate(e, t) {
		throw oe("parseAsDate");
	}
	parseAsNumber(e, t) {
		throw oe("parseAsNumber");
	}
	createCriteria(e) {
		throw oe("createCriteria");
	}
	dbQuery(e, t) {
		throw oe("dbQuery");
	}
	createPivot(e, t, r) {
		throw oe("createPivot");
	}
	getPivotAt(e) {
		return null;
	}
	parseAsLiteral(e) {
		let t = e.toUpperCase();
		return t === "TRUE" || t !== "FALSE" && T.getBuiltInByLabel(t);
	}
	toText(e, t) {
		return typeof e == "string" ? e : e == null ? "" : typeof e == "boolean" ? e ? "TRUE" : "FALSE" : e?.isFormulaError ? e.getLabel() : String(e);
	}
	compare(e, t, r) {
		if (e === t) return 0;
		let n = pr(e), a = pr(t);
		return n === a ? e < t ? -1 : +(e > t) : n < a ? -1 : 1;
	}
	getRuntime() {
		return vo;
	}
	getArgs() {
		throw new it(hn);
	}
	createRichData(e, t) {
		throw new it(So);
	}
}, pr = (e) => {
	if (e == null) return 0;
	switch (typeof e) {
		case "number": return 1;
		case "string": return 2;
		case "boolean": return 3;
		default: return 4;
	}
}, oe = (e) => new it(\`FormulaContext.\${e}() is only valid while a function body is running. A deferred executor reads its workbook through ctx.getFormulaContext().\`), hn = "FormulaContext.getArgs() is only valid while a function body is running", So = "FormulaContext.createRichData() needs a workbook being calculated", it = class extends Error {
	constructor(e = "Not implemented in StubbedFormulaContext") {
		super(e), this.name = "NotImplementedError";
	}
}, mn = Object.freeze({
	colStart: 0,
	rowStart: 0,
	colEnd: 2 ** 14 - 1,
	rowEnd: 2 ** 20 - 1
}), vo = {
	isDate1904: () => !1,
	getLocale: () => Me.tag,
	getLocaleProfile: () => Me,
	getDisplayLocale: () => Me.tag,
	getDisplayLocaleProfile: () => Me,
	getLanguage: () => Me.tag,
	isR1C1: () => !1,
	getCompatibilityVersion: () => 2,
	getNow: () => 0,
	getRandom: () => Math.random(),
	getLocation: () => "unknown",
	getVersion: () => "1.0.0",
	getOS: () => "unknown",
	getUser: () => "unidentified",
	getDescription: () => "Stubbed Formula Context"
}, Eo = 2958465, _e = new bo(), _o = class {
	constructor() {
		this._scope = _e, this._argsFn = null;
	}
	_setScope(e) {
		this._scope = e ?? _e;
	}
	_getScope() {
		return this._scope;
	}
	_setArgsProvider(e) {
		this._argsFn = e;
	}
	getNumberFormat(e, t) {
		return this._getScope().getNumberFormat(e, t);
	}
	getEntireCoords() {
		return this._getScope().getEntireCoords() ?? mn;
	}
	parseAsSerialDate(e, t) {
		return this._getScope().parseAsSerialDate(e, t);
	}
	parseAsDate(e, t) {
		return this._getScope().parseAsDate(e, t);
	}
	parseAsNumber(e, t) {
		return this._getScope().parseAsNumber(e, t);
	}
	createCriteria(e) {
		return this._getScope().createCriteria(e);
	}
	dbQuery(e, t) {
		let r = this._getScope();
		return r.dbQuery ? r.dbQuery(e, t) : _e.dbQuery(e, t);
	}
	createPivot(e, t, r) {
		return this._getScope().createPivot(e, t, r);
	}
	getPivotAt(e) {
		return this._getScope().getPivotAt?.(e) ?? null;
	}
	parseAsLiteral(e) {
		let t = this._getScope();
		return t.parseAsLiteral ? t.parseAsLiteral(e) : _e.parseAsLiteral(e);
	}
	toText(e, t) {
		return this._getScope().toText(e, t);
	}
	isValidDate(e, t = !1) {
		return this._getScope().isValidDate(e, t);
	}
	fromSerialDate(e, t = !1) {
		return this._getScope().fromSerialDate(e, t);
	}
	toSerialDate(e, t = !1) {
		return this._getScope().toSerialDate(e, t);
	}
	getDateParts(e, t) {
		return this._getScope().getDateParts(e, t);
	}
	getSerialDate(e, t, r, n = 0, a = 0, o = 0, l = 0) {
		return this._getScope().getSerialDate(e, t, r, n, a, o, l);
	}
	getNow() {
		return this._getScope().getNow();
	}
	getRandom() {
		return this._getScope().getRandom?.() ?? Math.random();
	}
	createRange(e, t, r) {
		return this._getScope().createRange(e, t, r);
	}
	flattenAreas(e) {
		if (!Array.isArray(e)) return e;
		let t = [];
		for (let r = 0; r < e.length; r++) {
			let n = e[r], { rows: a, columns: o } = n.getShape();
			for (let l = 0; l < a; l++) for (let s = 0; s < o; s++) t.push(n.getValueAt(l, s));
		}
		return this.createRange(t.length, 1, (r, n) => t[n.rowIndex]);
	}
	getRow() {
		return this._getScope().getRow?.() ?? 0;
	}
	getColumn() {
		return this._getScope().getColumn?.() ?? 0;
	}
	isImplicitIntersect() {
		return this._getScope().isImplicitIntersect?.() ?? !1;
	}
	getReference(e, t) {
		return this._getScope().getReference(e, t);
	}
	getResizedReference(e, t, r) {
		return this._getScope().getResizedReference(e, t, r);
	}
	getValueAt(e, t, r) {
		return this._getScope().getValueAt(e, t, r);
	}
	getFormulaAt(e, t, r) {
		return this._getScope().getFormulaAt?.(e, t, r) ?? null;
	}
	getSpillAt(e, t, r) {
		return this._getScope().getSpillAt?.(e, t, r) ?? null;
	}
	getSheetIndex(e) {
		return this._getScope().getSheetIndex?.(e) ?? -1;
	}
	getSheetCount() {
		return this._getScope().getSheetCount?.() ?? 1;
	}
	defer(e, t, r) {
		return this._getScope().defer?.(e, t, r);
	}
	formatResults(e, t) {
		this._getScope().formatResults?.(e, t);
	}
	filterHidden(e, t) {
		return this._getScope().filterHidden?.(e, t) ?? e;
	}
	filterTotals(e) {
		return this._getScope().filterTotals?.(e) ?? e;
	}
	getFunction(e) {
		return this._getScope().getFunction?.(e) ?? null;
	}
	getAddress(e, t) {
		return this._getScope().getAddress(e, t);
	}
	compare(e, t, r) {
		return this._getScope().compare?.(e, t, r) ?? _e.compare(e, t, r);
	}
	getRuntime() {
		return this._getScope().getRuntime();
	}
	createRichData(e, t) {
		let r = this._getScope();
		return r.createRichData ? r.createRichData(e, t) : _e.createRichData(e, t);
	}
	getArgs() {
		let e = this._argsFn, t = e ? e() : null;
		if (!t) throw new it(hn);
		return t;
	}
	get [Symbol.toStringTag]() {
		return "[FormulaContext]";
	}
	toString() {
		return this._getScope()?.toString?.() ?? "{STUB SCOPE}";
	}
}, Me = Object.freeze({
	tag: "en-US",
	numberingSystem: "latn",
	decimal: ".",
	group: ",",
	grouping: [3],
	minusSign: "-",
	percentSign: "%",
	permilleSign: "‰",
	currencyCode: "USD",
	currencySymbol: "$",
	currencyDisplay: "symbol",
	currencyPosition: "before",
	currencySpacing: "tight",
	date: Object.freeze({
		calendar: "gregory",
		short: "M/d/yy",
		medium: "MMM d, y",
		long: "MMMM d, y",
		timeShort: "h:mm a",
		timeLong: "h:mm:ss a",
		am: "AM",
		pm: "PM",
		firstDay: 0,
		weekend: [6, 0],
		monthsWide: [
			"January",
			"February",
			"March",
			"April",
			"May",
			"June",
			"July",
			"August",
			"September",
			"October",
			"November",
			"December"
		],
		monthsAbbr: [
			"Jan",
			"Feb",
			"Mar",
			"Apr",
			"May",
			"Jun",
			"Jul",
			"Aug",
			"Sep",
			"Oct",
			"Nov",
			"Dec"
		],
		weekdaysWide: [
			"Sunday",
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday"
		],
		weekdaysAbbr: [
			"Sun",
			"Mon",
			"Tue",
			"Wed",
			"Thu",
			"Fri",
			"Sat"
		],
		hour12: !0
	}),
	listSeparator: ",",
	csvDelimiter: ",",
	rtl: !1,
	collator: Object.freeze({
		sensitivity: "base",
		numeric: !0
	})
});
new _o();
const xo = [
	{
		name: "param",
		group: "jsdoc",
		description: "Document a parameter. A string union type becomes a dropdown of allowed options.",
		snippet: "param \${1:name} \${2:description}"
	},
	{
		name: "returns",
		aliases: ["return"],
		group: "jsdoc",
		description: "Describe the return value."
	},
	{
		name: "category",
		group: "sheetxl",
		description: "Group the function under a category in the function list.",
		snippet: "category \${1:name}"
	},
	{
		name: "name",
		group: "sheetxl",
		description: "A name an identifier cannot spell: the name formulas call a function by (MY.FUNC), or an enum member's label.",
		snippet: "name \${1:NAME}"
	},
	{
		name: "description",
		group: "sheetxl",
		description: "A longer description of the function."
	},
	{
		name: "deprecated",
		group: "sheetxl",
		standalone: !0,
		description: "Mark the function as deprecated (optionally with a reason)."
	},
	{
		name: "hidden",
		group: "sheetxl",
		standalone: !0,
		description: "Hide the function from the function list."
	},
	{
		name: "returnkind",
		group: "sheetxl",
		description: "Declare the value kind of the return (a ValueKind word, e.g. \`number\`, \`array\`, \`reference\`) where the type spelling cannot say it (a union return collapses to any).",
		snippet: "returnKind \${1:number}"
	},
	{
		name: "example",
		group: "jsdoc",
		description: "Provide a usage example."
	},
	{
		name: "see",
		group: "jsdoc",
		description: "Reference a related function or link."
	}
], To = (() => {
	const e = /* @__PURE__ */ new Map();
	for (const t of xo) if (e.set(t.name, t), t.aliases) for (const r of t.aliases) e.set(r, t);
	return e;
})();
function Co(e) {
	if (!e) return;
	const t = (e.startsWith("@") ? e.slice(1) : e).toLowerCase();
	return To.get(t);
}
function Ao(e) {
	return Co(e)?.standalone === !0;
}
const Io = /^[a-zA-Z_-￿][a-zA-Z0-9_.-￿]*$/, Ro = /^([a-z]{1,3})([0-9]+)$/i, $o = /^r[0-9]*c[0-9]*$/i, ko = (e) => {
	if ($o.test(e)) return !0;
	const t = Ro.exec(e);
	if (!t) return !1;
	let r = 0;
	for (const a of t[1].toUpperCase()) r = r * 26 + (a.charCodeAt(0) - 64);
	const n = Number(t[2]);
	return r <= 16384 && n >= 1 && n <= 1048576;
}, Rt = /* @__PURE__ */ new Map([["IReferenceRange", "p"], ["IRange", "r"]]), bt = new Set(Object.values(dr).filter((e) => e !== dr.Omitted)), Ot = /* @__PURE__ */ new Map([
	["IWorkbook", "workbook"],
	["IWorksheet", "sheet"],
	["ICellRanges", "ranges"],
	["ICellRange", "range"]
]), Lo = Array.from(Ot.keys()), Dt = (e, t) => {
	Array.from(t.keys()).forEach((r) => {
		const n = t.get(r);
		t.set(\`\${e}.\${r}\`, n);
	});
}, No = /* @__PURE__ */ new Map([
	["Scalar", "*"],
	["Lambda", "l"],
	["FormulaError.Known", he.Error],
	["Date", ur.Date],
	["IRichData", ur.RichData]
]), gn = /* @__PURE__ */ new Map([["Repeating", "repeating"]]), Mo = /* @__PURE__ */ new Set(["Flatten", "SheetXL.Flatten"]), yn = /* @__PURE__ */ new Set(["AcceptError"]), wn = /* @__PURE__ */ new Set(["Omittable"]), bn = /* @__PURE__ */ new Set(["NoLift"]), Sn = /* @__PURE__ */ new Set(["NoFilter"]), vn = /* @__PURE__ */ new Set(["Lazy"]), $t = /* @__PURE__ */ new Set(["ReportType"]), hr = 255, ce = "SheetXL", xe = (e) => {
	const t = e.typeName.getText();
	return t.startsWith(\`\${ce}.\`) ? t.slice(8) : t;
};
Dt(ce, Rt);
Dt(ce, Ot);
Dt(ce, gn);
yn.add(ce + ".AcceptError");
wn.add(\`\${ce}.Omittable\`);
bn.add(\`\${ce}.NoLift\`);
Sn.add(\`\${ce}.NoFilter\`);
vn.add(\`\${ce}.Lazy\`);
$t.add(\`\${ce}.ReportType\`);
const Oo = /* @__PURE__ */ new Map([["Volatile", () => ({ volatile: !0 })], [\`\${ce}.Volatile\`, () => ({ volatile: !0 })]]), mr = "__scriptContext__", gr = "script", Do = /* @__PURE__ */ new Set([
	"IScript.ScriptContext",
	\`\${ce}.IScript.ScriptContext\`,
	"ScriptContext"
]), yr = (e, t) => {
	const r = t.literal;
	if (r === void 0) return;
	const n = e.SyntaxKind;
	switch (r.kind) {
		case n.StringLiteral: return r.text;
		case n.NumericLiteral: return parseFloat(r.text);
		case n.TrueKeyword: return !0;
		case n.FalseKeyword: return !1;
		case n.NullKeyword: return null;
		case n.PrefixUnaryExpression: return r.operator === n.MinusToken && r.operand?.kind === n.NumericLiteral ? -parseFloat(r.operand.text) : void 0;
		default: return;
	}
}, Oe = (e) => {
	if (!e || e.length === 0) return "";
	let t = "";
	for (let r = 0; r < e.length; r++) {
		const n = e[r], a = n.kind;
		if (a !== "link") {
			if (a === "linkName") {
				const o = e[r + 1];
				if (o?.kind === "linkText" && o.text.trim()) continue;
				t += n.text;
				continue;
			}
			if (a === "linkText") {
				t += n.text.trim();
				continue;
			}
			t += n.text;
		}
	}
	return t.replace(/\\r\\n?/g, \`
\`).split(/\\n[^\\S\\n]*\\n\\s*/).map((r) => r.split(\`
\`).map((n) => n.trim()).filter(Boolean).join(" ")).filter(Boolean).join(\`
\`).trim();
};
function Fo(e, t, r, n) {
	const a = n?.builtInNames?.length ? new Set(n.builtInNames.map((u) => u.toUpperCase())) : null, o = [], l = /* @__PURE__ */ new Map(), s = [];
	let c = null;
	const d = (u) => {
		if (!u || typeof u.getStart != "function") return {
			start: 0,
			length: 0
		};
		try {
			return {
				start: u.getStart(),
				length: u.getWidth()
			};
		} catch {
			return {
				start: 0,
				length: 0
			};
		}
	}, m = (u, p, v, _) => {
		const { start: A, length: M } = d(u);
		s.push({
			start: A,
			length: M,
			severity: v,
			code: p,
			message: _
		});
	}, i = (u, p, v) => {
		m(u, p, "error", v);
	}, f = (u) => u?.parent?.name?.escapedText;
	let b = null;
	const S = (u, p, v, _, A = !1, M = !1, K = !1) => {
		const P = { count: 0 }, $ = te(u, p, v, _, P, A, M, K);
		P.count >= 2 && (p.range || (p.range = "m", P.count -= 2), !_ && P.count >= 1 && (P.count -= 1, P.count > 0 && i(u, E.ArrayDepth, \`Arrays of more than 2 dimensions are not supported: '\${f(u)}'.\`))), P.count > 0 && (p.arrayDepth = P.count);
		const j = p.enum;
		return j && (P.count > (K ? 1 : 0) || p.range) && !z.has(p) && (p.valueOrRange || (i(u, E.EnumPosition, \`A list cannot hold the enum '\${j.id}': '\${p.name ?? f(u)}'. Its members reach the body as they are, so nothing checks them against the enum. Take one value per argument ('...x: \${j.id}[]'), or type the list by its scalar ('\${j.type}').\`), delete p.enum)), $;
	}, L = (u, p, v, _, A) => {
		if (p !== "Lambda" && p !== \`\${ce}.Lambda\`) return !1;
		const M = u.typeArguments;
		let K = "*";
		if (M && M.length === 2) if (A && M[0].kind === e.SyntaxKind.TupleType && (v.lambdaArity = M[0].elements.length), M[1].kind === e.SyntaxKind.AnyKeyword) K = "raw";
		else {
			const P = {};
			te(M[1], P, _, !1, { count: 0 }), K = P.scalar ?? "*";
		}
		else if (M && M.length === 1 && M[0].kind !== e.SyntaxKind.TupleType && M[0].kind !== e.SyntaxKind.ArrayType) if (A && (v.lambdaArity = 2), M[0].kind === e.SyntaxKind.AnyKeyword) K = "raw";
		else {
			const P = {};
			te(M[0], P, _, !1, { count: 0 }), K = P.scalar ?? "*";
		}
		return v.lambda = K, !0;
	}, C = (u, p, v, _) => {
		if (!_) {
			i(u, E.FunctionReturn, \`Function type is not a valid return type: '\${f(u)}'. Declare a 'Lambda' return instead.\`);
			return;
		}
		const A = u.type, M = {};
		let K = "*";
		A && (A.kind === e.SyntaxKind.AnyKeyword ? K = "raw" : (te(A, M, v, !1, { count: 0 }), K = M.scalar ?? "*"));
		const P = u.parameters;
		P && !P.some(($) => $.dotDotDotToken) && (p.lambdaArity = P.length), p.lambda = K;
	}, h = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), D = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new WeakSet(), N = (u) => u !== void 0 && u.getSourceFile() === t, R = (u, p = !1) => {
		return u.getJsDocTags(r).find((_) => _.name === "name")?.text?.map((_) => _.text).join("").trim() || (p ? xr.camelToPrettyCase(u.name) : u.name);
	}, F = (u) => {
		const p = u.getJsDocTags(r).find((v) => v.name === "deprecated");
		if (p) return p.text?.map((v) => v.text).join("").trim() || !0;
	}, fe = (u, p) => {
		const v = e.isTypeReferenceNode(u) ? u.typeName : void 0, _ = v ? r.getSymbolAtLocation(v) : void 0, A = _?.declarations?.length ? _ : void 0;
		if (v) {
			if (A && A.flags & e.SymbolFlags.Alias) {
				i(u, E.EnumNotLocal, \`'\${v.getText()}' is imported, so its declaration cannot be read: '\${p}'. An enum must be declared in the module that uses it.\`);
				return;
			}
			if (!A || !(A.flags & e.SymbolFlags.Type)) {
				const x = v.getText();
				if (!(A ? (A.flags & e.SymbolFlags.Variable) !== 0 : t.statements.some((I) => e.isVariableStatement(I) && I.declarationList.declarations.some((V) => e.isIdentifier(V.name) && V.name.text === x)))) return null;
				i(u, E.EnumMissingAlias, \`'\${x}' is a value, not a type: '\${p}'. Pair the object with a same-name type — 'type \${x} = typeof \${x}[keyof typeof \${x}];' — or declare it as 'enum \${x} { … }'.\`);
				return;
			}
			const g = h.get(A);
			if (g !== void 0) return g;
			if (D.has(A)) return;
		}
		const M = [];
		let K = !1;
		if (A && A.flags & e.SymbolFlags.Enum) {
			if (!A.declarations?.some(N)) {
				i(u, E.EnumNotLocal, \`'\${A.name}' is not declared in this module: '\${p}'. An enum must be declared in the module that uses it.\`);
				return;
			}
			K = !0;
			let g = !1;
			if (A.exports?.forEach((x) => {
				const I = x.valueDeclaration;
				if (!I || !e.isEnumMember(I)) return;
				const V = r.getConstantValue(I);
				if (V === void 0) {
					i(I, E.EnumMemberNotConstant, \`'\${A.name}.\${x.name}' is not a constant number or string. A formula passes the VALUE, so every member needs one that can be read at compile time.\`), g = !0;
					return;
				}
				M.push([
					R(x, !0),
					V,
					I,
					Oe(x.getDocumentationComment(r)),
					F(x)
				]);
			}), g) {
				D.add(A);
				return;
			}
		} else {
			const g = r.getTypeFromTypeNode(u), x = e.TypeFlags.Null | e.TypeFlags.Undefined | e.TypeFlags.Void, I = (g.isUnion() ? g.types : [g]).filter((U) => !(U.flags & x)), V = [];
			for (const U of I) {
				if (!(U.flags & (e.TypeFlags.NumberLiteral | e.TypeFlags.StringLiteral))) return A && h.set(A, null), null;
				V.push(U.value);
			}
			if (V.length === 0) return null;
			const re = A?.declarations?.find((U) => e.isTypeAliasDeclaration(U)), Y = e.isUnionTypeNode(u) ? u : re?.type;
			if (Y && e.isUnionTypeNode(Y)) {
				const U = Y.types.map((k) => {
					const ne = r.getTypeFromTypeNode(k);
					return ne.isLiteral() ? ne.value : void 0;
				}), O = (k) => {
					const ne = U.indexOf(k);
					return ne < 0 ? U.length : ne;
				};
				V.sort((k, ne) => O(k) - O(ne));
			}
			const Q = A && A.flags & e.SymbolFlags.Variable ? A.valueDeclaration : void 0, me = new Set(V);
			if (A && Q && N(Q)) for (const U of r.getTypeOfSymbolAtLocation(A, Q).getProperties()) {
				const O = U.valueDeclaration, k = r.getTypeOfSymbolAtLocation(U, O ?? Q);
				if (!(k.flags & (e.TypeFlags.NumberLiteral | e.TypeFlags.StringLiteral))) continue;
				const ne = k.value;
				V.includes(ne) && (K = !0, me.delete(ne), M.push([
					R(U, !0),
					ne,
					O,
					Oe(U.getDocumentationComment(r)),
					F(U)
				]));
			}
			for (const U of V) me.has(U) && M.push([
				String(U),
				U,
				void 0,
				null
			]);
		}
		if (M.length === 0) return null;
		const P = typeof M[0][1] == "number";
		if (M.some(([, g]) => typeof g == "number" !== P)) {
			i(u, E.EnumMixed, \`'\${A?.name ?? u.getText()}' mixes number and string members: '\${p}'. A parameter has one type, so an enum is all numbers or all strings.\`);
			return;
		}
		const $ = A ? R(A) : M.map(([, g]) => String(g)).join("|"), j = A ? void 0 : y.get($);
		if (j) return j;
		if (K) {
			const g = /* @__PURE__ */ new Map();
			for (const [x, I, V, re] of M) {
				const Y = V?.name?.getText() ?? x, Q = g.get(I);
				Q !== void 0 ? m(V ?? u, E.EnumDuplicateValue, "warning", \`'\${$}.\${Y}' has the same value as '\${$}.\${Q}' (\${JSON.stringify(I)}). A formula passes the value, so the two cannot be told apart.\`) : g.set(I, Y), re === "" && m(V ?? u, E.EnumMemberUndocumented, "warning", \`'\${$}.\${Y}' is missing a description. Add a doc comment above the member — it is what the argument dropdown shows.\`);
			}
		}
		const H = {
			id: $,
			type: P ? he.Number : he.String,
			members: M.map(([g, x, , , I]) => I ? [
				g,
				x,
				I
			] : [g, x])
		};
		A ? h.set(A, H) : y.set($, H);
		const X = A ? Oe(A.getDocumentationComment(r)) : "", B = {};
		for (const [g, , , x] of M) x && (B[g] = { description: x });
		if (X || Object.keys(B).length > 0) {
			const g = {};
			X && (g.summary = X), Object.keys(B).length > 0 && (g.members = B), w.set(H, g);
		}
		return H;
	}, we = (u, p, v, _) => {
		const A = (P, $, j) => {
			const H = { name: P };
			return S($, H, v, !0), j && (H.optional = !0), _ && !H.acceptError && (H.acceptError = !0), H;
		};
		if (u.kind !== e.SyntaxKind.TupleType) return [A(p, u, !1)];
		const M = u.elements;
		if (M.length < 2) return i(u, E.RepeatingSlots, \`'\${p}': a repeating group of period \${M.length} must be spelled 'Repeating<T>' without the tuple.\`), null;
		const K = [];
		for (let P = 0; P < M.length; P++) {
			const $ = M[P];
			if ($.kind !== e.SyntaxKind.NamedTupleMember) return i($, E.RepeatingSlots, \`'\${p}': every slot of a repeating group must be labelled, e.g. 'Repeating<[criteriaRange: IRange, criteria: Scalar]>'.\`), null;
			const j = !!$.questionToken;
			if (j && P !== M.length - 1) return i($, E.RepeatingOptional, \`'\${p}': only the LAST slot of a repeating group may be optional (slot '\${$.name?.getText?.()}' is not).\`), null;
			K.push(A($.name?.getText?.() ?? \`\${P}\`, $.type, j));
		}
		return K;
	}, te = (u, p, v, _, A, M = !1, K = !1, P = !1) => {
		if (!u) {
			i(u, E.MissingType, \`Type is not defined for '\${p?.name ?? "return"}'.\`);
			return;
		}
		if (u.kind === e.SyntaxKind.ParenthesizedType) return te(u.type, p, v, _, A, M, K, P);
		if (u.kind === e.SyntaxKind.UnionType) {
			const $ = (X) => X.kind === e.SyntaxKind.UndefinedKeyword || X.kind === e.SyntaxKind.VoidKeyword || X.kind === e.SyntaxKind.NullKeyword || X.kind === e.SyntaxKind.LiteralType && X.literal?.kind === e.SyntaxKind.NullKeyword, j = u.types.filter((X) => !$(X));
			if (j.length === 1) return te(j[0], p, v, _, A, M, K, P);
			const H = fe(u, p.name ?? f(u));
			if (H === void 0) return;
			if (H !== null) {
				p.scalar = H.type, _ && (p.enum = H);
				return;
			}
			if (!_) {
				p.scalar = "*";
				return;
			}
			if (j.length === 2) {
				const X = (g) => g.kind !== e.SyntaxKind.TypeReference ? !1 : e.isTypeReferenceNode(g) && xe(g) === "Lambda", B = j.findIndex(X);
				if (B >= 0 && !X(j[1 - B])) {
					te(j[1 - B], p, v, _, A, M, K, P), L(j[B], xe(j[B]), p, v, _);
					return;
				}
			}
			if (_ && j.length === 2) {
				const X = (g) => {
					if (!(g.kind !== e.SyntaxKind.TypeReference || g.typeArguments?.length)) return Rt.get(xe(g));
				}, B = j.findIndex((g) => X(g) !== void 0);
				if (B >= 0 && X(j[1 - B]) === void 0) {
					const g = {}, x = A.count;
					if (te(j[1 - B], g, v, _, A, M, !1), g.scalar && !g.range && g.lambda == null && A.count === x) {
						p.range = X(j[B]), p.scalar = g.scalar, p.valueOrRange = !0;
						const I = g.enum;
						I && (p.enum = I);
						return;
					}
				}
			}
			if (_ && j.length === 2) {
				const X = (g) => g.kind === e.SyntaxKind.TypeReference && !g.typeArguments?.length && xe(g) === "Scalar", B = j.findIndex(X);
				if (B >= 0 && !X(j[1 - B])) {
					const g = fe(j[1 - B], p.name ?? f(u));
					if (g === void 0) return;
					if (g !== null) {
						p.scalar = "*", p.enum = g;
						return;
					}
				}
			}
			i(u, E.InvalidParamType, \`Union parameter types are not supported: '\${f(u)}'. Use a single type, optionally with '| null' or '| undefined', 'T | Lambda<…>' for a value-or-lambda slot, 'IRange | Scalar' for a value-or-range slot, or 'E | Scalar' for an uncoerced slot whose values an enum documents.\`);
			return;
		}
		if (u.kind === e.SyntaxKind.NumberKeyword) p.scalar = he.Number;
		else if (u.kind === e.SyntaxKind.StringKeyword) p.scalar = he.String;
		else if (u.kind === e.SyntaxKind.BooleanKeyword) p.scalar = he.Boolean;
		else if (u.kind === e.SyntaxKind.UndefinedKeyword || u.kind === e.SyntaxKind.NullKeyword || u.kind === e.SyntaxKind.VoidKeyword) {
			if (_) {
				i(u, E.UndefinedInput, \`'undefined' is not a valid type for input: '\${f(u)}'.\`);
				return;
			}
			p.scalar = he.Null;
		} else if (u.kind === e.SyntaxKind.BigIntKeyword) p.scalar = he.Number;
		else if (u.kind === e.SyntaxKind.AnyKeyword) _ && (p.range = "*");
		else if (u.kind === e.SyntaxKind.ArrayType) {
			const $ = u.elementType;
			if (!$) {
				i(u, E.UntypedArray, \`'Array' must be typed: '\${f(u)}'.\`);
				return;
			}
			if (_ && K) {
				const j = p, H = j.name ?? f(u) ?? "parameter", X = j.acceptError;
				delete j.acceptError;
				const B = { name: H };
				S($, B, v, !0), X && !B.acceptError && (B.acceptError = !0), j.repeating = [B];
				return;
			}
			A.count++, te($, p, v, _, A);
		} else if (u.kind !== e.SyntaxKind.TupleType) if (u.kind === e.SyntaxKind.TypeReference) {
			const $ = xe(u);
			if (yn.has($)) {
				const g = f(u);
				if (!_) {
					i(u, E.InvalidReturnType, \`'\${$}' is not a valid return type: '\${g}'. It describes how an ARGUMENT is received.\`);
					return;
				}
				const x = p;
				if (x.acceptError) {
					i(u, E.InvalidParamType, \`'\${g}' declares 'AcceptError' more than once.\`);
					return;
				}
				const I = u.typeArguments;
				if (!I || I.length !== 1) {
					i(u, E.GenericArity, \`'\${$}' must be typed with exactly 1 type: '\${g}'.\`);
					return;
				}
				return x.acceptError = !0, te(I[0], p, v, _, A, M, K, P);
			}
			if ($t.has($)) {
				const g = p.name ?? f(u);
				if (!_) {
					i(u, E.InvalidReturnType, \`'ReportType' is not a valid return type: '\${g}'. It describes how an ARGUMENT is received.\`);
					return;
				}
				const x = u.typeArguments;
				if (!x || x.length !== 1) {
					i(u, E.GenericArity, \`'\${$}' must be typed with exactly 1 type: '\${g}'.\`);
					return;
				}
				return p.reportType = !0, te(x[0], p, v, _, A, M, K, P);
			}
			if (bn.has($)) {
				const g = p.name ?? f(u);
				if (!_) {
					i(u, E.InvalidReturnType, \`'NoLift' is not a valid return type: '\${g}'. It describes how an ARGUMENT is received.\`);
					return;
				}
				const x = u.typeArguments;
				if (!x || x.length !== 1) {
					i(u, E.GenericArity, \`'\${$}' must be typed with exactly 1 type: '\${g}'.\`);
					return;
				}
				const I = p;
				I.noLift = !0;
				const V = A.count;
				te(x[0], p, v, _, A, M, K, P), (I.range || I.lambda != null || I.repeating || A.count !== V) && i(u, E.InvalidParamType, \`'\${g}': 'NoLift' applies to a SCALAR parameter only - a range, list, repeating or lambda slot never lifts.\`);
				return;
			}
			if (Sn.has($)) {
				const g = p.name ?? f(u);
				if (!_) {
					i(u, E.InvalidReturnType, \`'NoFilter' is not a valid return type: '\${g}'. It describes how an ARGUMENT is received.\`);
					return;
				}
				const x = u.typeArguments;
				if (!x || x.length !== 1) {
					i(u, E.GenericArity, \`'\${$}' must be typed with exactly 1 type: '\${g}'.\`);
					return;
				}
				const I = p;
				I.noFilter = !0;
				const V = A.count;
				if (te(x[0], p, v, _, A, M, K, P), I.range || I.lambda != null || A.count !== V) {
					i(u, E.InvalidParamType, \`'\${g}': 'NoFilter' applies to a SCALAR slot only - a range, list or lambda slot has no members to coerce.\`);
					return;
				}
				const re = I.repeating;
				if (re) {
					if (delete I.noFilter, re.length !== 1) {
						i(u, E.InvalidParamType, \`'\${g}': 'NoFilter' over a repeating group applies to a period-1 group only - write it on the slot that takes the members.\`);
						return;
					}
					re[0].noFilter = !0;
				} else K && i(u, E.InvalidParamType, \`'\${g}': 'NoFilter' applies to a REPEATING slot only - a single scalar argument has no members to coerce.\`);
				return;
			}
			if (wn.has($)) {
				const g = p.name ?? f(u);
				if (!_) {
					i(u, E.InvalidReturnType, \`'Omittable' is not a valid return type: '\${g}'. It describes how an ARGUMENT is received.\`);
					return;
				}
				const x = u.typeArguments;
				if (!x || x.length < 1 || x.length > 2) {
					i(u, E.GenericArity, \`'\${$}' must be typed with 1 or 2 types: '\${g}'.\`);
					return;
				}
				const I = p;
				if (I.omittable = !0, x.length === 2) {
					const Y = yr(e, x[1]);
					if (Y === void 0) {
						i(u, E.InvalidParamType, \`'\${g}' declares '\${$}' with a second type that is not a literal value. Use a number, string, boolean or null - the engine substitutes it for an omitted argument.\`);
						return;
					}
					I.omittedValue = Y;
				}
				const V = te(x[0], p, v, _, A, M, K, P), re = I.omittedValue;
				return I.enum && re !== void 0 && re !== null && !I.enum.members.some(([, Y]) => Y === re) && i(x[1], E.EnumOmittedValue, \`'\${g}': \${JSON.stringify(re)} is not a member of '\${I.enum.id}'. An omitted argument must mean a member (\${I.enum.members.map(([, Y]) => JSON.stringify(Y)).join(", ")}) or null.\`), V;
			}
			if (vn.has($)) {
				const g = p.name ?? f(u);
				if (!_) {
					i(u, E.InvalidReturnType, \`'Lazy' is not a valid return type: '\${g}'. It describes how an ARGUMENT is received.\`);
					return;
				}
				const x = p;
				if (x.lazy) {
					i(u, E.InvalidParamType, \`'\${g}' declares 'Lazy' more than once.\`);
					return;
				}
				const I = u.typeArguments;
				if (!I || I.length < 1 || I.length > 2) {
					i(u, E.GenericArity, \`'\${$}' must be typed with 1 or 2 types: '\${g}'.\`);
					return;
				}
				if (x.lazy = !0, I.length === 2) {
					const V = yr(e, I[1]);
					if (V === void 0) {
						i(u, E.InvalidParamType, \`'\${g}' declares '\${$}' with a second type that is not a literal value. Use a number, string, boolean or null - the engine substitutes it for an absent argument.\`);
						return;
					}
					x.optional = !0, x.defaultValue = V;
				}
				te(I[0], p, v, _, A, M, K, P), x.enum ? (i(u, E.EnumPosition, \`'\${g}': 'Lazy' cannot hold the enum '\${x.enum.id}'. The argument may never be evaluated, so there is no point at which it could be checked against the members.\`), delete x.enum) : x.lambda != null ? i(u, E.InvalidParamType, \`'\${g}': 'Lazy' cannot be combined with a Lambda parameter - a callable slot is already the body's to call, or not.\`) : x.repeating && i(u, E.InvalidParamType, \`'\${g}': 'Lazy' applies to a VALUE, not to a repeating group - mark the group's slots instead.\`);
				return;
			}
			if (Mo.has($)) {
				const g = p.name ?? f(u);
				if (!_) {
					i(u, E.InvalidReturnType, \`'Flatten' is not a valid return type: '\${g}'. It describes how an ARGUMENT is received.\`);
					return;
				}
				const x = u.typeArguments;
				if (!x || x.length !== 1) {
					i(u, E.GenericArity, \`'\${$}' must be typed with exactly 1 type: '\${g}'.\`);
					return;
				}
				return A.count++, te(x[0], p, v, _, A, M);
			}
			if (gn.get($) === "repeating") {
				const g = p.name ?? f(u);
				if (!_) {
					i(u, E.RepeatingPosition, \`'Repeating' is not a valid return type: '\${g}'.\`);
					return;
				}
				if (A.count !== 0) {
					i(u, E.RepeatingPosition, \`'Repeating' cannot be nested inside another type: '\${g}'.\`);
					return;
				}
				const x = p, I = u.typeArguments;
				if (!I || I.length < 1 || I.length > 2) {
					i(u, E.GenericArity, \`'\${$}' must be typed with 1 type, optionally followed by a maximum argument count: '\${g}'.\`);
					return;
				}
				let V;
				if (I.length === 2) {
					const Q = I[1], me = Q.kind === e.SyntaxKind.LiteralType ? Q.literal : null, U = me && me.kind === e.SyntaxKind.NumericLiteral ? Number(me.text) : NaN;
					if (!Number.isInteger(U) || U < 1 || U > hr) {
						i(Q, E.RepeatingMax, \`'\${g}': '\${$}'’s maximum must be a whole number between 1 and \${hr}.\`);
						return;
					}
					V = U, v.maxArguments = U;
				}
				if (P) {
					if (V === void 0) {
						i(u, E.RepeatingPosition, \`'\${g}' is a rest parameter and a repeating group. A group already repeats — drop the '...', or give the group a maximum ('Repeating<T, 254>') if the ceiling is all you meant.\`);
						return;
					}
					return te(I[0], p, v, _, A, M, K);
				}
				const re = x.acceptError;
				delete x.acceptError;
				const Y = we(I[0], g ?? "parameter", v, re);
				Y && (x.repeating = Y);
				return;
			}
			const j = Rt.get($);
			let H = !1;
			j && (p.range = j, H = !0);
			const X = No.get($);
			if (X && (p.scalar = X), X !== void 0 && (H = !0), L(u, $, p, v, _)) return;
			if (_) {
				if ($ === "Volatile" || $ === \`\${ce}.Volatile\`) {
					i(u, E.InvalidParamType, \`'Volatile' is not a valid parameter type: '\${f(u)}'. It describes the function's RESULT, so it belongs on the return type.\`);
					return;
				}
				if (Do.has($)) return mr;
				const g = Ot.get($);
				if (g) return g;
			} else if ($ === "Promise") b = u, H = !0;
			else {
				const g = Oo.get($);
				g && (Object.assign(p, g()), H = !0);
			}
			if (!H) {
				const g = fe(u, p.name ?? f(u));
				if (g === void 0) return;
				if (g !== null) {
					p.scalar = g.type, _ && (p.enum = g);
					return;
				}
			}
			if (!H) {
				const g = "number, string, boolean, Scalar, Lambda, Date, FormulaError.Known, IRichData, IRange, IReferenceRange (and arrays of these; optionally wrapped in AcceptError<T>, or grouped with Repeating<T>)", x = "number, string, boolean, Scalar, Date, FormulaError.Known, IRichData, IRange, Volatile<T> (and arrays of these)";
				let I;
				_ ? M ? I = \`'\${$}' is not a valid first parameter: '\${f(u)}'. The first parameter is EITHER a macro target (making this a macro) OR a calculation input (making this a calculation function). Allowed: \${Lo.join(", ")} (macro target); \${g} (calculation input).\` : I = \`'\${$}' is not a valid parameter type: '\${f(u)}'. Allowed: \${g}.\` : I = \`'\${$}' is not a valid return type: '\${f(u)}'. Allowed: \${x}.\`, i(u, _ ? E.InvalidParamType : E.InvalidReturnType, I);
				return;
			}
			const B = u.typeArguments;
			if (B) {
				if (B.length !== 1) {
					i(u, E.GenericArity, \`'\${$}' must be typed with exactly 1 type: '\${f(u)}'.\`);
					return;
				}
				const g = B[0], x = _ && e.isTypeReferenceNode(g) && $t.has(xe(g)), I = p.reportType;
				x && z.add(p), S(g, p, v, _), x && I === void 0 && delete p.reportType;
				const V = p.enum;
				V && !x && (i(B[0], E.EnumPosition, \`'\${$}' cannot hold the enum '\${V.id}': '\${f(u)}'. The members of a range reach the body as they are, so nothing checks them against the enum. Take the enum as a value, or type the range by its scalar ('\${$}<\${V.type}>').\`), delete p.enum);
			}
		} else u.kind === e.SyntaxKind.FunctionType && C(u, p, v, _);
	}, ut = (u) => (e.getCombinedModifierFlags(u) & e.ModifierFlags.Export) !== 0, $e = (u) => (e.getCombinedModifierFlags(u) & e.ModifierFlags.Default) !== 0;
	try {
		e.forEachChild(t, (u) => {
			if (ut(u) && e.isFunctionDeclaration(u)) {
				const p = u?.name?.getText();
				if (!u.body) {
					i(u, E.NoBody, \`'\${p}': function has no body.\`);
					return;
				}
				if (!p) {
					i(u, E.Anonymous, "Anonymous exported functions are not allowed.");
					return;
				}
				const v = {}, _ = { parameters: {} };
				try {
					v.name = p;
					const A = r.getSymbolAtLocation(u.name), M = Oe(A?.getDocumentationComment(r));
					M && (_.summary = M);
					const K = {};
					b = null, S(u.type, K, v, !1), v.returnType = K;
					const P = {};
					$e(u) && (P.default = !0, c = p), v.parameters = [];
					const $ = /* @__PURE__ */ new Map(), j = /* @__PURE__ */ new Map(), H = /* @__PURE__ */ new Set();
					let X = null, B = null, g = null, x = 0, I = !1, V = 0;
					for (let U = 0; U < u.parameters.length; U++) {
						const O = u.parameters[U], k = {};
						k.name = O.name?.getText();
						const ne = v.parameters.length === 0;
						if (n?.lenient && U === 0 && !O.type && P.default) {
							v.context = gr;
							continue;
						}
						const ke = S(O.type, k, v, !0, ne, !O.dotDotDotToken, !!O.dotDotDotToken);
						if (ke === mr) {
							U === 0 && v.context === void 0 && (v.context = gr);
							continue;
						}
						if (ke) {
							if (v.parameters.length !== 0) {
								i(O, E.ContextNotFirst, \`'\${v.name}' contexts must be the first parameter: '\${k.name}'.\`);
								return;
							}
							v.context = ke;
							continue;
						}
						if (k.lambda !== void 0) {
							if (X !== null) {
								i(O, E.MultipleLambda, \`'\${v.name}' has more than one Lambda parameter ('\${X}' and '\${k.name}'). Only one Lambda parameter is allowed.\`);
								return;
							}
							X = k.name;
						} else if (X !== null) {
							i(O, E.LambdaNotLast, \`'\${v.name}' Lambda parameter ('\${X}') must be the last parameter, but '\${k.name}' follows it.\`);
							return;
						}
						const ye = k.optional === !0 || !((O.initializer === void 0 || O.initializer === null) && (O.questionToken === void 0 || O.questionToken === null));
						let ie;
						if (ye && (k.optional = !0, O.initializer)) try {
							if (O.initializer.kind === e.SyntaxKind.StringLiteral) ie = O.initializer.text;
							else if (O.initializer.kind === e.SyntaxKind.NumericLiteral) ie = parseFloat(O.initializer.text);
							else if (O.initializer.kind === e.SyntaxKind.TrueKeyword || O.initializer.kind === e.SyntaxKind.FalseKeyword) ie = O.initializer.kind === e.SyntaxKind.TrueKeyword;
							else if (O.initializer.kind === e.SyntaxKind.NullKeyword) ie = null;
							else if (e.isPrefixUnaryExpression(O.initializer) && O.initializer.operator === e.SyntaxKind.MinusToken && O.initializer.operand.kind === e.SyntaxKind.NumericLiteral) ie = -parseFloat(O.initializer.operand.text);
							else if (e.isPropertyAccessExpression(O.initializer) || e.isElementAccessExpression(O.initializer)) {
								const de = r.getTypeAtLocation(O.initializer);
								de.flags & (e.TypeFlags.NumberLiteral | e.TypeFlags.StringLiteral) && (ie = de.value);
							}
						} catch (de) {
							console.warn(\`Couldn't extract default value for parameter '\${k.name}'\`, de);
						}
						O.dotDotDotToken && (k.rest = !0);
						const W = k.repeating;
						if (W) {
							if (k.rest) {
								i(O, E.RepeatingPosition, \`'\${v.name}' parameter '\${k.name}' is both a rest parameter and a repeating group. A group already repeats — drop the '...'.\`);
								return;
							}
							if (ye && W.length === 1) {
								i(O, E.RepeatingOptional, \`'\${v.name}' parameter '\${k.name}' cannot be an optional repeating group. Use '...\${k.name}: T[]' for zero-or-more, or drop the '?' for one-or-more.\`);
								return;
							}
							if (B !== null) {
								i(O, E.MultipleRepeating, \`'\${v.name}' has more than one repeating group ('\${B}' and '\${k.name}'). Only one is allowed — two would make the argument count ambiguous.\`);
								return;
							}
							if (g !== null) {
								i(O, E.RepeatingOptional, \`'\${v.name}' parameter '\${g}' is optional and precedes the repeating group '\${k.name}'. Every parameter outside a group must be required.\`);
								return;
							}
							B = k.name, x = W.length, I = W[W.length - 1].optional === !0;
						} else if (B !== null && k.rest) {
							i(O, E.RepeatingOptional, \`'\${v.name}' parameter '\${k.name}' is a rest parameter and follows the repeating group '\${B}'. Two variadic tails would make the argument count ambiguous.\`);
							return;
						} else if (B !== null && ye) {
							if (V >= x - 1) {
								i(O, E.RepeatingOptional, x === 1 ? \`'\${v.name}' parameter '\${k.name}' is optional and follows the period-1 repeating group '\${B}'. One more argument is indistinguishable from one more repetition — make it required, or give the group a period.\` : \`'\${v.name}' has \${V + 1} optional parameters after the repeating group '\${B}', which has period \${x}. At most \${x - 1} may be optional, or the argument count no longer decides the parse.\`);
								return;
							}
							if (I) {
								i(O, E.RepeatingOptional, \`'\${v.name}' parameter '\${k.name}' is optional and follows '\${B}', whose own last slot is already optional. Both omissions reach the same argument count — drop one.\`);
								return;
							}
							V++;
						}
						ye && !W && (g = k.name);
						const J = (k.range ? 2 : 0) + (k.arrayDepth ?? 0), Ge = k.range === "r" || k.range === "p" || k.range === "*", Z = k.rest || Ge ? 3 : 2;
						if (J > Z) {
							i(O, E.ArrayDepth, \`'\${v.name}' parameter '\${k.name}' has an array depth of \${J}; the maximum is \${Z}\${k.rest ? " for a rest parameter" : " (use a rest parameter for one more level, or an IRange)"}.\`);
							return;
						}
						v.parameters.push(k);
						const ue = { description: "" };
						_.parameters[k.name] = ue;
						const dt = r.getSymbolAtLocation(O.name);
						ue.description = Oe(dt?.getDocumentationComment(r)), ie !== void 0 && (k.defaultValue = ie);
						for (const de of [k, ...k.repeating ?? []]) {
							const be = de.enum ? w.get(de.enum) : void 0;
							be && ((_.enums ??= {})[de.enum.id] = be);
						}
						if ($.set(k.name, k), j.set(k.name, O), W && W.length > 1) {
							H.add(k.name);
							for (const de of W) {
								const be = \`\${k.name}.\${de.name}\`;
								_.parameters[be] = { description: "" }, $.set(be, de), j.set(be, O);
							}
						}
					}
					const re = v.maxArguments;
					if (re !== void 0) {
						const U = v.parameters ?? [];
						if (!U.some((k) => k.rest === !0 || k.repeating !== void 0)) {
							i(u, E.RepeatingMax, \`'\${v.name}' declares a maximum of \${re} arguments but takes a fixed \${U.length}. A maximum only means something on a variadic tail.\`);
							return;
						}
						let O = 0;
						for (const k of U) k.rest === !0 || k.optional === !0 || (O += k.repeating ? k.repeating.length : 1);
						if (re < O) {
							i(u, E.RepeatingMax, \`'\${v.name}' declares a maximum of \${re} arguments but requires \${O}.\`);
							return;
						}
					}
					if (u.jsDoc && u.jsDoc.length > 0) {
						const U = u.jsDoc, O = U.length;
						for (let k = 0; k < O; k++) {
							const ne = U[k]?.tags;
							if (!ne) continue;
							const ke = ne.length;
							for (let ye = 0; ye < ke; ye++) {
								const ie = ne[ye];
								let W = ie?.tagName?.text;
								if (!W) continue;
								W = W.toLowerCase();
								let J = ie.comment;
								const Ge = Ao(W);
								if (typeof J != "string" && !Ge) {
									W === "returnkind" && i(ie, E.UnknownReturnKind, \`'@returnKind' needs a value kind. Known: \${[...bt].map((Z) => \`'\${Z}'\`).join(", ")}.\`);
									continue;
								}
								if (typeof J == "string" && (J = J.replace(/\\r\\n?/g, \`
\`).trim()), !(!Ge && J && (J = J.split(\`
\`)[0].trim(), !J || J.length === 0))) {
									if (J && typeof J == "string") {
										const Z = /\\{@link(code|plain)?\\s+([^}|]+)(?:\\s*\\|\\s*([^}]+))?\\}/g;
										let ue, dt = J, de = [];
										for (; (ue = Z.exec(J)) !== null;) {
											const [be, ei, Cn, Ft] = ue, An = [Cn.trim()];
											Ft && An.push(Ft.trim());
										}
										J = dt, de.length > 0 && W === "see" && (_.links || (_.links = []), _.links.push(...de));
									}
									if (W === "name") {
										const Z = J;
										Z !== p && (_.name = Z);
									} else if (W !== "description") {
										if (W === "param") {
											const Z = ie.name?.getText?.() ?? ie.name?.text;
											if (!$.get(Z)) {
												i(ie, E.UnknownParam, \`Parameter '\${Z}' not found in function '\${p}'.\`);
												continue;
											}
											const ue = _.parameters?.[Z];
											ue && !ue.description && typeof J == "string" && J && (ue.description = J);
										} else if (W === "returns" || W === "return") v.returnType.description = J;
										else if (W === "returnkind") {
											const Z = (J ?? "").trim().toLowerCase();
											bt.has(Z) ? v.returnType.kind = Z : i(ie, E.UnknownReturnKind, \`'@returnKind \${Z}' is not a known value kind. Known: \${[...bt].map((ue) => \`'\${ue}'\`).join(", ")}.\`);
										} else if (W === "category") _.category = J;
										else if (W === "deprecated" || W === "hidden") {
											let Z = !0;
											const ue = J?.toLowerCase();
											ue === "false" ? Z = !1 : ue !== "true" && (Z = J), Z !== !1 && (_.deprecated = Z ?? !0, v.hidden = !0);
										}
									}
								}
							}
						}
					}
					if (!v.context && b) {
						i(b, E.InvalidReturnType, \`'\${p}': Promise<T> is not a valid return type for a calculation function. Return the value the cell shows now, and call FormulaContext.defer(executor, payload) to deliver the result later.\`);
						return;
					}
					Object.keys(v.returnType).length === 0 && delete v.returnType, Object.keys(P).length > 0 && (v.behavior = P), _.summary || m(u.name ?? u, E.MissingSummary, "warning", \`'\${p}': missing a description. Add a JSDoc comment above the function.\`);
					const Y = !v.context, Q = Y && _.name || p;
					if (Y && !Io.test(Q)) {
						const U = _.name ? \`'@name \${_.name}'\` : \`'\${Q}'\`;
						i(u.name ?? u, E.InvalidName, \`'\${p}': \${U} cannot be called from a formula. A function name starts with a letter or '_', and continues with letters, digits, '_' or '.'.\` + (_.name ? "" : " Add an '@name' tag to register it under another name."));
						return;
					}
					if (Y && !n?.isBuiltIn && ko(Q)) {
						const U = _.name ? \`'@name \${_.name}'\` : \`'\${Q}'\`;
						i(u.name ?? u, E.InvalidName, \`'\${p}': \${U} cannot be called from a formula. It reads as a cell address.\` + (_.name ? "" : " Add an '@name' tag to register it under another name."));
						return;
					}
					const me = l.get(Q.toUpperCase());
					if (me !== void 0) {
						i(u.name ?? u, E.DuplicateName, \`'\${p}': '\${Q}' is already the name of '\${me}' in this module.\`);
						return;
					}
					if (l.set(Q.toUpperCase(), p), Y && a?.has(Q.toUpperCase())) {
						i(u.name ?? u, E.BuiltInName, \`'\${Q}' is a built-in function. Choose a different name - a calculation function cannot replace a built-in.\`);
						return;
					}
					if (Y) {
						const U = _.parameters ?? {};
						for (const [O, k] of Object.entries(U)) if (!H.has(O) && !k.description) {
							const ne = j.get(O);
							m(ne, E.MissingParamDescription, "warning", \`'\${p}': parameter '\${O}' is missing a description. Add an '@param \${O}' tag.\`);
						}
					}
					o.push([v, _]);
				} catch (A) {
					i(u, E.ParseError, \`'\${p}': \${A.message}\`);
				}
			}
		});
	} catch (u) {
		i(void 0, E.ParseError, \`Unable to analyze module: \${u?.message ?? u}\`);
	}
	return {
		functions: o,
		autoRun: c,
		diagnostics: s
	};
}
const lt = "__SHEETXL";
var St, vt, De, Fe, qe, wr, br, Pe, st, En = ct((() => {
	St = "sheetxl-script-resources", vt = \`\${St}-1.0.9-beta.0+sites.267.c07f93037\`, De = null, Fe = /* @__PURE__ */ new Map(), qe = null, wr = () => (qe || (qe = (async () => {
		try {
			return typeof caches > "u" ? null : (caches.keys().then((e) => Promise.all(e.filter((t) => t.startsWith(St) && t !== vt).map((t) => caches.delete(t)))).catch(() => {}), await caches.open(vt));
		} catch {
			return null;
		}
	})()), qe), br = () => typeof document < "u" ? document.baseURI : globalThis.location?.href, Pe = Object.freeze({
		/**
		* Sets where resources are fetched from. Files already loaded are kept.
		*/
		configure(e) {
			const t = e.root;
			if (t == null || t === "") {
				De = null;
				return;
			}
			const r = new URL(String(t), br()).href;
			De = r.endsWith("/") ? r : \`\${r}/\`;
		},
		/**
		* The URL a resource is fetched from.
		*/
		urlOf(e) {
			return De ? new URL(e.path, De).href : e.url.href;
		},
		/**
		* The bytes of a resource: from the page's cache when it has them, else fetched once.
		*
		* @throws An error naming the file when it cannot be fetched.
		*/
		load(e) {
			const t = Pe.urlOf(e);
			let r = Fe.get(t);
			return r || (r = (async () => {
				const n = await wr(), a = await n?.match(t).catch(() => {});
				if (a) return a.arrayBuffer();
				let o;
				try {
					o = await fetch(t);
				} catch (l) {
					throw new Error(\`'\${e.path}' could not be loaded from \${t}.\`, { cause: l });
				}
				if (!o.ok) throw new Error(\`'\${e.path}' could not be loaded: \${t} answered \${o.status}.\`);
				return n && await n.put(t, o.clone()).catch(() => {}), o.arrayBuffer();
			})(), Fe.set(t, r), r.catch(() => {
				Fe.get(t) === r && Fe.delete(t);
			})), r.then((n) => n.slice(0));
		},
		/**
		* The text of a resource.
		*/
		async text(e) {
			return new TextDecoder().decode(await Pe.load(e));
		},
		/**
		* Imports a JavaScript resource as a module.
		*
		* @remarks
		* The module is imported from a \`blob:\` URL of its bytes, which a page whose policy allows no
		* script host but its own blobs (a VS Code webview) permits. A script that declares a global
		* instead of exporting (TypeScript's \`typescript.js\`) is imported with \`exportGlobal\`, and the
		* module's default export is that global.
		*/
		async importModule(e, t) {
			let r = await Pe.load(e);
			t?.exportGlobal && (r = \`\${new TextDecoder().decode(r)}
export default \${t.exportGlobal};
\`);
			try {
				return await st(r);
			} catch (n) {
				if (t?.exportGlobal) throw n;
				return import(
					/* @vite-ignore */
					/* webpackIgnore: true */
					Pe.urlOf(e)
);
			}
		}
	}), st = async (e) => {
		const t = URL.createObjectURL(new Blob([e], { type: "text/javascript" }));
		try {
			return await import(
				/* @vite-ignore */
				/* webpackIgnore: true */
				t
);
		} finally {
			URL.revokeObjectURL(t);
		}
	};
})), Po = /* @__PURE__ */ _r({ initialize: () => Uo });
function Uo() {
	if (Ce) return Ce;
	const e = (async () => {
		try {
			const [t, r] = await Promise.all([Tt("esbuild"), Tt("esbuildWasm")]), n = await st(t), a = n.default ?? n;
			return await a.initialize({
				wasmModule: await WebAssembly.compile(r),
				worker: !1
			}), a;
		} catch (t) {
			throw console.error("Error initializing esbuild:", t), new Error("The script bundler could not be loaded.", { cause: t });
		}
	})();
	return Ce = e, e.catch(() => {
		Ce === e && (Ce = null);
	}), e;
}
var Ce, jo = ct((() => {
	En(), Ce = null;
}));
let Te = null, Ze = null;
async function Bo() {
	if (Te) return Te;
	if (Ze) {
		if (await Ze, !Te) throw new Error("ESBuild initialization promise resolved, but instance is not available.");
		return Te;
	}
	let e, t;
	Ze = new Promise((r, n) => {
		e = r, t = n;
	});
	try {
		const { initialize: r } = await Promise.resolve().then(() => (jo(), Po));
		return Te = await r(), e(), Te;
	} catch (r) {
		throw console.error("Failed to import or initialize esbuild:", r), Ze = null, t(r), r;
	}
}
const Ko = { compilerOptions: { target: "esnext" } };
async function zo(e, t, r = "/script.js", n = lt, a = !1) {
	try {
		const o = await Bo(), l = "@sheetxl/primitives", s = \`
      export const FormulaContext = globalThis.\${n}?.FormulaContext;
      export const ScalarType = globalThis.\${n}?.ScalarType;
      export const Observable = globalThis.\${n}?.Observable;
      export const IRange = globalThis.\${n}?.IRange;
      export const FormulaError = globalThis.\${n}?.FormulaError;
      // Add more exports as needed
    \`, c = await o.build({
			entryPoints: [r],
			bundle: !0,
			write: !1,
			format: "esm",
			plugins: [{
				name: "sheetxl-esbuild-in-memory",
				setup(d) {
					const m = "sheetxl-" + (/* @__PURE__ */ new Date()).getTime();
					d.onResolve({ filter: new RegExp(\`^(\${r.replace("/", "\\\\/")}|\${l})$\`) }, (i) => ({
						path: i.path,
						namespace: m
					})), d.onResolve({ filter: /.*/ }, (i) => {
						if (i.namespace !== m) return console.warn(\`esbuild: Treating import "\${i.path}" as external.\`), {
							path: i.path,
							external: !0
						};
					}), d.onLoad({
						filter: /.*/,
						namespace: m
					}, (i) => {
						let f;
						if (i.path === r) f = t;
						else if (i.path === l) f = s;
						else return { errors: [{ text: \`Cannot load unknown path in \${m}: \${i.path}\` }] };
						return {
							contents: f,
							loader: "ts"
						};
					});
				}
			}],
			sourcemap: "inline",
			tsconfigRaw: Ko,
			minify: a,
			platform: "neutral"
		});
		if (c.outputFiles && c.outputFiles.length > 0) return c.outputFiles[0].text;
		throw c.errors && c.errors.length > 0 ? /* @__PURE__ */ new Error(\`esbuild bundling failed: \${c.errors.map((d) => d.text).join(\`
\`)}\`) : /* @__PURE__ */ new Error("esbuild did not produce an output file.");
	} catch (o) {
		throw console.error("esbuild bundling process failed:", o), o;
	}
}
function Vo(e, t, r) {
	return (n) => {
		const a = n.factory, o = () => a.createExpressionStatement(a.createCallChain(a.createPropertyAccessExpression(a.createIdentifier(lt), "checkRun"), a.createToken(e.SyntaxKind.QuestionDotToken), void 0, [a.createStringLiteral(t), a.createNumericLiteral(r)])), l = (i) => {
			const f = i.statements;
			let b = 0;
			for (; b < f.length && e.isExpressionStatement(f[b]) && e.isStringLiteral(f[b].expression);) b++;
			return a.updateBlock(i, [
				...f.slice(0, b),
				o(),
				...f.slice(b)
			]);
		}, s = (i) => e.isBlock(i) ? l(i) : a.createBlock([o(), i], !0), c = (i) => e.isBlock(i) ? l(i) : a.createBlock([o(), a.createReturnStatement(i)], !0), d = (i) => e.isForStatement(i) || e.isForInStatement(i) || e.isForOfStatement(i) || e.isWhileStatement(i) || e.isDoStatement(i), m = (i) => {
			if (d(i)) {
				const f = i.statement;
				return e.visitEachChild(i, (b) => {
					const S = m(b);
					return b === f ? s(S) : S;
				}, n);
			}
			if (e.isFunctionLike(i) && i.body) {
				const f = i.body;
				return e.visitEachChild(i, (b) => {
					const S = m(b);
					return b === f ? c(S) : S;
				}, n);
			}
			return e.visitEachChild(i, m, n);
		};
		return (i) => e.visitNode(i, m);
	};
}
const Sr = "//# sourceMappingURL";
var _n = /* @__PURE__ */ _r({
	initialize: () => Xo,
	readLibFile: () => Go
});
function Xo() {
	if (Ae) return Ae;
	const e = (async () => {
		try {
			const t = new TextDecoder().decode(await Tt("typescript"));
			return (await st(\`\${t}
export default ts;
\`)).default;
		} catch (t) {
			throw new Error("TypeScript could not be loaded.", { cause: t });
		}
	})();
	return Ae = e, e.catch(() => {
		Ae === e && (Ae = null);
	}), e;
}
function Go(e, t) {}
var Ae, xn = ct((() => {
	En(), kt(), Ae = null;
}));
const Ho = \`
/**
 * Represents the completion of an asynchronous operation
 */
interface Promise<T> {
  /**
   * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
   * resolved value cannot be modified from the callback.
   * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
   * @returns A Promise for the completion of the callback.
   */
  finally(onfinally?: (() => void) | undefined | null): Promise<T>;
}
\`, Wo = \`
  interface FirstTest {
    isTrue?: boolean;
  }
\`, Jo = async () => Wo;
let Qe = null;
const Et = "sheetxl.d.ts", vr = "sheetxl-modules.d.ts", Yo = \`declare module '@sheetxl/primitives' { export = SheetXL; }
\`, qo = [
	"lib.webworker.d.ts",
	"lib.es2020.d.ts",
	"lib.esnext.asynciterable.d.ts"
], Er = /* @__PURE__ */ new Map();
let _t = null, xt = null;
async function Zo() {
	return xt || (xt = Promise.resolve().then(() => (xn(), _n)).then(async (e) => {
		const t = await Tn();
		return e.readLibFile(t, "lib.es5.d.ts") !== void 0 ? e.readLibFile : null;
	})), xt;
}
async function Tn() {
	if (Qe) return Qe;
	try {
		const e = await (await Promise.resolve().then(() => (xn(), _n))).initialize();
		if (!e) throw new Error("TypeScript could not be loaded. Check your connection and try again.");
		return e;
	} catch (e) {
		throw Qe = null, e;
	} finally {
		Qe = null;
	}
}
async function Qo(e) {
	const t = e?.source ?? null;
	if (!t) return {
		module: null,
		diagnostics: []
	};
	const r = (e.disableBundle || e.declarationsOnly) ?? !1, [n, a, o] = await Promise.all([
		Jo(),
		Tn(),
		e.ambientTypes ? Zo() : null
	]), l = o ? e.ambientTypes ?? null : null;
	let s = "";
	const c = {
		allowJs: !0,
		declaration: !1,
		sourceMap: !1,
		inlineSourceMap: !1,
		inlineSources: !1,
		isolatedModules: !0,
		preserveConstEnums: !1,
		module: 99,
		noResolve: !0,
		emitDeclarationOnly: !1,
		target: a.ScriptTarget.ES2020,
		...l ? {
			lib: qo,
			skipLibCheck: !0,
			strict: !0
		} : {}
	}, d = "script", m = \`\${d}.ts\`, i = "lib.d.ts", f = "global.d.ts", b = {
		[m]: t,
		[i]: Ho,
		[f]: n,
		...l ? {
			[Et]: l,
			[vr]: Yo
		} : {}
	}, S = (p) => b[p] ?? (o && p.startsWith("lib.") ? o(a, p) : void 0), L = {
		getSourceFile: (p, v, _, A) => {
			if (p === Et) return _t?.text !== l && (_t = {
				text: l,
				file: a.createSourceFile(p, l, a.ScriptTarget.Latest, !1)
			}), _t.file;
			if (b[p] === void 0) {
				let M = Er.get(p);
				if (!M) {
					const K = S(p);
					if (K === void 0) return;
					M = a.createSourceFile(p, K, a.ScriptTarget.Latest, !1), Er.set(p, M);
				}
				return M;
			}
			return a.createSourceFile(p, b[p], a.ScriptTarget.Latest, !0);
		},
		fileExists: (p) => S(p) !== void 0,
		readFile: S,
		writeFile: (p, v) => {
			b[p] = v;
		},
		getCurrentDirectory: () => "./",
		getCanonicalFileName: (p) => p,
		useCaseSensitiveFileNames: () => !0,
		getDefaultLibFileName: (p) => i,
		getNewLine: () => \`
\`
	}, C = a.createProgram([
		m,
		f,
		...l ? [Et, vr] : []
	], c, L), h = C.getTypeChecker(), y = C.getSourceFile(m), w = e.runGuard;
	C.emit(void 0, void 0, void 0, void 0, w ? { before: [Vo(a, w.key, w.timeoutMs)] } : void 0), s = b[\`\${d}.js\`] ?? "";
	const D = (p) => ({
		start: p.start ?? 0,
		length: p.length ?? 0,
		severity: p.category === a.DiagnosticCategory.Warning ? "warning" : "error",
		code: \`TS\${p.code}\`,
		message: a.flattenDiagnosticMessageText(p.messageText, \`
\`)
	}), z = C.getSyntacticDiagnostics(y).map(D), N = l ? C.getSemanticDiagnostics(y).filter((p) => p.category === a.DiagnosticCategory.Error || p.category === a.DiagnosticCategory.Warning).map(D) : [], R = Fo(a, y, h, {
		builtInNames: e.builtInNames,
		isBuiltIn: e.isBuiltIn,
		lenient: e.lenient
	});
	let F = [
		...z,
		...N,
		...R.diagnostics
	];
	e.lenient && (F = F.filter((p) => p.code !== E.MissingType));
	const fe = R.functions, we = R.autoRun, te = F.some((p) => p.severity === "error"), ut = \`\${xr.uuidV4()}-script\`;
	let $e = null;
	if (te) s = "";
	else {
		try {
			r || (s = await zo(a, s, d, void 0, e.minify ?? !1));
		} catch {
			console.warn("Error bundling script");
		}
		const p = s.indexOf(Sr);
		p > -1 && ($e = s.substring(p + 20 + 1, s.length), s = s.substring(0, p), s = s.replaceAll("globalThis." + lt, lt));
	}
	const u = {
		functions: fe,
		commitId: ut,
		source: t,
		language: "typescript",
		compiled: s
	};
	return $e && (u.sourceMap = $e), we && (u.autoRun = we), {
		module: u,
		diagnostics: F
	};
}
kt();
self.addEventListener("message", async (e) => {
	const { id: t, params: r } = e.data;
	if (r?.$compilerFiles) {
		const n = r.$compilerFiles;
		In(async (a) => {
			const o = n[a];
			if (!o) throw new Error(\`The script compiler's worker was not given '\${a}'.\`);
			return o;
		}), self.postMessage({
			id: t,
			result: !0,
			error: null
		});
		return;
	}
	try {
		const n = await Qo(r);
		self.postMessage({
			id: t,
			result: n,
			error: null
		});
	} catch (n) {
		self.postMessage({
			id: t,
			result: null,
			error: {
				message: n.message,
				stack: n.stack,
				cause: n.cause
			}
		});
	}
});
`,c=typeof self<`u`&&self.Blob&&new Blob([`URL.revokeObjectURL(import.meta.url);`,s],{type:`text/javascript;charset=utf-8`}),l=async e=>{if(e){let{useCompilerFilesOnPage:e}=await n(async()=>{let{useCompilerFilesOnPage:e}=await import(`./CbuXquA5lPTUHhkn-BqG-Mj7g.js`);return{useCompilerFilesOnPage:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);e()}let{compileModule:t}=await n(async()=>{let{compileModule:e}=await import(`./BUMdNsdQIIY0ySQP-BxG57fIp.js`);return{compileModule:e}},__vite__mapDeps([6,1,3,7,8,9,10,11,12,13,14]),import.meta.url),r=new o(e=>t(e));return await r.start(),r}})))()}u();export{i as createCompilerWorker};