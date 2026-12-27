import{b as L,_ as C}from"./DemoBlock.vue_vue_type_script_setup_true_lang-DKZ-V1-x.js";import{_ as T,c as x}from"./ListSkeleton.vue_vue_type_style_index_0_scoped_705ed619_lang-CgDDVYJJ.js";import{d as v,k as A,e as f,o as d,b as u,y as b,f as w,c as h,u as o,B as _,E as P,t as p,l as U,z as I,w as l,a as s,L as m,R as F,g as y,F as $}from"./index-C6tz_eGQ.js";import{p as G}from"./useModalReopenToken-BBo6P-LZ.js";import{E as J}from"./index-C5TB-fi6.js";import{E as g}from"./index-DznwaGMh.js";import{_ as N}from"./EventLog.vue_vue_type_script_setup_true_lang-DLOKiORL.js";import{_ as q}from"./DocReadout.vue_vue_type_script_setup_true_lang-DgiHujYf.js";import{b as K,al as V,am as O,Y as X,an as R,_ as Y,u as j,w as H,E as Q}from"./index-CmO2222X.js";import"./vnode-25dFhGo1.js";import"./index-DWpwQIJR.js";import"./aria-CJUiGiAi.js";import"./use-form-common-props-B7U7rU1_.js";import"./refs-ZL2AOQjq.js";import"./index-p4sTlrPr.js";import"./scroll-Dc6YvObv.js";const k={primary:"icon-primary",success:"icon-success",warning:"icon-warning",error:"icon-error",info:"icon-info"},E={[k.primary]:V,[k.success]:R,[k.warning]:X,[k.error]:O,[k.info]:V},W=K({title:{type:String,default:""},subTitle:{type:String,default:""},icon:{type:String,values:["primary","success","warning","info","error"],default:"info"}}),Z=v({name:"ElResult"}),ee=v({...Z,props:W,setup(r){const e=r,a=j("result"),i=A(()=>{const n=e.icon,t=n&&k[n]?k[n]:"icon-info",c=E[t]||E["icon-info"];return{class:t,component:c}});return(n,t)=>(d(),f("div",{class:_(o(a).b())},[u("div",{class:_(o(a).e("icon"))},[w(n.$slots,"icon",{},()=>[o(i).component?(d(),h(P(o(i).component),{key:0,class:_(o(i).class)},null,8,["class"])):b("v-if",!0)])],2),n.title||n.$slots.title?(d(),f("div",{key:0,class:_(o(a).e("title"))},[w(n.$slots,"title",{},()=>[u("p",null,p(n.title),1)])],2)):b("v-if",!0),n.subTitle||n.$slots["sub-title"]?(d(),f("div",{key:1,class:_(o(a).e("subtitle"))},[w(n.$slots,"sub-title",{},()=>[u("p",null,p(n.subTitle),1)])],2)):b("v-if",!0),n.$slots.extra?(d(),f("div",{key:2,class:_(o(a).e("extra"))},[w(n.$slots,"extra")],2)):b("v-if",!0)],2))}});var te=Y(ee,[["__file","result.vue"]]);const oe=H(te),ne={class:"dialog-footer"},D=v({__name:"ModalDialog",props:{modelValue:{type:Boolean,default:!1},size:{type:String,default:""},title:{type:String,default:""},footer:{type:Boolean,default:!1}},emits:["update:modelValue","modalClosed"],setup(r,{emit:e}){const a=r,i=e;G(U(a,"modelValue"));const n=S=>{i("update:modelValue",S)},t=()=>{i("update:modelValue",!1),i("modalClosed")},c=()=>{i("update:modelValue",!1)};return(S,B)=>(d(),h(o(J),{"model-value":a.modelValue,title:r.title,width:r.size,"align-center":"",class:"rounded-edges","onUpdate:modelValue":n,onClose:t},I({default:l(()=>[w(S.$slots,"default")]),_:2},[r.footer?{name:"footer",fn:l(()=>[u("span",ne,[s(o(g),{onClick:t},{default:l(()=>B[0]||(B[0]=[m("Cancel",-1)])),_:1,__:[0]}),s(o(g),{type:"primary",onClick:c},{default:l(()=>B[1]||(B[1]=[m("Confirm",-1)])),_:1,__:[1]})])]),key:"0"}:void 0]),1032,["model-value","title","width"]))}}),se={class:"msf-options-modal"},ae={class:"msf-options-modal__title"},le={class:"msf-options-modal__question"},ie={class:"msf-options-modal__actions"},re=v({__name:"OptionsModal",props:{question:{type:String,default:""},questionTitle:{type:String,default:""},primaryBtnText:{type:String,default:""},primaryBtnId:{type:String,default:""},secondaryBtnText:{type:String,default:""},secondaryBtnId:{type:String,default:""}},emits:["priBtnClicked","secBtnClicked"],setup(r){return(e,a)=>(d(),f("div",se,[u("p",ae,p(r.questionTitle),1),u("p",le,p(r.question),1),u("div",ie,[s(o(g),{id:r.secondaryBtnId,size:"large",onClick:a[0]||(a[0]=i=>e.$emit("secBtnClicked"))},{default:l(()=>[m(p(r.secondaryBtnText),1)]),_:1},8,["id"]),s(o(g),{id:r.primaryBtnId,type:"primary",size:"large",onClick:a[1]||(a[1]=i=>e.$emit("priBtnClicked"))},{default:l(()=>[m(p(r.primaryBtnText),1)]),_:1},8,["id"])])]))}}),z=T(re,[["__scopeId","data-v-60a58399"]]),de={class:"msf-success-note"},ce=v({__name:"SuccessNote",props:{variant:{default:"success"},successTitle:{default:"Excellent!!"},successText:{},primaryBtnText:{default:""},primaryBtnId:{default:""},secondaryBtnText:{default:""},secondaryBtnId:{default:""},link:{default:void 0},linkText:{default:void 0}},emits:["primaryBtnClicked","secondaryBtnClicked"],setup(r){return(e,a)=>(d(),f("div",de,[s(o(oe),{class:"msf-success-note__result"},I({icon:l(()=>[s(o(Q),{class:_(["msf-success-note__icon",{"msf-success-note__icon--error":e.variant==="error"}])},{default:l(()=>[e.variant==="error"?(d(),h(o(O),{key:0})):(d(),h(o(R),{key:1}))]),_:1},8,["class"])]),title:l(()=>[u("h3",null,p(e.successTitle),1)]),"sub-title":l(()=>[u("p",null,p(e.successText),1)]),_:2},[e.primaryBtnText||e.secondaryBtnText||e.link?{name:"extra",fn:l(()=>[e.primaryBtnText?(d(),h(o(g),{key:0,id:e.primaryBtnId,type:"primary",size:"large",class:"msf-success-note__action",onClick:a[0]||(a[0]=i=>e.$emit("primaryBtnClicked"))},{default:l(()=>[m(p(e.primaryBtnText),1)]),_:1},8,["id"])):b("",!0),e.secondaryBtnText?(d(),h(o(g),{key:1,id:e.secondaryBtnId,link:"",type:"primary",class:"msf-success-note__secondary",onClick:a[1]||(a[1]=i=>e.$emit("secondaryBtnClicked"))},{default:l(()=>[m(p(e.secondaryBtnText),1)]),_:1},8,["id"])):b("",!0),e.link?(d(),h(o(F),{key:2,to:e.link,class:"msf-success-note__link"},{default:l(()=>[m(p(e.linkText),1)]),_:1},8,["to"])):b("",!0)]),key:"0"}:void 0]),1024)]))}}),M=T(ce,[["__scopeId","data-v-154347e4"]]),ue=v({__name:"Dialog",setup(r){const e=y(!1),a=y([]),i=()=>a.value.push("modalClosed");return(n,t)=>(d(),f($,null,[s(o(g),{onClick:t[0]||(t[0]=c=>e.value=!0)},{default:l(()=>t[2]||(t[2]=[m("Open dialog",-1)])),_:1,__:[2]}),s(o(D),{modelValue:e.value,"onUpdate:modelValue":t[1]||(t[1]=c=>e.value=c),title:"Product details",onModalClosed:i},{default:l(()=>t[3]||(t[3]=[u("p",null,"Anything in the default slot becomes the dialog body.",-1),u("p",{class:"doc-note"},"Close it with the X, the overlay or Escape.",-1)])),_:1,__:[3]},8,["modelValue"]),s(N,{entries:a.value},null,8,["entries"])],64))}}),pe=`<template>
  <el-button @click="open = true">Open dialog</el-button>
  <ModalDialog v-model="open" title="Product details" @modal-closed="onClosed">
    <p>Anything in the default slot becomes the dialog body.</p>
    <p class="doc-note">Close it with the X, the overlay or Escape.</p>
  </ModalDialog>
  <EventLog :entries="log" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElButton } from 'element-plus';
import { ModalDialog } from '@msflib/vue';
import EventLog from '../../components/EventLog.vue';

const open = ref(false);
const log = ref<string[]>([]);

const onClosed = () => log.value.push('modalClosed');
<\/script>
`,me=v({__name:"DialogFooter",setup(r){const e=y(!1),a=y([]);return(i,n)=>(d(),f($,null,[s(o(g),{onClick:n[0]||(n[0]=t=>e.value=!0)},{default:l(()=>n[3]||(n[3]=[m("Open with footer",-1)])),_:1,__:[3]}),s(o(D),{modelValue:e.value,"onUpdate:modelValue":n[1]||(n[1]=t=>e.value=t),title:"Discard changes?",size:"460px",footer:"",onModalClosed:n[2]||(n[2]=t=>a.value.push("modalClosed"))},{default:l(()=>n[4]||(n[4]=[u("p",null,"The built-in footer has a Cancel and a Confirm button.",-1)])),_:1,__:[4]},8,["modelValue"]),s(N,{entries:a.value},null,8,["entries"])],64))}}),fe=`<template>
  <el-button @click="open = true">Open with footer</el-button>
  <ModalDialog
    v-model="open"
    title="Discard changes?"
    size="460px"
    footer
    @modal-closed="log.push('modalClosed')"
  >
    <p>The built-in footer has a Cancel and a Confirm button.</p>
  </ModalDialog>
  <EventLog :entries="log" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElButton } from 'element-plus';
import { ModalDialog } from '@msflib/vue';
import EventLog from '../../components/EventLog.vue';

const open = ref(false);
const log = ref<string[]>([]);
<\/script>
`,ve=v({__name:"OptionsInDialog",setup(r){const e=y(!1),a=y("nothing decided yet"),i=n=>{a.value=n,e.value=!1};return(n,t)=>(d(),f($,null,[s(o(g),{type:"danger",plain:"",onClick:t[0]||(t[0]=c=>e.value=!0)},{default:l(()=>t[4]||(t[4]=[m("Delete product",-1)])),_:1,__:[4]}),s(o(D),{modelValue:e.value,"onUpdate:modelValue":t[3]||(t[3]=c=>e.value=c),size:"420px"},{default:l(()=>[s(o(z),{"question-title":"Delete German Juice?",question:"This cannot be undone, and its stock history goes with it.","primary-btn-text":"Delete","secondary-btn-text":"Keep it",onPriBtnClicked:t[1]||(t[1]=c=>i("deleted")),onSecBtnClicked:t[2]||(t[2]=c=>i("kept"))})]),_:1},8,["modelValue"]),s(q,{label:"decision"},{default:l(()=>[m(p(a.value),1)]),_:1})],64))}}),ge=`<template>
  <el-button type="danger" plain @click="open = true">Delete product</el-button>
  <ModalDialog v-model="open" size="420px">
    <OptionsModal
      question-title="Delete German Juice?"
      question="This cannot be undone, and its stock history goes with it."
      primary-btn-text="Delete"
      secondary-btn-text="Keep it"
      @pri-btn-clicked="decide('deleted')"
      @sec-btn-clicked="decide('kept')"
    />
  </ModalDialog>
  <DocReadout label="decision">{{ decision }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElButton } from 'element-plus';
import { ModalDialog, OptionsModal } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const open = ref(false);
const decision = ref('nothing decided yet');

const decide = (outcome: string) => {
  decision.value = outcome;
  open.value = false;
};
<\/script>
`,he=v({__name:"SuccessInDialog",setup(r){const e=y(!1),a=y("nothing chosen yet"),i=n=>{a.value=n,e.value=!1};return(n,t)=>(d(),f($,null,[s(o(g),{type:"primary",onClick:t[0]||(t[0]=c=>e.value=!0)},{default:l(()=>t[4]||(t[4]=[m("Save product",-1)])),_:1,__:[4]}),s(o(D),{modelValue:e.value,"onUpdate:modelValue":t[3]||(t[3]=c=>e.value=c),size:"420px"},{default:l(()=>[s(o(M),{"success-title":"Saved","success-text":"German Juice was added to the catalogue.","primary-btn-text":"Add another","secondary-btn-text":"Back to the list",onPrimaryBtnClicked:t[1]||(t[1]=c=>i("add another")),onSecondaryBtnClicked:t[2]||(t[2]=c=>i("back to list"))})]),_:1},8,["modelValue"]),s(q,{label:"chosen"},{default:l(()=>[m(p(a.value),1)]),_:1})],64))}}),ye=`<template>
  <el-button type="primary" @click="open = true">Save product</el-button>
  <ModalDialog v-model="open" size="420px">
    <SuccessNote
      success-title="Saved"
      success-text="German Juice was added to the catalogue."
      primary-btn-text="Add another"
      secondary-btn-text="Back to the list"
      @primary-btn-clicked="choose('add another')"
      @secondary-btn-clicked="choose('back to list')"
    />
  </ModalDialog>
  <DocReadout label="chosen">{{ chosen }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElButton } from 'element-plus';
import { ModalDialog, SuccessNote } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const open = ref(false);
const chosen = ref('nothing chosen yet');

const choose = (what: string) => {
  chosen.value = what;
  open.value = false;
};
<\/script>
`,_e={class:"panels"},ke={class:"doc-panel"},be={class:"doc-panel"},Ce={class:"doc-panel"},we=v({__name:"Standalone",setup(r){return(e,a)=>(d(),f("div",_e,[u("div",ke,[s(o(z),{"question-title":"Leave this page?",question:"Unsaved changes will be lost.","primary-btn-text":"Leave","secondary-btn-text":"Stay"})]),u("div",be,[s(o(M),{"success-title":"All done","success-text":"The import finished with no errors.","primary-btn-text":"View products",link:"/states","link-text":"See the state components"})]),u("div",Ce,[s(o(M),{variant:"error","success-title":"Import failed","success-text":"Check the file and try again."})])]))}}),Be=T(we,[["__scopeId","data-v-976e3026"]]),$e=`<template>
  <div class="panels">
    <div class="doc-panel">
      <OptionsModal
        question-title="Leave this page?"
        question="Unsaved changes will be lost."
        primary-btn-text="Leave"
        secondary-btn-text="Stay"
      />
    </div>
    <div class="doc-panel">
      <SuccessNote
        success-title="All done"
        success-text="The import finished with no errors."
        primary-btn-text="View products"
        link="/states"
        link-text="See the state components"
      />
    </div>
    <div class="doc-panel">
      <SuccessNote
        variant="error"
        success-title="Import failed"
        success-text="Check the file and try again."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { OptionsModal, SuccessNote } from '@msflib/vue';
<\/script>

<style scoped>
.panels {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}

.doc-panel {
  border: 1px solid var(--doc-border);
}
</style>
`,Ue=v({__name:"ModalsView",setup(r){const e=[{title:"ModalDialog",anchor:"modal-dialog",api:x.ModalDialog},{title:"OptionsModal",anchor:"options-modal",api:x.OptionsModal},{title:"SuccessNote",anchor:"success-note",api:x.SuccessNote}];return(a,i)=>(d(),h(L,{title:"Modals",eyebrow:"Feedback",imports:"ModalDialog, OptionsModal, SuccessNote",lead:"ModalDialog is the shell - a thin el-dialog wrapper with an optional footer. OptionsModal and SuccessNote are the two panels that usually go inside it: a question with two answers, and a result with a way onward.",tags:["dialog shell","two ready-made panels"],"api-sections":e},{default:l(()=>[s(C,{title:"A dialog",code:o(pe),description:"v-model owns whether the dialog is open and the default slot is its body. modalClosed fires on every dismissal - close button, overlay, Escape - which is the hook for discarding a draft.",tips:["Dismiss it three different ways and watch the log: all three report the same event.","The dialog is centred and takes the panel radius from the library tokens."]},{default:l(()=>[s(ue)]),_:1},8,["code"]),s(C,{title:"The built-in footer",code:o(fe),description:"footer adds a Cancel / Confirm pair. Cancel dismisses, which means modalClosed; Confirm only closes the dialog, so a confirm handler belongs on the model rather than on an event.",tips:["Compare the two buttons in the log: only Cancel reports modalClosed.","size is the el-dialog width, so a short confirmation does not need a full-width dialog."]},{default:l(()=>[s(me)]),_:1},8,["code"]),s(C,{title:"A question inside a dialog",code:o(ge),description:"OptionsModal is only the question and its two buttons, so it has no opinion about being in a dialog. Putting it in one gives the usual destructive-action flow: the handlers decide and close.",tips:["The primary button sits on the right and carries the emphasis, so the safer choice reads first.","Both buttons take an id, which is what a test or an analytics hook attaches to."]},{default:l(()=>[s(ve)]),_:1},8,["code"]),s(C,{title:"A result inside a dialog",code:o(ye),description:"SuccessNote is the other half of that flow: an el-result with a filled primary action and an optional link-style secondary one, for 'saved - what next?'.",tips:["Leaving secondary-btn-text out renders a single action.","The link / link-text props render a RouterLink, so any app with vue-router installed can use them - Nuxt included, since it provides vue-router itself."]},{default:l(()=>[s(he)]),_:1},8,["code"]),s(C,{title:"Both panels without a dialog",code:o($e),description:"Neither panel is tied to a dialog: dropped straight onto a page they work as an inline confirmation or an empty-ish result panel.",tips:["Nothing here is positioned or overlaid - the surrounding container decides the width."]},{default:l(()=>[s(Be)]),_:1},8,["code"])]),_:1}))}});export{Ue as default};
