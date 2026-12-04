import { db } from "./firebase";
import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    collection,
    query,
    where,
    getDocs,
    Timestamp,
    serverTimestamp
} from "firebase/firestore";

export interface UserProfile {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL?: string | null;
    role: "user" | "admin" | "agency";
    createdAt: any;
    lastLogin: any;
    is_agency_partner?: boolean;
    subscription_tier?: "free" | "pro" | "agency";
    stripeCustomerId?: string;
    saved_templates?: string[];
    downloads?: number;
}

export interface Review {
    id?: string;
    templateId: string;
    uid: string;
    displayName: string;
    rating: number; // 1-5
    comment: string;
    createdAt: any;
    isVerifiedPurchase: boolean;
}

export const syncUserProfile = async (user: any) => {
    if (!db || !user) return null;

    const userDocRef = doc(db, "users", user.uid);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
        const newProfile: UserProfile = {
            uid: user.uid,
            email: user.email,
            displayName: user.displayName,
            photoURL: user.photoURL,
            role: "user",
            createdAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
            saved_templates: []
        };
        await setDoc(userDocRef, newProfile);
        return newProfile;
    } else {
        // Update last login
        await updateDoc(userDocRef, {
            lastLogin: serverTimestamp()
        });
        return userDoc.data() as UserProfile;
    }
};

export const getUserProfile = async (uid: string) => {
    if (!db) return null;
    const userDoc = await getDoc(doc(db, "users", uid));
    return userDoc.exists() ? (userDoc.data() as UserProfile) : null;
};

export const toggleSavedTemplate = async (uid: string, templateId: string) => {
    if (!db) return;
    const userDocRef = doc(db, "users", uid);
    const userDoc = await getDoc(userDocRef);

    if (userDoc.exists()) {
        const data = userDoc.data() as UserProfile;
        const savedTemplates = data.saved_templates || [];
        const index = savedTemplates.indexOf(templateId);

        if (index > -1) {
            savedTemplates.splice(index, 1);
        } else {
            savedTemplates.push(templateId);
        }

        await updateDoc(userDocRef, { saved_templates: savedTemplates });
    }
};

export const addReview = async (review: Omit<Review, "id" | "createdAt" | "isVerifiedPurchase">) => {
    if (!db) return;
    const reviewsRef = collection(db, "reviews");
    // In a real app, you'd check if they purchased it for isVerifiedPurchase
    const newReview = {
        ...review,
        createdAt: serverTimestamp(),
        isVerifiedPurchase: false // Default to false for now
    };
    await setDoc(doc(reviewsRef), newReview);
};

export const getReviews = async (templateId: string) => {
    if (!db) return [];
    const reviewsRef = collection(db, "reviews");
    const q = query(reviewsRef, where("templateId", "==", templateId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Review[];
};

export const recordPurchase = async (uid: string, templateId: string, amount: number, stripeSessionId?: string) => {
    if (!db) return;
    const purchasesRef = collection(db, "purchases");
    await setDoc(doc(purchasesRef), {
        uid,
        templateId,
        amount,
        stripeSessionId,
        status: "complete",
        createdAt: serverTimestamp()
    });

    // Also increment user download count
    const userDocRef = doc(db, "users", uid);
    const userDoc = await getDoc(userDocRef);
    if (userDoc.exists()) {
        const currentDownloads = userDoc.data().downloads || 0;
        await updateDoc(userDocRef, { downloads: currentDownloads + 1 });
    }
};
