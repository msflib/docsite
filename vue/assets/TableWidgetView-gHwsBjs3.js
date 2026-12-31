import{b as A,_ as k}from"./DemoBlock.vue_vue_type_script_setup_true_lang-BRl7nFZF.js";import{_ as P,c as O}from"./DataSection.vue_vue_type_style_index_0_scoped_d25f338e_lang-BDK9NACH.js";import{d as y,f as u,e as $,o as f,a as t,u as e,w as s,g as h,t as c,F as S,c as R,b as g,h as q,v as L,i as N,j as G,k as I,l as M,m as V,p as K}from"./index-DZE56T1j.js";import{p as z,a as w,T as x,b as B,E as U}from"./products-CC9GuNHY.js";import{_ as E}from"./DocReadout.vue_vue_type_script_setup_true_lang-WWd64tlI.js";import{_ as H}from"./EventLog.vue_vue_type_script_setup_true_lang-BnN-fMVE.js";import{E as j}from"./index-hMG_Kphd.js";import{E as F,a as J}from"./index-D8cxQqg9.js";import{E as Q}from"./index-C4K2F4ww.js";import"./PaginationTab-C1DXIR2M.js";import"./useModalReopenToken-DJCVztMI.js";import"./index-BZOMQf2w.js";import"./index-DTrdLMGg.js";import"./typescript-DPr4GmTq.js";import"./index-fAD15zn4.js";import"./aria-CJUiGiAi.js";import"./index-J4tf3Ki8.js";import"./use-form-common-props-ChGAnFiY.js";import"./strings-DheHhbib.js";import"./index-evxEIRr8.js";import"./isEqual-Dk14ix4v.js";import"./_arrayPush-C_xSenII.js";import"./scroll-Dmux5QVk.js";import"./index-COlgsOQQ.js";import"./vnode-hCBJFgsX.js";import"./index-ikoDiPfx.js";import"./refs-C3V1SZkT.js";import"./index-U2jHoc25.js";import"./_initCloneObject-CGJGYM6a.js";import"./position-uaHFhcJB.js";import"./_baseClone-4YcWkC1E.js";const X=y({__name:"Basic",setup(_){const a=u([0,3]);return(o,r)=>(f(),$(S,null,[t(e(x),{"selected-rows":a.value,"onUpdate:selectedRows":r[0]||(r[0]=l=>a.value=l),"table-data":e(w),"header-map":e(z),"page-size-suffix":"products"},null,8,["selected-rows","table-data","header-map"]),t(E,{label:"v-model:selected-rows"},{default:s(()=>[h(c(a.value.length?`row indexes ${a.value.join(", ")}`:"nothing selected"),1)]),_:1})],64))}}),Y=`<template>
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
`,Z=y({__name:"SortingAndMenu",setup(_){const a=u([]),o=l=>{a.value.push(`sort-change: ${l?.prop??"none"} ${l?.order??""}`)},r=(l,n)=>{a.value.push(`menu-item-clicked: ${l.name} on ${n.code}`)};return(l,n)=>(f(),$(S,null,[t(e(x),{"table-data":e(w),"header-map":e(z),checkbox:!1,sortable:["code","name","unitprice","instock"],"default-sort":{prop:"instock",order:"ascending"},"menu-items":e(B),onSortChange:o,onMenuItemClicked:r},null,8,["table-data","header-map","menu-items"]),t(H,{entries:a.value},null,8,["entries"])],64))}}),ee=`<template>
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
`,te=y({__name:"Columns",setup(_){const a=w.map((o,r)=>r===1?{...o,name:`${o.name} `.repeat(14).trim()}:o);return(o,r)=>(f(),R(e(x),{"table-data":e(a),checkbox:!1,"column-order":["name","code","category","instock"],exclude:["id","unitprice","totalstock","status"],"header-map":[{name:"instock",value:"Available"}],"column-widths":[{name:"code",value:120,fixed:!0},{name:"instock",value:110,fixed:!0}],"cell-lines":2,"column-lines":{category:1}},null,8,["table-data"]))}}),ne=`<template>
  <TableWidget
    :table-data="rows"
    :checkbox="false"
    :column-order="['name', 'code', 'category', 'instock']"
    :exclude="['id', 'unitprice', 'totalstock', 'status']"
    :header-map="[{ name: 'instock', value: 'Available' }]"
    :column-widths="[
      { name: 'code', value: 120, fixed: true },
      { name: 'instock', value: 110, fixed: true },
    ]"
    :cell-lines="2"
    :column-lines="{ category: 1 }"
  />
</template>

<script setup lang="ts">
import { TableWidget } from '@msflib/vue';
import { products } from '../../data/products';

// One long name, to show the line limit: two lines, full text on hover.
const rows = products.map((product, index) =>
  index === 1
    ? { ...product, name: \`\${product.name} \`.repeat(14).trim() }
    : product,
);
<\/script>
`,ae={class:"doc-row",style:{"margin-bottom":"1rem"}},oe={class:"doc-field"},re=y({__name:"Filtering",setup(_){const a=u("juice water"),o=u(1),r=u(5);return(l,n)=>(f(),$(S,null,[g("div",ae,[q(g("input",{"onUpdate:modelValue":n[0]||(n[0]=i=>a.value=i),class:"doc-input",type:"search",placeholder:"Filter by any column…"},null,512),[[L,a.value]]),g("span",oe," page "+c(o.value)+" · "+c(r.value)+" per page ",1)]),t(e(x),{"current-page":o.value,"onUpdate:currentPage":n[1]||(n[1]=i=>o.value=i),"page-size":r.value,"onUpdate:pageSize":n[2]||(n[2]=i=>r.value=i),"table-data":e(w),"header-map":e(z),checkbox:!1,"filter-text":a.value,"page-sizes":[5,10,25],"page-size-suffix":"products"},null,8,["current-page","page-size","table-data","header-map","filter-text"])],64))}}),se=P(re,[["__scopeId","data-v-c85f27f9"]]),le=`<template>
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
`,ie=y({__name:"CellSlots",setup(_){const a=new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}),o=(r,l)=>l==="unitprice"?a.format(Number(r)):r;return(r,l)=>(f(),R(e(x),{"table-data":e(w),"header-map":e(z),checkbox:!1,"cell-prerender":o},{"cell-status":s(({value:n})=>[g("span",{class:N(["status-pill",`status-pill--${String(n).toLowerCase()}`])},c(n),3)]),"cell-instock":s(({value:n})=>[g("span",{class:N({"out-of-stock":n===0})},c(n===0?"Out of stock":n),3)]),_:1},8,["table-data","header-map"]))}}),de=P(ie,[["__scopeId","data-v-582475c8"]]),ce=`<template>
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
`,ue={class:"doc-field",style:{"margin-bottom":"1rem"}},pe={class:"card-title"},me={class:"card-meta"},fe={class:"card-meta"},be=y({__name:"MobileCards",setup(_){const a=u(!0),o=u("");return(r,l)=>(f(),$(S,null,[g("label",ue,[q(g("input",{"onUpdate:modelValue":l[0]||(l[0]=n=>a.value=n),type:"checkbox"},null,512),[[G,a.value]]),l[2]||(l[2]=h(" Force the card layout at this width ",-1))]),t(e(x),{"table-data":e(w).slice(0,4),checkbox:!1,"menu-items":e(B),"mobile-breakpoint":a.value?1e5:768,onRowClicked:l[1]||(l[1]=n=>o.value=n.name)},{"mobile-card":s(({row:n})=>[g("p",pe,c(n.name),1),g("p",me,c(n.code)+" · "+c(n.category),1),g("p",fe,c(n.instock)+" of "+c(n.totalstock)+" in stock ",1)]),_:1},8,["table-data","menu-items","mobile-breakpoint"]),t(H,{entries:o.value?[`row-clicked: ${o.value}`]:[],label:"last row-clicked"},null,8,["entries"])],64))}}),ge=P(be,[["__scopeId","data-v-28bbf8ed"]]),he=`<template>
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
`,ve={class:"doc-row"},we=y({__name:"BuiltInEditing",setup(_){const a=u(),o=u(w.slice(0,4).map(p=>({...p}))),r=u([]),l={name:{dtype:"string",rules:[{required:!0,message:"Name is required"}]},category:{dtype:"list",mdata:{options:["Juice","Water","Soda"].map(p=>({label:p,value:p}))}},unitprice:{dtype:"number",mdata:{min:0,controls:!1},rules:[{required:!0,type:"number",min:1,message:"Price must be above zero"}]}},n=I(()=>a.value?.isDirty??!1),i=I(()=>a.value?.changes??{}),W=(p,v)=>r.value.push(`${p.code}: ${Object.keys(v).join(", ")}`),T=()=>a.value?.saveEdits(),b=()=>a.value?.cancelEdits();return(p,v)=>(f(),$(S,null,[t(e(x),{ref_key:"table",ref:a,"table-data":o.value,"onUpdate:tableData":v[0]||(v[0]=d=>o.value=d),"header-map":e(z),checkbox:!1,include:["code","name","category","unitprice"],editable:l,sortable:["name","unitprice"],"row-key":"id",onRowSave:W},null,8,["table-data","header-map"]),g("div",ve,[t(e(j),{type:"primary",disabled:!n.value,onClick:T},{default:s(()=>v[1]||(v[1]=[h("Save",-1)])),_:1,__:[1]},8,["disabled"]),t(e(j),{disabled:!n.value,onClick:b},{default:s(()=>v[2]||(v[2]=[h("Cancel",-1)])),_:1,__:[2]},8,["disabled"])]),t(E,{label:"unsaved changes"},{default:s(()=>[h(c(i.value),1)]),_:1}),r.value.length?(f(),R(E,{key:0,label:"row-save"},{default:s(()=>[h(c(r.value.join(", ")),1)]),_:1})):M("",!0)],64))}}),ye=`<template>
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
`,_e={class:"doc-row"},ke=y({__name:"Editable",setup(_){const a=["name","unitprice","instock"],o=u(),r=u(w.slice(0,4).map(d=>({...d}))),l=u(""),n=d=>({name:d.name,unitprice:d.unitprice,instock:d.instock}),i=V(Object.fromEntries(r.value.map(d=>[d.id,n(d)]))),W=V({drafts:i}),T=I(()=>Object.fromEntries(r.value.flatMap(d=>[[`drafts.${d.id}.name`,[{required:!0,message:"Name is required",trigger:"blur"}]],[`drafts.${d.id}.unitprice`,[{required:!0,type:"number",min:1,message:"Price must be above zero",trigger:"blur"}]]]))),b=I(()=>r.value.filter(d=>a.some(C=>i[d.id][C]!==d[C])).map(d=>d.code)),p=async()=>{if(!await o.value?.validate().catch(()=>!1))return;const C=b.value.join(", ");r.value=r.value.map(m=>({...m,...i[m.id]})),l.value=C},v=()=>{r.value.forEach(d=>Object.assign(i[d.id],n(d))),o.value?.clearValidate()};return(d,C)=>(f(),$(S,null,[t(e(J),{ref_key:"formRef",ref:o,model:W,rules:T.value,class:"editable-table"},{default:s(()=>[t(e(x),{"table-data":r.value,"header-map":e(z),checkbox:!1,include:["code","name","unitprice","instock"],sortable:["name","unitprice"],"row-key":"id"},{"cell-name":s(({row:m})=>[i[m.id]?(f(),R(e(F),{key:0,prop:`drafts.${m.id}.name`},{default:s(()=>[t(e(Q),{modelValue:i[m.id].name,"onUpdate:modelValue":D=>i[m.id].name=D},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1032,["prop"])):M("",!0)]),"cell-unitprice":s(({row:m})=>[i[m.id]?(f(),R(e(F),{key:0,prop:`drafts.${m.id}.unitprice`},{default:s(()=>[t(e(U),{modelValue:i[m.id].unitprice,"onUpdate:modelValue":D=>i[m.id].unitprice=D,min:0,controls:!1},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1032,["prop"])):M("",!0)]),"cell-instock":s(({row:m})=>[i[m.id]?(f(),R(e(F),{key:0,prop:`drafts.${m.id}.instock`},{default:s(()=>[t(e(U),{modelValue:i[m.id].instock,"onUpdate:modelValue":D=>i[m.id].instock=D,min:0,controls:!1},null,8,["modelValue","onUpdate:modelValue"])]),_:2},1032,["prop"])):M("",!0)]),_:1},8,["table-data","header-map"])]),_:1},8,["model","rules"]),g("div",_e,[t(e(j),{type:"primary",disabled:!b.value.length,onClick:p},{default:s(()=>[h(" Save "+c(b.value.length||""),1)]),_:1},8,["disabled"]),t(e(j),{disabled:!b.value.length,onClick:v},{default:s(()=>C[0]||(C[0]=[h("Cancel",-1)])),_:1,__:[0]},8,["disabled"])]),t(E,{label:"dirty rows"},{default:s(()=>[h(c(b.value.join(", ")||"none"),1)]),_:1}),l.value?(f(),R(E,{key:0,label:"saved"},{default:s(()=>[h(c(l.value),1)]),_:1})):M("",!0)],64))}}),xe=P(ke,[["__scopeId","data-v-2a819a88"]]),Re=`<template>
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
`,Te=y({__name:"ServerSide",setup(_){const a=u(1),o=u(4),r=u(w.length),l=u([]),n=u(!1),i=u([]);return K([a,o],()=>{n.value=!0,setTimeout(()=>{const T=(a.value-1)*o.value;l.value=w.slice(T,T+o.value),n.value=!1},600)},{immediate:!0}),(T,b)=>(f(),$(S,null,[t(e(x),{"current-page":a.value,"onUpdate:currentPage":b[0]||(b[0]=p=>a.value=p),"page-size":o.value,"onUpdate:pageSize":b[1]||(b[1]=p=>o.value=p),"selected-data":i.value,"onUpdate:selectedData":b[2]||(b[2]=p=>i.value=p),"table-data":l.value,"header-map":e(z),total:r.value,loading:n.value,"page-sizes":[4,8]},null,8,["current-page","page-size","selected-data","table-data","header-map","total","loading"]),t(E,{label:"request"},{default:s(()=>[h(" page "+c(a.value)+", size "+c(o.value)+" → "+c(l.value.length)+" of "+c(r.value)+" rows ",1)]),_:1}),t(E,{label:"v-model:selected-data"},{default:s(()=>[h(c(i.value.length?i.value.map(p=>p.code).join(", "):"nothing selected"),1)]),_:1})],64))}}),Ce=`<template>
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
`,ot=y({__name:"TableWidgetView",setup(_){return(a,o)=>(f(),R(A,{title:"TableWidget",eyebrow:"Data",imports:"TableWidget",lead:"An el-table wrapped with the parts every list screen needs: columns derived from the row shape, selection, sorting, a search filter, a per-row action menu, paging, and a card layout for narrow screens.",tags:["wraps el-table","4 models","client or server paging","mobile cards"],api:e(O).TableWidget},{default:s(()=>[t(k,{title:"Basic usage",code:e(Y),description:"Columns come from the keys of the first row, minus anything in exclude (id by default), and header-map gives them readable labels. Selection is on by default and the checked rows come back through v-model:selected-rows.",tips:["selected-rows holds indexes into the whole sorted data set, not row ids and not page-relative - check the first row of page 2 and the readout reads 10.","Bind v-model:selected-data instead when you want the rows themselves.","Paging is handled for you: 12 rows at the default page size of 10 gives two pages."]},{default:s(()=>[t(X)]),_:1},8,["code"]),t(k,{title:"Sorting and the row menu",code:e(ee),description:"sortable lists the columns that get a sort handle, default-sort picks the one to sort by on first render, and menu-items adds the trailing row menu. A menu item can disable itself per row - Delete here is disabled on rows whose status is Received.",tips:["sort-change fires with null when a column is toggled back to unsorted.","Sorting is client-side while total is unset, so it reorders every row and not just the visible page."]},{default:s(()=>[t(Z)]),_:1},8,["code"]),t(k,{title:"Choosing and sizing columns",code:e(ne),description:"exclude drops columns from the row shape, column-order puts the remaining ones in a deliberate order, and column-widths pins a width in pixels. fixed: true keeps a column at that width instead of letting it absorb the leftover space.",tips:["include is the inverse of exclude: set it and those are the only columns rendered.","Widths are pixels - el-table parses them with parseInt, so a percentage would be read as pixels.","Text cells show two lines by default and the full value on hover; cell-lines and column-lines change that, and 0 turns it off."]},{default:s(()=>[t(te)]),_:1},8,["code"]),t(k,{title:"Filtering and paging",code:e(le),description:"filter-text is split on spaces and a row is kept if it matches any one of the words, so typing 'juice water' shows both categories rather than narrowing to neither. Both pagination models are bound here, so the page and the page size belong to the parent.",tips:["Add a second word and the result grows - the words are ORed, not ANDed.","The filter reads the rendered value, so it also matches cell-prerender output.","Clearing the box restores all 12 rows, and the page resets to 1 whenever the filter changes."]},{default:s(()=>[t(se)]),_:1},8,["code"]),t(k,{title:"Custom cells",code:e(ce),description:"cell-<key> replaces one column's body - the status column becomes a coloured pill and a zero in Available becomes Out of stock. Every column no slot covers falls through to cell-prerender, which is where value formatting belongs: Unit Price is rendered as currency without a slot of its own.",tips:["cell-prerender lives in the fallback content of the cell slot, so a generic cell slot suppresses it for every column. Use cell-<key> slots alongside it, as this demo does.","cell-prerender is called for every plain cell, so it has to return the other columns unchanged.","A slot receives row, value and column, so one generic cell slot can branch on the column key - at the cost of prerender."]},{default:s(()=>[t(de)]),_:1},8,["code"]),t(k,{title:"Mobile cards",code:e(he),description:"Below mobile-breakpoint the table is replaced by a list of cards filled from the mobile-card slot. The checkbox here raises the breakpoint to an impossible width so the card layout can be seen on a desktop screen.",tips:["The row menu moves into the corner of each card and stays usable.","Cards are keyboard-activatable: Enter or Space on a card fires row-clicked."]},{default:s(()=>[t(ge)]),_:1},8,["code"]),t(k,{title:"Built-in editing",code:e(ye),description:"editable names the columns that can be edited and how, using the FormBuilder element shape narrowed to a cell. Click a cell to edit it. Only the fields you change are held, laid over the row for display, so table-data is never mutated and Cancel just drops them; saveEdits validates first and then emits the whole array through update:tableData.",tips:["Enter keeps a value, Escape drops it, and Tab moves to the next editable cell.","Clear a name or zero a price: the message appears under that cell straight away, and Save emits nothing until it is fixed.","Sort by Name or change page with unsaved changes: they stay, and are still validated on Save."]},{default:s(()=>[t(we)]),_:1},8,["code"]),t(k,{title:"Editing a cell yourself",code:e(Re),description:"The table has no edit mode of its own and Element Plus has none either, but a cell slot plus an el-form around the table is enough for one. Each editable cell is an el-form-item whose prop is a dotted path into a draft object keyed by row id, so Element Plus validates it like any other field.",tips:["The inputs write to a draft, not to table-data, so Cancel is a reseed and Save is one assignment back - the table never mutates what it was given.","The prop path uses the row id, never its position: sorting, filtering and paging all change the index, and the rules are keyed by id for the same reason.","el-table renders a cell slot once per column while it registers columns, passing an empty row - hence the v-if before reading row.id.","The built-in editable prop above covers this case; reach for a cell slot when you need an input it does not offer."]},{default:s(()=>[t(xe)]),_:1},8,["code"]),t(k,{title:"Server-side paging",code:e(Ce),description:"Passing total tells the table that the server owns paging, so table-data is treated as one page and is no longer sliced, sorted or filtered locally. This demo watches both pagination models and refetches with a 600ms delay, with loading masking the rows while it waits.",tips:["Change the page or the page size and watch the mask and the request readout.","Selection survives paging here because row-key reserves it, and this mode reports through selected-data: the reserved rows are no longer in table-data, so there is no index to report."]},{default:s(()=>[t(Te)]),_:1},8,["code"])]),_:1},8,["api"]))}});export{ot as default};
