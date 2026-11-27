import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
test('事件资料身份、顺序与载荷完整',async()=>{
 const data=JSON.parse(await readFile('fixtures/session.json','utf8'));
 assert.equal(data.synthetic,true);
 assert.ok(Object.keys(data.entities).length);
 const ids=new Set();
 for(const [i,event] of data.events.entries()){
  assert.equal(event.sequence,i+1); assert.equal(typeof event.type,'string');
  assert.ok(event.payload&&typeof event.payload==='object');
  assert.ok(!ids.has(event.id));ids.add(event.id);
  assert.ok(Number.isFinite(Date.parse(event.observedAt)));
 }
 assert.ok(ids.size>=8);
});
test('所有JSON资料均可读取',async()=>{
 for(const name of await readdir('fixtures')){
  if(name.endsWith('.json'))assert.ok(JSON.parse(await readFile('fixtures/'+name,'utf8')));
 }
});

import * as bitcoin from 'bitcoinjs-lib';
import * as ecc from 'tiny-secp256k1';
test('合成PSBT输入和演练签名有效',async()=>{
 const j=JSON.parse(await readFile('fixtures/psbt.json','utf8'));
 const p=bitcoin.Psbt.fromBase64(j.partlySignedBase64,{network:bitcoin.networks.regtest});
 assert.equal(p.inputCount,1);assert.equal(p.txOutputs.length,2);
 assert.equal(p.validateSignaturesOfInput(0,(pub,hash,sig)=>ecc.verify(hash,pub,sig)),true);
});
