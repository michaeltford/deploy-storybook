import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{r as t,t as n}from"./B7ZDuVueFTURAsPB-C4O1u7eb.js";import{a as r,s as i}from"./v0vJrsgaLpxI48Co-CnRhRb3O.js";import{n as a,r as o,t as s}from"./DkKOGLVVB2wiE_F0-DCIMF8d0.js";import{i as c,r as l,t as u}from"./DNQG1PqDu5p3baf0-Di4YGZXn.js";var d,f,p;function m(){return(m=e((()=>{n(),r(),a(),l(),d=Object.keys(i),f=Object.keys(s),p=async e=>{let n=e?.load??(async e=>t.load((e=>{let t=i[e]??s[e];if(!t)throw Error(`'${e}' is not one of the files Python carries.`);return t})(e))),r=new URL(`./`,t.urlOf(i[`pyodide.mjs`])).href,a={};await Promise.all(d.map(async e=>{try{a[e]=await n(e)}catch(e){throw Error(`Python could not start: ${e instanceof Error?e.message:String(e)}`,{cause:e})}}));let l=URL.createObjectURL(new Blob([(p=c,`
let py = null;
const MIME = { mjs: 'text/javascript', wasm: 'application/wasm', json: 'application/json', zip: 'application/zip', whl: 'application/zip' };
const blobUrl = (bytes, type) => URL.createObjectURL(new Blob([bytes], { type }));
// Package files the page carries, asked of the page the first time pyodide reads one.
let carried = new Set();
let packageOfFile = {};
let carriedNames = [];
const refused = new Set();
const fromPage = new Map();
let nextFile = 1;
const askPage = (name) => new Promise((resolve, reject) => {
  const rid = nextFile++;
  fromPage.set(rid, { resolve, reject });
  self.postMessage({ file: name, rid });
});
async function init(m) {
  const files = m.files;
  const base = m.indexURL;
  carried = new Set(m.packages || []);
  carriedNames = m.packageNames || [];
  const lock = JSON.parse(new TextDecoder().decode(files['pyodide-lock.json']));
  for (const [name, entry] of Object.entries(lock.packages || {})) packageOfFile[entry.file_name] = name;
  const realFetch = globalThis.fetch.bind(globalThis);
  globalThis.fetch = (input, options) => {
    const url = input instanceof Request ? input.url : String(input);
    const name = url.startsWith(base) ? url.slice(base.length).split(/[?#]/)[0] : null;
    const headers = { 'Content-Type': (name && MIME[name.split('.').pop()]) || 'application/octet-stream' };
    if (name && files[name]) return Promise.resolve(new Response(files[name].slice(0), { headers }));
    if (name && carried.has(name)) return askPage(name).then((bytes) => new Response(bytes, { headers }));
    if (name && packageOfFile[name]) {
      // A package of pyodide's distribution that is not carried is never fetched from anywhere.
      refused.add(packageOfFile[name]);
      return Promise.resolve(new Response('', { status: 404, statusText: 'Not carried' }));
    }
    return realFetch(input, options);
  };
  // A dev server may hand out a script rewritten to import from itself, which a blob cannot
  // resolve; that script is then imported from where it was served.
  const importScript = async (name) => {
    try {
      return await import(blobUrl(files[name], 'text/javascript'));
    } catch (error) {
      if (!m.urls || !m.urls[name]) throw error;
      return import(m.urls[name]);
    }
  };
  const { loadPyodide } = await importScript('pyodide.mjs');
  const asm = await importScript('pyodide.asm.mjs');
  py = await loadPyodide({
    indexURL: base,
    packageBaseUrl: base,
    createPyodideModule: asm.default,
    lockFileContents: new TextDecoder().decode(files['pyodide-lock.json'])
  });
  py.runPython(${JSON.stringify(p)});
  for (const name of Object.keys(files)) delete files[name];
  return { version: py.version };
}
// The packages a module imports, loaded before it runs; a module that imports none loads nothing.
async function loadImports(source) {
  const errors = [];
  refused.clear();
  await py.loadPackagesFromImports(source, { messageCallback: () => {}, errorCallback: (text) => errors.push(text) });
  if (refused.size) {
    throw new Error("Python cannot import '" + [...refused].join("', '") + "' here: the packages a module can import are " + carriedNames.join(', ') + '.');
  }
  if (errors.length) throw new Error(errors.join('\\n'));
}
self.onmessage = async (event) => {
  const m = event.data;
  if (m.type === 'file') {
    const request = fromPage.get(m.rid);
    fromPage.delete(m.rid);
    if (request) m.error ? request.reject(new Error(m.error)) : request.resolve(m.bytes);
    return;
  }
  try {
    let result;
    if (m.type === 'init') result = await init(m);
    else if (m.type === 'define') {
      await loadImports(m.source);
      result = py.globals.get('_sxl_define')(m.path, m.source, m.filename || m.path);
    }
    else if (m.type === 'check') result = py.globals.get('_sxl_check')(m.source, m.filename);
    else if (m.type === 'call') result = py.globals.get('_sxl_call')(m.path, m.name, m.argsList, m.context || null);
    else if (m.type === 'memory') result = { wasm: py ? py._module.HEAPU8.length : 0 };
    else if (m.type === 'run') result = String(await py.runPythonAsync(m.code));
    else if (m.type === 'loadPackage') {
      const errors = [];
      await py.loadPackage(m.name, { errorCallback: (text) => errors.push(text) });
      if (errors.length) throw new Error(errors.join('\\n'));
      result = true;
    }
    self.postMessage({ id: m.id, ok: true, result });
  } catch (error) {
    self.postMessage({ id: m.id, ok: false, error: String(error && error.message || error) });
  }
};
`)],{type:`text/javascript`}));var p;let m=new Worker(l,{type:`module`,name:`sheetxl-python`});URL.revokeObjectURL(l);let h=1,g=new Map,_=null;m.onmessage=e=>{if(typeof e.data?.file==`string`){let{file:t,rid:r}=e.data;n(t).then(e=>m.postMessage({type:`file`,rid:r,bytes:e},[e]),e=>m.postMessage({type:`file`,rid:r,error:e instanceof Error?e.message:String(e)}));return}let{id:t,ok:r,result:i,error:a}=e.data,o=g.get(t);o&&(g.delete(t),r?o.resolve(i):o.reject(Error(a)))},m.onerror=e=>{_=Error(`Python stopped: ${e.message||`the worker failed`}.`);for(let e of g.values())e.reject(_);g.clear()};let v=(e,t=[])=>{if(_)return Promise.reject(_);let n=h++;return new Promise((r,i)=>{g.set(n,{resolve:r,reject:i}),m.postMessage({...e,id:n},t)})};return await v({type:`init`,indexURL:r,files:a,urls:e?.load?void 0:Object.fromEntries(d.map(e=>[e,t.urlOf(i[e])])),packages:f,packageNames:Object.keys(o).sort()},Object.values(a)),{async define(e,t,n){try{return JSON.parse(await v({type:`define`,path:e,source:t,filename:n}))}catch(e){throw Error(u(e))}},check:async(e,t)=>JSON.parse(await v({type:`check`,source:e,filename:t})),call:async(e,t,n,r)=>JSON.parse(await v({type:`call`,path:e,name:t,argsList:JSON.stringify(n),context:r})),memory:async()=>(await v({type:`memory`})).wasm,run:e=>v({type:`run`,code:e}),loadPackage:e=>v({type:`loadPackage`,name:e}),dispose(){m.terminate(),_=Error(`Python was stopped.`);for(let e of g.values())e.reject(_);g.clear()}}}})))()}m();export{p as createPythonWorkerRuntime};