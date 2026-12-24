import { readFileSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
const root = fileURLToPath(new URL('..', import.meta.url));
const templates = [
  { key: 'order-validation', label: 'Order validation', examples: [{sku:'DEMO-01', quantity:2, unitPriceMinor:49900},{sku:'DEMO-02',quantity:0,unitPriceMinor:100}] },
  { key: 'inventory-alert', label: 'Inventory status', examples: [{sku:'DEMO-01',available:4,threshold:5},{sku:'DEMO-02',available:12,threshold:5}] },
  { key: 'error-summary', label: 'Safe error summary', examples: [{component:'shipping',code:'TIMEOUT',severity:'ERROR',message:'synthetic example omitted'}] }
];
for (const {key,label,examples} of templates) {
  const code = readFileSync(resolve(root,'src',key+'.js'),'utf8');
  const nodes = [
    {parameters:{},id:randomUUID(),name:'Manual Trigger',type:'n8n-nodes-base.manualTrigger',typeVersion:1,position:[0,0]},
    {parameters:{jsCode:'return '+JSON.stringify(examples.map(json=>({json})))+';'},id:randomUUID(),name:'Synthetic Sample Data',type:'n8n-nodes-base.code',typeVersion:2,position:[260,0]},
    {parameters:{jsCode:code},id:randomUUID(),name:label,type:'n8n-nodes-base.code',typeVersion:2,position:[520,0]}
  ];
  const connections={};
  for(let i=0;i<nodes.length-1;i++) connections[nodes[i].name]={main:[[{node:nodes[i+1].name,type:'main',index:0}]]};
  const workflow={name:'Automation Toolkit - '+label,nodes,connections,active:false,settings:{executionOrder:'v1'},tags:[]};
  writeFileSync(resolve(root,'workflows',key+'.json'),JSON.stringify(workflow,null,2)+'\n');
}
