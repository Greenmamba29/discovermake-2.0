import { getTemplateBySlug } from "@/lib/templates";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Clock, Shield, Star, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TemplateActions } from "@/components/TemplateActions";
import BlueprintVisualization from "@/components/blueprint-visualization";
import { ReviewSection } from "@/components/review-section";

export default async function TemplateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const template = await getTemplateBySlug(slug);

    if (!template) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-slate-200">
            {/* Hero Section */}
            <div className="relative h-[400px] md:h-[500px] w-full bg-slate-900 overflow-hidden">
                <Image
                    src={template.coverImage}
                    alt={template.name}
                    fill
                    className="object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                <div className="absolute top-6 left-6 z-10">
                    <Link href="/templates" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/40 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 group">
                        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        Back to Directory
                    </Link>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-wrap gap-3 mb-4">
                            {template.badges?.map(b => (
                                <Badge key={b} className="capitalize">{b}</Badge>
                            ))}
                            <Badge variant="outline" className="border-green-400 text-green-400 bg-green-400/10">
                                Saves {template.monthlyHoursSaved}h/mo
                            </Badge>
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-4xl shadow-sm">
                            {template.name}
                        </h1>
                        <div className="flex items-center gap-6 text-slate-300 text-sm md:text-base">
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-blue-400" />
                                {template.setupTime} min setup
                            </div>
                            <div className="flex items-center gap-2">
                                <Zap className="w-4 h-4 text-yellow-400" />
                                {template.complexity}
                            </div>
                            <div className="flex items-center gap-2">
                                <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                                {template.averageRating} (120 reviews)
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Layout */}
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">

                {/* Left Column: Description */}
                <div className="lg:col-span-2 space-y-12">

                    {/* Logic Blueprint Section */}
                    <section>
                        <h2 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Logic Blueprint</h2>
                        <p className="text-slate-500 mb-4">Interactive preview of the automation flow.</p>
                        <BlueprintVisualization usedApps={template.requiredServices} />
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Overview</h2>
                        <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed">
                            <p className="whitespace-pre-wrap text-lg">{template.fullDescription}</p>

                            <div className="my-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800/50">
                                <h3 className="font-bold text-blue-700 dark:text-blue-300 mb-4 flex items-center gap-2">
                                    <Shield className="w-5 h-5" /> Why automate this?
                                </h3>
                                <ul className="space-y-3">
                                    <li className="flex gap-3">
                                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                                        <span>Save <strong>{template.monthlyHoursSaved} hours</strong> every month automatically.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                                        <span>Eliminate human error in data entry.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                                        <span>Focus on high-value strategy instead of repetitive tasks.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Required Apps</h2>
                        <div className="flex flex-wrap gap-4">
                            {template.requiredServices.map(app => (
                                <div key={app} className="flex items-center gap-3 p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm">
                                    <span className="font-semibold capitalize">{app}</span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Community Reviews Section */}
                    <section className="pt-12 border-t border-slate-100 dark:border-slate-800">
                        <ReviewSection templateId={template.slug} />
                    </section>
                </div>

                {/* Right Column: Sticky Action Card */}
                <div className="relative">
                    <div className="sticky top-8 space-y-6">
                        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none">
                            <div className="mb-6">
                                <div className="text-slate-500 text-sm mb-1">One-time purchase</div>
                                <div className="text-4xl font-bold text-slate-900 dark:text-white">
                                    {template.price === 0 ? "Free" : `$${template.price}`}
                                </div>
                            </div>

                            <TemplateActions hoursSaved={template.monthlyHoursSaved || 5} price={template.price} templateId={template.id} />

                            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Check className="w-4 h-4 text-green-500" /> Instant JSON Download
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Check className="w-4 h-4 text-green-500" /> Step-by-step PDF Guide
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Check className="w-4 h-4 text-green-500" /> 24/7 Support
                                </div>
                            </div>
                        </div>

                        {/* Revenue Potential Card (Time Wealth) */}
                        <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Zap className="w-24 h-24" />
                            </div>
                            <div className="relative z-10">
                                <h3 className="font-bold text-lg mb-2">ROI Calculator</h3>
                                <p className="text-slate-300 text-sm mb-4">
                                    If your time is worth $50/hr, this automation generates:
                                </p>
                                <div className="text-3xl font-bold text-green-400">
                                    ${(template.revenuePotential || ((template.monthlyHoursSaved || 5) * 50)).toLocaleString()}
                                    <span className="text-sm text-slate-400 font-normal ml-1">/ year</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
