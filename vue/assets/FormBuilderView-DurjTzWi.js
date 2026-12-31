import{b as yt,_ as q,c as vt}from"./DemoBlock.vue_vue_type_script_setup_true_lang-BRl7nFZF.js";import{_ as Ee,f as ht,c as gt}from"./DataSection.vue_vue_type_style_index_0_scoped_d25f338e_lang-BDK9NACH.js";import{k as U,d as T,e as w,o as f,l as W,b as D,F as B,r as G,t as j,u as a,i as K,x as J,f as E,a as p,w as h,g as S,y as ne,z as ge,A as ze,c as R,B as Je,C as bt,m as _t,D as kt,E as qe,G as wt,p as Vt,H as Dt,I as xt,J as De,K as ve,L as Ye,q as St,M as Ft,N as We}from"./index-DZE56T1j.js";import{F as Ct,E as He}from"./FileUpload-DeCTUXkD.js";import{u as $e}from"./useModalReopenToken-DJCVztMI.js";import{E as Et,a as $t}from"./index-BZOMQf2w.js";import{E as Ge,C as Pt}from"./ColorPicker-CwVrvUpt.js";import{P as It}from"./PillsInput-dB_q-sft.js";import{_ as jt}from"./AutoCompleteInput.vue_vue_type_script_setup_true_lang-DuyV5ri5.js";import{r as ee,d as te,l as Tt,W as xe,E as Mt,a as Rt}from"./index-ikoDiPfx.js";import{_ as Z}from"./IconComponent.vue_vue_type_script_setup_true_lang-DybXZPJk.js";import{a as Bt,E as ae}from"./index-D8cxQqg9.js";import{E as Se}from"./index-C4K2F4ww.js";import{E as Q,a as At}from"./index-hMG_Kphd.js";import{i as Lt,b as et,d as he,_ as tt,u as Ce,a as at,c as be,w as Ut}from"./index-fAD15zn4.js";import{u as Pe}from"./index-evxEIRr8.js";import{I as nt,U as ot}from"./aria-CJUiGiAi.js";import{_ as X}from"./DocReadout.vue_vue_type_script_setup_true_lang-WWd64tlI.js";import{i as Xe,a as Ot}from"./assets-CIpSZvI_.js";import"./typescript-DPr4GmTq.js";import"./use-form-common-props-ChGAnFiY.js";import"./_baseClone-4YcWkC1E.js";import"./isEqual-Dk14ix4v.js";import"./_arrayPush-C_xSenII.js";import"./_initCloneObject-CGJGYM6a.js";import"./index-C7vS2UFj.js";import"./vnode-hCBJFgsX.js";import"./index-U2jHoc25.js";import"./refs-C3V1SZkT.js";import"./scroll-Dmux5QVk.js";import"./index-DTrdLMGg.js";import"./index-J4tf3Ki8.js";import"./strings-DheHhbib.js";import"./index-COlgsOQQ.js";import"./position-uaHFhcJB.js";const Kt=(n,d)=>{const l=n.subtract(1,"month").endOf("month").date();return ee(d).map((c,r)=>l-(d-r-1))},Nt=n=>{const d=n.daysInMonth();return ee(d).map((l,c)=>c+1)},zt=n=>ee(n.length/7).map(d=>{const l=d*7;return n.slice(l,l+7)}),Jt=et({selectedDay:{type:he(Object)},range:{type:he(Array)},date:{type:he(Object),required:!0},hideHeader:{type:Boolean}}),qt={pick:n=>Lt(n)},Yt=(n,d)=>{te.extend(Tt);const l=te.localeData().firstDayOfWeek(),{t:c,lang:r}=Pe(),m=te().locale(r.value),i=U(()=>!!n.range&&!!n.range.length),V=U(()=>{let b=[];if(i.value){const[u,C]=n.range,I=ee(C.date()-u.date()+1).map(y=>({text:u.date()+y,type:"current"}));let g=I.length%7;g=g===0?0:7-g;const F=ee(g).map((y,M)=>({text:M+1,type:"next"}));b=I.concat(F)}else{const u=n.date.startOf("month").day(),C=Kt(n.date,(u-l+7)%7).map(y=>({text:y,type:"prev"})),I=Nt(n.date).map(y=>({text:y,type:"current"}));b=[...C,...I];const g=7-(b.length%7||7),F=ee(g).map((y,M)=>({text:M+1,type:"next"}));b=b.concat(F)}return zt(b)}),$=U(()=>{const b=l;return b===0?xe.map(u=>c(`el.datepicker.weeks.${u}`)):xe.slice(b).concat(xe.slice(0,b)).map(u=>c(`el.datepicker.weeks.${u}`))}),P=(b,u)=>{switch(u){case"prev":return n.date.startOf("month").subtract(1,"month").date(b);case"next":return n.date.startOf("month").add(1,"month").date(b);case"current":return n.date.date(b)}};return{now:m,isInRange:i,rows:V,weekDays:$,getFormattedDate:P,handlePickDay:({text:b,type:u})=>{const C=P(b,u);d("pick",C)},getSlotData:({text:b,type:u})=>{const C=P(b,u);return{isSelected:C.isSame(n.selectedDay),type:`${u}-month`,day:C.format("YYYY-MM-DD"),date:C.toDate()}}}},Wt=T({name:"DateTable"}),Ht=T({...Wt,props:Jt,emits:qt,setup(n,{expose:d,emit:l}){const c=n,{isInRange:r,now:m,rows:i,weekDays:V,getFormattedDate:$,handlePickDay:P,getSlotData:_}=Yt(c,l),x=Ce("calendar-table"),b=Ce("calendar-day"),u=({text:C,type:I})=>{const g=[I];if(I==="current"){const F=$(C,I);F.isSame(c.selectedDay,"day")&&g.push(b.is("selected")),F.isSame(m,"day")&&g.push(b.is("today"))}return g};return d({getFormattedDate:$}),(C,I)=>(f(),w("table",{class:K([a(x).b(),a(x).is("range",a(r))]),cellspacing:"0",cellpadding:"0"},[C.hideHeader?W("v-if",!0):(f(),w("thead",{key:0},[D("tr",null,[(f(!0),w(B,null,G(a(V),g=>(f(),w("th",{key:g,scope:"col"},j(g),1))),128))])])),D("tbody",null,[(f(!0),w(B,null,G(a(i),(g,F)=>(f(),w("tr",{key:F,class:K({[a(x).e("row")]:!0,[a(x).em("row","hide-border")]:F===0&&C.hideHeader})},[(f(!0),w(B,null,G(g,(y,M)=>(f(),w("td",{key:M,class:K(u(y)),onClick:H=>a(P)(y)},[D("div",{class:K(a(b).b())},[J(C.$slots,"date-cell",{data:a(_)(y)},()=>[D("span",null,j(y.text),1)])],2)],10,["onClick"]))),128))],2))),128))])],2))}});var Qe=tt(Ht,[["__file","date-table.vue"]]);const Gt=(n,d)=>{const l=n.endOf("month"),c=d.startOf("month"),m=l.isSame(c,"week")?c.add(1,"week"):c;return[[n,l],[m.startOf("week"),d]]},Xt=(n,d)=>{const l=n.endOf("month"),c=n.add(1,"month").startOf("month"),r=l.isSame(c,"week")?c.add(1,"week"):c,m=r.endOf("month"),i=d.startOf("month"),V=m.isSame(i,"week")?i.add(1,"week"):i;return[[n,l],[r.startOf("week"),m],[V.startOf("week"),d]]},Qt=(n,d,l)=>{const{lang:c}=Pe(),r=E(),m=te().locale(c.value),i=U({get(){return n.modelValue?$.value:r.value},set(g){if(!g)return;r.value=g;const F=g.toDate();d(nt,F),d(ot,F)}}),V=U(()=>{if(!n.range||!at(n.range)||n.range.length!==2||n.range.some(M=>!be(M)))return[];const g=n.range.map(M=>te(M).locale(c.value)),[F,y]=g;return F.isAfter(y)?[]:F.isSame(y,"month")?u(F,y):F.add(1,"month").month()!==y.month()?[]:u(F,y)}),$=U(()=>n.modelValue?te(n.modelValue).locale(c.value):i.value||(V.value.length?V.value[0][0]:m)),P=U(()=>$.value.subtract(1,"month").date(1)),_=U(()=>$.value.add(1,"month").date(1)),x=U(()=>$.value.subtract(1,"year").date(1)),b=U(()=>$.value.add(1,"year").date(1)),u=(g,F)=>{const y=g.startOf("week"),M=F.endOf("week"),H=y.get("month"),A=M.get("month");return H===A?[[y,M]]:(H+1)%12===A?Gt(y,M):H+2===A||(H+1)%11===A?Xt(y,M):[]},C=g=>{i.value=g};return{calculateValidatedDateRange:u,date:$,realSelectedDay:i,pickDay:C,selectDate:g=>{const y={"prev-month":P.value,"next-month":_.value,"prev-year":x.value,"next-year":b.value,today:m}[g];y.isSame($.value,"day")||C(y)},validatedRange:V}},Zt=n=>at(n)&&n.length===2&&n.every(d=>be(d)),ea=et({modelValue:{type:Date},range:{type:he(Array),validator:Zt}}),ta={[ot]:n=>be(n),[nt]:n=>be(n)},aa="ElCalendar",na=T({name:aa}),oa=T({...na,props:ea,emits:ta,setup(n,{expose:d,emit:l}){const c=n,r=Ce("calendar"),{calculateValidatedDateRange:m,date:i,pickDay:V,realSelectedDay:$,selectDate:P,validatedRange:_}=Qt(c,l),{t:x}=Pe(),b=U(()=>{const u=`el.datepicker.month${i.value.format("M")}`;return`${i.value.year()} ${x("el.datepicker.year")} ${x(u)}`});return d({selectedDay:$,pickDay:V,selectDate:P,calculateValidatedDateRange:m}),(u,C)=>(f(),w("div",{class:K(a(r).b())},[D("div",{class:K(a(r).e("header"))},[J(u.$slots,"header",{date:a(b)},()=>[D("div",{class:K(a(r).e("title"))},j(a(b)),3),a(_).length===0?(f(),w("div",{key:0,class:K(a(r).e("button-group"))},[p(a(At),null,{default:h(()=>[p(a(Q),{size:"small",onClick:I=>a(P)("prev-month")},{default:h(()=>[S(j(a(x)("el.datepicker.prevMonth")),1)]),_:1},8,["onClick"]),p(a(Q),{size:"small",onClick:I=>a(P)("today")},{default:h(()=>[S(j(a(x)("el.datepicker.today")),1)]),_:1},8,["onClick"]),p(a(Q),{size:"small",onClick:I=>a(P)("next-month")},{default:h(()=>[S(j(a(x)("el.datepicker.nextMonth")),1)]),_:1},8,["onClick"])]),_:1})],2)):W("v-if",!0)])],2),a(_).length===0?(f(),w("div",{key:0,class:K(a(r).e("body"))},[p(Qe,{date:a(i),"selected-day":a($),onPick:a(V)},ne({_:2},[u.$slots["date-cell"]?{name:"date-cell",fn:h(I=>[J(u.$slots,"date-cell",ge(ze(I)))])}:void 0]),1032,["date","selected-day","onPick"])],2)):(f(),w("div",{key:1,class:K(a(r).e("body"))},[(f(!0),w(B,null,G(a(_),(I,g)=>(f(),R(Qe,{key:g,date:I[0],"selected-day":a($),range:I,"hide-header":g!==0,onPick:a(V)},ne({_:2},[u.$slots["date-cell"]?{name:"date-cell",fn:h(F=>[J(u.$slots,"date-cell",ge(ze(F)))])}:void 0]),1032,["date","selected-day","range","hide-header","onPick"]))),128))],2))],2))}});var la=tt(oa,[["__file","calendar.vue"]]);const sa=Ut(la),ra=T({__name:"SelectList",props:{modelValue:{type:[String,Object],default:""},options:{type:Array,default:()=>[]},valueKey:{type:String,default:void 0}},emits:["update:modelValue"],setup(n){const d=$e(),l=n;return(c,r)=>(f(),R(a($t),{key:a(d),"model-value":l.modelValue,"value-key":l.valueKey,"onUpdate:modelValue":r[0]||(r[0]=m=>c.$emit("update:modelValue",m))},{default:h(()=>[(f(!0),w(B,null,G(n.options,(m,i)=>(f(),R(a(Et),{key:i,label:m.label,value:m.value},null,8,["label","value"]))),128))]),_:1},8,["model-value","value-key"]))}});function Y(n,d,l=null){if(l)return`${n}-${d}-${l}`;const c=`${n}-${d}`,r=Array.from(c).reduce((i,V)=>i+V.charCodeAt(0),0),m=String(r%1e4).padStart(4,"0");return`${n}-${d}-${m}`}const Ze=T({__name:"DatePicker",props:{modelValue:{type:[String,Date],default:""},placeholder:{type:String,default:"Select date"},type:{type:String,default:"date"},format:{type:String,default:"YYYY-MM-DD"},valueFormat:{type:String,default:"YYYY-MM-DD"}},emits:["update:modelValue"],setup(n){const d=$e(),l=n;return(c,r)=>(f(),R(a(Mt),{key:a(d),"model-value":l.modelValue,placeholder:l.placeholder,type:l.type,format:l.format,"value-format":l.valueFormat,"onUpdate:modelValue":r[0]||(r[0]=m=>c.$emit("update:modelValue",m))},null,8,["model-value","placeholder","type","format","value-format"]))}}),ia=["id"],da=["id","onClick"],ua=["id"],ma=["id","onClick"],z=T({__name:"FormBuilder",props:Je({elements:{type:Array,default:()=>[]},modelValue:{type:Object,default:()=>({})},rules:{type:Object,default:()=>({})},itemClass:{type:String,default:""},submitting:{type:Boolean,default:!1},layout:{type:[Object,null],default:null},renderSlotFirst:{type:Boolean,default:!1}},{isValid:{type:Boolean,default:!1},isValidModifiers:{},validity:{default:()=>({})},validityModifiers:{}}),emits:Je(["submit","btnClicked","update:modelValue","image-uploaded","toggle-password","update:validity"],["update:isValid","update:validity"]),setup(n,{expose:d,emit:l}){const c=e=>Array.isArray(e)?e.join(","):e??"",r=(e,o)=>Array.isArray(e)?e.some(s=>s.trim()===o):(e??"").split(",").some(s=>s.trim()===o),m=e=>{const o=c(e.mimeType);return o||(e.ext?e.ext.split(",").map(t=>`.${t.trim()}`).join(","):"")},i=e=>u.elements.filter(o=>o.slot===e),V=bt(),$=U(()=>{const e={};return u.elements.forEach(o=>{o.slot&&(e[o.slot]||(e[o.slot]=!0))}),Object.keys(V).forEach(o=>{const t=o.replace(/-(before|after)$/,"");e[t]||(e[t]=!0)}),e}),P=(e,o)=>{const t=`${e}-${o}`;if(V[t])return t;const s=u.renderSlotFirst?"before":"after";if(o===s&&V[e])return e},_=l,x={},b=_t({}),u=n,C=kt(),I=U(()=>C.id===void 0||C.id===null||C.id===""?"fb":`fb-${C.id}`),g=e=>e.id||Y(I.value,e.name).replace(/[^\w-]/g,"-"),F=U(()=>{const e=new Map,o=new Map;return u.elements.forEach(t=>{const s=g(t),k=o.get(s);k&&console.error(`FormBuilder: "${k.name}" and "${t.name}" both resolve to id "${s}". Ids must be unique; set a distinct explicit id.`),o.set(s,t),e.set(t,s)}),e}),y=e=>F.value.get(e)??g(e),M=$e(),H=e=>re(e)===Ge?`${y(e)}-${M?.value??0}`:y(e),A=e=>e.etype==="password"&&!!(e.passwordVisibleIcon||e.passwordHiddenIcon),Ie=e=>b[y(e)]?e?.passwordVisibleIcon:e?.passwordHiddenIcon,le=qe(n,"isValid"),L=qe(n,"validity"),se=()=>{const e=Object.keys(u.rules??{}).every(o=>L.value[o]===!0);le.value!==e&&(le.value=e)},lt=(e,o)=>{L.value[e]!==o&&(L.value[e]=o,se())},je=e=>e.etype==="upload"?(x[e.name]??=E(null),x[e.name]):"",re=e=>{if(e.etype!==void 0)switch(e.etype){case"button":case"submit":return Q;case"upload":return Ct;case"date":return Ze;case"password":case"text":case"email":case"textarea":return Se;case"color":return Pt;case"pills":return It;case"autocomplete":return jt;case"custom":return e.component??null;default:return e.etype}else switch(e.dtype){case"string":return Se;case"color":return Ge;case"number":return Se;case"boolean":return Rt;case"date":return Ze;case"calendar":return sa;case"list":return ra;default:return""}},O=E(),st=e=>{O.value=e??void 0},rt=e=>{if(O.value)return O.value.validate((o,t)=>{le.value=o,_("update:validity",{...L.value}),e&&e(o,t)})},it=(e,o)=>{O.value&&O.value.validateField(e,(t,s)=>{o&&o(t,s)})},dt=()=>{u.elements.forEach(e=>{e.etype==="upload"&&x[e.name].value[0].clearFiles()})},ut=e=>{u.elements.forEach(o=>{o.etype==="upload"&&x[o.name].value[0].removeUploadedFile(e)})},_e=E(!1),ie=async()=>{if(u.submitting||_e.value||!O.value)return;_e.value=!0;let e=!1;try{e=await O.value.validate().catch(()=>!1)}finally{_e.value=!1}le.value=e,_("update:validity",{...L.value}),e&&!u.submitting&&_("submit",u.modelValue)},mt=e=>{const o=e.target;e.isComposing||e.defaultPrevented||["TEXTAREA","BUTTON"].includes(o.tagName)||(e.preventDefault(),ie())};d({submit:ie,triggerValidation:rt,triggerFieldValidation:it,clearElementFiles:dt,removeSingleFile:ut});const Te=e=>{e.etype&&["button","submit"].includes(e.etype)&&(_("btnClicked",u.modelValue),e.etype=="submit"?ie():O.value?.validate(()=>{}))},de=(e,o)=>{const t=o.split(".");let s=e;for(const k of t)s=s?.[k];return s},ct=(e,o,t)=>{const s=o.split(".");let k=e;for(let v=0;v<s.length-1;v++){const N=s[v];k[N]||(k[N]={}),k=k[N]}k[s[s.length-1]]=t},pt=e=>{const o=e.target;if(o)return o.type==="checkbox"?o.checked:o.value},Me=(e,o)=>{typeof re(o)=="string"&&we(e,o)};let ue,me,ke=0;const we=(e,o)=>{let t=e instanceof Event?pt(e):e;if(o.dtype==="number"&&(t=Number(t)),de(u.modelValue,o.name)!==t){const k={...u.modelValue};ct(k,o.name,t),ue=o.name,me=t,ke+=1;const v=ke;_("update:modelValue",k,o),Ft(()=>{ke===v&&(ue=void 0,me=void 0)})}},Re=e=>{if(e.etype!==void 0)switch(e.etype){case"upload":{if(e.mdata&&typeof e.mdata=="object"&&!Array.isArray(e.mdata)){const{validation:o,...t}=e.mdata,s=o??{};return{validator:ft(s),accept:m(s),...t,promptText:"Drag and drop your image here"}}return}case"textarea":return{...e.mdata,type:"textarea"};case"password":{const o=e.mdata;return A(e)?{...e.mdata,type:b[y(e)]?"text":"password",showPassword:!1}:{...e.mdata,type:"password",showPassword:e.showPassword??o?.showPassword??!1}}case"email":return{...e.mdata,type:"email"};case"submit":return{...e.mdata,type:"submit"};default:return e.mdata}else switch(e.dtype){case"list":{const o=e.mdata;return{...o,options:o?.options?.map(t=>({label:t.label,value:t.value})),type:"select"}}case"file":return{...e.mdata};case"number":return{...e.mdata,type:"number"};default:return e.mdata}},Be=e=>e.events||{},Ae=e=>{if(e.etype!==void 0)switch(e.etype){case"button":case"submit":return e.label;default:return""}else return null},Le=e=>e.etype==="button"||e.etype==="submit",Ue=e=>{e.etype==="password"&&(b[y(e)]=!b[y(e)])},ft=e=>o=>{if(e.mimeType&&!r(e.mimeType,o.type)){const t=e.ext??c(e.mimeType);return He.error(`Image type must be ${t.replace(/,/g,", ")} format!`),!1}return o.size>e.maxFileSize*1024?(He.error(`Avatar picture size can not exceed ${e.maxFileSize}KB!'`),!1):!0},Oe=E(window.innerWidth);let Ke=!1;const ce=new Map,pe=new Map,fe=e=>Array.isArray(e)?e.map(fe):Object.prototype.toString.call(e)!=="[object Object]"?e:Object.fromEntries(Object.entries(e).map(([o,t])=>[o,fe(t)])),ye=(e,o)=>{if(Array.isArray(e))return Array.isArray(o)&&e.length===o.length&&e.every((s,k)=>ye(s,o[k]));if(Object.prototype.toString.call(e)!=="[object Object]")return Object.is(e,o);const t=Object.keys(e);return Object.prototype.toString.call(o)==="[object Object]"&&t.length===Object.keys(o).length&&t.every(s=>ye(e[s],o[s]))},Ne=()=>{const e=ue,o=me;ue=void 0,me=void 0;const t=new Set(Object.keys(u.rules??{}));Object.keys(L.value).forEach(s=>{t.has(s)||(delete L.value[s],O.value?.clearValidate(s))}),[...ce.keys()].forEach(s=>{t.has(s)||(ce.delete(s),pe.delete(s))}),t.forEach(s=>{const k=de(u.modelValue,s),v=pe.has(s)&&ye(k,pe.get(s));pe.set(s,fe(k));const N=u.rules?.[s],Ve=Ke&&!ye(N,ce.get(s));if(ce.set(s,fe(N)),!(v&&!Ve)){if(k==null||k===""){if(Ve){delete L.value[s],O.value?.clearValidate(s),O.value?.validateField(s,()=>{});return}L.value[s]===!0&&(delete L.value[s],se(),O.value?.clearValidate(s));return}if(!Ve&&s===e&&Object.is(k,o)){L.value[s]===!0&&(delete L.value[s],se());return}L.value[s]===!0&&delete L.value[s],O.value?.validateField(s,()=>{})}}),Ke=!0,se()};return wt(()=>{window.addEventListener("resize",()=>{Oe.value=window.innerWidth}),u.elements.forEach(e=>{e.etype==="password"&&(e.visible=!1)}),Ne()}),Vt([()=>u.modelValue,()=>u.rules],Ne,{deep:!0,flush:"post"}),(e,o)=>(f(),R(a(Bt),{ref:st,model:u.modelValue,rules:u.rules,"validate-on-rule-change":!1,class:"fb-form-wrapper",onValidate:lt,onSubmit:xt(ie,["prevent"]),onKeydown:Dt(mt,["enter"])},{default:h(()=>[u.layout?(f(),R(De(u.layout),{key:0},ne({_:2},[G($.value,(t,s)=>({name:s,fn:h(k=>[P(s,"before")?J(e.$slots,P(s,"before"),ge(ve({key:0},k))):W("",!0),(f(!0),w(B,null,G(i(s),v=>(f(),R(a(ae),{key:y(v),label:v.label},{default:h(()=>[(f(),R(De(re(v)),ve({id:y(v),key:H(v),ref_for:!0,ref:je(v),"model-value":de(u.modelValue,v.name),placeholder:v.placeholder,disabled:v.disabled==="disabled",class:`${v?.class||""} ${v?.startIcon&&v.etype!=="custom"?"p-start":""} fb-relative`},{ref_for:!0},Re(v),Ye(Be(v)),{"onUpdate:modelValue":N=>we(N,v),onInput:N=>Me(N,v),onClick:N=>Te(v)}),ne({_:2},[Le(v)?{name:"default",fn:h(()=>[S(j(Ae(v)),1)]),key:"0"}:void 0]),1040,["id","model-value","placeholder","disabled","class","onUpdate:modelValue","onInput","onClick"])),v?.startIcon&&v.etype!=="custom"?(f(),w("div",{key:0,id:a(Y)("start-icon",y(v)),class:"fb-input-start-icon"},[p(Z,{"icon-path":v?.startIcon},null,8,["icon-path"])],8,ia)):W("",!0),(v?.endIcon||A(v))&&v.etype!=="custom"?(f(),w("div",{key:1,id:a(Y)("end-icon-container",y(v)),class:K(["fb-input-end-icon",A(v)?"fb-cursor-pointer":""]),onClick:N=>A(v)&&Ue(v)},[A(v)?(f(),R(Z,{key:0,id:a(Y)("password-end-icon",y(v)),"data-testid":"password-icon","icon-path":Ie(v)||""},null,8,["id","icon-path"])):(f(),R(Z,{key:1,id:a(Y)("end-icon",y(v)),"icon-path":v?.endIcon||""},null,8,["id","icon-path"]))],10,da)):W("",!0)]),_:2},1032,["label"]))),128)),P(s,"after")?J(e.$slots,P(s,"after"),ge(ve({key:1},k))):W("",!0)])}))]),1024)):(f(),w(B,{key:1},[(f(!0),w(B,null,G(n.elements,(t,s)=>(f(),R(a(ae),{key:s,label:t.label,style:St({width:t.width&&Oe.value>=768?`${t.width}%`:"100%"}),class:K(n.itemClass),prop:`${t.name}`},{default:h(()=>[(f(),R(De(re(t)),ve({id:y(t),key:H(t),ref_for:!0,ref:je(t),"model-value":de(u.modelValue,t.name),placeholder:t.placeholder,disabled:t.disabled==="disabled",class:`${t?.class||""} ${t?.startIcon&&t.etype!=="custom"?"p-start":""} fb-relative`},{ref_for:!0},Re(t),Ye(Be(t)),{"onUpdate:modelValue":k=>we(k,t),onInput:k=>Me(k,t),onClick:k=>Te(t)}),ne({_:2},[Le(t)?{name:"default",fn:h(()=>[S(j(Ae(t)),1)]),key:"0"}:void 0]),1040,["id","model-value","placeholder","disabled","class","onUpdate:modelValue","onInput","onClick"])),t?.startIcon&&t.etype!=="custom"?(f(),w("div",{key:0,id:a(Y)("start-icon",y(t)),class:"fb-input-start-icon"},[p(Z,{"icon-path":t?.startIcon},null,8,["icon-path"])],8,ua)):W("",!0),(t?.endIcon||A(t))&&t.etype!=="custom"?(f(),w("div",{key:1,id:a(Y)("end-icon-container",y(t)),class:K(["fb-input-end-icon",A(t)?"fb-cursor-pointer":""]),onClick:k=>A(t)&&Ue(t)},[A(t)?(f(),R(Z,{key:0,id:a(Y)("password-end-icon",y(t)),"data-testid":"password-icon","icon-path":Ie(t)||""},null,8,["id","icon-path"])):(f(),R(Z,{key:1,id:a(Y)("end-icon",y(t)),"icon-path":t?.endIcon||""},null,8,["id","icon-path"]))],10,ma)):W("",!0)]),_:2},1032,["label","style","class","prop"]))),128)),J(e.$slots,"default")],64))]),_:3},8,["model","rules"]))}}),ca=T({__name:"Basic",setup(n){const d=[{name:"name",label:"Product name",dtype:"string",placeholder:"German Juice"},{name:"stockLevel",label:"Stock level",dtype:"number",placeholder:"0"},{name:"active",label:"Active",dtype:"boolean"}],l=E({name:"",stockLevel:0,active:!0});return(c,r)=>(f(),w(B,null,[p(a(z),{modelValue:l.value,"onUpdate:modelValue":r[0]||(r[0]=m=>l.value=m),elements:d},null,8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[S(j(l.value),1)]),_:1})],64))}}),pa=`<template>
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
`,fa={class:"doc-row"},ya=T({__name:"Validation",setup(n){const d=[{name:"name",label:"Product name",dtype:"string",placeholder:"At least 6 characters"},{name:"sku",label:"SKU",dtype:"string",placeholder:"JC-1221"},{name:"stockLevel",label:"Stock level",dtype:"number",placeholder:"0"}],l={name:[{required:!0,min:6,message:"Minimum 6 characters required.",trigger:"blur"}],sku:[{required:!0,message:"SKU is required.",trigger:"blur"}],stockLevel:[{required:!0,message:"Stock level is required.",trigger:"blur"}]},c=E(),r=E({name:"",sku:"",stockLevel:0}),m=E(!1),i=E({}),V=E(""),$=P=>{V.value=JSON.stringify(P)};return(P,_)=>(f(),w(B,null,[p(a(z),{ref_key:"form",ref:c,modelValue:r.value,"onUpdate:modelValue":_[0]||(_[0]=x=>r.value=x),"is-valid":m.value,"onUpdate:isValid":_[1]||(_[1]=x=>m.value=x),validity:i.value,"onUpdate:validity":_[2]||(_[2]=x=>i.value=x),elements:d,rules:l,onSubmit:$},null,8,["modelValue","is-valid","validity"]),D("div",fa,[p(a(Q),{type:"primary",disabled:!m.value,onClick:_[3]||(_[3]=x=>c.value?.submit())},{default:h(()=>_[5]||(_[5]=[S(" Save ",-1)])),_:1,__:[5]},8,["disabled"]),p(a(Q),{onClick:_[4]||(_[4]=x=>c.value?.triggerValidation())},{default:h(()=>_[6]||(_[6]=[S("Validate everything",-1)])),_:1,__:[6]})]),p(X,{label:"is-valid / validity"},{default:h(()=>[S("is-valid: "+j(m.value),1),_[7]||(_[7]=D("br",null,null,-1)),S("validity: "+j(i.value),1)]),_:1,__:[7]}),V.value?(f(),R(X,{key:0,label:"submitted"},{default:h(()=>[S(j(V.value),1)]),_:1})):W("",!0)],64))}}),va=`<template>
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
`,ha=T({__name:"InputTypes",setup(n){const d=[{name:"email",label:"Email",etype:"email",dtype:"string",placeholder:"you@example.com"},{name:"password",label:"Password",etype:"password",dtype:"string",placeholder:"Password",passwordVisibleIcon:Xe("eye-off.svg"),passwordHiddenIcon:Xe("eye.svg")},{name:"notes",label:"Notes",etype:"textarea",dtype:"string",placeholder:"Anything worth remembering"},{name:"expiry",label:"Expiry date",dtype:"date"},{name:"line",label:"Product line",dtype:"list",placeholder:"Pick one",mdata:{options:[{label:"Juice",value:"juice"},{label:"Water",value:"water"},{label:"Dairy",value:"dairy"}]}},{name:"supplier",label:"Supplier",etype:"autocomplete",dtype:"string",placeholder:"Start typing",mdata:{items:[{value:"Acme Drinks"},{value:"Alpine Water"}]}},{name:"tags",label:"Tags",etype:"pills",dtype:"string",mdata:{withColor:!0}},{name:"colour",label:"Label colour",etype:"color",dtype:"string",mdata:{colorPalette:["#e05252","#e0a052","#52e06c","#52bae0","#a052e0"]}}],l=E({email:"",password:"",notes:"",expiry:"",line:void 0,supplier:"",tags:[],colour:""});return(c,r)=>(f(),w(B,null,[p(a(z),{modelValue:l.value,"onUpdate:modelValue":r[0]||(r[0]=m=>l.value=m),elements:d},null,8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[S(j(l.value),1)]),_:1})],64))}}),ga=`<template>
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
`,ba={},_a={class:"layout"},ka={class:"layout__columns"},wa={class:"layout__column"},Va={class:"layout__column"};function Da(n,d){return f(),w("div",_a,[D("div",ka,[D("div",wa,[J(n.$slots,"left",{},void 0,!0)]),D("div",Va,[J(n.$slots,"right",{},void 0,!0)])]),J(n.$slots,"full",{},void 0,!0)])}const oe=Ee(ba,[["render",Da],["__scopeId","data-v-1dafb6da"]]),xa=T({__name:"Layout",setup(n){const d=[{name:"name",label:"Product name",dtype:"string",placeholder:"German Juice",slot:"left"},{name:"sku",label:"SKU",dtype:"string",placeholder:"JC-1221",slot:"right"},{name:"notes",label:"Notes",etype:"textarea",dtype:"string",placeholder:"Spans both columns",slot:"full"}],l=E({name:"",sku:"",notes:""});return(c,r)=>(f(),w(B,null,[p(a(z),{modelValue:l.value,"onUpdate:modelValue":r[0]||(r[0]=m=>l.value=m),elements:d,layout:oe},null,8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[S(j(l.value),1)]),_:1})],64))}}),Sa={class:"demo-output"},Fa=T({__name:"CustomElement",setup(n){const d=T({props:{modelValue:{type:Number,default:0}},emits:["update:modelValue"],setup(r,{emit:m}){return()=>We("div",{style:"display:flex;gap:4px;cursor:pointer"},[1,2,3,4,5].map(i=>We("span",{style:`font-size:1.5rem;color:${i<=r.modelValue?"#f5a623":"#ccc"}`,onClick:()=>m("update:modelValue",i)},"★")))}}),l=E({productName:"",rating:0}),c=[{name:"productName",label:"Product name",dtype:"string"},{name:"rating",label:"Rating",etype:"custom",component:d}];return(r,m)=>(f(),w("div",null,[p(a(z),{modelValue:l.value,"onUpdate:modelValue":m[0]||(m[0]=i=>l.value=i),elements:c},null,8,["modelValue"]),D("pre",Sa,j(l.value),1)]))}}),Ca=`<template>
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
`,Ea=`<template>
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
`,$a=T({__name:"CustomSlot",setup(n){const d=[{name:"name",label:"Product name",dtype:"string",placeholder:"German Juice",slot:"left"},{name:"sku",label:"SKU",dtype:"string",placeholder:"JC-1221",slot:"right"}],l=E({name:"",sku:""});return(c,r)=>(f(),w(B,null,[p(a(z),{modelValue:l.value,"onUpdate:modelValue":r[0]||(r[0]=m=>l.value=m),elements:d,layout:oe},{right:h(()=>[p(a(ae),{label:"Custom field"},{default:h(()=>r[1]||(r[1]=[D("div",{class:"custom-slot-demo"},[S(" Injected via "),D("code",null,"#right"),S(" slot — renders after the SKU field, inside the same "),D("code",null,"el-form"),S(". ")],-1)])),_:1,__:[1]})]),_:1},8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[S(j(l.value),1)]),_:1})],64))}}),Pa=Ee($a,[["__scopeId","data-v-7c9f70a3"]]),Ia=`<template>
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
`,ja={class:"placement-demo"},Ta=T({__name:"SlotPlacement",setup(n){const d=[{name:"name",label:"Product name",dtype:"string",slot:"left"},{name:"sku",label:"SKU",dtype:"string",slot:"right"}],l=E({name:"",sku:""}),c=E({name:"",sku:""}),r=E({name:"",sku:""});return(m,i)=>(f(),w("div",ja,[i[6]||(i[6]=D("p",{class:"placement-demo__label"},[D("code",null,"#right-before"),S(" — injected "),D("strong",null,"before"),S(" the SKU field ")],-1)),p(a(z),{modelValue:l.value,"onUpdate:modelValue":i[0]||(i[0]=V=>l.value=V),elements:d,layout:oe},{"right-before":h(()=>[p(a(ae),{label:"Header note"},{default:h(()=>i[3]||(i[3]=[D("div",{class:"placement-demo__box"},"Prepended via #right-before",-1)])),_:1,__:[3]})]),_:1},8,["modelValue"]),i[7]||(i[7]=D("p",{class:"placement-demo__label"},[D("code",null,"#right"),S(" — injected "),D("strong",null,"after"),S(" by default ")],-1)),p(a(z),{modelValue:c.value,"onUpdate:modelValue":i[1]||(i[1]=V=>c.value=V),elements:d,layout:oe},{right:h(()=>[p(a(ae),{label:"Footer note"},{default:h(()=>i[4]||(i[4]=[D("div",{class:"placement-demo__box"},"Appended via #right (default)",-1)])),_:1,__:[4]})]),_:1},8,["modelValue"]),i[8]||(i[8]=D("p",{class:"placement-demo__label"},[D("code",null,"#right"),S(" with "),D("code",null,"render-slot-first"),S(" — unsuffixed slot goes "),D("strong",null,"before")],-1)),p(a(z),{modelValue:r.value,"onUpdate:modelValue":i[2]||(i[2]=V=>r.value=V),elements:d,layout:oe,"render-slot-first":""},{right:h(()=>[p(a(ae),{label:"Header note"},{default:h(()=>i[5]||(i[5]=[D("div",{class:"placement-demo__box"}," Prepended via #right + render-slot-first ",-1)])),_:1,__:[5]})]),_:1},8,["modelValue"])]))}}),Ma=Ee(Ta,[["__scopeId","data-v-bc7aa6ef"]]),Ra=`<template>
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
`,Ba={class:"doc-row"},Aa=T({__name:"Upload",setup(n){const d=[{name:"coverImage",label:"Cover image",etype:"upload",mdata:{drag:!0,validation:{maxFileSize:3e3,ext:"jpg,png,jpeg",mimeType:["image/jpeg","image/png"]}}}],l=E(),c=E({coverImage:[]});return(r,m)=>(f(),w(B,null,[p(a(z),{ref_key:"form",ref:l,modelValue:c.value,"onUpdate:modelValue":m[0]||(m[0]=i=>c.value=i),elements:d},null,8,["modelValue"]),D("div",Ba,[p(a(Q),{disabled:!c.value.coverImage.length,onClick:m[1]||(m[1]=i=>l.value?.clearElementFiles())},{default:h(()=>m[2]||(m[2]=[S(" clearElementFiles() ",-1)])),_:1,__:[2]},8,["disabled"])]),p(X,{label:"coverImage"},{default:h(()=>[S(j(c.value.coverImage.map(i=>i.name).join(", ")||"empty"),1)]),_:1})],64))}}),La=`<template>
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
`,Ua=T({__name:"NestedFields",setup(n){const d=[{name:"contact.email",label:"Contact email",dtype:"string",placeholder:"orders@example.com"},{name:"variations.0.selected",label:"Size",dtype:"list",placeholder:"Pick a size",mdata:{valueKey:"name",options:[{label:"Large",value:{name:"Large"}},{label:"Extra Large",value:{name:"Extra Large"}}]}},{name:"variations.1.selected",label:"Flavour",dtype:"list",placeholder:"Pick a flavour",mdata:{valueKey:"name",options:[{label:"Chocolate",value:{name:"Chocolate"}},{label:"Vanilla",value:{name:"Vanilla"}}]}}],l=E({contact:{email:""},variations:[{selected:void 0},{selected:void 0}]});return(c,r)=>(f(),w(B,null,[p(a(z),{modelValue:l.value,"onUpdate:modelValue":r[0]||(r[0]=m=>l.value=m),elements:d},null,8,["modelValue"]),p(X,{label:"v-model"},{default:h(()=>[S(j(l.value),1)]),_:1})],64))}}),Oa=`<template>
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
`,Dn=T({__name:"FormBuilderView",setup(n){const l=[{name:"InputTypes.vue",code:ga},{name:"assets.ts",code:Ot}],c=[{name:"Layout.vue",code:Ea},{name:"TwoColumnLayout.vue",code:Fe}],r=[{name:"CustomSlot.vue",code:Ia},{name:"TwoColumnLayout.vue",code:Fe}],m=[{name:"SlotPlacement.vue",code:Ra},{name:"TwoColumnLayout.vue",code:Fe}];return(i,V)=>(f(),R(yt,{title:"FormBuilder",eyebrow:"Form",imports:"FormBuilder",lead:"A whole el-form rendered from an array of element descriptions. Each element names a key in the model, picks an input through etype or dtype, and passes anything else straight to that input through mdata.",tags:["declarative elements","nested model paths","layout slots"],api:a(gt).FormBuilder},{default:h(()=>[p(q,{title:"Basic usage",code:a(pa),description:"Three elements, no etype: dtype alone decides the input, so string renders an el-input, number an el-input that writes back a number, and boolean an el-checkbox. The model is a plain object keyed by element name.",tips:["Type into Stock level and watch the readout: the value is stored as a number, not a string.","The form owns no state of its own - everything flows through v-model."]},{default:h(()=>[p(ca)]),_:1},8,["code"]),p(q,{title:"Validation",code:a(va),description:"rules are Element Plus rules keyed by element name. Both validity models are bound here: is-valid covers every ruled field at once, while validity is the per-field map behind it. Save is gated on is-valid alone.",tips:["is-valid counts every field carrying a rule, not just the ones that have validated, so filling the product name alone leaves it false while SKU and stock level are empty.","Validate everything calls the exposed triggerValidation(), which fills the map in one go; that is what an edit form should do on open.","Save calls submit(), which re-validates and only then emits submit."]},{default:h(()=>[p(ya)]),_:1},8,["code"]),p(q,{title:"Input types",files:l,description:"One form holding most of the library's inputs: email and password el-inputs with an icon pair for the visibility toggle, a textarea, the internal DatePicker and SelectList, AutoCompleteInput, PillsInput and ColorPicker. Everything specific to an input - options, items, colorPalette - travels in mdata.",tips:["DatePicker and SelectList are not public exports; a form element is how you reach them.","The password field toggles between its two icons as the text is revealed.","The tags field writes an array of pill objects into the model, not a string."]},{default:h(()=>[p(ha)]),_:1}),p(q,{title:"Layout slots",files:c,description:"With a layout component, each element is rendered into the layout slot named by its own slot property, so the form can be arranged freely instead of stacking. This layout puts two fields side by side and lets the third span the full width.",tips:["Rules do not bind inside a layout: the form item there carries no prop, so inline messages never appear. Keep validated fields out of layout slots, or validate them yourself."]},{default:h(()=>[p(xa)]),_:1}),p(q,{title:"Custom slot content in a layout",files:r,description:"Pass a named slot directly to FormBuilder and its content is forwarded into the matching slot of the layout component, rendered after any elements assigned to that slot. Use this to inject custom el-form-item content — a map picker, a file uploader, any arbitrary component — at a specific position within the layout, all inside the same el-form context.",tips:["The slot name you pass must match a slot name in the layout component.","Custom content renders after any FormBuilder-managed elements in that slot, so put a custom-only slot name on the layout if you need it first.","Because the custom el-form-item sits inside the same el-form, it participates in the same form model and can carry its own validation rules."]},{default:h(()=>[p(Pa)]),_:1}),p(q,{title:"Slot placement: -before, -after, render-slot-first",files:m,description:"A slot named #right-before injects before the generated fields in that column; #right or #right-after injects after (the default). The render-slot-first prop flips the default for all unsuffixed slots, so #right goes before without renaming it.",tips:["Use -before when your custom content is a heading or instruction that should appear above the inputs.","Use -after (or no suffix) for footers, totals, or actions that follow the inputs.","render-slot-first lets you change the default for all slots at once instead of suffixing each one.","Explicit suffixes always override render-slot-first."]},{default:h(()=>[p(Ma)]),_:1}),p(q,{title:"Custom element",code:a(Ca),description:"Set etype: 'custom' and pass any v-model-compatible Vue component via the component field. FormBuilder wires modelValue and update:modelValue automatically, so the custom component participates in form data like any built-in input.",tips:["The component must accept modelValue and emit update:modelValue.","label, width, slot, and rules all work the same as for built-in elements.","Pass extra props to the component through mdata as usual."]},{default:h(()=>[p(Fa)]),_:1},8,["code"]),p(q,{title:"Upload elements",code:a(La),description:"An upload element renders FileUpload, and its mdata.validation is turned into both a validator and the accept attribute, so one declaration covers the browse filter and the rejection. The form also exposes clearElementFiles() to reset every upload element at once.",tips:["FileUpload has a single root, so anything in mdata it does not declare as a prop lands on that root as an attribute.","The prompt text is set by FormBuilder itself for upload elements."]},{default:h(()=>[p(Aa)]),_:1},8,["code"]),p(q,{title:"Nested model paths",code:a(Oa),description:"A dotted element name addresses a path rather than a key, including array indices, so a form can write straight into the shape the API expects without a flattening step.",tips:["Pick a size and a flavour, then read the model: the values land inside variations[0] and variations[1].","Missing intermediate objects are created on write."]},{default:h(()=>[p(Ua)]),_:1},8,["code"]),p(vt,{api:a(ht),title:"FormElement",anchor:"form-element",note:"The shape of one entry in the elements array."},null,8,["api"])]),_:1},8,["api"]))}});export{Dn as default};
