import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{t as n}from"./react-DCluhXK3.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{v as i,y as a}from"./esm-CmL0Gq6f.js";import{D as o,Rt as s}from"./esm-D4XUaYtF.js";import{n as c,t as l}from"./components-DDFES3jn.js";var u,d,f,p,m,h,g;function _(){return(_=t((()=>{u=e(n(),1),a(),s(),l(),d=r(),f=`
@layer sxl-overrides {
  [data-sxl-theme-mode="light"] {
    --sxl-color-primary: #6d28d9;   /* selection and interaction */
    --sxl-radius-field:  6px;
  }
  [data-sxl-theme-mode="dark"] {
    --sxl-color-primary: #a78bfa;
  }
}
`,p=e=>{let{mode:t=`light`}=e,n=(0,u.useMemo)(()=>{let e=new i;return e.getWorksheetAt(0).getRange(`A1:B1`).setValues([[`Hello`,`World`]]),e},[]);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(`style`,{children:f}),(0,d.jsx)(o,{workbook:n,colorScheme:t,style:{width:`100%`,height:`100%`}})]})},m=c(p),m.args={mode:`light`},m.argTypes={mode:{control:`inline-radio`,options:[`light`,`dark`],name:`mode`}},m.storyName=`Workbook CSS`,h={title:`Theming`,component:o,parameters:{controls:{sort:`requiredFirst`}}},g=[`CSSVariables`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`asStory(Template)`,...m.parameters?.docs?.source}}}})))()}_();export{m as CSSVariables,g as __namedExportsOrder,h as default};