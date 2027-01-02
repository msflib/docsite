import{b as kt,_ as q,c as wt}from"./DemoBlock.vue_vue_type_script_setup_true_lang-v1OZAbQE.js";import{_ as Ee,f as Vt,c as Dt}from"./DataSection.vue_vue_type_style_index_0_scoped_c68294cd_lang-IPUUbqb_.js";import{k as K,d as M,e as k,o as f,l as Y,b as V,F as A,r as G,t as j,u as n,i as U,x as J,f as E,a as p,w as h,g as x,y as oe,z as be,A as We,c as B,B as Ye,C as xt,m as St,D as Ft,E as He,G as Ct,H as Et,p as $t,I as Ge,J as Pt,K as De,L as he,M as Xe,q as It,N as jt,O as Qe}from"./index-NuqfbLgc.js";import{F as Mt,E as Ze}from"./FileUpload-BKqh3Rx2.js";import{u as $e}from"./useModalReopenToken-Xu5O5GB_.js";import{E as Tt,a as Bt}from"./index-m-u1Hb3u.js";import{E as et,C as At}from"./ColorPicker-D1DWBwfS.js";import{P as Rt}from"./PillsInput-DB93EzP-.js";import{_ as Lt}from"./AutoCompleteInput.vue_vue_type_script_setup_true_lang-DI0txUK-.js";import{r as te,d as ae,l as Ut,W as xe,E as Ot,a as Kt}from"./index-B_Z0ZUuY.js";import{_ as ee}from"./IconComponent.vue_vue_type_script_setup_true_lang-xgXZ4lRm.js";import{a as Nt,E as ne}from"./index-BhKreuKi.js";import{E as Se}from"./index-DWEFB43Z.js";import{E as Z,a as zt}from"./index-CFuYfdSq.js";import{i as Jt,b as ot,d as ge,_ as lt,u as Ce,a as st,c as _e,w as qt}from"./index-Ccc0xG0F.js";import{u as Pe}from"./index-Cf0NBN3K.js";import{I as rt,U as it}from"./aria-CJUiGiAi.js";import{_ as X}from"./DocReadout.vue_vue_type_script_setup_true_lang-ZtLbR6l-.js";import{i as tt,a as Wt}from"./assets-CIpSZvI_.js";import"./typescript-CJWwQdCj.js";import"./use-form-common-props-BqfeFzHm.js";import"./_baseClone-B1hMGRRJ.js";import"./isEqual-BJbjfAnV.js";import"./_arrayPush-DjOkiUcd.js";import"./_initCloneObject-Dm4jD1eK.js";import"./index-Bhtm420J.js";import"./vnode-CN04qob1.js";import"./index-RCweiumQ.js";import"./refs-DRAqufdr.js";import"./scroll-Dp0spx8o.js";import"./index-DaGOSVNJ.js";import"./index-BQ3yCabs.js";import"./strings-CpeAJSjZ.js";import"./index-CQiYqL2a.js";import"./position-B5DUx4lm.js";const Yt=(o,u)=>{const s=o.subtract(1,"month").endOf("month").date();return te(u).map((m,i)=>s-(u-i-1))},Ht=o=>{const u=o.daysInMonth();return te(u).map((s,m)=>m+1)},Gt=o=>te(o.length/7).map(u=>{const s=u*7;return o.slice(s,s+7)}),Xt=ot({selectedDay:{type:ge(Object)},range:{type:ge(Array)},date:{type:ge(Object),required:!0},hideHeader:{type:Boolean}}),Qt={pick:o=>Jt(o)},Zt=(o,u)=>{ae.extend(Ut);const s=ae.localeData().firstDayOfWeek(),{t:m,lang:i}=Pe(),c=ae().locale(i.value),d=K(()=>!!o.range&&!!o.range.length),w=K(()=>{let b=[];if(d.value){const[r,C]=o.range,I=te(C.date()-r.date()+1).map(y=>({text:r.date()+y,type:"current"}));let g=I.length%7;g=g===0?0:7-g;const S=te(g).map((y,T)=>({text:T+1,type:"next"}));b=I.concat(S)}else{const r=o.date.startOf("month").day(),C=Yt(o.date,(r-s+7)%7).map(y=>({text:y,type:"prev"})),I=Ht(o.date).map(y=>({text:y,type:"current"}));b=[...C,...I];const g=7-(b.length%7||7),S=te(g).map((y,T)=>({text:T+1,type:"next"}));b=b.concat(S)}return Gt(b)}),$=K(()=>{const b=s;return b===0?xe.map(r=>m(`el.datepicker.weeks.${r}`)):xe.slice(b).concat(xe.slice(0,b)).map(r=>m(`el.datepicker.weeks.${r}`))}),P=(b,r)=>{switch(r){case"prev":return o.date.startOf("month").subtract(1,"month").date(b);case"next":return o.date.startOf("month").add(1,"month").date(b);case"current":return o.date.date(b)}};return{now:c,isInRange:d,rows:w,weekDays:$,getFormattedDate:P,handlePickDay:({text:b,type:r})=>{const C=P(b,r);u("pick",C)},getSlotData:({text:b,type:r})=>{const C=P(b,r);return{isSelected:C.isSame(o.selectedDay),type:`${r}-month`,day:C.format("YYYY-MM-DD"),date:C.toDate()}}}},ea=M({name:"DateTable"}),ta=M({...ea,props:Xt,emits:Qt,setup(o,{expose:u,emit:s}){const m=o,{isInRange:i,now:c,rows:d,weekDays:w,getFormattedDate:$,handlePickDay:P,getSlotData:_}=Zt(m,s),D=Ce("calendar-table"),b=Ce("calendar-day"),r=({text:C,type:I})=>{const g=[I];if(I==="current"){const S=$(C,I);S.isSame(m.selectedDay,"day")&&g.push(b.is("selected")),S.isSame(c,"day")&&g.push(b.is("today"))}return g};return u({getFormattedDate:$}),(C,I)=>(f(),k("table",{class:U([n(D).b(),n(D).is("range",n(i))]),cellspacing:"0",cellpadding:"0"},[C.hideHeader?Y("v-if",!0):(f(),k("thead",{key:0},[V("tr",null,[(f(!0),k(A,null,G(n(w),g=>(f(),k("th",{key:g,scope:"col"},j(g),1))),128))])])),V("tbody",null,[(f(!0),k(A,null,G(n(d),(g,S)=>(f(),k("tr",{key:S,class:U({[n(D).e("row")]:!0,[n(D).em("row","hide-border")]:S===0&&C.hideHeader})},[(f(!0),k(A,null,G(g,(y,T)=>(f(),k("td",{key:T,class:U(r(y)),onClick:H=>n(P)(y)},[V("div",{class:U(n(b).b())},[J(C.$slots,"date-cell",{data:n(_)(y)},()=>[V("span",null,j(y.text),1)])],2)],10,["onClick"]))),128))],2))),128))])],2))}});var at=lt(ta,[["__file","date-table.vue"]]);const aa=(o,u)=>{const s=o.endOf("month"),m=u.startOf("month"),c=s.isSame(m,"week")?m.add(1,"week"):m;return[[o,s],[c.startOf("week"),u]]},na=(o,u)=>{const s=o.endOf("month"),m=o.add(1,"month").startOf("month"),i=s.isSame(m,"week")?m.add(1,"week"):m,c=i.endOf("month"),d=u.startOf("month"),w=c.isSame(d,"week")?d.add(1,"week"):d;return[[o,s],[i.startOf("week"),c],[w.startOf("week"),u]]},oa=(o,u,s)=>{const{lang:m}=Pe(),i=E(),c=ae().locale(m.value),d=K({get(){return o.modelValue?$.value:i.value},set(g){if(!g)return;i.value=g;const S=g.toDate();u(rt,S),u(it,S)}}),w=K(()=>{if(!o.range||!st(o.range)||o.range.length!==2||o.range.some(T=>!_e(T)))return[];const g=o.range.map(T=>ae(T).locale(m.value)),[S,y]=g;return S.isAfter(y)?[]:S.isSame(y,"month")?r(S,y):S.add(1,"month").month()!==y.month()?[]:r(S,y)}),$=K(()=>o.modelValue?ae(o.modelValue).locale(m.value):d.value||(w.value.length?w.value[0][0]:c)),P=K(()=>$.value.subtract(1,"month").date(1)),_=K(()=>$.value.add(1,"month").date(1)),D=K(()=>$.value.subtract(1,"year").date(1)),b=K(()=>$.value.add(1,"year").date(1)),r=(g,S)=>{const y=g.startOf("week"),T=S.endOf("week"),H=y.get("month"),R=T.get("month");return H===R?[[y,T]]:(H+1)%12===R?aa(y,T):H+2===R||(H+1)%11===R?na(y,T):[]},C=g=>{d.value=g};return{calculateValidatedDateRange:r,date:$,realSelectedDay:d,pickDay:C,selectDate:g=>{const y={"prev-month":P.value,"next-month":_.value,"prev-year":D.value,"next-year":b.value,today:c}[g];y.isSame($.value,"day")||C(y)},validatedRange:w}},la=o=>st(o)&&o.length===2&&o.every(u=>_e(u)),sa=ot({modelValue:{type:Date},range:{type:ge(Array),validator:la}}),ra={[it]:o=>_e(o),[rt]:o=>_e(o)},ia="ElCalendar",da=M({name:ia}),ua=M({...da,props:sa,emits:ra,setup(o,{expose:u,emit:s}){const m=o,i=Ce("calendar"),{calculateValidatedDateRange:c,date:d,pickDay:w,realSelectedDay:$,selectDate:P,validatedRange:_}=oa(m,s),{t:D}=Pe(),b=K(()=>{const r=`el.datepicker.month${d.value.format("M")}`;return`${d.value.year()} ${D("el.datepicker.year")} ${D(r)}`});return u({selectedDay:$,pickDay:w,selectDate:P,calculateValidatedDateRange:c}),(r,C)=>(f(),k("div",{class:U(n(i).b())},[V("div",{class:U(n(i).e("header"))},[J(r.$slots,"header",{date:n(b)},()=>[V("div",{class:U(n(i).e("title"))},j(n(b)),3),n(_).length===0?(f(),k("div",{key:0,class:U(n(i).e("button-group"))},[p(n(zt),null,{default:h(()=>[p(n(Z),{size:"small",onClick:I=>n(P)("prev-month")},{default:h(()=>[x(j(n(D)("el.datepicker.prevMonth")),1)]),_:1},8,["onClick"]),p(n(Z),{size:"small",onClick:I=>n(P)("today")},{default:h(()=>[x(j(n(D)("el.datepicker.today")),1)]),_:1},8,["onClick"]),p(n(Z),{size:"small",onClick:I=>n(P)("next-month")},{default:h(()=>[x(j(n(D)("el.datepicker.nextMonth")),1)]),_:1},8,["onClick"])]),_:1})],2)):Y("v-if",!0)])],2),n(_).length===0?(f(),k("div",{key:0,class:U(n(i).e("body"))},[p(at,{date:n(d),"selected-day":n($),onPick:n(w)},oe({_:2},[r.$slots["date-cell"]?{name:"date-cell",fn:h(I=>[J(r.$slots,"date-cell",be(We(I)))])}:void 0]),1032,["date","selected-day","onPick"])],2)):(f(),k("div",{key:1,class:U(n(i).e("body"))},[(f(!0),k(A,null,G(n(_),(I,g)=>(f(),B(at,{key:g,date:I[0],"selected-day":n($),range:I,"hide-header":g!==0,onPick:n(w)},oe({_:2},[r.$slots["date-cell"]?{name:"date-cell",fn:h(S=>[J(r.$slots,"date-cell",be(We(S)))])}:void 0]),1032,["date","selected-day","range","hide-header","onPick"]))),128))],2))],2))}});var ca=lt(ua,[["__file","calendar.vue"]]);const ma=qt(ca),pa=M({__name:"SelectList",props:{modelValue:{type:[String,Object],default:""},options:{type:Array,default:()=>[]},valueKey:{type:String,default:void 0}},emits:["update:modelValue"],setup(o){const u=$e(),s=o;return(m,i)=>(f(),B(n(Bt),{key:n(u),"model-value":s.modelValue,"value-key":s.valueKey,"onUpdate:modelValue":i[0]||(i[0]=c=>m.$emit("update:modelValue",c))},{default:h(()=>[(f(!0),k(A,null,G(o.options,(c,d)=>(f(),B(n(Tt),{key:d,label:c.label,value:c.value,disabled:c.disabled},null,8,["label","value","disabled"]))),128))]),_:1},8,["model-value","value-key"]))}});function W(o,u,s=null){if(s)return`${o}-${u}-${s}`;const m=`${o}-${u}`,i=Array.from(m).reduce((d,w)=>d+w.charCodeAt(0),0),c=String(i%1e4).padStart(4,"0");return`${o}-${u}-${c}`}const nt=M({__name:"DatePicker",props:{modelValue:{type:[String,Date],default:""},placeholder:{type:String,default:"Select date"},type:{type:String,default:"date"},format:{type:String,default:"YYYY-MM-DD"},valueFormat:{type:String,default:"YYYY-MM-DD"}},emits:["update:modelValue"],setup(o){const u=$e(),s=o;return(m,i)=>(f(),B(n(Ot),{key:n(u),"model-value":s.modelValue,placeholder:s.placeholder,type:s.type,format:s.format,"value-format":s.valueFormat,"onUpdate:modelValue":i[0]||(i[0]=c=>m.$emit("update:modelValue",c))},null,8,["model-value","placeholder","type","format","value-format"]))}}),fa=["id"],ya=["id","onClick"],va=["id"],ha=["id","onClick"],z=M({__name:"FormBuilder",props:Ye({elements:{type:Array,default:()=>[]},modelValue:{type:Object,default:()=>({})},rules:{type:Object,default:()=>({})},itemClass:{type:String,default:""},submitting:{type:Boolean,default:!1},layout:{type:[Object,null],default:null},renderSlotFirst:{type:Boolean,default:!1}},{isValid:{type:Boolean,default:!1},isValidModifiers:{},validity:{default:()=>({})},validityModifiers:{}}),emits:Ye(["submit","btnClicked","update:modelValue","image-uploaded","toggle-password","update:validity"],["update:isValid","update:validity"]),setup(o,{expose:u,emit:s}){const m=e=>Array.isArray(e)?e.join(","):e??"",i=(e,a)=>Array.isArray(e)?e.some(l=>l.trim()===a):(e??"").split(",").some(l=>l.trim()===a),c=e=>{const a=m(e.mimeType);return a||(e.ext?e.ext.split(",").map(t=>`.${t.trim()}`).join(","):"")},d=e=>r.elements.filter(a=>a.slot===e),w=xt(),$=()=>{const e={};return r.elements.forEach(a=>{a.slot&&(e[a.slot]||(e[a.slot]=!0))}),Object.keys(w).forEach(a=>{const t=a.replace(/-(before|after)$/,"");e[t]||(e[t]=!0)}),e},P=(e,a)=>{const t=`${e}-${a}`;if(w[t])return t;const l=r.renderSlotFirst?"before":"after";if(a===l&&w[e])return e},_=s,D={},b=St({}),r=o,C=Ft(),I=K(()=>C.id===void 0||C.id===null||C.id===""?"fb":`fb-${C.id}`),g=e=>e.id||W(I.value,e.name).replace(/[^\w-]/g,"-"),S=K(()=>{const e=new Map,a=new Map;return r.elements.forEach(t=>{const l=g(t),F=a.get(l);F&&console.error(`FormBuilder: "${F.name}" and "${t.name}" both resolve to id "${l}". Ids must be unique; set a distinct explicit id.`),a.set(l,t),e.set(t,l)}),e}),y=e=>S.value.get(e)??g(e),T=$e(),H=e=>ie(e)===et?`${y(e)}-${T?.value??0}`:y(e),R=e=>e.etype==="password"&&!!(e.passwordVisibleIcon||e.passwordHiddenIcon),Ie=e=>b[y(e)]?e?.passwordVisibleIcon:e?.passwordHiddenIcon,se=He(o,"isValid"),L=He(o,"validity"),re=()=>{const e=Object.keys(r.rules??{}).every(a=>L.value[a]===!0);se.value!==e&&(se.value=e)},dt=(e,a)=>{L.value[e]!==a&&(L.value[e]=a,re())},je=e=>e.etype==="upload"?(D[e.name]??=E(null),D[e.name]):"",ie=e=>{if(e.etype!==void 0)switch(e.etype){case"button":case"submit":return Z;case"upload":return Mt;case"date":return nt;case"password":case"text":case"email":case"textarea":return Se;case"color":return At;case"pills":return Rt;case"autocomplete":return Lt;case"custom":return e.component??null;default:return e.etype}else switch(e.dtype){case"string":return Se;case"color":return et;case"number":return Se;case"boolean":return Kt;case"date":return nt;case"calendar":return ma;case"list":return pa;default:return""}},O=E(),ut=e=>{O.value=e??void 0},Me=()=>{if(!r.layout)return!1;const e=new Set(O.value?.fields.map(t=>String(t.prop))),a=r.elements.filter(t=>r.rules?.[t.name]&&!e.has(t.name));return a.forEach(t=>console.error(`FormBuilder: "${t.name}" has rules but the layout didn't render it. Give it a slot the layout provides.`)),a.length>0},ct=e=>{if(O.value)return O.value.validate((a,t)=>{const l=!Me()&&a;se.value=l,_("update:validity",{...L.value}),e&&e(l,t)})},mt=(e,a)=>{O.value&&O.value.validateField(e,(t,l)=>{a&&a(t,l)})},pt=()=>{r.elements.forEach(e=>{e.etype==="upload"&&D[e.name]?.value?.[0]?.clearFiles()})},ft=e=>{r.elements.forEach(a=>{a.etype==="upload"&&D[a.name]?.value?.[0]?.removeUploadedFile(e)})},ke=E(!1),de=async()=>{if(r.submitting||ke.value||!O.value)return;ke.value=!0;let e=!1;try{e=await O.value.validate().catch(()=>!1)}finally{ke.value=!1}Me()&&(e=!1),se.value=e,_("update:validity",{...L.value}),e&&!r.submitting&&_("submit",r.modelValue)},yt=e=>{const a=e.getAttribute("aria-activedescendant");return!!a&&!!e.closest('[aria-expanded="true"]')&&!!document.getElementById(a)?.classList.contains("highlighted")};let Te=!1;const vt=e=>{Te=yt(e.target)},ht=e=>{const a=e.target;e.isComposing||e.defaultPrevented||["TEXTAREA","BUTTON"].includes(a.tagName)||(e.preventDefault(),Te||de())};u({submit:de,triggerValidation:ct,triggerFieldValidation:mt,clearElementFiles:pt,removeSingleFile:ft});const Be=e=>{e.etype&&["button","submit"].includes(e.etype)&&(_("btnClicked",r.modelValue),e.etype=="submit"&&de())},ue=(e,a)=>{const t=a.split(".");let l=e;for(const F of t)l=l?.[F];return l},gt=(e,a,t)=>{const l=a.split(".");let F=e;for(let v=0;v<l.length-1;v++){const N=l[v],Q=F[N];F[N]=Array.isArray(Q)?[...Q]:{...Q},F=F[N]}F[l[l.length-1]]=t},bt=e=>{const a=e.target;if(a)return a.type==="checkbox"?a.checked:a.value},Ae=(e,a)=>{typeof ie(a)=="string"&&Ve(e,a)};let ce,me,we=0;const Ve=(e,a)=>{let t=e instanceof Event?bt(e):e;if(a.dtype==="number"&&(t=t===""?null:Number(t)),ue(r.modelValue,a.name)!==t){const F={...r.modelValue};gt(F,a.name,t),ce=a.name,me=t,we+=1;const v=we;_("update:modelValue",F,a),jt(()=>{we===v&&(ce=void 0,me=void 0)})}},Re=e=>{if(e.etype!==void 0)switch(e.etype){case"upload":{if(e.mdata&&typeof e.mdata=="object"&&!Array.isArray(e.mdata)){const{validation:a,...t}=e.mdata,l=a??{};return{validator:_t(l),accept:c(l),...t,promptText:"Drag and drop your image here"}}return}case"textarea":return{...e.mdata,type:"textarea"};case"password":{const a=e.mdata;return R(e)?{...e.mdata,type:b[y(e)]?"text":"password",showPassword:!1}:{...e.mdata,type:"password",showPassword:e.showPassword??a?.showPassword??!1}}case"email":return{...e.mdata,type:"email"};case"submit":return{...e.mdata,type:"submit"};default:return e.mdata}else switch(e.dtype){case"list":{const a=e.mdata;return{...a,options:a?.options?.map(t=>({label:t.label,value:t.value,disabled:t.disabled})),type:"select"}}case"file":return{...e.mdata};case"number":return{...e.mdata,type:"number"};default:return e.mdata}},Le=e=>e.events||{},Ue=e=>{if(e.etype!==void 0)switch(e.etype){case"button":case"submit":return e.label;default:return""}else return null},Oe=e=>e.etype==="button"||e.etype==="submit",Ke=e=>{e.etype==="password"&&(b[y(e)]=!b[y(e)])},_t=e=>a=>{if(e.mimeType&&!i(e.mimeType,a.type)){const t=e.ext??m(e.mimeType);return Ze.error(`Image type must be ${t.replace(/,/g,", ")} format!`),!1}return a.size>e.maxFileSize*1024?(Ze.error(`Avatar picture size can not exceed ${e.maxFileSize}KB!'`),!1):!0},Ne=E(window.innerWidth);let ze=!1;const pe=new Map,fe=new Map,ye=e=>Array.isArray(e)?e.map(ye):Object.prototype.toString.call(e)!=="[object Object]"?e:Object.fromEntries(Object.entries(e).map(([a,t])=>[a,ye(t)])),ve=(e,a)=>{if(Array.isArray(e))return Array.isArray(a)&&e.length===a.length&&e.every((l,F)=>ve(l,a[F]));if(Object.prototype.toString.call(e)!=="[object Object]")return Object.is(e,a);const t=Object.keys(e);return Object.prototype.toString.call(a)==="[object Object]"&&t.length===Object.keys(a).length&&t.every(l=>ve(e[l],a[l]))},Je=()=>{const e=ce,a=me;ce=void 0,me=void 0;const t=new Set(Object.keys(r.rules??{}));Object.keys(L.value).forEach(l=>{t.has(l)||(delete L.value[l],O.value?.clearValidate(l))}),[...pe.keys()].forEach(l=>{t.has(l)||(pe.delete(l),fe.delete(l))}),t.forEach(l=>{const F=ue(r.modelValue,l),v=fe.has(l)&&ve(F,fe.get(l));fe.set(l,ye(F));const N=r.rules?.[l],Q=ze&&!ve(N,pe.get(l));if(pe.set(l,ye(N)),!(v&&!Q)){if(F==null||F===""){if(Q){delete L.value[l],O.value?.clearValidate(l),O.value?.validateField(l,()=>{});return}L.value[l]===!0&&(delete L.value[l],re(),O.value?.clearValidate(l));return}if(!Q&&l===e&&Object.is(F,a)){L.value[l]===!0&&(delete L.value[l],re());return}L.value[l]===!0&&delete L.value[l],O.value?.validateField(l,()=>{})}}),ze=!0,re()},qe=()=>{Ne.value=window.innerWidth};return Ct(()=>window.removeEventListener("resize",qe)),Et(()=>{window.addEventListener("resize",qe),r.elements.forEach(e=>{e.etype==="password"&&(e.visible=!1)}),Je()}),$t([()=>r.modelValue,()=>r.rules],Je,{deep:!0,flush:"post"}),(e,a)=>(f(),B(n(Nt),{ref:ut,model:r.modelValue,rules:r.rules,"validate-on-rule-change":!1,class:U(["fb-form-wrapper",{"fb-has-layout":r.layout}]),onValidate:dt,onSubmit:Pt(de,["prevent"]),onKeydownCapture:Ge(vt,["enter"]),onKeydown:Ge(ht,["enter"])},{default:h(()=>[r.layout?(f(),B(De(r.layout),{key:0},oe({_:2},[G($(),(t,l)=>({name:l,fn:h(F=>[P(l,"before")?J(e.$slots,P(l,"before"),be(he({key:0},F))):Y("",!0),(f(!0),k(A,null,G(d(l),v=>(f(),B(n(ne),{key:y(v),label:v.label,prop:`${v.name}`},{default:h(()=>[(f(),B(De(ie(v)),he({id:y(v),key:H(v),ref_for:!0,ref:je(v),"model-value":ue(r.modelValue,v.name),placeholder:v.placeholder,disabled:v.disabled==="disabled",class:`${v?.class||""} ${v?.startIcon&&v.etype!=="custom"?"p-start":""} fb-relative`},{ref_for:!0},Re(v),Xe(Le(v)),{"onUpdate:modelValue":N=>Ve(N,v),onInput:N=>Ae(N,v),onClick:N=>Be(v)}),oe({_:2},[Oe(v)?{name:"default",fn:h(()=>[x(j(Ue(v)),1)]),key:"0"}:void 0]),1040,["id","model-value","placeholder","disabled","class","onUpdate:modelValue","onInput","onClick"])),v?.startIcon&&v.etype!=="custom"?(f(),k("div",{key:0,id:n(W)("start-icon",y(v)),class:"fb-input-start-icon"},[p(ee,{"icon-path":v?.startIcon},null,8,["icon-path"])],8,fa)):Y("",!0),(v?.endIcon||R(v))&&v.etype!=="custom"?(f(),k("div",{key:1,id:n(W)("end-icon-container",y(v)),class:U(["fb-input-end-icon",R(v)?"fb-cursor-pointer":""]),onClick:N=>R(v)&&Ke(v)},[R(v)?(f(),B(ee,{key:0,id:n(W)("password-end-icon",y(v)),"data-testid":"password-icon","icon-path":Ie(v)||""},null,8,["id","icon-path"])):(f(),B(ee,{key:1,id:n(W)("end-icon",y(v)),"icon-path":v?.endIcon||""},null,8,["id","icon-path"]))],10,ya)):Y("",!0)]),_:2},1032,["label","prop"]))),128)),P(l,"after")?J(e.$slots,P(l,"after"),be(he({key:1},F))):Y("",!0)])}))]),1024)):(f(),k(A,{key:1},[(f(!0),k(A,null,G(o.elements,t=>(f(),B(n(ne),{key:y(t),label:t.label,style:It({width:t.width&&Ne.value>=768?`${t.width}%`:"100%"}),class:U(o.itemClass),prop:`${t.name}`},{default:h(()=>[(f(),B(De(ie(t)),he({id:y(t),key:H(t),ref_for:!0,ref:je(t),"model-value":ue(r.modelValue,t.name),placeholder:t.placeholder,disabled:t.disabled==="disabled",class:`${t?.class||""} ${t?.startIcon&&t.etype!=="custom"?"p-start":""} fb-relative`},{ref_for:!0},Re(t),Xe(Le(t)),{"onUpdate:modelValue":l=>Ve(l,t),onInput:l=>Ae(l,t),onClick:l=>Be(t)}),oe({_:2},[Oe(t)?{name:"default",fn:h(()=>[x(j(Ue(t)),1)]),key:"0"}:void 0]),1040,["id","model-value","placeholder","disabled","class","onUpdate:modelValue","onInput","onClick"])),t?.startIcon&&t.etype!=="custom"?(f(),k("div",{key:0,id:n(W)("start-icon",y(t)),class:"fb-input-start-icon"},[p(ee,{"icon-path":t?.startIcon},null,8,["icon-path"])],8,va)):Y("",!0),(t?.endIcon||R(t))&&t.etype!=="custom"?(f(),k("div",{key:1,id:n(W)("end-icon-container",y(t)),class:U(["fb-input-end-icon",R(t)?"fb-cursor-pointer":""]),onClick:l=>R(t)&&Ke(t)},[R(t)?(f(),B(ee,{key:0,id:n(W)("password-end-icon",y(t)),"data-testid":"password-icon","icon-path":Ie(t)||""},null,8,["id","icon-path"])):(f(),B(ee,{key:1,id:n(W)("end-icon",y(t)),"icon-path":t?.endIcon||""},null,8,["id","icon-path"]))],10,ha)):Y("",!0)]),_:2},1032,["label","style","class","prop"]))),128)),J(e.$slots,"default")],64))]),_:3},8,["model","rules","class"]))}}),ga=M({__name:"Basic",setup(o){const u=[{name:"name",label:"Product name",dtype:"string",placeholder:"German Juice"},{name:"stockLevel",label:"Stock level",dtype:"number",placeholder:"0"},{name:"active",label:"Active",dtype:"boolean"}],s=E({name:"",stockLevel:0,active:!0});return(m,i)=>(f(),k(A,null,[p(n(z),{modelValue:s.value,"onUpdate:modelValue":i[0]||(i[0]=c=>s.value=c),elements:u},null,8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[x(j(s.value),1)]),_:1})],64))}}),ba=`<template>
  <FormBuilder v-model="model" :elements="elements" />
  <DocReadout label="v-model">{{ model }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FormBuilder } from '@msflib/vue';
import type { FormElement } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const elements: FormElement[] = [
  {
    name: 'name',
    label: 'Product name',
    dtype: 'string',
    placeholder: 'German Juice',
  },
  {
    name: 'stockLevel',
    label: 'Stock level',
    dtype: 'number',
    placeholder: '0',
  },
  { name: 'active', label: 'Active', dtype: 'boolean' },
];

const model = ref({ name: '', stockLevel: 0, active: true });
<\/script>
`,_a={class:"doc-row"},ka=M({__name:"Validation",setup(o){const u=[{name:"name",label:"Product name",dtype:"string",placeholder:"At least 6 characters"},{name:"sku",label:"SKU",dtype:"string",placeholder:"JC-1221"},{name:"stockLevel",label:"Stock level",dtype:"number",placeholder:"0"}],s={name:[{required:!0,min:6,message:"Minimum 6 characters required.",trigger:"blur"}],sku:[{required:!0,message:"SKU is required.",trigger:"blur"}],stockLevel:[{required:!0,message:"Stock level is required.",trigger:"blur"}]},m=E(),i=E({name:"",sku:"",stockLevel:0}),c=E(!1),d=E({}),w=E(""),$=P=>{w.value=JSON.stringify(P)};return(P,_)=>(f(),k(A,null,[p(n(z),{ref_key:"form",ref:m,modelValue:i.value,"onUpdate:modelValue":_[0]||(_[0]=D=>i.value=D),"is-valid":c.value,"onUpdate:isValid":_[1]||(_[1]=D=>c.value=D),validity:d.value,"onUpdate:validity":_[2]||(_[2]=D=>d.value=D),elements:u,rules:s,onSubmit:$},null,8,["modelValue","is-valid","validity"]),V("div",_a,[p(n(Z),{type:"primary",disabled:!c.value,onClick:_[3]||(_[3]=D=>m.value?.submit())},{default:h(()=>_[5]||(_[5]=[x(" Save ",-1)])),_:1,__:[5]},8,["disabled"]),p(n(Z),{onClick:_[4]||(_[4]=D=>m.value?.triggerValidation())},{default:h(()=>_[6]||(_[6]=[x("Validate everything",-1)])),_:1,__:[6]})]),p(X,{label:"is-valid / validity"},{default:h(()=>[x("is-valid: "+j(c.value),1),_[7]||(_[7]=V("br",null,null,-1)),x("validity: "+j(d.value),1)]),_:1,__:[7]}),w.value?(f(),B(X,{key:0,label:"submitted"},{default:h(()=>[x(j(w.value),1)]),_:1})):Y("",!0)],64))}}),wa=`<template>
  <FormBuilder
    ref="form"
    v-model="model"
    v-model:is-valid="isValid"
    v-model:validity="validity"
    :elements="elements"
    :rules="rules"
    @submit="onSubmit"
  />
  <div class="doc-row">
    <el-button type="primary" :disabled="!isValid" @click="form?.submit()">
      Save
    </el-button>
    <el-button @click="form?.triggerValidation()"
      >Validate everything</el-button
    >
  </div>
  <DocReadout label="is-valid / validity"
    >is-valid: {{ isValid }}<br />validity: {{ validity }}</DocReadout
  >
  <DocReadout v-if="saved" label="submitted">{{ saved }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElButton } from 'element-plus';
import { FormBuilder } from '@msflib/vue';
import type { FormElement } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const elements: FormElement[] = [
  {
    name: 'name',
    label: 'Product name',
    dtype: 'string',
    placeholder: 'At least 6 characters',
  },
  { name: 'sku', label: 'SKU', dtype: 'string', placeholder: 'JC-1221' },
  {
    name: 'stockLevel',
    label: 'Stock level',
    dtype: 'number',
    placeholder: '0',
  },
];

const rules = {
  name: [
    {
      required: true,
      min: 6,
      message: 'Minimum 6 characters required.',
      trigger: 'blur',
    },
  ],
  sku: [{ required: true, message: 'SKU is required.', trigger: 'blur' }],
  stockLevel: [
    { required: true, message: 'Stock level is required.', trigger: 'blur' },
  ],
};

const form = ref<InstanceType<typeof FormBuilder>>();
const model = ref({ name: '', sku: '', stockLevel: 0 });
const isValid = ref(false);
const validity = ref<Record<string, boolean>>({});
const saved = ref('');

const onSubmit = (payload: Record<string, unknown>) => {
  saved.value = JSON.stringify(payload);
};
<\/script>
`,Va=M({__name:"InputTypes",setup(o){const u=[{name:"email",label:"Email",etype:"email",dtype:"string",placeholder:"you@example.com"},{name:"password",label:"Password",etype:"password",dtype:"string",placeholder:"Password",passwordVisibleIcon:tt("eye-off.svg"),passwordHiddenIcon:tt("eye.svg")},{name:"notes",label:"Notes",etype:"textarea",dtype:"string",placeholder:"Anything worth remembering"},{name:"expiry",label:"Expiry date",dtype:"date"},{name:"line",label:"Product line",dtype:"list",placeholder:"Pick one",mdata:{options:[{label:"Juice",value:"juice"},{label:"Water",value:"water"},{label:"Dairy",value:"dairy"}]}},{name:"supplier",label:"Supplier",etype:"autocomplete",dtype:"string",placeholder:"Start typing",mdata:{items:[{value:"Acme Drinks"},{value:"Alpine Water"}]}},{name:"tags",label:"Tags",etype:"pills",dtype:"string",mdata:{withColor:!0}},{name:"colour",label:"Label colour",etype:"color",dtype:"string",mdata:{colorPalette:["#e05252","#e0a052","#52e06c","#52bae0","#a052e0"]}}],s=E({email:"",password:"",notes:"",expiry:"",line:void 0,supplier:"",tags:[],colour:""});return(m,i)=>(f(),k(A,null,[p(n(z),{modelValue:s.value,"onUpdate:modelValue":i[0]||(i[0]=c=>s.value=c),elements:u},null,8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[x(j(s.value),1)]),_:1})],64))}}),Da=`<template>
  <FormBuilder v-model="model" :elements="elements" />
  <DocReadout label="v-model">{{ model }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FormBuilder } from '@msflib/vue';
import type { FormElement } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';
import { icon } from '../../assets';

const elements: FormElement[] = [
  {
    name: 'email',
    label: 'Email',
    etype: 'email',
    dtype: 'string',
    placeholder: 'you@example.com',
  },
  {
    name: 'password',
    label: 'Password',
    etype: 'password',
    dtype: 'string',
    placeholder: 'Password',
    passwordVisibleIcon: icon('eye-off.svg'),
    passwordHiddenIcon: icon('eye.svg'),
  },
  {
    name: 'notes',
    label: 'Notes',
    etype: 'textarea',
    dtype: 'string',
    placeholder: 'Anything worth remembering',
  },
  { name: 'expiry', label: 'Expiry date', dtype: 'date' },
  {
    name: 'line',
    label: 'Product line',
    dtype: 'list',
    placeholder: 'Pick one',
    mdata: {
      options: [
        { label: 'Juice', value: 'juice' },
        { label: 'Water', value: 'water' },
        { label: 'Dairy', value: 'dairy' },
      ],
    },
  },
  {
    name: 'supplier',
    label: 'Supplier',
    etype: 'autocomplete',
    dtype: 'string',
    placeholder: 'Start typing',
    mdata: {
      items: [{ value: 'Acme Drinks' }, { value: 'Alpine Water' }],
    },
  },
  {
    name: 'tags',
    label: 'Tags',
    etype: 'pills',
    dtype: 'string',
    mdata: { withColor: true },
  },
  {
    name: 'colour',
    label: 'Label colour',
    etype: 'color',
    dtype: 'string',
    mdata: {
      colorPalette: ['#e05252', '#e0a052', '#52e06c', '#52bae0', '#a052e0'],
    },
  },
];

const model = ref<Record<string, unknown>>({
  email: '',
  password: '',
  notes: '',
  expiry: '',
  line: undefined,
  supplier: '',
  tags: [],
  colour: '',
});
<\/script>
`,xa={},Sa={class:"layout"},Fa={class:"layout__columns"},Ca={class:"layout__column"},Ea={class:"layout__column"};function $a(o,u){return f(),k("div",Sa,[V("div",Fa,[V("div",Ca,[J(o.$slots,"left",{},void 0,!0)]),V("div",Ea,[J(o.$slots,"right",{},void 0,!0)])]),J(o.$slots,"full",{},void 0,!0)])}const le=Ee(xa,[["render",$a],["__scopeId","data-v-1dafb6da"]]),Pa=M({__name:"Layout",setup(o){const u=[{name:"name",label:"Product name",dtype:"string",placeholder:"German Juice",slot:"left"},{name:"sku",label:"SKU",dtype:"string",placeholder:"JC-1221",slot:"right"},{name:"notes",label:"Notes",etype:"textarea",dtype:"string",placeholder:"Spans both columns",slot:"full"}],s=E({name:"",sku:"",notes:""});return(m,i)=>(f(),k(A,null,[p(n(z),{modelValue:s.value,"onUpdate:modelValue":i[0]||(i[0]=c=>s.value=c),elements:u,layout:le},null,8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[x(j(s.value),1)]),_:1})],64))}}),Ia={class:"demo-output"},ja=M({__name:"CustomElement",setup(o){const u=M({props:{modelValue:{type:Number,default:0}},emits:["update:modelValue"],setup(i,{emit:c}){return()=>Qe("div",{style:"display:flex;gap:4px;cursor:pointer"},[1,2,3,4,5].map(d=>Qe("span",{style:`font-size:1.5rem;color:${d<=i.modelValue?"#f5a623":"#ccc"}`,onClick:()=>c("update:modelValue",d)},"★")))}}),s=E({productName:"",rating:0}),m=[{name:"productName",label:"Product name",dtype:"string"},{name:"rating",label:"Rating",etype:"custom",component:u}];return(i,c)=>(f(),k("div",null,[p(n(z),{modelValue:s.value,"onUpdate:modelValue":c[0]||(c[0]=d=>s.value=d),elements:m},null,8,["modelValue"]),V("pre",Ia,j(s.value),1)]))}}),Ma=`<template>
  <div>
    <FormBuilder v-model="formData" :elements="elements" />
    <pre class="demo-output">{{ formData }}</pre>
  </div>
</template>

<script setup lang="ts">
import { ref, defineComponent, h } from 'vue';
import { FormBuilder } from '@msflib/vue';

// A minimal rating widget that satisfies the v-model contract.
const StarRating = defineComponent({
  props: { modelValue: { type: Number, default: 0 } },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return () =>
      h(
        'div',
        { style: 'display:flex;gap:4px;cursor:pointer' },
        [1, 2, 3, 4, 5].map((n) =>
          h(
            'span',
            {
              style: \`font-size:1.5rem;color:\${n <= props.modelValue ? '#f5a623' : '#ccc'}\`,
              onClick: () => emit('update:modelValue', n),
            },
            '★',
          ),
        ),
      );
  },
});

const formData = ref({ productName: '', rating: 0 });

const elements = [
  { name: 'productName', label: 'Product name', dtype: 'string' },
  { name: 'rating', label: 'Rating', etype: 'custom', component: StarRating },
];
<\/script>
`,Ta=`<template>
  <FormBuilder v-model="model" :elements="elements" :layout="TwoColumnLayout" />
  <DocReadout label="v-model">{{ model }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FormBuilder } from '@msflib/vue';
import type { FormElement } from '@msflib/vue';
import TwoColumnLayout from './TwoColumnLayout.vue';
import DocReadout from '../../components/DocReadout.vue';

const elements: FormElement[] = [
  {
    name: 'name',
    label: 'Product name',
    dtype: 'string',
    placeholder: 'German Juice',
    slot: 'left',
  },
  {
    name: 'sku',
    label: 'SKU',
    dtype: 'string',
    placeholder: 'JC-1221',
    slot: 'right',
  },
  {
    name: 'notes',
    label: 'Notes',
    etype: 'textarea',
    dtype: 'string',
    placeholder: 'Spans both columns',
    slot: 'full',
  },
];

const model = ref({ name: '', sku: '', notes: '' });
<\/script>
`,Fe=`<template>
  <div class="layout">
    <div class="layout__columns">
      <div class="layout__column"><slot name="left" /></div>
      <div class="layout__column"><slot name="right" /></div>
    </div>
    <slot name="full" />
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.layout__columns {
  display: flex;
  gap: 1rem;
}

.layout__column {
  flex: 1 1 50%;
  min-width: 0;
}
</style>
`,Ba=M({__name:"CustomSlot",setup(o){const u=[{name:"name",label:"Product name",dtype:"string",placeholder:"German Juice",slot:"left"},{name:"sku",label:"SKU",dtype:"string",placeholder:"JC-1221",slot:"right"}],s=E({name:"",sku:""});return(m,i)=>(f(),k(A,null,[p(n(z),{modelValue:s.value,"onUpdate:modelValue":i[0]||(i[0]=c=>s.value=c),elements:u,layout:le},{right:h(()=>[p(n(ne),{label:"Custom field"},{default:h(()=>i[1]||(i[1]=[V("div",{class:"custom-slot-demo"},[x(" Injected via "),V("code",null,"#right"),x(" slot — renders after the SKU field, inside the same "),V("code",null,"el-form"),x(". ")],-1)])),_:1,__:[1]})]),_:1},8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[x(j(s.value),1)]),_:1})],64))}}),Aa=Ee(Ba,[["__scopeId","data-v-7c9f70a3"]]),Ra=`<template>
  <FormBuilder v-model="model" :elements="elements" :layout="TwoColumnLayout">
    <template #right>
      <el-form-item label="Custom field">
        <div class="custom-slot-demo">
          Injected via <code>#right</code> slot — renders after the SKU field,
          inside the same <code>el-form</code>.
        </div>
      </el-form-item>
    </template>
  </FormBuilder>
  <DocReadout label="v-model">{{ model }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FormBuilder } from '@msflib/vue';
import { ElFormItem } from 'element-plus';
import type { FormElement } from '@msflib/vue';
import TwoColumnLayout from './TwoColumnLayout.vue';
import DocReadout from '../../components/DocReadout.vue';

const elements: FormElement[] = [
  {
    name: 'name',
    label: 'Product name',
    dtype: 'string',
    placeholder: 'German Juice',
    slot: 'left',
  },
  {
    name: 'sku',
    label: 'SKU',
    dtype: 'string',
    placeholder: 'JC-1221',
    slot: 'right',
  },
];

const model = ref({ name: '', sku: '' });
<\/script>

<style scoped>
.custom-slot-demo {
  padding: 10px 12px;
  border: 1px dashed var(--el-border-color);
  border-radius: 4px;
  font-size: 13px;
  color: var(--el-text-color-secondary);
  line-height: 1.5;
}

.custom-slot-demo code {
  background: var(--el-fill-color-light);
  padding: 1px 4px;
  border-radius: 3px;
  font-family: monospace;
}
</style>
`,La={class:"placement-demo"},Ua=M({__name:"SlotPlacement",setup(o){const u=[{name:"name",label:"Product name",dtype:"string",slot:"left"},{name:"sku",label:"SKU",dtype:"string",slot:"right"}],s=E({name:"",sku:""}),m=E({name:"",sku:""}),i=E({name:"",sku:""});return(c,d)=>(f(),k("div",La,[d[6]||(d[6]=V("p",{class:"placement-demo__label"},[V("code",null,"#right-before"),x(" — injected "),V("strong",null,"before"),x(" the SKU field ")],-1)),p(n(z),{modelValue:s.value,"onUpdate:modelValue":d[0]||(d[0]=w=>s.value=w),elements:u,layout:le},{"right-before":h(()=>[p(n(ne),{label:"Header note"},{default:h(()=>d[3]||(d[3]=[V("div",{class:"placement-demo__box"},"Prepended via #right-before",-1)])),_:1,__:[3]})]),_:1},8,["modelValue"]),d[7]||(d[7]=V("p",{class:"placement-demo__label"},[V("code",null,"#right"),x(" — injected "),V("strong",null,"after"),x(" by default ")],-1)),p(n(z),{modelValue:m.value,"onUpdate:modelValue":d[1]||(d[1]=w=>m.value=w),elements:u,layout:le},{right:h(()=>[p(n(ne),{label:"Footer note"},{default:h(()=>d[4]||(d[4]=[V("div",{class:"placement-demo__box"},"Appended via #right (default)",-1)])),_:1,__:[4]})]),_:1},8,["modelValue"]),d[8]||(d[8]=V("p",{class:"placement-demo__label"},[V("code",null,"#right"),x(" with "),V("code",null,"render-slot-first"),x(" — unsuffixed slot goes "),V("strong",null,"before")],-1)),p(n(z),{modelValue:i.value,"onUpdate:modelValue":d[2]||(d[2]=w=>i.value=w),elements:u,layout:le,"render-slot-first":""},{right:h(()=>[p(n(ne),{label:"Header note"},{default:h(()=>d[5]||(d[5]=[V("div",{class:"placement-demo__box"}," Prepended via #right + render-slot-first ",-1)])),_:1,__:[5]})]),_:1},8,["modelValue"])]))}}),Oa=Ee(Ua,[["__scopeId","data-v-bc7aa6ef"]]),Ka=`<template>
  <div class="placement-demo">
    <p class="placement-demo__label">
      <code>#right-before</code> — injected <strong>before</strong> the SKU
      field
    </p>
    <FormBuilder
      v-model="model1"
      :elements="elements"
      :layout="TwoColumnLayout"
    >
      <template #right-before>
        <el-form-item label="Header note">
          <div class="placement-demo__box">Prepended via #right-before</div>
        </el-form-item>
      </template>
    </FormBuilder>

    <p class="placement-demo__label">
      <code>#right</code> — injected <strong>after</strong> by default
    </p>
    <FormBuilder
      v-model="model2"
      :elements="elements"
      :layout="TwoColumnLayout"
    >
      <template #right>
        <el-form-item label="Footer note">
          <div class="placement-demo__box">Appended via #right (default)</div>
        </el-form-item>
      </template>
    </FormBuilder>

    <p class="placement-demo__label">
      <code>#right</code> with <code>render-slot-first</code> — unsuffixed slot
      goes <strong>before</strong>
    </p>
    <FormBuilder
      v-model="model3"
      :elements="elements"
      :layout="TwoColumnLayout"
      render-slot-first
    >
      <template #right>
        <el-form-item label="Header note">
          <div class="placement-demo__box">
            Prepended via #right + render-slot-first
          </div>
        </el-form-item>
      </template>
    </FormBuilder>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FormBuilder } from '@msflib/vue';
import { ElFormItem } from 'element-plus';
import type { FormElement } from '@msflib/vue';
import TwoColumnLayout from './TwoColumnLayout.vue';

const elements: FormElement[] = [
  { name: 'name', label: 'Product name', dtype: 'string', slot: 'left' },
  { name: 'sku', label: 'SKU', dtype: 'string', slot: 'right' },
];

const model1 = ref({ name: '', sku: '' });
const model2 = ref({ name: '', sku: '' });
const model3 = ref({ name: '', sku: '' });
<\/script>

<style scoped>
.placement-demo {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.placement-demo__label {
  margin: 0 0 0.5rem;
  font-size: 13px;
  color: var(--el-text-color-secondary);
}

.placement-demo__box {
  padding: 8px 12px;
  border: 1px dashed var(--el-border-color);
  border-radius: 4px;
  font-size: 13px;
  color: var(--el-text-color-secondary);
}
</style>
`,Na={class:"doc-row"},za=M({__name:"Upload",setup(o){const u=[{name:"coverImage",label:"Cover image",etype:"upload",mdata:{drag:!0,validation:{maxFileSize:3e3,ext:"jpg,png,jpeg",mimeType:["image/jpeg","image/png"]}}}],s=E(),m=E({coverImage:[]});return(i,c)=>(f(),k(A,null,[p(n(z),{ref_key:"form",ref:s,modelValue:m.value,"onUpdate:modelValue":c[0]||(c[0]=d=>m.value=d),elements:u},null,8,["modelValue"]),V("div",Na,[p(n(Z),{disabled:!m.value.coverImage.length,onClick:c[1]||(c[1]=d=>s.value?.clearElementFiles())},{default:h(()=>c[2]||(c[2]=[x(" clearElementFiles() ",-1)])),_:1,__:[2]},8,["disabled"])]),p(X,{label:"coverImage"},{default:h(()=>[x(j(m.value.coverImage.map(d=>d.name).join(", ")||"empty"),1)]),_:1})],64))}}),Ja=`<template>
  <FormBuilder ref="form" v-model="model" :elements="elements" />
  <div class="doc-row">
    <el-button
      :disabled="!model.coverImage.length"
      @click="form?.clearElementFiles()"
    >
      clearElementFiles()
    </el-button>
  </div>
  <DocReadout label="coverImage">
    {{ model.coverImage.map((file) => file.name).join(', ') || 'empty' }}
  </DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElButton } from 'element-plus';
import type { UploadUserFile } from 'element-plus';
import { FormBuilder } from '@msflib/vue';
import type { FormElement } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const elements: FormElement[] = [
  {
    name: 'coverImage',
    label: 'Cover image',
    etype: 'upload',
    mdata: {
      drag: true,
      validation: {
        maxFileSize: 3000,
        ext: 'jpg,png,jpeg',
        mimeType: ['image/jpeg', 'image/png'],
      },
    },
  },
];

const form = ref<InstanceType<typeof FormBuilder>>();
const model = ref<{ coverImage: UploadUserFile[] }>({ coverImage: [] });
<\/script>
`,qa=M({__name:"NestedFields",setup(o){const u=[{name:"contact.email",label:"Contact email",dtype:"string",placeholder:"orders@example.com"},{name:"variations.0.selected",label:"Size",dtype:"list",placeholder:"Pick a size",mdata:{valueKey:"name",options:[{label:"Large",value:{name:"Large"}},{label:"Extra Large",value:{name:"Extra Large"}}]}},{name:"variations.1.selected",label:"Flavour",dtype:"list",placeholder:"Pick a flavour",mdata:{valueKey:"name",options:[{label:"Chocolate",value:{name:"Chocolate"}},{label:"Vanilla",value:{name:"Vanilla"}}]}}],s=E({contact:{email:""},variations:[{selected:void 0},{selected:void 0}]});return(m,i)=>(f(),k(A,null,[p(n(z),{modelValue:s.value,"onUpdate:modelValue":i[0]||(i[0]=c=>s.value=c),elements:u},null,8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[x(j(s.value),1)]),_:1})],64))}}),Wa=`<template>
  <FormBuilder v-model="model" :elements="elements" />
  <DocReadout label="v-model">{{ model }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { FormBuilder } from '@msflib/vue';
import type { FormElement } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const elements: FormElement[] = [
  {
    name: 'contact.email',
    label: 'Contact email',
    dtype: 'string',
    placeholder: 'orders@example.com',
  },
  {
    name: 'variations.0.selected',
    label: 'Size',
    dtype: 'list',
    placeholder: 'Pick a size',
    mdata: {
      valueKey: 'name',
      options: [
        { label: 'Large', value: { name: 'Large' } },
        { label: 'Extra Large', value: { name: 'Extra Large' } },
      ],
    },
  },
  {
    name: 'variations.1.selected',
    label: 'Flavour',
    dtype: 'list',
    placeholder: 'Pick a flavour',
    mdata: {
      valueKey: 'name',
      options: [
        { label: 'Chocolate', value: { name: 'Chocolate' } },
        { label: 'Vanilla', value: { name: 'Vanilla' } },
      ],
    },
  },
];

const model = ref({
  contact: { email: '' },
  variations: [{ selected: undefined }, { selected: undefined }],
});
<\/script>
`,$n=M({__name:"FormBuilderView",setup(o){const s=[{name:"InputTypes.vue",code:Da},{name:"assets.ts",code:Wt}],m=[{name:"Layout.vue",code:Ta},{name:"TwoColumnLayout.vue",code:Fe}],i=[{name:"CustomSlot.vue",code:Ra},{name:"TwoColumnLayout.vue",code:Fe}],c=[{name:"SlotPlacement.vue",code:Ka},{name:"TwoColumnLayout.vue",code:Fe}];return(d,w)=>(f(),B(kt,{title:"FormBuilder",eyebrow:"Form",imports:"FormBuilder",lead:"A whole el-form rendered from an array of element descriptions. Each element names a key in the model, picks an input through etype or dtype, and passes anything else straight to that input through mdata.",tags:["declarative elements","nested model paths","layout slots"],api:n(Dt).FormBuilder},{default:h(()=>[p(q,{title:"Basic usage",code:n(ba),description:"Three elements, no etype: dtype alone decides the input, so string renders an el-input, number an el-input that writes back a number, and boolean an el-checkbox. The model is a plain object keyed by element name.",tips:["Type into Stock level and watch the readout: the value is stored as a number, not a string.","The form owns no state of its own - everything flows through v-model."]},{default:h(()=>[p(ga)]),_:1},8,["code"]),p(q,{title:"Validation",code:n(wa),description:"rules are Element Plus rules keyed by element name. Both validity models are bound here: is-valid covers every ruled field at once, while validity is the per-field map behind it. Save is gated on is-valid alone.",tips:["is-valid counts every field carrying a rule, not just the ones that have validated, so filling the product name alone leaves it false while SKU and stock level are empty.","Validate everything calls the exposed triggerValidation(), which fills the map in one go; that is what an edit form should do on open.","Save calls submit(), which re-validates and only then emits submit."]},{default:h(()=>[p(ka)]),_:1},8,["code"]),p(q,{title:"Input types",files:s,description:"One form holding most of the library's inputs: email and password el-inputs with an icon pair for the visibility toggle, a textarea, the internal DatePicker and SelectList, AutoCompleteInput, PillsInput and ColorPicker. Everything specific to an input - options, items, colorPalette - travels in mdata.",tips:["DatePicker and SelectList are not public exports; a form element is how you reach them.","The password field toggles between its two icons as the text is revealed.","The tags field writes an array of pill objects into the model, not a string."]},{default:h(()=>[p(Va)]),_:1}),p(q,{title:"Layout slots",files:m,description:"With a layout component, each element is rendered into the layout slot named by its own slot property, so the form can be arranged freely instead of stacking. This layout puts two fields side by side and lets the third span the full width.",tips:["Rules do not bind inside a layout: the form item there carries no prop, so inline messages never appear. Keep validated fields out of layout slots, or validate them yourself."]},{default:h(()=>[p(Pa)]),_:1}),p(q,{title:"Custom slot content in a layout",files:i,description:"Pass a named slot directly to FormBuilder and its content is forwarded into the matching slot of the layout component, rendered after any elements assigned to that slot. Use this to inject custom el-form-item content — a map picker, a file uploader, any arbitrary component — at a specific position within the layout, all inside the same el-form context.",tips:["The slot name you pass must match a slot name in the layout component.","Custom content renders after any FormBuilder-managed elements in that slot, so put a custom-only slot name on the layout if you need it first.","Because the custom el-form-item sits inside the same el-form, it participates in the same form model and can carry its own validation rules."]},{default:h(()=>[p(Aa)]),_:1}),p(q,{title:"Slot placement: -before, -after, render-slot-first",files:c,description:"A slot named #right-before injects before the generated fields in that column; #right or #right-after injects after (the default). The render-slot-first prop flips the default for all unsuffixed slots, so #right goes before without renaming it.",tips:["Use -before when your custom content is a heading or instruction that should appear above the inputs.","Use -after (or no suffix) for footers, totals, or actions that follow the inputs.","render-slot-first lets you change the default for all slots at once instead of suffixing each one.","Explicit suffixes always override render-slot-first."]},{default:h(()=>[p(Oa)]),_:1}),p(q,{title:"Custom element",code:n(Ma),description:"Set etype: 'custom' and pass any v-model-compatible Vue component via the component field. FormBuilder wires modelValue and update:modelValue automatically, so the custom component participates in form data like any built-in input.",tips:["The component must accept modelValue and emit update:modelValue.","label, width, slot, and rules all work the same as for built-in elements.","Pass extra props to the component through mdata as usual."]},{default:h(()=>[p(ja)]),_:1},8,["code"]),p(q,{title:"Upload elements",code:n(Ja),description:"An upload element renders FileUpload, and its mdata.validation is turned into both a validator and the accept attribute, so one declaration covers the browse filter and the rejection. The form also exposes clearElementFiles() to reset every upload element at once.",tips:["FileUpload has a single root, so anything in mdata it does not declare as a prop lands on that root as an attribute.","The prompt text is set by FormBuilder itself for upload elements."]},{default:h(()=>[p(za)]),_:1},8,["code"]),p(q,{title:"Nested model paths",code:n(Wa),description:"A dotted element name addresses a path rather than a key, including array indices, so a form can write straight into the shape the API expects without a flattening step.",tips:["Pick a size and a flavour, then read the model: the values land inside variations[0] and variations[1].","Missing intermediate objects are created on write."]},{default:h(()=>[p(qa)]),_:1},8,["code"]),p(wt,{api:n(Vt),title:"FormElement",anchor:"form-element",note:"The shape of one entry in the elements array."},null,8,["api"])]),_:1},8,["api"]))}});export{$n as default};
