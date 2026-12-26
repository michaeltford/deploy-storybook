const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Dn7BhNZIOySuMSnv-BtebG365.js","./rolldown-runtime-DkW27tQK.js","./CY8O6VutrMCNQ44u-aMy9G0WW.js","./D8U3_DIQHCtC7Bt0-Dya5OzPe.js","./esm-CiNYcOug.js","./esm-CrOGjAQl.js","./preload-helper-wdlQj8DP.js","./esm-B2Ss0Oem.js","./BxiAkxNyUQseLNBv-BShQESXm.js","./BUbGrQ9PEMhxInap-CRl1i6O5.js","./DsrfuxZcQobz6vIr-Ccrlxwsl.js","./DzW8f-fNgyfdlwFC-BjaAR614.js","./WX7O88Yc4slOz6LW-CW_pKlB3.js","./esm-B-XgpKZE.js","./CaT2HOF169f0NGcW-BlEx2JkB.js","./OI2lYreoSz0nZ8VJ-DX-HsfzK.js","./CpTJavJGwwJExrKh-BghCOl-l.js","./CUSpl0_hD6ySziSu-BRE6ha6r.js","./BMBFMbocrcnaHBBa-BgJ8K-j7.js","./BwvA-QzLjP2IscUg-BRNt2wDA.js","./LnroHVH51ahRlqT4-D9JWIsmK.js"])))=>i.map(i=>d[i]);
import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{n,t as r}from"./preload-helper-wdlQj8DP.js";import{t as i}from"./react-DCluhXK3.js";import{F as a,U as o}from"./esm-B2Ss0Oem.js";import{t as s}from"./jsx-runtime-DeHZSEgm.js";import{c,i as l}from"./esm-CrOGjAQl.js";import{n as u,t as d}from"./Box-CNpK8xSA.js";import{I as f,L as p,_ as m,v as h}from"./Grow-BXHWWERX.js";import{n as g,t as _}from"./TextField-DZb49Jkz.js";import{t as v,u as y}from"./esm-BR2NKrfd.js";import{n as b,t as x}from"./components-BVYloyr-.js";import{r as S}from"./CY8O6VutrMCNQ44u-aMy9G0WW.js";import{r as C}from"./D8U3_DIQHCtC7Bt0-Dya5OzPe.js";var w,T,E,D;function O(){return(O=t((()=>{S(),C(),o(),c(),n(),a(`catalog:documents`,()=>r(()=>import(`./Dn7BhNZIOySuMSnv-BtebG365.js`),__vite__mapDeps([0,1,2]),import.meta.url)),new TextEncoder,a(`catalog:validate`,()=>r(()=>import(`./D8U3_DIQHCtC7Bt0-Dya5OzPe.js`).then(e=>(e.n(),e.t)),__vite__mapDeps([3,1,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,2]),import.meta.url)),new TextDecoder,w=`functions`,T=e=>{let t=e.replace(/\\/g,`/`);return/^functions\/[^/.][^/]*\.[^/.]+$/.test(t)&&l.forPath(t)!==null},E=e=>e instanceof Error?e.message:String(e),D=class{constructor(e,t={}){this._functions=e,this._options=t,this._loaded=new Map,this._queue=Promise.resolve()}load(e){let t=this._queue.then(()=>this._load(e));return this._queue=t.catch(()=>{}),t}get errors(){return[...this._loaded.values()].flatMap(e=>e.errors)}follow(e,t){let n=new Map,r=!1,i=()=>{if(r)return;let i=[];for(let t of n.keys()){let n=e.text(t);if(n===void 0)return;n&&i.push(n)}this.load(i).then(e=>{e.length&&t?.(e)})},a=()=>{let t=(e.folder(`functions`)??[]).filter(T);for(let[e,r]of[...n])t.includes(e)||(r(),n.delete(e));for(let r of t)n.has(r)||n.set(r,e.watchFile(r,i));i()},o=e.watchFolder(w,a);return a(),()=>{r=!0,o();for(let e of n.values())e();n.clear()}}dispose(){for(let e of[...this._loaded.keys()])this._unregister(e)}_unregister(e){let t=this._loaded.get(e);if(t){for(let e of t.functions)this._functions.remove(e.getName());this._loaded.delete(e)}}async _load(e){let t=e.filter(e=>T(e.path)),n=new Set(t.map(e=>e.path));for(let e of[...this._loaded.keys()])n.has(e)||this._unregister(e);let r=[];for(let e of t){if(this._loaded.get(e.path)?.revision===e.revision)continue;let t=await this._register(e);r.push(t),this._options.onLoad?.(t)}return r}async _register(e){let t=this._loaded.get(e.path)?.functions??[];for(let e of t)this._functions.remove(e.getName());let n;try{n=await this._functions.add({source:e.text,name:e.path})}catch(n){for(let e of t)await this._functions.add(e);let r=[`${e.path}: ${E(n)}`];return this._loaded.set(e.path,{revision:e.revision,functions:t,errors:r}),{path:e.path,revision:e.revision,names:t.map(e=>e.getName()),errors:r}}let r=new Map;for(let[t,n]of this._loaded)if(t!==e.path)for(let e of n.functions)r.set(e.getName().toUpperCase(),e);let i=[],a=[];for(let t of n){let n=r.get(t.getName().toUpperCase());n?(await this._functions.add(n),i.push(`${e.path}: '${t.getName()}' is already defined by another function file.`)):a.push(t)}return this._loaded.set(e.path,{revision:e.revision,functions:a,errors:i}),{path:e.path,revision:e.revision,names:a.map(e=>e.getName()),errors:i}}}})))()}var k;function A(){return(A=t((()=>{k=`"""Exposure rating curves for property risks."""
from math import exp, log


def exposure_curve(c: float, d: float) -> float:
    """Share of the expected loss below a deductible on a Swiss Re exposure curve.

    The MBBEFD curves of Bernegger (1997), "The Swiss Re exposure curves and the MBBEFD
    distribution class", ASTIN Bulletin 27(1): G(x) is equation (3.3), b(c) and g(c) are (4.6).

    Args:
        c: The curve parameter: 1.5, 2, 3 and 4 are the Swiss Re curves Y1 to Y4, and 5 is the
            Lloyd's curve for industrial risks.
        d: The deductible as a fraction of the sum insured, from 0 to 1.

    Returns:
        The share of the expected loss below the deductible, from 0 to 1.
    """
    if c is None or d is None:
        raise ValueError("c and d are both required")
    if c < 0:
        raise ValueError("c must be 0 or more")
    if d < 0 or d > 1:
        raise ValueError("d must be between 0 and 1")
    b = exp(3.1 - 0.15 * (1 + c) * c)
    g = exp((0.78 + 0.12 * c) * c)
    return _mbbefd(b, g, d)


def _mbbefd(b, g, x):
    if g == 1 or b == 0:
        return x
    if abs(b - 1) < 1e-12:
        return log(1 + (g - 1) * x) / log(g)
    if abs(b * g - 1) < 1e-12:
        return (1 - b ** x) / (1 - b)
    return log(((g - 1) * b + (1 - g * b) * b ** x) / (1 - b)) / log(g * b)
`})))()}var j,M,N,P,F,I,L;function R(){return(R=t((()=>{j=e(i(),1),u(),p(),g(),h(),O(),y(),A(),x(),M=s(),N=`functions/exposure.py`,P=()=>{let[e,t]=(0,j.useState)(null),[n,r]=(0,j.useState)(k),[i,a]=(0,j.useState)(1),[o,s]=(0,j.useState)(`Starting Python…`),[c,l]=(0,j.useState)(null);return(0,j.useEffect)(()=>{if(!e)return;let t=null,n=!0;return e.getCalculation().ready().then(()=>{n&&(t=new D(e.getCalculation().getFunctions()),l(t))}),()=>{n=!1,t?.dispose()}},[e]),(0,j.useEffect)(()=>{if(!e)return;let t=e.getWorksheetAt(0);t.getRange(`D2`).getFormula()||(t.getRange(`A1:D1`).setValues([[`Curve`,`c`,`d (deductible / sum insured)`,`Share of loss below d`]]),t.getRange(`A2`).setValue(`Swiss Re Y3`),t.getRange(`B2`).setValue(3),t.getRange(`C2`).setValue(.1),t.getRange(`D2`).setFormula(`=EXPOSURE_CURVE(B2, C2)`))},[e]),(0,j.useEffect)(()=>{if(!c)return;let e=!0,t=performance.now();return c.load([{path:N,text:n,revision:i}]).then(n=>{if(!e)return;let r=n[0];r&&s(r.errors.length?r.errors.join(`
`):`${r.names.join(`, `)} loaded in ${Math.round(performance.now()-t)} ms`)},t=>e&&s(t.message)),()=>{e=!1}},[c,n,i]),(0,M.jsxs)(d,{sx:{width:`100%`,height:`100%`,display:`flex`,flexDirection:`row`},children:[(0,M.jsxs)(f,{sx:{flex:`0 0 460px`,m:.5,p:1.5,display:`flex`,flexDirection:`column`,gap:1,overflow:`auto`},children:[(0,M.jsx)(m,{variant:`subtitle2`,children:N}),(0,M.jsx)(_,{multiline:!0,minRows:20,maxRows:28,value:n,onChange:e=>r(e.target.value),onBlur:()=>a(e=>e+1),slotProps:{htmlInput:{spellCheck:!1,style:{fontFamily:`monospace`,fontSize:12},"data-testid":`python-source`}},helperText:`Python runs when the text loses focus.`}),(0,M.jsx)(m,{variant:`caption`,sx:{whiteSpace:`pre-wrap`},"data-testid":`python-status`,children:o})]}),(0,M.jsx)(f,{sx:{position:`relative`,flex:`1`,m:.5,display:`flex`,alignItems:`stretch`},children:(0,M.jsx)(v,{workbook:e??void 0,onWorkbookChange:e=>t(e),propsDocumentTitle:{placeHolder:`Python functions`},sx:{flex:`1 1 100%`}})})]})},F=b(P),F.args={},F.storyName=`With Python Functions`,I={title:`Studio/With Python Functions`,component:v},L=[`StudioWithPythonFunctions`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`asStory(Template)`,...F.parameters?.docs?.source}}}})))()}R();export{F as StudioWithPythonFunctions,L as __namedExportsOrder,I as default};