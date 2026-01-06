# Distributed Key-Value Storage System

[![Node](https://img.shields.io/badge/Node-18%2B-43853d?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Design](https://img.shields.io/badge/Design-Consistent%20Hashing-blue)](#)

## What You're Aiming For
A basic distributed key-value storage system using consistent hashing and caching. Demonstrates scalability, availability, and transparency in distributed systems.

---

## Features
- **Consistent Hashing:** Dynamically assigns keys to nodes, minimal data movement on node join/leave.
- **Node Join/Leave:** Add or remove nodes with minimal disruption.
- **Caching Layer:** LRU cache per node for fast access.
- **Node Failure Simulation:** System responds even if some nodes fail (limited availability).
- **Transparency:** User interacts with simple get/put API, node complexity hidden.

## Example Data
```
user:101 {"name": "Alice"}
user:102 {"name": "Bob"}
user:103 {"name": "Charlie"}
user:104 {"name": "Diana"}
user:105 {"name": "Eve"}
user:106 {"name": "Frank"}
```

## Usage
```bash
node demo.js
```

## Demo Output
```
--- PUT users ---
--- GET users ---
user:101 { name: 'Alice' }
...
--- Node Join: Node4 ---
Nodes: [ 'Node1', 'Node2', 'Node3', 'Node4' ]
--- Node Leave: Node2 ---
Nodes: [ 'Node1', 'Node3', 'Node4' ]
--- Simulate Node Failure: Node1 ---
GET user:101 (should be null if on Node1): null
--- Recover Node1 ---
GET user:101 (should work): { name: 'Alice' }
--- Transparency Demo ---
User only sees get/put, not node details.
```

## Design Summary
| Feature         | Principle         | Benefit                |
|-----------------|------------------|------------------------|
| Consistent Hash | Scalability      | Easy node add/remove   |
| Caching (LRU)   | Performance      | Fast access, less load |
| Node Failure    | Availability     | System still responds  |
| API Simplicity  | Transparency     | Hides node details     |

## Files
- `consistentHashing.js`: Hash ring logic
- `node.js`: Node with cache and data
- `lruCache.js`: LRU cache implementation
- `distributedKV.js`: Main system logic
- `demo.js`: Demo and test harness

---

*See code for details and run demo.js to explore.*