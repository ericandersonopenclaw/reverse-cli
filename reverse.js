#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
console.log(input.split('\n').reverse().join('\n'));
