// Single source of truth for bundle prices: the bundles page displays these and the
// checkout API charges them, so the two can never disagree.
export interface Bundle {
    id: number;
    title: string;
    description: string;
    priceUsd: number;
    originalPriceUsd: number;
    image: string;
    features: string[];
}

export const BUNDLES: Bundle[] = [
    {
        id: 1,
        title: "The Agency Start-Kit",
        description: "Everything you need to run an automated marketing agency. Includes 10 core workflows.",
        priceUsd: 199,
        originalPriceUsd: 450,
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1632",
        features: ["Client Onboarding", "Invoicing System", "Social Media Scheduler", "Lead Enrichment"]
    },
    {
        id: 2,
        title: "E-Commerce Titan",
        description: "Scale your Shopify store on autopilot. Customer support, inventory, and marketing automation.",
        priceUsd: 299,
        originalPriceUsd: 600,
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=1770",
        features: ["Cart Recovery", "Order Sync", "Review Requests", "Support Ticket Routing"]
    },
    {
        id: 3,
        title: "Content Machine",
        description: "Turn one piece of content into 50. The ultimate repurposing workflow suite.",
        priceUsd: 149,
        originalPriceUsd: 300,
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1770",
        features: ["YouTube to Blog", "Audio to Social", "Newsletter Gen", "Auto-Posting"]
    }
];

export function findBundle(id: string | number | null | undefined): Bundle | undefined {
    if (id === null || id === undefined || id === "") return undefined;
    return BUNDLES.find((b) => String(b.id) === String(id));
}
