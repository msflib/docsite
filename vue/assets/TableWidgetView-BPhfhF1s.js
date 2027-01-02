import{b as A,_ as k}from"./DemoBlock.vue_vue_type_script_setup_true_lang-v1OZAbQE.js";import{_ as F,c as O}from"./DataSection.vue_vue_type_style_index_0_scoped_c68294cd_lang-IPUUbqb_.js";import{d as y,f as u,e as $,o as f,a as t,u as e,w as s,g as h,t as c,F as S,c as R,b as g,h as q,v as L,i as N,j as G,k as I,l as M,m as V,p as K}from"./index-NuqfbLgc.js";import{p as z,a as w,T as x,b as B,c as J,E as U}from"./products-CmeOGvQs.js";import{_ as E}from"./DocReadout.vue_vue_type_script_setup_true_lang-ZtLbR6l-.js";import{_ as H}from"./EventLog.vue_vue_type_script_setup_true_lang-BTWwr9WV.js";import{E as j}from"./index-CFuYfdSq.js";import{E as P,a as Q}from"./index-BhKreuKi.js";import{E as X}from"./index-DWEFB43Z.js";import"./PaginationTab-DtmNQWbv.js";import"./useModalReopenToken-Xu5O5GB_.js";import"./index-m-u1Hb3u.js";import"./index-DaGOSVNJ.js";import"./typescript-CJWwQdCj.js";import"./index-Ccc0xG0F.js";import"./aria-CJUiGiAi.js";import"./index-BQ3yCabs.js";import"./use-form-common-props-BqfeFzHm.js";import"./strings-CpeAJSjZ.js";import"./index-Cf0NBN3K.js";import"./isEqual-BJbjfAnV.js";import"./_arrayPush-DjOkiUcd.js";import"./scroll-Dp0spx8o.js";import"./index-CQiYqL2a.js";import"./vnode-CN04qob1.js";import"./index-B_Z0ZUuY.js";import"./refs-DRAqufdr.js";import"./index-RCweiumQ.js";import"./_initCloneObject-Dm4jD1eK.js";import"./position-B5DUx4lm.js";import"./_baseClone-B1hMGRRJ.js";const Y=y({__name:"Basic",setup(_){const a=u([0,3]);return(l,o)=>(f(),$(S,null,[t(e(x),{"selected-rows":a.value,"onUpdate:selectedRows":o[0]||(o[0]=r=>a.value=r),"table-data":e(w),"header-map":e(z),"page-size-suffix":"products"},null,8,["selected-rows","table-data","header-map"]),t(E,{label:"v-model:selected-rows"},{default:s(()=>[h(c(a.value.length?`row indexes ${a.value.join(", ")}`:"nothing selected"),1)]),_:1})],64))}}),Z=`<template>
  <TableWidget
    v-model:selected-rows="selected"
    :table-data="products"
    :header-map="productHeaderMap"
    page-size-suffix="products"
  />
  <DocReadout label="v-model:selected-rows">
    {{
      selected.length
        ? \`row indexes \${selected.join(', ')}\`
        : 'nothing selected'
    }}
  </DocReadout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { TableWidget } from '@msflib/vue';
import { products, productHeaderMap } from '../../data/products';
import DocReadout from '../../components/DocReadout.vue';

const selected = ref<number[]>([0, 3]);
<\/script>
`,ee=y({__name:"SortingAndMenu",setup(_){const a=u([]),l=r=>{a.value.push(`sort-change: ${r?.prop??"none"} ${r?.order??""}`)},o=(r,n)=>{a.value.push(`menu-item-clicked: ${r.name} on ${n.code}`)};return(r,n)=>(f(),$(S,null,[t(e(x),{"table-data":e(w),"header-map":e(z),checkbox:!1,sortable:["code","name","unitprice","instock"],"default-sort":{prop:"instock",order:"ascending"},"menu-items":e(B),onSortChange:l,onMenuItemClicked:o},null,8,["table-data","header-map","menu-items"]),t(H,{entries:a.value},null,8,["entries"])],64))}}),te=`<template>
  <TableWidget
    :table-data="products"
    :header-map="productHeaderMap"
    :checkbox="false"
    :sortable="['code', 'name', 'unitprice', 'instock']"
    :default-sort="{ prop: 'instock', order: 'ascending' }"
    :menu-items="productMenuItems"
    @sort-change="onSort"
    @menu-item-clicked="onMenuItem"
  />
  <EventLog :entries="log" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { TableWidget } from '@msflib/vue';
import type { TableMenuItem, TableRow } from '@msflib/vue';
import {
  products,
  productHeaderMap,
  productMenuItems,
} from '../../data/products';
import EventLog from '../../components/EventLog.vue';

const log = ref<string[]>([]);

const onSort = (sort: { prop: string; order: string } | null) => {
  log.value.push(\`sort-change: \${sort?.prop ?? 'none'} \${sort?.order ?? ''}\`);
};

const onMenuItem = (item: TableMenuItem, row: TableRow) => {
  log.value.push(\`menu-item-clicked: \${item.name} on \${row.code}\`);
};
<\/script>
`,ne=y({__name:"Columns",setup(_){const a=J(["name","code","category","instock"],{code:{width:120,fixed:!0},category:{lines:1},instock:{label:"Available",width:110,fixed:!0}}),l=w.map((o,r)=>r===1?{...o,name:`${o.name} `.repeat(14).trim()}:o);return(o,r)=>(f(),R(e(x),{"table-data":e(l),checkbox:!1,columns:e(a),"cell-lines":2},null,8,["table-data","columns"]))}}),ae=`<template>
  <TableWidget
    :table-data="rows"
    :checkbox="false"
    :columns="columns"
    :cell-lines="2"
  />
</template>

<script setup lang="ts">
import { columnsFrom, TableWidget } from '@msflib/vue';
import { products } from '../../data/products';

const columns = columnsFrom(['name', 'code', 'category', 'instock'], {
  code: { width: 120, fixed: true },
  category: { lines: 1 },
  instock: { label: 'Available', width: 110, fixed: true },
});

// One long name, to show the line limit: two lines, full text on hover.
const rows = products.map((product, index) =>
  index === 1
    ? { ...product, name: \`\${product.name} \`.repeat(14).trim() }
    : product,
);
<\/script>
`,oe={class:"doc-row",style:{"margin-bottom":"1rem"}},re={class:"doc-field"},se=y({__name:"Filtering",setup(_){const a=u("juice water"),l=u(1),o=u(5);return(r,n)=>(f(),$(S,null,[g("div",oe,[q(g("input",{"onUpdate:modelValue":n[0]||(n[0]=i=>a.value=i),class:"doc-input",type:"search",placeholder:"Filter by any column…"},null,512),[[L,a.value]]),g("span",re," page "+c(l.value)+" · "+c(o.value)+" per page ",1)]),t(e(x),{"current-page":l.value,"onUpdate:currentPage":n[1]||(n[1]=i=>l.value=i),"page-size":o.value,"onUpdate:pageSize":n[2]||(n[2]=i=>o.value=i),"table-data":e(w),"header-map":e(z),checkbox:!1,"filter-text":a.value,"page-sizes":[5,10,25],"page-size-suffix":"products"},null,8,["current-page","page-size","table-data","header-map","filter-text"])],64))}}),le=F(se,[["__scopeId","data-v-c85f27f9"]]),ie=`<template>
  <div class="doc-row" style="margin-bottom: 1rem">
    <input
      v-model="search"
      class="doc-input"
      type="search"
      placeholder="Filter by any column…"
    />
    <span class="doc-field">
      page {{ currentPage }} · {{ pageSize }} per page
    </span>
  </div>
  <TableWidget
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :table-data="products"
    :header-map="productHeaderMap"
    :checkbox="false"
    :filter-text="search"
    :page-sizes="[5, 10, 25]"
    page-size-suffix="products"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { TableWidget } from '@msflib/vue';
import { products, productHeaderMap } from '../../data/products';

const search = ref('juice water');
const currentPage = ref(1);
const pageSize = ref(5);
<\/script>

<style scoped>
.doc-input {
  padding: 0.45rem 0.6rem;
  border: 1px solid var(--el-border-color);
  border-radius: 6px;
  font: inherit;
  min-width: 220px;
}
</style>
`,de=y({__name:"CellSlots",setup(_){const a=new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}),l=(o,r)=>r==="unitprice"?a.format(Number(o)):o;return(o,r)=>(f(),R(e(x),{"table-data":e(w),"header-map":e(z),checkbox:!1,"cell-prerender":l},{"cell-status":s(({value:n})=>[g("span",{class:N(["status-pill",`status-pill--${String(n).toLowerCase()}`])},c(n),3)]),"cell-instock":s(({value:n})=>[g("span",{class:N({"out-of-stock":n===0})},c(n===0?"Out of stock":n),3)]),_:1},8,["table-data","header-map"]))}}),ce=F(de,[["__scopeId","data-v-582475c8"]]),ue=`<template>
  <TableWidget
    :table-data="products"
    :header-map="productHeaderMap"
    :checkbox="false"
    :cell-prerender="prerender"
  >
    <template #cell-status="{ value }">
      <span
        class="status-pill"
        :class="\`status-pill--\${String(value).toLowerCase()}\`"
      >
        {{ value }}
      </span>
    </template>
    <template #cell-instock="{ value }">
      <span :class="{ 'out-of-stock': value === 0 }">
        {{ value === 0 ? 'Out of stock' : value }}
      </span>
    </template>
  </TableWidget>
</template>

<script setup lang="ts">
import { TableWidget } from '@msflib/vue';
import { products, productHeaderMap } from '../../data/products';

const currency = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

const prerender = (value: unknown, column: string) =>
  column === 'unitprice' ? currency.format(Number(value)) : value;
<\/script>

<style scoped>
.status-pill {
  padding: 2px 10px;
  border-radius: 9999px;
  background: #ebf9e9;
  color: #00a85a;
  font-size: 12px;
}

.status-pill--pending {
  background: #fff7e6;
  color: #d98c00;
}

.status-pill--cancelled {
  background: #fdecec;
  color: #e5484d;
}

.out-of-stock {
  color: #e5484d;
  font-weight: 600;
}
</style>
`,pe={class:"doc-field",style:{"margin-bottom":"1rem"}},me={class:"card-title"},fe={class:"card-meta"},be={class:"card-meta"},ge=y({__name:"MobileCards",setup(_){const a=u(!0),l=u("");return(o,r)=>(f(),$(S,null,[g("label",pe,[q(g("input",{"onUpdate:modelValue":r[0]||(r[0]=n=>a.value=n),type:"checkbox"},null,512),[[G,a.value]]),r[2]||(r[2]=h(" Force the card layout at this width ",-1))]),t(e(x),{"table-data":e(w).slice(0,4),checkbox:!1,"menu-items":e(B),"mobile-breakpoint":a.value?1e5:768,onRowClicked:r[1]||(r[1]=n=>l.value=n.name)},{"mobile-card":s(({row:n})=>[g("p",me,c(n.name),1),g("p",fe,c(n.code)+" · "+c(n.category),1),g("p",be,c(n.instock)+" of "+c(n.totalstock)+" in stock ",1)]),_:1},8,["table-data","menu-items","mobile-breakpoint"]),t(H,{entries:l.value?[`row-clicked: ${l.value}`]:[],label:"last row-clicked"},null,8,["entries"])],64))}}),he=F(ge,[["__scopeId","data-v-28bbf8ed"]]),ve=`<template>
  <label class="doc-field" style="margin-bottom: 1rem">
    <input v-model="forceCards" type="checkbox" />
    Force the card layout at this width
  </label>
  <TableWidget
    :table-data="products.slice(0, 4)"
    :checkbox="false"
    :menu-items="productMenuItems"
    :mobile-breakpoint="forceCards ? 100000 : 768"
    @row-clicked="(row) => (opened = row.name)"
  >
    <template #mobile-card="{ row }">
      <p class="card-title">{{ row.name }}</p>
      <p class="card-meta">{{ row.code }} · {{ row.category }}</p>
      <p class="card-meta">
        {{ row.instock }} of {{ row.totalstock }} in stock
      </p>
    </template>
  </TableWidget>
  <EventLog
    :entries="opened ? [\`row-clicked: \${opened}\`] : []"
    label="last row-clicked"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { TableWidget } from '@msflib/vue';
import { products, productMenuItems } from '../../data/products';
import EventLog from '../../components/EventLog.vue';

const forceCards = ref(true);
const opened = ref('');
<\/script>

<style scoped>
.card-title {
  margin: 0;
  font-weight: 600;
}

.card-meta {
  margin: 0.15rem 0 0;
  color: var(--el-text-color-secondary);
  font-size: 0.85rem;
}
</style>
`,we={class:"doc-row"},ye=y({__name:"BuiltInEditing",setup(_){const a=u(),l=u(w.slice(0,4).map(p=>({...p}))),o=u([]),r={name:{dtype:"string",rules:[{required:!0,message:"Name is required"}]},category:{dtype:"list",mdata:{options:["Juice","Water","Soda"].map(p=>({label:p,value:p}))}},unitprice:{dtype:"number",mdata:{min:0,controls:!1},rules:[{required:!0,type:"number",min:1,message:"Price must be above zero"}]}},n=I(()=>a.value?.isDirty??!1),i=I(()=>a.value?.changes??{}),W=(p,v)=>o.value.push(`${p.code}: ${Object.keys(v).join(", ")}`),T=()=>a.value?.saveEdits(),b=()=>a.value?.cancelEdits();return(p,v)=>(f(),$(S,null,[t(e(x),{ref_key:"table",ref:a,"table-data":l.value,"onUpdate:tableData":v[0]||(v[0]=d=>l.value=d),"header-map":e(z),checkbox:!1,include:["code","name","category","unitprice"],editable:r,sortable:["name","unitprice"],"row-key":"id",onRowSave:W},null,8,["table-data","header-map"]),g("div",we,[t(e(j),{type:"primary",disabled:!n.value,onClick:T},{default:s(()=>v[1]||(v[1]=[h("Save",-1)])),_:1,__:[1]},8,["disabled"]),t(e(j),{disabled:!n.value,onClick:b},{default:s(()=>v[2]||(v[2]=[h("Cancel",-1)])),_:1,__:[2]},8,["disabled"])]),t(E,{label:"unsaved changes"},{default:s(()=>[h(c(i.value),1)]),_:1}),o.value.length?(f(),R(E,{key:0,label:"row-save"},{default:s(()=>[h(c(o.value.join(", ")),1)]),_:1})):M("",!0)],64))}}),_e=`<template>
  <TableWidget
    ref="table"
    v-model:table-data="rows"
    :header-map="productHeaderMap"
    :checkbox="false"
    :include="['code', 'name', 'category', 'unitprice']"
    :editable="editable"
    :sortable="['name', 'unitprice']"
    row-key="id"
    @row-save="onRowSave"
  />

  <div class="doc-row">
    <el-button type="primary" :disabled="!dirty" @click="save">Save</el-button>
    <el-button :disabled="!dirty" @click="cancelAll">Cancel</el-button>
  </div>

  <DocReadout label="unsaved changes">{{ changes }}</DocReadout>
  <DocReadout v-if="savedRows.length" label="row-save">
    {{ savedRows.join(', ') }}
  </DocReadout>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { ElButton } from 'element-plus';
import { TableWidget } from '@msflib/vue';
import type { ColumnEditor, TableRow } from '@msflib/vue';
import { products, productHeaderMap } from '../../data/products';
import DocReadout from '../../components/DocReadout.vue';

const table = ref<InstanceType<typeof TableWidget>>();
const rows = ref(products.slice(0, 4).map((product) => ({ ...product })));
const savedRows = ref<string[]>([]);

const editable: Record<string, ColumnEditor> = {
  name: {
    dtype: 'string',
    rules: [{ required: true, message: 'Name is required' }],
  },
  category: {
    dtype: 'list',
    mdata: {
      options: ['Juice', 'Water', 'Soda'].map((value) => ({
        label: value,
        value,
      })),
    },
  },
  unitprice: {
    dtype: 'number',
    mdata: { min: 0, controls: false },
    rules: [
      {
        required: true,
        type: 'number',
        min: 1,
        message: 'Price must be above zero',
      },
    ],
  },
};

const dirty = computed(() => table.value?.isDirty ?? false);
const changes = computed(() => table.value?.changes ?? {});

const onRowSave = (row: TableRow, changed: TableRow) =>
  savedRows.value.push(\`\${row.code}: \${Object.keys(changed).join(', ')}\`);

const save = () => table.value?.saveEdits();

const cancelAll = () => table.value?.cancelEdits();
<\/script>
`,ke={class:"doc-row"},xe=y({__name:"Editable",setup(_){const a=["name","unitprice","instock"],l=u(),o=u(w.slice(0,4).map(d=>({...d}))),r=u(""),n=d=>({name:d.name,unitprice:d.unitprice,instock:d.instock}),i=V(Object.fromEntries(o.value.map(d=>[d.id,n(d)]))),W=V({drafts:i}),T=I(()=>Object.fromEntries(o.value.flatMap(d=>[[`drafts.${d.id}.name`,[{required:!0,message:"Name is required",trigger:"blur"}]],[`drafts.${d.id}.unitprice`,[{required:!0,type:"number",min:1,message:"Price must be above zero",trigger:"blur"}]]]))),b=I(()=>o.value.filter(d=>a.some(C=>i[d.id][C]!==d[C])).map(d=>d.code)),p=async()=>{if(!await l.value?.validate().catch(()=>!1))return;const C=b.value.join(", ");o.value=o.value.map(m=>({...m,...i[m.id]})),r.value=C},v=()=>{o.value.forEach(d=>Object.assign(i[d.id],n(d))),l.value?.clearValidate()};return(d,C)=>(f(),$(S,null,[t(e(Q),{ref_key:"formRef",ref:l,model:W,rules:T.value,class:"editable-table"},{default:s(()=>[t(e(x),{"table-data":o.value,"header-map":e(z),checkbox:!1,include:["code","name","unitprice","instock"],sortable:["name","unitprice"],"row-key":"id"},{"cell-name":s(({row:m})=>[i[m.id]?(f(),R(e(P),{key:0,prop:`drafts.${m.id}.name`},{default:s(()=>[t(e(X),{modelValue:i[m.id].name,"onUpdate:modelValue":D=>i[m.id].name=D},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1032,["prop"])):M("",!0)]),"cell-unitprice":s(({row:m})=>[i[m.id]?(f(),R(e(P),{key:0,prop:`drafts.${m.id}.unitprice`},{default:s(()=>[t(e(U),{modelValue:i[m.id].unitprice,"onUpdate:modelValue":D=>i[m.id].unitprice=D,min:0,controls:!1},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1032,["prop"])):M("",!0)]),"cell-instock":s(({row:m})=>[i[m.id]?(f(),R(e(P),{key:0,prop:`drafts.${m.id}.instock`},{default:s(()=>[t(e(U),{modelValue:i[m.id].instock,"onUpdate:modelValue":D=>i[m.id].instock=D,min:0,controls:!1},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1032,["prop"])):M("",!0)]),_:1},8,["table-data","header-map"])]),_:1},8,["model","rules"]),g("div",ke,[t(e(j),{type:"primary",disabled:!b.value.length,onClick:p},{default:s(()=>[h(" Save "+c(b.value.length||""),1)]),_:1},8,["disabled"]),t(e(j),{disabled:!b.value.length,onClick:v},{default:s(()=>C[0]||(C[0]=[h("Cancel",-1)])),_:1,__:[0]},8,["disabled"])]),t(E,{label:"dirty rows"},{default:s(()=>[h(c(b.value.join(", ")||"none"),1)]),_:1}),r.value?(f(),R(E,{key:0,label:"saved"},{default:s(()=>[h(c(r.value),1)]),_:1})):M("",!0)],64))}}),Re=F(xe,[["__scopeId","data-v-2a819a88"]]),Te=`<template>
  <el-form ref="formRef" :model="model" :rules="rules" class="editable-table">
    <TableWidget
      :table-data="rows"
      :header-map="productHeaderMap"
      :checkbox="false"
      :include="['code', 'name', 'unitprice', 'instock']"
      :sortable="['name', 'unitprice']"
      row-key="id"
    >
      <template #cell-name="{ row }">
        <el-form-item v-if="drafts[row.id]" :prop="\`drafts.\${row.id}.name\`">
          <el-input v-model="drafts[row.id].name" />
        </el-form-item>
      </template>
      <template #cell-unitprice="{ row }">
        <el-form-item
          v-if="drafts[row.id]"
          :prop="\`drafts.\${row.id}.unitprice\`"
        >
          <el-input-number
            v-model="drafts[row.id].unitprice"
            :min="0"
            :controls="false"
          />
        </el-form-item>
      </template>
      <template #cell-instock="{ row }">
        <el-form-item v-if="drafts[row.id]" :prop="\`drafts.\${row.id}.instock\`">
          <el-input-number
            v-model="drafts[row.id].instock"
            :min="0"
            :controls="false"
          />
        </el-form-item>
      </template>
    </TableWidget>
  </el-form>

  <div class="doc-row">
    <el-button type="primary" :disabled="!dirtyRows.length" @click="save">
      Save {{ dirtyRows.length || '' }}
    </el-button>
    <el-button :disabled="!dirtyRows.length" @click="reset">Cancel</el-button>
  </div>

  <DocReadout label="dirty rows">{{
    dirtyRows.join(', ') || 'none'
  }}</DocReadout>
  <DocReadout v-if="saved" label="saved">{{ saved }}</DocReadout>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import {
  ElButton,
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  type FormInstance,
} from 'element-plus';
import { TableWidget } from '@msflib/vue';
import { products, productHeaderMap } from '../../data/products';
import DocReadout from '../../components/DocReadout.vue';

type Draft = { name: string; unitprice: number; instock: number };
const editableKeys = ['name', 'unitprice', 'instock'] as const;

const formRef = ref<FormInstance>();
const rows = ref(products.slice(0, 4).map((product) => ({ ...product })));
const saved = ref('');

// The draft is what the inputs write to, so table-data is never mutated and
// Cancel is just a reseed.
const draftFrom = (row: Draft): Draft => ({
  name: row.name,
  unitprice: row.unitprice,
  instock: row.instock,
});

const drafts = reactive<Record<string, Draft>>(
  Object.fromEntries(rows.value.map((row) => [row.id, draftFrom(row)])),
);

// el-form resolves a dotted prop, so the path is the draft's row key - never
// the row's position, which sorting, filtering and paging all change.
const model = reactive({ drafts });

const rules = computed(() =>
  Object.fromEntries(
    rows.value.flatMap((row) => [
      [
        \`drafts.\${row.id}.name\`,
        [{ required: true, message: 'Name is required', trigger: 'blur' }],
      ],
      [
        \`drafts.\${row.id}.unitprice\`,
        [
          {
            required: true,
            type: 'number',
            min: 1,
            message: 'Price must be above zero',
            trigger: 'blur',
          },
        ],
      ],
    ]),
  ),
);

const dirtyRows = computed(() =>
  rows.value
    .filter((row) =>
      editableKeys.some((key) => drafts[row.id][key] !== row[key]),
    )
    .map((row) => row.code),
);

const save = async () => {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) return;
  const changed = dirtyRows.value.join(', ');
  rows.value = rows.value.map((row) => ({ ...row, ...drafts[row.id] }));
  saved.value = changed;
};

const reset = () => {
  rows.value.forEach((row) => Object.assign(drafts[row.id], draftFrom(row)));
  // Reseeding the draft puts the original value back in the input, but
  // el-form holds its own validation state, so the error would stay up.
  formRef.value?.clearValidate();
};
<\/script>

<style scoped>
/* A form item in a cell keeps a form's bottom margin, which doubles row height. */
.editable-table :deep(.el-form-item) {
  margin-bottom: 0;
}

.editable-table :deep(.el-input-number) {
  width: 100%;
}

/* Grid look: only the cells holding an editor give up their padding, so the
   read-only columns keep theirs. */
.editable-table :deep(td.el-table__cell:has(.el-form-item)) {
  padding: 0;
}

.editable-table :deep(td.el-table__cell:has(.el-form-item) .cell) {
  padding: 0;
}

.editable-table :deep(.el-form-item__content .el-input__wrapper) {
  border-radius: 0;
  box-shadow: none;
}

.editable-table :deep(.el-form-item__content .el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px var(--el-color-primary) inset;
}

.editable-table :deep(.el-form-item__content .el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px var(--el-border-color) inset;
}

.editable-table :deep(.el-form-item__error) {
  position: static;
  padding: 2px 8px 0;
}
</style>
`,Ce=y({__name:"ServerSide",setup(_){const a=u(1),l=u(4),o=u(w.length),r=u([]),n=u(!1),i=u([]);return K([a,l],()=>{n.value=!0,setTimeout(()=>{const T=(a.value-1)*l.value;r.value=w.slice(T,T+l.value),n.value=!1},600)},{immediate:!0}),(T,b)=>(f(),$(S,null,[t(e(x),{"current-page":a.value,"onUpdate:currentPage":b[0]||(b[0]=p=>a.value=p),"page-size":l.value,"onUpdate:pageSize":b[1]||(b[1]=p=>l.value=p),"selected-data":i.value,"onUpdate:selectedData":b[2]||(b[2]=p=>i.value=p),"table-data":r.value,"header-map":e(z),total:o.value,loading:n.value,"page-sizes":[4,8]},null,8,["current-page","page-size","selected-data","table-data","header-map","total","loading"]),t(E,{label:"request"},{default:s(()=>[h(" page "+c(a.value)+", size "+c(l.value)+" → "+c(r.value.length)+" of "+c(o.value)+" rows ",1)]),_:1}),t(E,{label:"v-model:selected-data"},{default:s(()=>[h(c(i.value.length?i.value.map(p=>p.code).join(", "):"nothing selected"),1)]),_:1})],64))}}),Ee=`<template>
  <TableWidget
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    v-model:selected-data="selected"
    :table-data="page"
    :header-map="productHeaderMap"
    :total="total"
    :loading="loading"
    :page-sizes="[4, 8]"
  />
  <DocReadout label="request">
    page {{ currentPage }}, size {{ pageSize }} → {{ page.length }} of
    {{ total }} rows
  </DocReadout>
  <DocReadout label="v-model:selected-data">
    {{
      selected.length
        ? selected.map((row) => row.code).join(', ')
        : 'nothing selected'
    }}
  </DocReadout>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { TableWidget } from '@msflib/vue';
import { products, productHeaderMap } from '../../data/products';
import type { Product } from '../../data/products';
import DocReadout from '../../components/DocReadout.vue';

const currentPage = ref(1);
const pageSize = ref(4);
const total = ref(products.length);
const page = ref<Product[]>([]);
const loading = ref(false);
const selected = ref<Product[]>([]);

const fetchPage = () => {
  loading.value = true;
  setTimeout(() => {
    const start = (currentPage.value - 1) * pageSize.value;
    page.value = products.slice(start, start + pageSize.value);
    loading.value = false;
  }, 600);
};

watch([currentPage, pageSize], fetchPage, { immediate: true });
<\/script>
`,rt=y({__name:"TableWidgetView",setup(_){return(a,l)=>(f(),R(A,{title:"TableWidget",eyebrow:"Data",imports:"TableWidget",lead:"An el-table wrapped with the parts every list screen needs: columns derived from the row shape, selection, sorting, a search filter, a per-row action menu, paging, and a card layout for narrow screens.",tags:["wraps el-table","4 models","client or server paging","mobile cards"],api:e(O).TableWidget},{default:s(()=>[t(k,{title:"Basic usage",code:e(Z),description:"Columns come from the keys of the first row, minus anything in exclude (id by default), and header-map gives them readable labels. Selection is on by default and the checked rows come back through v-model:selected-rows.",tips:["selected-rows holds indexes into the whole sorted data set, not row ids and not page-relative - check the first row of page 2 and the readout reads 10.","Bind v-model:selected-data instead when you want the rows themselves.","Paging is handled for you: 12 rows at the default page size of 10 gives two pages."]},{default:s(()=>[t(Y)]),_:1},8,["code"]),t(k,{title:"Sorting and the row menu",code:e(te),description:"sortable lists the columns that get a sort handle, default-sort picks the one to sort by on first render, and menu-items adds the trailing row menu. A menu item can disable itself per row - Delete here is disabled on rows whose status is Received.",tips:["sort-change fires with null when a column is toggled back to unsorted.","Sorting is client-side while total is unset, so it reorders every row and not just the visible page."]},{default:s(()=>[t(ee)]),_:1},8,["code"]),t(k,{title:"Choosing and sizing columns",code:e(ae),description:"columns says which columns show, in what order, and how each looks; columnsFrom builds it from a list of keys. width is in pixels, and fixed: true keeps a column at that width instead of letting it absorb the leftover space.",tips:["hidden: true leaves a listed column out, and position sets a column's place, counting from 1.","Widths are pixels - el-table parses them with parseInt, so a percentage would be read as pixels.","Text cells show two lines by default and the full value on hover; cell-lines and a column's lines change that, and 0 turns it off."]},{default:s(()=>[t(ne)]),_:1},8,["code"]),t(k,{title:"Filtering and paging",code:e(ie),description:"filter-text is split on spaces and a row is kept if it matches any one of the words, so typing 'juice water' shows both categories rather than narrowing to neither. Both pagination models are bound here, so the page and the page size belong to the parent.",tips:["Add a second word and the result grows - the words are ORed, not ANDed.","The filter reads the rendered value, so it also matches cell-prerender output.","Clearing the box restores all 12 rows, and the page resets to 1 whenever the filter changes."]},{default:s(()=>[t(le)]),_:1},8,["code"]),t(k,{title:"Custom cells",code:e(ue),description:"cell-<key> replaces one column's body - the status column becomes a coloured pill and a zero in Available becomes Out of stock. Every column no slot covers falls through to cell-prerender, which is where value formatting belongs: Unit Price is rendered as currency without a slot of its own.",tips:["cell-prerender lives in the fallback content of the cell slot, so a generic cell slot suppresses it for every column. Use cell-<key> slots alongside it, as this demo does.","cell-prerender is called for every plain cell, so it has to return the other columns unchanged.","A slot receives row, value and column, so one generic cell slot can branch on the column key - at the cost of prerender."]},{default:s(()=>[t(ce)]),_:1},8,["code"]),t(k,{title:"Mobile cards",code:e(ve),description:"Below mobile-breakpoint the table is replaced by a list of cards filled from the mobile-card slot. The checkbox here raises the breakpoint to an impossible width so the card layout can be seen on a desktop screen.",tips:["The row menu moves into the corner of each card and stays usable.","Cards are keyboard-activatable: Enter or Space on a card fires row-clicked."]},{default:s(()=>[t(he)]),_:1},8,["code"]),t(k,{title:"Built-in editing",code:e(_e),description:"editable names the columns that can be edited and how, using the FormBuilder element shape narrowed to a cell. Click a cell to edit it. Only the fields you change are held, laid over the row for display, so table-data is never mutated and Cancel just drops them; saveEdits validates first and then emits the whole array through update:tableData.",tips:["Enter keeps a value, Escape drops it, and Tab moves to the next editable cell.","Clear a name or zero a price: the message appears under that cell straight away, and Save emits nothing until it is fixed.","Sort by Name or change page with unsaved changes: they stay, and are still validated on Save."]},{default:s(()=>[t(ye)]),_:1},8,["code"]),t(k,{title:"Editing a cell yourself",code:e(Te),description:"The table has no edit mode of its own and Element Plus has none either, but a cell slot plus an el-form around the table is enough for one. Each editable cell is an el-form-item whose prop is a dotted path into a draft object keyed by row id, so Element Plus validates it like any other field.",tips:["The inputs write to a draft, not to table-data, so Cancel is a reseed and Save is one assignment back - the table never mutates what it was given.","The prop path uses the row id, never its position: sorting, filtering and paging all change the index, and the rules are keyed by id for the same reason.","el-table renders a cell slot once per column while it registers columns, passing an empty row - hence the v-if before reading row.id.","The built-in editable prop above covers this case; reach for a cell slot when you need an input it does not offer."]},{default:s(()=>[t(Re)]),_:1},8,["code"]),t(k,{title:"Server-side paging",code:e(Ee),description:"Passing total tells the table that the server owns paging, so table-data is treated as one page and is no longer sliced, sorted or filtered locally. This demo watches both pagination models and refetches with a 600ms delay, with loading masking the rows while it waits.",tips:["Change the page or the page size and watch the mask and the request readout.","Selection survives paging here because row-key reserves it, and this mode reports through selected-data: the reserved rows are no longer in table-data, so there is no index to report."]},{default:s(()=>[t(Ce)]),_:1},8,["code"])]),_:1},8,["api"]))}});export{rt as default};
