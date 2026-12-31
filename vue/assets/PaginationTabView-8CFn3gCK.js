import{b as w,_ as h}from"./DemoBlock.vue_vue_type_script_setup_true_lang-BRl7nFZF.js";import{c as S}from"./DataSection.vue_vue_type_style_index_0_scoped_d25f338e_lang-BDK9NACH.js";import{d as c,f as r,e as z,o as m,a,u as s,w as i,g as b,t as u,F as v,c as T}from"./index-DZE56T1j.js";import{P as _}from"./PaginationTab-C1DXIR2M.js";import{_ as P}from"./DocReadout.vue_vue_type_script_setup_true_lang-WWd64tlI.js";import{_ as C}from"./EventLog.vue_vue_type_script_setup_true_lang-BnN-fMVE.js";import"./useModalReopenToken-DJCVztMI.js";import"./index-BZOMQf2w.js";import"./index-C4K2F4ww.js";import"./use-form-common-props-ChGAnFiY.js";import"./index-fAD15zn4.js";import"./typescript-DPr4GmTq.js";import"./aria-CJUiGiAi.js";import"./index-U2jHoc25.js";import"./_arrayPush-C_xSenII.js";import"./index-DTrdLMGg.js";import"./index-J4tf3Ki8.js";import"./strings-DheHhbib.js";import"./index-evxEIRr8.js";import"./isEqual-Dk14ix4v.js";import"./scroll-Dmux5QVk.js";import"./index-COlgsOQQ.js";import"./vnode-hCBJFgsX.js";const $=c({__name:"Basic",setup(d){const e=r(1),t=r(10);return(p,n)=>(m(),z(v,null,[a(s(_),{"current-page":e.value,"onUpdate:currentPage":n[0]||(n[0]=o=>e.value=o),"page-size":t.value,"onUpdate:pageSize":n[1]||(n[1]=o=>t.value=o),total:132},null,8,["current-page","page-size"]),a(P,{label:"models"},{default:i(()=>[b(" current-page: "+u(e.value)+" · page-size: "+u(t.value),1)]),_:1})],64))}}),x=`<template>
  <PaginationTab
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :total="132"
  />
  <DocReadout label="models">
    current-page: {{ currentPage }} · page-size: {{ pageSize }}
  </DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PaginationTab } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const currentPage = ref(1);
const pageSize = ref(10);
<\/script>
`,D=c({__name:"PageSizes",setup(d){const e=r(1),t=r(6);return(p,n)=>(m(),z(v,null,[a(s(_),{"current-page":e.value,"onUpdate:currentPage":n[0]||(n[0]=o=>e.value=o),"page-size":t.value,"onUpdate:pageSize":n[1]||(n[1]=o=>t.value=o),total:48,"page-sizes":[6,12,24],"page-size-suffix":"products"},null,8,["current-page","page-size"]),a(P,{label:"slice"},{default:i(()=>[b(" rows "+u((e.value-1)*t.value+1)+"–"+u(Math.min(e.value*t.value,48))+" of 48 ",1)]),_:1})],64))}}),R=`<template>
  <PaginationTab
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :total="48"
    :page-sizes="[6, 12, 24]"
    page-size-suffix="products"
  />
  <DocReadout label="slice">
    rows {{ (currentPage - 1) * pageSize + 1 }}–{{
      Math.min(currentPage * pageSize, 48)
    }}
    of 48
  </DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PaginationTab } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const currentPage = ref(1);
const pageSize = ref(6);
<\/script>
`,B=c({__name:"Events",setup(d){const e=r(1),t=r(10),p=r([]),n=g=>p.value.push(`pageChange: ${g}`),o=g=>p.value.push(`sizeChange: ${g}`);return(g,l)=>(m(),z(v,null,[a(s(_),{"current-page":e.value,"onUpdate:currentPage":l[0]||(l[0]=f=>e.value=f),"page-size":t.value,"onUpdate:pageSize":l[1]||(l[1]=f=>t.value=f),total:90,onPageChange:n,onSizeChange:o},null,8,["current-page","page-size"]),a(C,{entries:p.value},null,8,["entries"])],64))}}),k=`<template>
  <PaginationTab
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :total="90"
    @page-change="onPageChange"
    @size-change="onSizeChange"
  />
  <EventLog :entries="log" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { PaginationTab } from '@msflib/vue';
import EventLog from '../../components/EventLog.vue';

const currentPage = ref(1);
const pageSize = ref(10);
const log = ref<string[]>([]);

const onPageChange = (page: number) => log.value.push(\`pageChange: \${page}\`);
const onSizeChange = (size: number) => log.value.push(\`sizeChange: \${size}\`);
<\/script>
`,te=c({__name:"PaginationTabView",setup(d){return(e,t)=>(m(),T(w,{title:"PaginationTab",eyebrow:"Navigation",imports:"PaginationTab",lead:"The pager TableWidget uses, available on its own for lists that are not tables: a page-size select on one side and the page buttons on the other, both as models.",tags:["two models","used by TableWidget"],api:s(S).PaginationTab},{default:i(()=>[a(h,{title:"Basic usage",code:s(x),description:"total is the number of rows being paged through; the component works out the page count from it and the page size. Both the page and the size are models, so the parent holds the state and can restore it.",tips:["The pager owns no data - it only reports which slice to fetch or show.","The size select and the pager are separate controls: changing the size keeps the page number, clamped to the new page count."]},{default:i(()=>[a($)]),_:1},8,["code"]),a(h,{title:"Page sizes and wording",code:s(R),description:"page-sizes replaces the options in the select, and page-size-suffix names what is being counted so the select reads '6 products / page' instead of '6 / page'.",tips:["The readout works out the visible slice from the two models, which is what a list would do with them."]},{default:i(()=>[a(D)]),_:1},8,["code"]),a(h,{title:"Events",code:s(k),description:"pageChange and sizeChange fire alongside the model updates, for callers that want to trigger a fetch rather than watch the models.",tips:["Both fire after the model has been written, so reading the model inside the handler is safe."]},{default:i(()=>[a(B)]),_:1},8,["code"])]),_:1},8,["api"]))}});export{te as default};
