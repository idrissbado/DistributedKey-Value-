/**
 * Distributed Key-Value Store using Consistent Hashing and Caching
 * Handles node join/leave, failures, and hides complexity from users
 */
const ConsistentHashRing = require('./consistentHashing');
const Node = require('./node');

class DistributedKV {
    constructor(nodeCount = 3, cacheSize = 3) {
        this.ring = new ConsistentHashRing();
        this.nodes = {};
        for (let i = 1; i <= nodeCount; i++) {
            const nodeId = `Node${i}`;
            this.nodes[nodeId] = new Node(nodeId, cacheSize);
            this.ring.addNode(nodeId);
        }
    }

    put(key, value) {
        const nodeId = this.ring.getNode(key);
        if (!nodeId) throw new Error('No available nodes');
        this.nodes[nodeId].put(key, value);
    }

    get(key) {
        const nodeId = this.ring.getNode(key);
        if (!nodeId) return null;
        return this.nodes[nodeId].get(key);
    }

    join(nodeId) {
        if (this.nodes[nodeId]) return false;
        this.nodes[nodeId] = new Node(nodeId);
        this.ring.addNode(nodeId);
        // Minimal data movement: only keys that now map to new node
        // For demo, not moving data
        return true;
    }

    leave(nodeId) {
        if (!this.nodes[nodeId]) return false;
        this.ring.removeNode(nodeId);
        delete this.nodes[nodeId];
        // Minimal data movement: only keys that now map to other nodes
        // For demo, not moving data
        return true;
    }

    fail(nodeId) {
        if (!this.nodes[nodeId]) return false;
        this.nodes[nodeId].fail();
        return true;
    }

    recover(nodeId) {
        if (!this.nodes[nodeId]) return false;
        this.nodes[nodeId].recover();
        return true;
    }

    getNodes() {
        return this.ring.getNodes();
    }
}

module.exports = DistributedKV;
