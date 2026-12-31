const assert=require('node:assert/strict'),fs=require('fs');
const code=fs.readFileSync('index.html','utf8');
const DAO={},S={stones:0},el={},$=()=>({hidden:true}),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),DZ=680,zw=z=>300+z*680,wz=z=>(z-300)/DZ,NHA={},noop=()=>{},textV2=noop,save=noop,beep=noop,daoMo=()=>DAO.on=true,daoDong=()=>Object.assign(DAO,{on:false,done24:false}),daoUi=noop,addEventListener=noop;
eval(code.slice(code.indexOf('const roads24='),code.indexOf('function home21()'))+`
S.records24={h1:6};for(let i of [0,1,2,0]){
 route24(i);run24();DAO.mv=1;tick24(DAO,1);assert.equal(DAO.energy,74);
 for(let p of DAO.P){p.cleared=true;DAO.x=p.x;DAO.z=p.z;tick24(DAO,1)}
 assert.ok(DAO.done24);assert.equal(S.records24.h1,6);assert.ok(S.splits251[roads24[i][1]])
}
assert.equal(S.stones,80);assert.equal(Object.keys(S.race251).length,3);
`);
const arX=x=>x,arY=y=>y,nearby={x:90,z:0},far={x:410,z:0},m={x:0,z:0,F:{ra:0},lock23:far},foes=()=>[nearby,far],dist=(a,b)=>Math.abs(a.x-b.x),valid23=(a,b,r)=>!!b&&dist(a,b)<=r,manualDir23=null;
eval(code.slice(code.indexOf('function radius23'),code.indexOf('function focus23'))+`
assert.equal(pick23(m,0),null);assert.equal(pick23(m,4),far);assert.equal(pick23(m,0,{x:1,y:0}),nearby);
`);
console.log('OK');
