"use client";

import { useUserData } from "@/hooks/use-user-data";
import { useAuth } from "@/components/auth-provider";
import { Loader2, LayoutDashboard, Settings, Heart, Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ProtectedRoute } from "@/components/protected-route";
import { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function DashboardPage() {
    const { user } = useAuth();
    const { userData, loading: fetchingData } = useUserData();
    const [purchasedTemplates, setPurchasedTemplates] = useState<any[]>([]);
    const [loadingPurchases, setLoadingPurchases] = useState(true);

    useEffect(() => {
        const fetchPurchases = async () => {
            if (!user) return;
            try {
                const q = query(collection(db, "purchases"), where("uid", "==", user.uid));
                const snap = await getDocs(q);
                const purchases = snap.docs.map(doc => doc.data());
                setPurchasedTemplates(purchases);
            } catch (error) {
                console.error("Error fetching purchases:", error);
            } finally {
                setLoadingPurchases(false);
            }
        };
        fetchPurchases();
    }, [user]);

    if (fetchingData || loadingPurchases) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="animate-spin h-8 w-8 text-blue-600" />
            </div>
        );
    }

    return (
        <ProtectedRoute>
            <main className="min-h-screen bg-slate-50 dark:bg-black p-4 md:p-8">
                <div className="max-w-6xl mx-auto space-y-8">
                    {/* Header */}
                    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
                            <p className="text-slate-500 dark:text-slate-400">Welcome back, {user?.displayName || user?.email}</p>
                        </div>
                        <div className="flex gap-3">
                            <Button variant="outline" asChild>
                                <Link href="/templates">Browse Templates</Link>
                            </Button>
                            <Button asChild>
                                <Link href="/settings">
                                    <Settings className="mr-2 h-4 w-4" /> Settings
                                </Link>
                            </Button>
                        </div>
                    </header>

                    {/* Stats / Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                                    <Download className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500">Total Downloads</p>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{userData?.downloads || 0}</h3>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-pink-100 dark:bg-pink-900/30 rounded-lg text-pink-600 dark:text-pink-400">
                                    <Heart className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500">Saved Templates</p>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{userData?.saved_templates?.length || 0}</h3>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
                                    <LayoutDashboard className="h-6 w-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500">Active Subscription</p>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white capitalize">{userData?.subscription_tier || "Free"}</h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Recent Configs / Helpers */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                                <h2 className="text-lg font-bold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
                                    <Download className="h-5 w-5 text-blue-600" />
                                    Your Purchased Templates
                                </h2>

                                {purchasedTemplates.length === 0 ? (
                                    <div className="p-8 text-center text-slate-500 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-dashed border-slate-200 dark:border-slate-800">
                                        <p>You haven't purchased any templates yet.</p>
                                        <Button variant="link" className="mt-2 text-blue-600" asChild>
                                            <Link href="/templates">Explore Marketplace &rarr;</Link>
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {purchasedTemplates.map((purchase, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800">
                                                <div>
                                                    <h3 className="font-bold text-slate-900 dark:text-white">{purchase.templateId.replace(/-/g, ' ')}</h3>
                                                    <p className="text-xs text-slate-500">Purchased on {new Date(purchase.createdAt?.toDate?.() || Date.now()).toLocaleDateString()}</p>
                                                </div>
                                                <Button size="sm" variant="ghost" asChild>
                                                    <Link href={`/templates/${purchase.templateId}`}>
                                                        View <ExternalLink className="ml-2 h-3 w-3" />
                                                    </Link>
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Quick Profile */}
                        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
                            <h2 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Profile</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Email</label>
                                    <p className="text-slate-900 dark:text-white">{user?.email}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-500 uppercase">Member Since</label>
                                    <p className="text-slate-900 dark:text-white">{userData?.createdAt ? (typeof userData.createdAt === 'string' ? new Date(userData.createdAt).toLocaleDateString() : userData.createdAt.toDate?.().toLocaleDateString() || new Date().toLocaleDateString()) : new Date(user?.metadata.creationTime || Date.now()).toLocaleDateString()}</p>
                                </div>
                                <Button variant="outline" className="w-full text-xs" size="sm" asChild>
                                    <Link href="/settings">Edit Profile</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </ProtectedRoute>
    );
}
