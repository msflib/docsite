import{b as P,_ as B}from"./DemoBlock.vue_vue_type_script_setup_true_lang-DkJS2dLu.js";import{_ as E,c as M}from"./ListSkeleton.vue_vue_type_style_index_0_scoped_705ed619_lang-C__oOCMO.js";import{d as v,k as T,e as f,o as u,b as c,y as w,f as $,c as h,u as t,B as _,E as U,t as p,l as F,z as I,w as a,a as s,L as m,R as G,g as k,F as S}from"./index-CAAFN_ju.js";import{p as J}from"./useModalReopenToken-BfS7-KrV.js";import{E as K}from"./index-yYzh2P_-.js";import{E as g}from"./index-TG5TtA5p.js";import{_ as q}from"./EventLog.vue_vue_type_script_setup_true_lang-KSqfV3MQ.js";import{_ as O}from"./DocReadout.vue_vue_type_script_setup_true_lang-2PgrMdJY.js";import{b as X,al as V,am as R,Y as z,an as L,_ as H,u as Y,w as j,E as Q}from"./index-BywFQVGk.js";import"./vnode-CAcrVJd_.js";import"./index-wDKB6cJm.js";import"./aria-CJUiGiAi.js";import"./use-form-common-props-DhiHvv9U.js";import"./refs-Dh12Z8b8.js";import"./index-BSRG_f2K.js";import"./scroll-B9VNUVGx.js";const b={primary:"icon-primary",success:"icon-success",warning:"icon-warning",error:"icon-error",info:"icon-info"},N={[b.primary]:V,[b.success]:L,[b.warning]:z,[b.error]:R,[b.info]:V},W=X({title:{type:String,default:""},subTitle:{type:String,default:""},icon:{type:String,values:["primary","success","warning","info","error"],default:"info"}}),Z=v({name:"ElResult"}),ee=v({...Z,props:W,setup(d){const i=d,l=Y("result"),r=T(()=>{const n=i.icon,e=n&&b[n]?b[n]:"icon-info",o=N[e]||N["icon-info"];return{class:e,component:o}});return(n,e)=>(u(),f("div",{class:_(t(l).b())},[c("div",{class:_(t(l).e("icon"))},[$(n.$slots,"icon",{},()=>[t(r).component?(u(),h(U(t(r).component),{key:0,class:_(t(r).class)},null,8,["class"])):w("v-if",!0)])],2),n.title||n.$slots.title?(u(),f("div",{key:0,class:_(t(l).e("title"))},[$(n.$slots,"title",{},()=>[c("p",null,p(n.title),1)])],2)):w("v-if",!0),n.subTitle||n.$slots["sub-title"]?(u(),f("div",{key:1,class:_(t(l).e("subtitle"))},[$(n.$slots,"sub-title",{},()=>[c("p",null,p(n.subTitle),1)])],2)):w("v-if",!0),n.$slots.extra?(u(),f("div",{key:2,class:_(t(l).e("extra"))},[$(n.$slots,"extra")],2)):w("v-if",!0)],2))}});var te=H(ee,[["__file","result.vue"]]);const ne=j(te),oe={class:"dialog-footer"},x=v({__name:"ModalDialog",props:{modelValue:{type:Boolean,default:!1},size:{type:String,default:""},title:{type:String,default:""},footer:{type:Boolean,default:!1}},emits:["update:modelValue","modalClosed"],setup(d,{emit:i}){const l=d,r=i;J(F(l,"modelValue"));const n=y=>{r("update:modelValue",y)},e=()=>{r("update:modelValue",!1),r("modalClosed")},o=()=>{r("update:modelValue",!1)};return(y,C)=>(u(),h(t(K),{"model-value":l.modelValue,title:d.title,width:d.size,"align-center":"",class:"rounded-edges","onUpdate:modelValue":n,onClose:e},I({default:a(()=>[$(y.$slots,"default")]),_:2},[d.footer?{name:"footer",fn:a(()=>[c("span",oe,[s(t(g),{onClick:e},{default:a(()=>C[0]||(C[0]=[m("Cancel",-1)])),_:1,__:[0]}),s(t(g),{type:"primary",onClick:o},{default:a(()=>C[1]||(C[1]=[m("Confirm",-1)])),_:1,__:[1]})])]),key:"0"}:void 0]),1032,["model-value","title","width"]))}}),se={class:"msf-options-modal"},ae={class:"msf-options-modal__title"},ie={class:"msf-options-modal__question"},le={class:"msf-options-modal__actions"},re=v({__name:"OptionsModal",props:{question:{type:String,default:""},questionTitle:{type:String,default:""},primaryBtnText:{type:String,default:""},primaryBtnId:{type:String,default:""},secondaryBtnText:{type:String,default:""},secondaryBtnId:{type:String,default:""}},emits:["priBtnClicked","secBtnClicked"],setup(d){return(i,l)=>(u(),f("div",se,[c("p",ae,p(d.questionTitle),1),c("p",ie,p(d.question),1),c("div",le,[s(t(g),{id:d.secondaryBtnId,size:"large",onClick:l[0]||(l[0]=r=>i.$emit("secBtnClicked"))},{default:a(()=>[m(p(d.secondaryBtnText),1)]),_:1},8,["id"]),s(t(g),{id:d.primaryBtnId,type:"primary",size:"large",onClick:l[1]||(l[1]=r=>i.$emit("priBtnClicked"))},{default:a(()=>[m(p(d.primaryBtnText),1)]),_:1},8,["id"])])]))}}),A=E(re,[["__scopeId","data-v-60a58399"]]),de=v({__name:"StatusNote",props:{variant:{},title:{default:void 0},text:{},primaryBtnText:{default:""},primaryBtnId:{default:""},secondaryBtnText:{default:""},secondaryBtnId:{default:""},link:{default:void 0},linkText:{default:void 0}},emits:["primaryBtnClicked","secondaryBtnClicked"],setup(d){const i={success:"Excellent!!",warning:"Heads up!",info:"Note",error:"Error!"},l={success:"msf-status-note__icon--success",warning:"msf-status-note__icon--warning",info:"msf-status-note__icon--info",error:"msf-status-note__icon--error"},r=d,n=T(()=>i[r.variant]),e=T(()=>l[r.variant]);return(o,y)=>(u(),f("div",{class:_(["msf-status-note",{"msf-status-note--success":o.variant==="success"}])},[s(t(ne),{class:"msf-status-note__result"},I({icon:a(()=>[s(t(Q),{class:_(["msf-status-note__icon",e.value])},{default:a(()=>[o.variant==="success"?(u(),h(t(L),{key:0})):o.variant==="warning"?(u(),h(t(z),{key:1})):o.variant==="info"?(u(),h(t(V),{key:2})):(u(),h(t(R),{key:3}))]),_:1},8,["class"])]),title:a(()=>[c("h3",null,p(o.title??n.value),1)]),"sub-title":a(()=>[c("p",null,p(o.text),1)]),_:2},[o.primaryBtnText||o.secondaryBtnText||o.link?{name:"extra",fn:a(()=>[o.primaryBtnText?(u(),h(t(g),{key:0,id:o.primaryBtnId,type:"primary",size:"large",class:"msf-status-note__action",onClick:y[0]||(y[0]=C=>o.$emit("primaryBtnClicked"))},{default:a(()=>[m(p(o.primaryBtnText),1)]),_:1},8,["id"])):w("",!0),o.secondaryBtnText?(u(),h(t(g),{key:1,id:o.secondaryBtnId,link:"",type:"primary",class:"msf-status-note__secondary",onClick:y[1]||(y[1]=C=>o.$emit("secondaryBtnClicked"))},{default:a(()=>[m(p(o.secondaryBtnText),1)]),_:1},8,["id"])):w("",!0),o.link?(u(),h(t(G),{key:2,to:o.link,class:"msf-status-note__link"},{default:a(()=>[m(p(o.linkText),1)]),_:1},8,["to"])):w("",!0)]),key:"0"}:void 0]),1024)],2))}}),D=E(de,[["__scopeId","data-v-be226292"]]),ue=v({__name:"Dialog",setup(d){const i=k(!1),l=k([]),r=()=>l.value.push("modalClosed");return(n,e)=>(u(),f(S,null,[s(t(g),{onClick:e[0]||(e[0]=o=>i.value=!0)},{default:a(()=>e[2]||(e[2]=[m("Open dialog",-1)])),_:1,__:[2]}),s(t(x),{modelValue:i.value,"onUpdate:modelValue":e[1]||(e[1]=o=>i.value=o),title:"Product details",onModalClosed:r},{default:a(()=>e[3]||(e[3]=[c("p",null,"Anything in the default slot becomes the dialog body.",-1),c("p",{class:"doc-note"},"Close it with the X, the overlay or Escape.",-1)])),_:1,__:[3]},8,["modelValue"]),s(q,{entries:l.value},null,8,["entries"])],64))}}),ce=`<template>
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
`,pe=v({__name:"DialogFooter",setup(d){const i=k(!1),l=k([]);return(r,n)=>(u(),f(S,null,[s(t(g),{onClick:n[0]||(n[0]=e=>i.value=!0)},{default:a(()=>n[3]||(n[3]=[m("Open with footer",-1)])),_:1,__:[3]}),s(t(x),{modelValue:i.value,"onUpdate:modelValue":n[1]||(n[1]=e=>i.value=e),title:"Discard changes?",size:"460px",footer:"",onModalClosed:n[2]||(n[2]=e=>l.value.push("modalClosed"))},{default:a(()=>n[4]||(n[4]=[c("p",null,"The built-in footer has a Cancel and a Confirm button.",-1)])),_:1,__:[4]},8,["modelValue"]),s(q,{entries:l.value},null,8,["entries"])],64))}}),me=`<template>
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
`,fe=v({__name:"OptionsInDialog",setup(d){const i=k(!1),l=k("nothing decided yet"),r=n=>{l.value=n,i.value=!1};return(n,e)=>(u(),f(S,null,[s(t(g),{type:"danger",plain:"",onClick:e[0]||(e[0]=o=>i.value=!0)},{default:a(()=>e[4]||(e[4]=[m("Delete product",-1)])),_:1,__:[4]}),s(t(x),{modelValue:i.value,"onUpdate:modelValue":e[3]||(e[3]=o=>i.value=o),size:"420px"},{default:a(()=>[s(t(A),{"question-title":"Delete German Juice?",question:"This cannot be undone, and its stock history goes with it.","primary-btn-text":"Delete","secondary-btn-text":"Keep it",onPriBtnClicked:e[1]||(e[1]=o=>r("deleted")),onSecBtnClicked:e[2]||(e[2]=o=>r("kept"))})]),_:1},8,["modelValue"]),s(O,{label:"decision"},{default:a(()=>[m(p(l.value),1)]),_:1})],64))}}),ve=`<template>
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
`,he=v({__name:"SuccessInDialog",setup(d){const i=k(!1),l=k("nothing chosen yet"),r=n=>{l.value=n,i.value=!1};return(n,e)=>(u(),f(S,null,[s(t(g),{type:"primary",onClick:e[0]||(e[0]=o=>i.value=!0)},{default:a(()=>e[4]||(e[4]=[m("Save product",-1)])),_:1,__:[4]}),s(t(x),{modelValue:i.value,"onUpdate:modelValue":e[3]||(e[3]=o=>i.value=o),size:"420px"},{default:a(()=>[s(t(D),{variant:"success",title:"Saved",text:"German Juice was added to the catalogue.","primary-btn-text":"Add another","secondary-btn-text":"Back to the list",onPrimaryBtnClicked:e[1]||(e[1]=o=>r("add another")),onSecondaryBtnClicked:e[2]||(e[2]=o=>r("back to list"))})]),_:1},8,["modelValue"]),s(O,{label:"chosen"},{default:a(()=>[m(p(l.value),1)]),_:1})],64))}}),ge=`<template>
  <el-button type="primary" @click="open = true">Save product</el-button>
  <ModalDialog v-model="open" size="420px">
    <StatusNote
      variant="success"
      title="Saved"
      text="German Juice was added to the catalogue."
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
import { ModalDialog, StatusNote } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const open = ref(false);
const chosen = ref('nothing chosen yet');

const choose = (what: string) => {
  chosen.value = what;
  open.value = false;
};
<\/script>
`,ye={class:"panels"},_e={class:"doc-panel"},ke={class:"doc-panel"},be={class:"doc-panel"},we={class:"doc-panel"},Ce={class:"doc-panel"},Be=v({__name:"Standalone",setup(d){return(i,l)=>(u(),f("div",ye,[c("div",_e,[s(t(A),{"question-title":"Leave this page?",question:"Unsaved changes will be lost.","primary-btn-text":"Leave","secondary-btn-text":"Stay"})]),c("div",ke,[s(t(D),{variant:"success",title:"All done",text:"The import finished with no errors.","primary-btn-text":"View products",link:"/states","link-text":"See the state components"})]),c("div",be,[s(t(D),{variant:"warning",text:"3 rows were skipped - check the log."})]),c("div",we,[s(t(D),{variant:"info",text:"This import runs nightly at 2am."})]),c("div",Ce,[s(t(D),{variant:"error",title:"Import failed",text:"Check the file and try again."})])]))}}),$e=E(Be,[["__scopeId","data-v-0ace468b"]]),De=`<template>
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
      <StatusNote
        variant="success"
        title="All done"
        text="The import finished with no errors."
        primary-btn-text="View products"
        link="/states"
        link-text="See the state components"
      />
    </div>
    <div class="doc-panel">
      <StatusNote
        variant="warning"
        text="3 rows were skipped - check the log."
      />
    </div>
    <div class="doc-panel">
      <StatusNote variant="info" text="This import runs nightly at 2am." />
    </div>
    <div class="doc-panel">
      <StatusNote
        variant="error"
        title="Import failed"
        text="Check the file and try again."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { OptionsModal, StatusNote } from '@msflib/vue';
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
`,Fe=v({__name:"ModalsView",setup(d){const i=[{title:"ModalDialog",anchor:"modal-dialog",api:M.ModalDialog},{title:"OptionsModal",anchor:"options-modal",api:M.OptionsModal},{title:"StatusNote",anchor:"success-note",api:M.StatusNote}];return(l,r)=>(u(),h(P,{title:"Modals",eyebrow:"Feedback",imports:"ModalDialog, OptionsModal, StatusNote",lead:"ModalDialog is the shell - a thin el-dialog wrapper with an optional footer. OptionsModal and StatusNote are the two panels that usually go inside it: a question with two answers, and a result with a way onward.",tags:["dialog shell","two ready-made panels"],"api-sections":i},{default:a(()=>[s(B,{title:"A dialog",code:t(ce),description:"v-model owns whether the dialog is open and the default slot is its body. modalClosed fires on every dismissal - close button, overlay, Escape - which is the hook for discarding a draft.",tips:["Dismiss it three different ways and watch the log: all three report the same event.","The dialog is centred and takes the panel radius from the library tokens."]},{default:a(()=>[s(ue)]),_:1},8,["code"]),s(B,{title:"The built-in footer",code:t(me),description:"footer adds a Cancel / Confirm pair. Cancel dismisses, which means modalClosed; Confirm only closes the dialog, so a confirm handler belongs on the model rather than on an event.",tips:["Compare the two buttons in the log: only Cancel reports modalClosed.","size is the el-dialog width, so a short confirmation does not need a full-width dialog."]},{default:a(()=>[s(pe)]),_:1},8,["code"]),s(B,{title:"A question inside a dialog",code:t(ve),description:"OptionsModal is only the question and its two buttons, so it has no opinion about being in a dialog. Putting it in one gives the usual destructive-action flow: the handlers decide and close.",tips:["The primary button sits on the right and carries the emphasis, so the safer choice reads first.","Both buttons take an id, which is what a test or an analytics hook attaches to."]},{default:a(()=>[s(fe)]),_:1},8,["code"]),s(B,{title:"A result inside a dialog",code:t(ge),description:"StatusNote is the other half of that flow: an el-result with a filled primary action and an optional link-style secondary one, for 'saved - what next?'.",tips:["Leaving secondary-btn-text out renders a single action.","The link / link-text props render a RouterLink, so any app with vue-router installed can use them - Nuxt included, since it provides vue-router itself."]},{default:a(()=>[s(he)]),_:1},8,["code"]),s(B,{title:"Both panels without a dialog",code:t(De),description:"Neither panel is tied to a dialog: dropped straight onto a page they work as an inline confirmation or an empty-ish result panel. StatusNote's four variants (success, warning, info, error) each carry their own icon, color and default title - the warning and info panels below omit title entirely to show that default.",tips:["Nothing here is positioned or overlaid - the surrounding container decides the width."]},{default:a(()=>[s($e)]),_:1},8,["code"])]),_:1}))}});export{Fe as default};
