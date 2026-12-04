"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { MOCK_TEMPLATES } from "@/lib/mock-data"
import { Shield, Lock, CheckCircle2, Loader2 } from "lucide-react"
import Link from "next/link"
import { loadStripe } from "@stripe/stripe-js"
import { Elements } from "@stripe/react-stripe-js"
import { CheckoutForm } from "@/components/checkout-form"
import { Suspense, useEffect, useState } from "react"
import { useAuth } from "@/components/auth-provider"

// Initialize Stripe outside render to avoid recreation
const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
    ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
    : null;

function CheckoutContent() {
    const searchParams = useSearchParams()
    // The server prices the item from its id; the URL carries no amount.
    const templateId = searchParams.get("templateId")
    const bundleId = searchParams.get("bundleId")
    const [item, setItem] = useState<{ name: string; coverImage?: string; amount: number } | null>(null)
    const [checkoutError, setCheckoutError] = useState<string | null>(null)
    const price = item?.amount ?? 0

    const { user, loading } = useAuth();
    const router = useRouter();
    const [clientSecret, setClientSecret] = useState("");

    // Auth Guard
    useEffect(() => {
        if (!loading && !user) {
            router.push("/login?redirect=/checkout");
        }
    }, [user, loading, router]);


    // Fetch PaymentIntent 
    useEffect(() => {
        if (user && stripePromise) {
            fetch("/api/checkout/create-payment-intent", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ templateId, bundleId }),
            })
                .then((res) => res.json())
                .then((data) => {
                    if (data.clientSecret) {
                        setClientSecret(data.clientSecret);
                        setItem(data.item);
                    } else {
                        setCheckoutError(data.error || "Could not start checkout.");
                    }
                })
                .catch(() => setCheckoutError("Could not start checkout."));
        }
    }, [user, templateId, bundleId]);

    // Template Data Mock (Visuals)
    const template = {
        name: item?.name ?? "Loading…",
        coverImage: item?.coverImage || "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
        price: price
    };

    if (loading || !user) return <div className="min-h-screen flex items-center justify-center">Loading user...</div>;

    const appearance = {
        theme: 'stripe' as const,
    };
    const options = {
        clientSecret,
        appearance,
    };

    return (
        <div className="flex min-h-screen flex-col bg-slate-50">
            <Navbar />

            <main className="flex-1 py-12">
                <div className="container px-4 md:px-6 max-w-4xl mx-auto">
                    {/* Progress Stepper */}
                    <div className="flex items-center justify-center mb-12">
                        <div className="flex items-center gap-4 group">
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-bold">1</div>
                                <span className="text-sm font-medium text-slate-900">Auth</span>
                            </div>
                            <div className="h-[2px] w-12 bg-green-500" />
                            <div className="flex items-center gap-2">
                                <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold shadow-lg shadow-indigo-500/30">2</div>
                                <span className="text-sm font-bold text-slate-900">Payment</span>
                            </div>
                            <div className="h-[2px] w-12 bg-slate-200" />
                            <div className="flex items-center gap-2 grayscale brightness-125 opacity-50">
                                <div className="h-8 w-8 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-sm font-bold">3</div>
                                <span className="text-sm font-medium text-slate-500">Success</span>
                            </div>
                        </div>
                    </div>

                    <h1 className="text-3xl font-extrabold mb-1 tracking-tight text-slate-900">Complete Purchase</h1>
                    <p className="text-slate-500 mb-8">Secure your premium automation template</p>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Payment Column */}
                        <div className="space-y-6">
                            {!stripePromise ? (
                                <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-800">
                                    <h3 className="font-bold mb-2">Stripe Configuration Missing</h3>
                                    <p>Please add <code>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> to your .env.local file to enable payments.</p>
                                </div>
                            ) : (
                                <div className="bg-white p-6 rounded-xl border shadow-sm">
                                    {clientSecret ? (
                                        <Elements options={options} stripe={stripePromise}>
                                            <CheckoutForm price={price} />
                                        </Elements>
                                    ) : checkoutError ? (
                                        <div role="alert" className="text-center py-12 text-red-600">
                                            <p className="font-medium">{checkoutError}</p>
                                            <Link href="/templates" className="text-sm underline mt-2 inline-block">Back to templates</Link>
                                        </div>
                                    ) : (
                                        <div className="text-center py-12 text-slate-500">
                                            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
                                            <p>Initializing secure payment...</p>
                                            <p className="text-xs mt-2 text-slate-400">(Backend PaymentIntent API needed to render form)</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Order Summary Column */}
                        <div>
                            <div className="bg-white p-6 rounded-xl border shadow-sm sticky top-24">
                                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                                <div className="flex items-center gap-4 mb-4 pb-4 border-b">
                                    <div className="h-16 w-16 bg-slate-200 rounded-md overflow-hidden relative">
                                        <img src={template.coverImage} className="w-full h-full object-cover" alt="Template" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium">{template.name}</h3>
                                        <p className="text-sm text-muted-foreground">Single License</p>
                                    </div>
                                </div>

                                <div className="space-y-2 mb-6 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-slate-600">Subtotal</span>
                                        <span>${price.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                                        <span>Total</span>
                                        <span>${price.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                                    <Shield className="w-3 h-3" />
                                    Secure 256-bit SSL Encrypted Payment
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-slate-400" /></div>}>
            <CheckoutContent />
        </Suspense>
    )
}
