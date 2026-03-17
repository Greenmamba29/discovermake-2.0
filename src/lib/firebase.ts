import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Singleton pattern to avoid re-initialization
const isConfigValid = firebaseConfig.apiKey && !firebaseConfig.apiKey.includes('MOCK_KEY');

let app: any = null;
let auth: any = null;
let db: any = null;
let analytics: any = null;

if (isConfigValid) {
    try {
        app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
        auth = getAuth(app);
        db = getFirestore(app);

        // Analytics only works in browser environment
        if (typeof window !== 'undefined') {
            analytics = getAnalytics(app);
        }
    } catch (e) {
        console.error("Firebase Init Failed:", e);
    }
} else {
    // Only warn in dev to avoid log noise in builds if intended
    if (process.env.NODE_ENV === 'development') {
        console.warn("Firebase keys missing. Auth/DB disabled.");
    }
}

export { app, auth, db, analytics };
