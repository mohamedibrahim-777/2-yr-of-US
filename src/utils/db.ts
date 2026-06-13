/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const DB_NAME = "LoveJourneyDB";
const STORE_NAME = "photos";

export interface StoredPhoto {
  id: string; // scene-1 ... scene-20
  name: string;
  type: string;
  data: string; // Base64 dataURL
}

export function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function storePhoto(id: string, file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64Data = reader.result as string;
        const db = await openDB();
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        const item: StoredPhoto = {
          id,
          name: file.name,
          type: file.type,
          data: base64Data,
        };
        store.put(item);
        tx.oncomplete = () => resolve(base64Data);
        tx.onerror = () => reject(tx.error);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function getPhoto(id: string): Promise<string | null> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(id);
      request.onsuccess = () => {
        const val = request.result as StoredPhoto | undefined;
        resolve(val ? val.data : null);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    console.error("Failed to read from IndexedDB", e);
    return null;
  }
}

export async function getAllPhotos(): Promise<Record<string, string>> {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const request = store.getAll();
      request.onsuccess = () => {
        const results = request.result as StoredPhoto[];
        const map: Record<string, string> = {};
        results.forEach((item) => {
          map[item.id] = item.data;
        });
        resolve(map);
      };
      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    console.error("Failed to load photos from IndexedDB", e);
    return {};
  }
}

export async function clearAllPhotos(): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
