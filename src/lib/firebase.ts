import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut, 
  onAuthStateChanged, 
  User, 
  Auth 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  deleteDoc, 
  doc, 
  onSnapshot, 
  query, 
  orderBy, 
  Firestore,
  serverTimestamp
} from 'firebase/firestore';
import { Listing } from '../types';
import { INITIAL_LISTINGS } from '../data/initialListings';

// Default / environment variable configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyA-eG3Roi1iQN7sef1i9cW83a9WSwy126A",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "marketplace-27d17.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "marketplace-27d17",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "marketplace-27d17.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "91863941088",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:91863941088:web:8255f160cd56f0a907f585"
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && 
  firebaseConfig.projectId && 
  firebaseConfig.apiKey !== "YOUR_API_KEY"
);

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (e) {
    console.error("Firebase init error:", e);
  }
}

export { auth, db };

export const googleProvider = new GoogleAuthProvider();

// Local Sync Store Fallback for offline/unconfigured environment
const LOCAL_STORE_KEY = 'campus_marketplace_firestore_cache';

const getLocalListings = (): Listing[] => {
  try {
    const saved = localStorage.getItem(LOCAL_STORE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Error reading local listings", e);
  }
  return INITIAL_LISTINGS;
};

const saveLocalListings = (items: Listing[]) => {
  try {
    localStorage.setItem(LOCAL_STORE_KEY, JSON.stringify(items));
  } catch (e) {
    console.error("Error saving local listings", e);
  }
};

const localListeners = new Set<(listings: Listing[]) => void>();

const notifyLocalListeners = (items: Listing[]) => {
  localListeners.forEach(listener => listener(items));
};

// Real-time listener for listings
export const subscribeToListings = (callback: (listings: Listing[]) => void): (() => void) => {
  if (db && isFirebaseConfigured) {
    try {
      const q = query(collection(db, 'listings'), orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const fetched: Listing[] = snapshot.docs.map((docSnap) => {
            const data = docSnap.data();
            let formattedDate = 'Just now';
            if (data.createdAt) {
              if (typeof data.createdAt.toDate === 'function') {
                formattedDate = new Date(data.createdAt.toDate()).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short'
                });
              } else if (typeof data.createdAt === 'string') {
                formattedDate = data.createdAt;
              }
            }
            return {
              id: docSnap.id,
              name: data.name || 'Untitled',
              category: data.category || 'Other',
              price: Number(data.price) || 0,
              condition: data.condition || 'Good',
              description: data.description || '',
              imageUrl: data.imageUrl || '',
              imageBase64: data.imageBase64 || undefined,
              sellerId: data.sellerId || '',
              sellerName: data.sellerName || 'Campus Student',
              sellerHostel: data.sellerHostel || 'Hostel',
              contactNumber: data.contactNumber || '',
              sellerPhoto: data.sellerPhoto || undefined,
              createdAt: formattedDate,
              isNew: data.isNew || false,
            } as Listing;
          });
          callback(fetched);
        },
        (error) => {
          console.warn("Firestore onSnapshot error, falling back to local store:", error);
          const items = getLocalListings();
          callback(items);
        }
      );
      return unsubscribe;
    } catch (err) {
      console.warn("Firestore subscription error:", err);
    }
  }

  // Fallback to local store
  const items = getLocalListings();
  callback(items);
  localListeners.add(callback);
  return () => {
    localListeners.delete(callback);
  };
};

// Add listing to Firestore (or local store)
export const addListingToFirestore = async (newListingData: Omit<Listing, 'id'>): Promise<string> => {
  if (db && isFirebaseConfigured) {
    try {
      const docRef = await addDoc(collection(db, 'listings'), {
        ...newListingData,
        createdAt: serverTimestamp(),
      });
      return docRef.id;
    } catch (err) {
      console.warn("Failed to add to Firestore, adding to local store instead:", err);
    }
  }

  // Fallback local store write
  const items = getLocalListings();
  const newId = `list-${Date.now()}`;
  const fullListing: Listing = {
    ...newListingData,
    id: newId,
    createdAt: 'Just now',
    isNew: true,
  };
  const updated = [fullListing, ...items];
  saveLocalListings(updated);
  notifyLocalListeners(updated);
  return newId;
};

// Delete listing from Firestore (or local store)
export const deleteListingFromFirestore = async (listingId: string): Promise<void> => {
  if (db && isFirebaseConfigured) {
    try {
      await deleteDoc(doc(db, 'listings', listingId));
      return;
    } catch (err) {
      console.warn("Failed to delete from Firestore, deleting from local store:", err);
    }
  }

  const items = getLocalListings();
  const updated = items.filter(item => item.id !== listingId);
  saveLocalListings(updated);
  notifyLocalListeners(updated);
};
