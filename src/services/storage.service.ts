/**
 * Storage Service
 * Provides a unified interface for data persistence with localStorage and IndexedDB fallback
 */

const DB_NAME = 'launchpad-db';
const DB_VERSION = 1;
const STORE_NAME = 'launchpad-store';

export interface StorageAdapter {
  save(key: string, value: any): Promise<void>;
  load(key: string): Promise<any>;
  delete(key: string): Promise<void>;
  clear(): Promise<void>;
  getAllKeys(): Promise<string[]>;
}

/**
 * LocalStorage Adapter
 * Primary storage mechanism using browser localStorage
 */
class LocalStorageAdapter implements StorageAdapter {
  async save(key: string, value: any): Promise<void> {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
    } catch (error) {
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        throw new Error('Storage quota exceeded. Please clear some data or export your progress.');
      }
      throw error;
    }
  }

  async load(key: string): Promise<any> {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error loading key "${key}" from localStorage:`, error);
      return null;
    }
  }

  async delete(key: string): Promise<void> {
    localStorage.removeItem(key);
  }

  async clear(): Promise<void> {
    localStorage.clear();
  }

  async getAllKeys(): Promise<string[]> {
    return Object.keys(localStorage);
  }
}

/**
 * IndexedDB Adapter
 * Fallback storage mechanism for larger datasets
 */
class IndexedDBAdapter implements StorageAdapter {
  private dbPromise: Promise<IDBDatabase> | null = null;

  private getDB(): Promise<IDBDatabase> {
    if (this.dbPromise) {
      return this.dbPromise;
    }

    this.dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
    });

    return this.dbPromise;
  }

  async save(key: string, value: any): Promise<void> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(value, key);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async load(key: string): Promise<any> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(key);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async delete(key: string): Promise<void> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(key);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async clear(): Promise<void> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getAllKeys(): Promise<string[]> {
    const db = await this.getDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly');
      const store = transaction.objectStore(STORE_NAME);
      const request = store.getAllKeys();

      request.onsuccess = () => resolve(request.result as string[]);
      request.onerror = () => reject(request.error);
    });
  }
}

/**
 * Storage Service
 * Main service that manages storage operations with automatic fallback
 */
class StorageService {
  private adapter: StorageAdapter;
  private useIndexedDB: boolean = false;

  constructor() {
    // Try to use localStorage first, fall back to IndexedDB if needed
    this.adapter = new LocalStorageAdapter();
  }

  /**
   * Switch to IndexedDB adapter
   */
  private switchToIndexedDB(): void {
    if (!this.useIndexedDB) {
      console.warn('Switching to IndexedDB due to localStorage limitations');
      this.adapter = new IndexedDBAdapter();
      this.useIndexedDB = true;
    }
  }

  /**
   * Save data to storage
   */
  async save(key: string, value: any): Promise<void> {
    try {
      await this.adapter.save(key, value);
    } catch (error) {
      if (error instanceof Error && error.message.includes('quota exceeded')) {
        // Try switching to IndexedDB
        this.switchToIndexedDB();
        await this.adapter.save(key, value);
      } else {
        throw error;
      }
    }
  }

  /**
   * Load data from storage
   */
  async load(key: string): Promise<any> {
    return await this.adapter.load(key);
  }

  /**
   * Delete data from storage
   */
  async delete(key: string): Promise<void> {
    await this.adapter.delete(key);
  }

  /**
   * Clear all data from storage
   */
  async clear(): Promise<void> {
    await this.adapter.clear();
  }

  /**
   * Get all storage keys
   */
  async getAllKeys(): Promise<string[]> {
    return await this.adapter.getAllKeys();
  }

  /**
   * Export all data as JSON
   */
  async exportData(): Promise<string> {
    const keys = await this.getAllKeys();
    const data: Record<string, any> = {};

    for (const key of keys) {
      data[key] = await this.load(key);
    }

    return JSON.stringify(data, null, 2);
  }

  /**
   * Import data from JSON string
   */
  async importData(jsonString: string): Promise<void> {
    try {
      const data = JSON.parse(jsonString);
      
      // Validate that it's an object
      if (typeof data !== 'object' || data === null) {
        throw new Error('Invalid import data: must be a JSON object');
      }

      // Clear existing data
      await this.clear();

      // Import all key-value pairs
      for (const [key, value] of Object.entries(data)) {
        await this.save(key, value);
      }
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error('Invalid JSON format');
      }
      throw error;
    }
  }

  /**
   * Download exported data as a file
   */
  downloadExport(): void {
    this.exportData().then((jsonString) => {
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `launchpad-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  }

  /**
   * Get storage usage information
   */
  async getStorageInfo(): Promise<{ used: number; available: number }> {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      const estimate = await navigator.storage.estimate();
      return {
        used: estimate.usage || 0,
        available: estimate.quota || 0,
      };
    }
    return { used: 0, available: 0 };
  }
}

// Export singleton instance
export const storageService = new StorageService();
