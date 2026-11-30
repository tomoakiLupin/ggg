const vm = require('node:vm');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const blocks = [];
const element = () => ({style: {}, appendChild(child) { blocks.push(child); }});
const context = vm.createContext({console: {log() {}}, document: {
    addEventListener() {}, getElementById: element, querySelector: element, createElement: element,
}, localStorage: {setItem() {}, removeItem() {}}, setTimeout});
vm.runInContext(fs.readFileSync('data.js', 'utf8'), context);
vm.runInContext(`
data = defaultdata();
data.npcs = [createnpc(0, 0, 40, 90), createnpc(7, 1, 40, 90)];
delete data.partners;
data.par = 7;
`, context);
assert.equal(vm.runInContext('JSON.stringify(partnerIds())', context), '[7]');
vm.runInContext(`
showalert = () => {};
loadpage = () => {};
showevents = () => {};
const realAddtime = addtime;
addtime = () => {};
tempid = 0; marry(); marry();
`, context);
assert.equal(vm.runInContext('JSON.stringify(partnerIds())', context), '[7,0]');
vm.runInContext(`
addtime = realAddtime;
Math.random = () => 0;
data.dayevent = [];
const beforeSalary = data.score;
addtime(false);
`, context);
assert.equal(vm.runInContext('data.score - beforeSalary', context), 11);
assert.equal(vm.runInContext('JSON.stringify(data.dayevent.filter(e => e[0] === 3))', context), '[[3,10,7],[3,1,0]]');
vm.runInContext(`
data.npcs.push(createnpc(3, 2, 40, 90));
data.npcs[2].love = 20;
data.npcs[2].inhome = false;
data.dayevent = [];
addtime(false);
`, context);
assert.equal(vm.runInContext('data.dayevent.some(e => e[0] === 0 && e[1] === 3)', context), true);
vm.runInContext('delay = async () => {};', context);
(async () => {
    await vm.runInContext('gameover(3)', context);
    assert.ok(blocks.some(b => b.innerHTML?.includes('奈克萨里斯、万泽')));
    await vm.runInContext('gameover(2)', context);
    vm.runInContext('data.killer = 7;', context);
    await vm.runInContext('gameover(3)', context);
    vm.runInContext('newgame()', context);
    assert.equal(vm.runInContext('data.guideLevel', context), 0);
    assert.equal(vm.runInContext('data.score', context), 500000);
    assert.equal(vm.runInContext('data.npcs.length', context), 3);
    console.log('PASS: old-save migration, multiple bonds, deduplication, independent salaries, new proposals, and normal/early endings.');
})().catch(error => { console.error(error); process.exitCode = 1; });
