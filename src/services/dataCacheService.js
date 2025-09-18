import { collection, getDocs, query, orderBy, limit, where } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

class DataCacheService {
  constructor() {
    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    this.pendingRequests = new Map();
  }

  // Generate cache key
  getCacheKey(collection, options = {}) {
    const { orderBy: order, limit: limitCount, where: whereClause } = options;
    return `${collection}_${JSON.stringify({ order, limitCount, whereClause })}`;
  }

  // Check if cache is valid
  isCacheValid(timestamp) {
    return Date.now() - timestamp < this.cacheTimeout;
  }

  // Get data from cache or fetch from database
  async getData(collectionName, options = {}) {
    const cacheKey = this.getCacheKey(collectionName, options);
    
    // Check if we have valid cached data
    if (this.cache.has(cacheKey)) {
      const { data, timestamp } = this.cache.get(cacheKey);
      if (this.isCacheValid(timestamp)) {
        return data;
      } else {
        // Remove expired cache
        this.cache.delete(cacheKey);
      }
    }

    // Check if there's already a pending request for this data
    if (this.pendingRequests.has(cacheKey)) {
      return this.pendingRequests.get(cacheKey);
    }

    // Create new request
    const requestPromise = this.fetchFromDatabase(collectionName, options);
    this.pendingRequests.set(cacheKey, requestPromise);

    try {
      const data = await requestPromise;
      
      // Cache the data
      this.cache.set(cacheKey, {
        data,
        timestamp: Date.now()
      });

      return data;
    } finally {
      // Remove from pending requests
      this.pendingRequests.delete(cacheKey);
    }
  }

  // Fetch data from database
  async fetchFromDatabase(collectionName, options = {}) {
    if (!db) {
      throw new Error('Firebase not initialized');
    }

    try {
      const { orderBy: order, limit: limitCount, where: whereClause } = options;
      let q = collection(db, collectionName);

      // Apply where clause if provided
      if (whereClause && whereClause.length > 0) {
        whereClause.forEach(condition => {
          q = query(q, where(condition.field, condition.operator, condition.value));
        });
      }

      // Apply order by if provided
      if (order) {
        q = query(q, orderBy(order.field, order.direction || 'asc'));
      }

      // Apply limit if provided
      if (limitCount) {
        q = query(q, limit(limitCount));
      }

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error) {
      console.error(`Error fetching data from ${collectionName}:`, error);
      throw error;
    }
  }

  // Invalidate cache for a specific collection
  invalidateCache(collectionName) {
    const keysToDelete = [];
    for (const key of this.cache.keys()) {
      if (key.startsWith(collectionName)) {
        keysToDelete.push(key);
      }
    }
    keysToDelete.forEach(key => this.cache.delete(key));
  }

  // Clear all cache
  clearCache() {
    this.cache.clear();
  }

  // Get cache statistics
  getCacheStats() {
    return {
      size: this.cache.size,
      pendingRequests: this.pendingRequests.size,
      keys: Array.from(this.cache.keys())
    };
  }

  // Preload data for better performance
  async preloadData(collectionName, options = {}) {
    try {
      await this.getData(collectionName, options);
    } catch (error) {
      console.error(`Error preloading data from ${collectionName}:`, error);
    }
  }

  // Batch load multiple collections
  async batchLoad(requests) {
    const promises = requests.map(({ collection, options }) => 
      this.getData(collection, options)
    );
    
    try {
      const results = await Promise.all(promises);
      return results;
    } catch (error) {
      console.error('Error in batch load:', error);
      throw error;
    }
  }
}

// Create and export singleton instance
const dataCacheService = new DataCacheService();
export default dataCacheService;
