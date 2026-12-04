"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Download, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { useRouter } from "next/navigation";

function SuccessPageContent() {
    const searchParams = useSearchParams();
    const { user, loading } = useAuth();
    // Payment intent logic would go here to confirm status

    const router = useRouter();

    if (!loading && !user) {
        // Maybe they bought as guest? Or redirect.
        // For now, assume logged in.
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-black">
            <Navbar />
            <main className="flex-1 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 text-center">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-8 h-8" />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Payment Successful!</h1>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                        Thank you for your purchase. Your time wealth just increased.
                    </p>

                    <div className="space-y-4">
                        <Button className="w-full h-12 text-base" asChild>
                            <a href="/downloads/premium-template.json" download>
                                <Download className="mr-2 h-5 w-5" /> Download Template
                            </a>
                        </Button>
                        <Button variant="outline" className="w-full h-12 text-base" asChild>
                            <Link href="/templates">
                                Browse More <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div className="min-h-screen" />}>
            <SuccessPageContent />
        </Suspense>
    );
}
