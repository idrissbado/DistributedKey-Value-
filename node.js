/**
 * Node class for distributed key-value storage
 * Each node has its own data store and cache
 */
const LRUCache = require('./lruCache');

class Node {
    constructor(id, cacheSize = 3) {
        this.id = id;
        this.data = new Map();
        this.cache = new LRUCache(cacheSize);
        this.active = true;
    }

    put(key, value) {
        this.data.set(key, value);
        this.cache.set(key, value);
    }

    get(key) {
        if (!this.active) return null;
        if (this.cache.has(key)) {
            return this.cache.get(key);
        }
        if (this.data.has(key)) {
            const value = this.data.get(key);
            this.cache.set(key, value);
            return value;
        }
        return null;
    }

    fail() {
        this.active = false;
    }

    recover() {
        this.active = true;
    }
}

module.exports = Node;
