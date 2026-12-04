import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Package, ArrowRight } from "lucide-react";
import { BUNDLES } from "@/lib/bundles";


export default function BundlesPage() {
    return (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-black">
            <Navbar />
            <main className="flex-1 py-16 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold tracking-tight mb-4">Power Bundles</h1>
                        <p className="text-lg text-slate-500">Get complete systems for a fraction of the cost.</p>
                    </div>

                    <div className="grid gap-8">
                        {BUNDLES.map((bundle) => (
                            <div key={bundle.id} className="bg-white dark:bg-slate-900 rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-8 items-center">
                                <div className="w-full md:w-1/3 aspect-video bg-slate-100 rounded-xl overflow-hidden relative">
                                    <img src={bundle.image} alt={bundle.title} className="object-cover w-full h-full" />
                                    <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2">
                                        <Package className="w-3 h-3" /> BUNDLE
                                    </div>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <h2 className="text-2xl font-bold">{bundle.title}</h2>
                                    <p className="text-slate-500 dark:text-slate-400">{bundle.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {bundle.features.map(f => (
                                            <span key={f} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full text-xs font-medium">
                                                {f}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="w-full md:w-auto flex flex-col items-center md:items-end gap-4 min-w-[150px]">
                                    <div className="text-right">
                                        <div className="text-sm text-slate-400 line-through">${bundle.originalPriceUsd}</div>
                                        <div className="text-3xl font-bold text-blue-600">${bundle.priceUsd}</div>
                                    </div>
                                    <Button size="lg" className="w-full" asChild>
                                        <Link href={`/checkout?bundleId=${bundle.id}`}>
                                            Buy Bundle <ArrowRight className="ml-2 w-4 h-4" />
                                        </Link>
                                    </Button>
                                    <div className="text-xs text-green-600 font-bold">Save 50% Today</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
