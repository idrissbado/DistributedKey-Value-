// Demo for Distributed Key-Value Store
const DistributedKV = require('./distributedKV');

const store = new DistributedKV(3, 3);

// Example data
const users = [
    { key: 'user:101', value: { name: 'Alice' } },
    { key: 'user:102', value: { name: 'Bob' } },
    { key: 'user:103', value: { name: 'Charlie' } },
    { key: 'user:104', value: { name: 'Diana' } },
    { key: 'user:105', value: { name: 'Eve' } },
    { key: 'user:106', value: { name: 'Frank' } }
];

console.log('--- PUT users ---');
users.forEach(u => store.put(u.key, u.value));

console.log('--- GET users ---');
users.forEach(u => {
    const val = store.get(u.key);
    console.log(u.key, val);
});

console.log('--- Node Join: Node4 ---');
store.join('Node4');
console.log('Nodes:', store.getNodes());

console.log('--- Node Leave: Node2 ---');
store.leave('Node2');
console.log('Nodes:', store.getNodes());

console.log('--- Simulate Node Failure: Node1 ---');
store.fail('Node1');
console.log('GET user:101 (should be null if on Node1):', store.get('user:101'));

console.log('--- Recover Node1 ---');
store.recover('Node1');
console.log('GET user:101 (should work):', store.get('user:101'));

console.log('--- Transparency Demo ---');
console.log('User only sees get/put, not node details.');