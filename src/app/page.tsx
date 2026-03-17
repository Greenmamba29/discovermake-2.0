import { Hero } from "@/components/marketing/hero";
import { BentoGrid, BentoGridItem } from "@/components/marketing/bento-grid";
import { Zap, BarChart, Shield, Globe } from "lucide-react";

export default function Home() {
    return (
        <main className="min-h-screen bg-background selection:bg-primary/30">

            {/* Hero Section */}
            <Hero />

            {/* Features Section using Bento Grid */}
            <section className="py-24 px-4 relative z-10">
                <div className="max-w-7xl mx-auto mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                        Why Top Builders Choose <span className="text-primary">DiscoverMake</span>
                    </h2>
                    <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
                        Stop building from scratch. Access the world&apos;s largest library of verified automation architecture.
                    </p>
                </div>

                <BentoGrid className="max-w-6xl mx-auto">
                    <BentoGridItem
                        title="Instant Deployment"
                        description="One-click JSON import directly to your Make.com account. No more manual node configuration."
                        header={<div className="flex-1 w-full h-32 rounded-lg bg-gradient-to-br from-primary/20 to-transparent" />}
                        icon={<Zap className="h-6 w-6 text-primary" />}
                        className="md:col-span-1"
                    />
                    <BentoGridItem
                        title="Enterprise Grade Security"
                        description="All templates are vetted by our security team to ensure no data leaks or vulnerabilities."
                        header={<div className="flex-1 w-full h-32 rounded-lg bg-gradient-to-br from-green-500/20 to-transparent" />}
                        icon={<Shield className="h-6 w-6 text-green-500" />}
                        className="md:col-span-1"
                    />
                    <BentoGridItem
                        title="Global Scaling"
                        description="Architectures designed to handle millions of webhooks without breaking."
                        header={<div className="flex-1 w-full h-32 rounded-lg bg-gradient-to-br from-blue-500/20 to-transparent" />}
                        icon={<Globe className="h-6 w-6 text-blue-500" />}
                        className="md:col-span-1"
                    />
                    <BentoGridItem
                        title="Analytics Dashboard"
                        description="Track your automation ROI with our built-in performance suite."
                        header={<div className="flex-1 w-full h-32 rounded-lg bg-gradient-to-br from-orange-500/20 to-transparent" />}
                        icon={<BarChart className="h-6 w-6 text-orange-500" />}
                        className="md:col-span-3"
                    />
                </BentoGrid>
            </section>

        </main>
    );
}
