/**
 * Consistent Hashing implementation for distributed key-value storage
 * Each node is assigned a position on the hash ring
 * Keys are mapped to nodes using their hash value
 */
const crypto = require('crypto');

class ConsistentHashRing {
    constructor(replicas = 3) {
        this.replicas = replicas;
        this.ring = new Map(); // hash -> nodeId
        this.sortedHashes = [];
        this.nodes = new Set();
    }

    _hash(value) {
        return crypto.createHash('md5').update(value).digest('hex');
    }

    addNode(nodeId) {
        this.nodes.add(nodeId);
        for (let i = 0; i < this.replicas; i++) {
            const hash = this._hash(nodeId + ':' + i);
            this.ring.set(hash, nodeId);
            this.sortedHashes.push(hash);
        }
        this.sortedHashes.sort();
    }

    removeNode(nodeId) {
        this.nodes.delete(nodeId);
        for (let i = 0; i < this.replicas; i++) {
            const hash = this._hash(nodeId + ':' + i);
            this.ring.delete(hash);
            const idx = this.sortedHashes.indexOf(hash);
            if (idx !== -1) this.sortedHashes.splice(idx, 1);
        }
    }

    getNode(key) {
        if (this.sortedHashes.length === 0) return null;
        const hash = this._hash(key);
        // Find first node hash >= key hash
        for (let i = 0; i < this.sortedHashes.length; i++) {
            if (hash <= this.sortedHashes[i]) {
                return this.ring.get(this.sortedHashes[i]);
            }
        }
        // Wrap around to first node
        return this.ring.get(this.sortedHashes[0]);
    }

    getNodes() {
        return Array.from(this.nodes);
    }
}

module.exports = ConsistentHashRing;
