/**
 * Client-side IndexedDB store for custom user-uploaded profile photo,
 * game screenshots, and gameplay video files / URLs.
 * Persists across reloads with generous storage for local gameplay footage.
 */

export interface StoredProfilePhoto {
  id: 'profile';
  blob: Blob;
  name: string;
  updatedAt: number;
}

export interface StoredProjectMedia {
  id: string;
  projectId: string;
  type: 'image' | 'video';
  label: string;
  caption: string;
  /** Stored binary file when uploaded from the user's device */
  blob?: Blob;
  /** External video URL (YouTube, Vimeo, or direct MP4/WebM) */
  videoUrl?: string;
  mimeType?: string;
  createdAt: number;
}

const DB_NAME = 'akash-portfolio-media';
const DB_VERSION = 1;
const STORE_PROFILE = 'profilePhoto';
const STORE_PROJECT_MEDIA = 'projectMedia';

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_PROFILE)) {
        db.createObjectStore(STORE_PROFILE, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_PROJECT_MEDIA)) {
        const store = db.createObjectStore(STORE_PROJECT_MEDIA, { keyPath: 'id' });
        store.createIndex('projectId', 'projectId', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveProfilePhoto(file: File): Promise<void> {
  const db = await openDatabase();
  const record: StoredProfilePhoto = {
    id: 'profile',
    blob: file,
    name: file.name,
    updatedAt: Date.now(),
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PROFILE, 'readwrite');
    tx.objectStore(STORE_PROFILE).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getProfilePhoto(): Promise<StoredProfilePhoto | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PROFILE, 'readonly');
      const req = tx.objectStore(STORE_PROFILE).get('profile');
      req.onsuccess = () => resolve((req.result as StoredProfilePhoto) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

export async function deleteProfilePhoto(): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PROFILE, 'readwrite');
    tx.objectStore(STORE_PROFILE).delete('profile');
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function saveProjectMedia(
  item: StoredProjectMedia
): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PROJECT_MEDIA, 'readwrite');
    tx.objectStore(STORE_PROJECT_MEDIA).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllProjectMedia(): Promise<StoredProjectMedia[]> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_PROJECT_MEDIA, 'readonly');
      const req = tx.objectStore(STORE_PROJECT_MEDIA).getAll();
      req.onsuccess = () => {
        const items = (req.result as StoredProjectMedia[]) ?? [];
        items.sort((a, b) => a.createdAt - b.createdAt);
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function deleteProjectMedia(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PROJECT_MEDIA, 'readwrite');
    tx.objectStore(STORE_PROJECT_MEDIA).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Converts common YouTube or Vimeo share URLs into safe embed URLs.
 * Returns null if the URL should be rendered as a direct <video> source.
 */
export function getVideoEmbedUrl(rawUrl: string): string | null {
  try {
    const trimmed = rawUrl.trim();
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = url.searchParams.get('v');
      if (id) return `https://www.youtube.com/embed/${encodeURIComponent(id)}`;
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts[0] === 'shorts' || parts[0] === 'embed') {
        if (parts[1]) {
          return `https://www.youtube.com/embed/${encodeURIComponent(parts[1])}`;
        }
      }
    }

    if (host === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      if (id) return `https://www.youtube.com/embed/${encodeURIComponent(id)}`;
    }

    if (host === 'vimeo.com') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      if (id && /^\d+$/.test(id)) {
        return `https://player.vimeo.com/video/${id}`;
      }
    }

    return null;
  } catch {
    return null;
  }
}
