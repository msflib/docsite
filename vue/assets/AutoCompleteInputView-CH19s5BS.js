import{b as A,_ as v}from"./DemoBlock.vue_vue_type_script_setup_true_lang-X-C2vW6a.js";import{_ as C,c as y}from"./ListSkeleton.vue_vue_type_style_index_0_scoped_705ed619_lang-D_vTTiVh.js";import{d as p,g as i,e as _,o as m,a as e,u as l,w as a,L as g,t as c,F as h,b as x,c as b}from"./index-DxUy0STM.js";import{_ as w}from"./AutoCompleteInput.vue_vue_type_script_setup_true_lang-BxiwqInV.js";import{_ as k}from"./DocReadout.vue_vue_type_script_setup_true_lang-B1d8byxJ.js";import"./useModalReopenToken-DuN7tBzW.js";import"./typescript-CVBdTQm2.js";import"./index-BNeD35OC.js";import"./index-B2tmrP2l.js";import"./use-form-common-props-CiQnEHaE.js";import"./aria-CJUiGiAi.js";import"./index-o4hh6oJq.js";import"./_arrayPush-BQorAvIg.js";import"./index-Be7NwlFb.js";const I=p({__name:"Basic",setup(d){const r=[{value:"Orange juice"},{value:"Apple juice"},{value:"Sparkling water"},{value:"Ginger ale"}],n=i("");return(s,u)=>(m(),_(h,null,[e(l(w),{modelValue:n.value,"onUpdate:modelValue":u[0]||(u[0]=t=>n.value=t),items:r,placeholder:"Type a product name"},null,8,["modelValue"]),e(k,{label:"v-model"},{default:a(()=>[g(c(n.value),1)]),_:1})],64))}}),R=`<template>
  <AutoCompleteInput
    v-model="text"
    :items="products"
    placeholder="Type a product name"
  />
  <DocReadout label="v-model">{{ text }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AutoCompleteInput } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const products = [
  { value: 'Orange juice' },
  { value: 'Apple juice' },
  { value: 'Sparkling water' },
  { value: 'Ginger ale' },
];

const text = ref('');
<\/script>
`,D={class:"demo-suggestion-detail"},T=p({__name:"CustomRows",setup(d){const r=[{value:"Orange juice",sku:"JUI-001",id:1},{value:"Apple juice",sku:"JUI-002",id:2},{value:"Sparkling water",sku:"WAT-001",id:3},{value:"Ginger ale",sku:"SOD-001",id:4}],n=i(""),s=i(null);return(u,t)=>(m(),_(h,null,[e(l(w),{modelValue:n.value,"onUpdate:modelValue":t[0]||(t[0]=o=>n.value=o),items:r,placeholder:"Type a product name",onSelect:t[1]||(t[1]=o=>s.value=o)},{default:a(({item:o})=>[x("span",null,c(o.value),1),x("span",D,c(o.sku),1)]),_:1},8,["modelValue"]),e(k,{label:"select"},{default:a(()=>[g(c(s.value),1)]),_:1})],64))}}),S=C(T,[["__scopeId","data-v-66072cd8"]]),V=`<template>
  <AutoCompleteInput
    v-model="text"
    :items="products"
    placeholder="Type a product name"
    @select="selected = $event"
  >
    <template #default="{ item }">
      <span>{{ item.value }}</span>
      <span class="demo-suggestion-detail">{{ item.sku }}</span>
    </template>
  </AutoCompleteInput>
  <DocReadout label="select">{{ selected }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AutoCompleteInput } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const products = [
  { value: 'Orange juice', sku: 'JUI-001', id: 1 },
  { value: 'Apple juice', sku: 'JUI-002', id: 2 },
  { value: 'Sparkling water', sku: 'WAT-001', id: 3 },
  { value: 'Ginger ale', sku: 'SOD-001', id: 4 },
];

const text = ref('');
const selected = ref<Record<string, unknown> | null>(null);
<\/script>

<style scoped>
.demo-suggestion-detail {
  float: right;
  opacity: 0.6;
}
</style>
`,j=p({__name:"AsyncSearch",setup(d){const r=["Orange juice","Apple juice","Sparkling water","Ginger ale"],n=u=>new Promise(t=>{setTimeout(()=>{const o=r.filter(f=>f.toLowerCase().includes(u.toLowerCase()));t(o.map(f=>({value:f})))},300)}),s=i("");return(u,t)=>(m(),_(h,null,[e(l(w),{modelValue:s.value,"onUpdate:modelValue":t[0]||(t[0]=o=>s.value=o),"search-callback":n,placeholder:"Type to search"},null,8,["modelValue"]),e(k,{label:"v-model"},{default:a(()=>[g(c(s.value),1)]),_:1})],64))}}),O=`<template>
  <AutoCompleteInput
    v-model="text"
    :search-callback="search"
    placeholder="Type to search"
  />
  <DocReadout label="v-model">{{ text }}</DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { AutoCompleteInput } from '@msflib/vue';
import DocReadout from '../../components/DocReadout.vue';

const products = [
  'Orange juice',
  'Apple juice',
  'Sparkling water',
  'Ginger ale',
];

// Stands in for a backend lookup.
const search = (query: string) =>
  new Promise<{ value: string }[]>((resolve) => {
    setTimeout(() => {
      const matches = products.filter((name) =>
        name.toLowerCase().includes(query.toLowerCase()),
      );
      resolve(matches.map((value) => ({ value })));
    }, 300);
  });

const text = ref('');
<\/script>
`,K=p({__name:"AutoCompleteInputView",setup(d){return(r,n)=>(m(),b(A,{title:"AutoCompleteInput",eyebrow:"Form",imports:"AutoCompleteInput",lead:"A text input that suggests matches as the caller types, from a local list or an async lookup. The model is the text; the select event carries the whole chosen item.",tags:["local items","async search","custom rows"],api:l(y).AutoCompleteInput},{default:a(()=>[e(v,{title:"Basic usage",code:l(R),description:"items is filtered by substring match on each item's value. Picking a suggestion writes its value into the model.",tips:["Text that matches nothing is still written to the model, so the field also works as a free-text input."]},{default:a(()=>[e(I)]),_:1},8,["code"]),e(v,{title:"Custom suggestion rows",code:l(V),description:"The default slot replaces the plain-text row and is scoped with the item. select fires with the whole item, so extra fields such as an id are available to the caller."},{default:a(()=>[e(S)]),_:1},8,["code"]),e(v,{title:"Async search",code:l(O),description:"search-callback is called with the typed text and returns, or resolves to, the suggestion list. items is ignored once it is given."},{default:a(()=>[e(j)]),_:1},8,["code"])]),_:1},8,["api"]))}});export{K as default};
