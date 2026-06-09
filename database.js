// database.js - Client-Side IndexedDB Database for Atlas CMS

const DB_NAME = 'AtlasCMS_DB';
const DB_VERSION = 1;

let dbInstance = null;

function getDBInstance() {
    return new Promise((resolve, reject) => {
        if (dbInstance) {
            resolve(dbInstance);
            return;
        }
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains('site_state')) {
                db.createObjectStore('site_state');
            }
            if (!db.objectStoreNames.contains('media_files')) {
                db.createObjectStore('media_files', { keyPath: 'id', autoIncrement: true });
            }
        };
        request.onsuccess = (e) => {
            dbInstance = e.target.result;
            resolve(dbInstance);
        };
        request.onerror = (e) => {
            reject(e.target.error);
        };
    });
}

const AtlasDatabase = {
    async getSiteData() {
        const db = await getDBInstance();
        return new Promise((resolve) => {
            const tx = db.transaction('site_state', 'readonly');
            const store = tx.objectStore('site_state');
            const req = store.get('unified_state');
            req.onsuccess = () => {
                if (req.result) {
                    resolve(req.result);
                } else {
                    // Fallback & Migration for backward compatibility
                    const localData = localStorage.getItem('AtlasDB');
                    if (localData) {
                        try {
                            const parsed = JSON.parse(localData);
                            AtlasDatabase.saveSiteData(parsed);
                            resolve(parsed);
                            return;
                        } catch(e) {}
                    }
                    resolve(null);
                }
            };
            req.onerror = () => resolve(null);
        });
    },

    async saveSiteData(data) {
        const db = await getDBInstance();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('site_state', 'readwrite');
            const store = tx.objectStore('site_state');
            const req = store.put(data, 'unified_state');
            req.onsuccess = () => {
                localStorage.setItem('AtlasDB', JSON.stringify(data)); // Mirror backup
                resolve(true);
            };
            req.onerror = () => reject(req.error);
        });
    },

    async getMediaFiles() {
        const db = await getDBInstance();
        return new Promise((resolve) => {
            const tx = db.transaction('media_files', 'readonly');
            const store = tx.objectStore('media_files');
            const req = store.getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => resolve([]);
        });
    },

    async uploadMediaFile(name, type, base64Data) {
        const db = await getDBInstance();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('media_files', 'readwrite');
            const store = tx.objectStore('media_files');
            const record = { name, type, data: base64Data, timestamp: Date.now() };
            const req = store.add(record);
            req.onsuccess = (e) => {
                record.id = e.target.result;
                resolve(record);
            };
            req.onerror = () => reject(req.error);
        });
    },

    async deleteMediaFile(id) {
        const db = await getDBInstance();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('media_files', 'readwrite');
            const store = tx.objectStore('media_files');
            const req = store.delete(id);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });
    },

    async updateMediaFile(id, name) {
        const db = await getDBInstance();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('media_files', 'readwrite');
            const store = tx.objectStore('media_files');
            const getReq = store.get(id);
            getReq.onsuccess = () => {
                const record = getReq.result;
                if (record) {
                    record.name = name;
                    const putReq = store.put(record);
                    putReq.onsuccess = () => resolve(true);
                    putReq.onerror = () => reject(putReq.error);
                } else {
                    reject(new Error('Record not found'));
                }
            };
            getReq.onerror = () => reject(getReq.error);
        });
    }
};
window.AtlasDatabase = AtlasDatabase;
