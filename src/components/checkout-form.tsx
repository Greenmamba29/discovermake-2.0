"use client";

import { useEffect, useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function CheckoutForm({ price }: { price: number }) {
    const stripe = useStripe();
    const elements = useElements();
    const [message, setMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setIsLoading(true);

        const { error } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                return_url: `${window.location.origin}/success`,
            },
        });

        if (error.type === "card_error" || error.type === "validation_error") {
            setMessage(error.message || "An unexpected error occurred.");
        } else {
            setMessage("An unexpected error occurred.");
        }

        setIsLoading(false);
    };

    return (
        <form id="payment-form" onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <PaymentElement id="payment-element" options={{ layout: "tabs" }} />
            </div>

            {message && <div id="payment-message" className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">{message}</div>}

            <Button
                disabled={isLoading || !stripe || !elements}
                id="submit"
                className="w-full h-14 text-lg font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-xl shadow-indigo-500/25 transition-all active:scale-[0.98]"
            >
                {isLoading ? (
                    <div className="flex items-center gap-2">
                        <Loader2 className="animate-spin w-5 h-5" />
                        <span>Processing...</span>
                    </div>
                ) : `Pay $${price.toFixed(2)}`}
            </Button>

            <p className="text-[10px] text-center text-slate-400 uppercase tracking-widest font-semibold">
                Powered by Stripe • Secure Encryption
            </p>
        </form>
    );
}
