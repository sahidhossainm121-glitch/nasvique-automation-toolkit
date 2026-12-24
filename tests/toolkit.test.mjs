import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import vm from 'node:vm';
const runCode=(code,inputs)=>JSON.parse(JSON.stringify(vm.runInNewContext('(function(){'+code+'})()',{$input:{all:()=>inputs.map(json=>({json}))}},{timeout:1000})));
const run=(name,inputs)=>runCode(readFileSync(new URL('../src/'+name+'.js',import.meta.url),'utf8'),inputs).map(x=>x.json);
test('valid integer prices and quantities yield exact totals',()=>assert.deepEqual(run('order-validation',[{sku:'A-1',quantity:3,unitPriceMinor:123}]),[{sku:'A-1',valid:true,errors:[],totalMinor:369}]));
test('invalid inputs fail closed',()=>assert.deepEqual(run('order-validation',[{sku:'bad sku',quantity:0,unitPriceMinor:1.5}])[0],{sku:null,valid:false,errors:['INVALID_SKU','INVALID_QUANTITY','INVALID_UNIT_PRICE'],totalMinor:null}));
test('unsafe totals rejected',()=>assert.equal(run('order-validation',[{sku:'A',quantity:2,unitPriceMinor:Number.MAX_SAFE_INTEGER}])[0].errors[0],'TOTAL_OUT_OF_RANGE'));
test('inventory handles all states including boundary',()=>assert.deepEqual(run('inventory-alert',[{sku:'A',available:4,threshold:4},{sku:'B',available:0,threshold:0},{sku:'C',available:5,threshold:4},{sku:'D',available:-1,threshold:4}]).map(x=>x.status),['LOW_STOCK','OUT_OF_STOCK','OK','INVALID_INPUT']));
test('unknown error metadata and raw secrets omitted',()=>assert.deepEqual(run('error-summary',[{component:'bad',code:'email@example.com',severity:'bad',headers:{authorization:'SYNTHETIC_TOKEN'},payload:{secret:'SYNTHETIC_PRIVATE'}}]),[{component:'workflow',code:'UNKNOWN',severity:'ERROR'}]));
test('known error metadata retained',()=>assert.deepEqual(run('error-summary',[{component:'orders',code:'TIMEOUT',severity:'WARN'}]),[{component:'orders',code:'TIMEOUT',severity:'WARN'}]));
for(const file of readdirSync(new URL('../workflows/',import.meta.url)).filter(x=>x.endsWith('.json'))){
 test('workflow has safe manual sample chain: '+file,()=>{
   const w=JSON.parse(readFileSync(new URL('../workflows/'+file,import.meta.url),'utf8'));
   assert.equal(w.active,false);
   assert.equal(w.nodes[0].type,'n8n-nodes-base.manualTrigger');
   assert.equal(w.nodes.length,3);
   assert.ok(w.nodes.every(n=>!('credentials'in n)));
   assert.ok(w.nodes.every(n=>['n8n-nodes-base.manualTrigger','n8n-nodes-base.code'].includes(n.type)));
   const samples=runCode(w.nodes[1].parameters.jsCode,[]).map(x=>x.json);
   assert.equal(runCode(w.nodes[2].parameters.jsCode,samples).length,samples.length);
   assert.equal(w.nodes[2].parameters.jsCode,readFileSync(new URL('../src/'+file.replace('.json','.js'),import.meta.url),'utf8'));
   assert.equal(w.connections[w.nodes[0].name].main[0][0].node,w.nodes[1].name);
   assert.equal(w.connections[w.nodes[1].name].main[0][0].node,w.nodes[2].name);
 });
}
