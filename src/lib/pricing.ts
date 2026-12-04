import { getAllTemplates } from "@/lib/templates";
import { findBundle } from "@/lib/bundles";

export interface PricedItem {
    kind: "template" | "bundle";
    id: string;
    name: string;
    coverImage?: string;
    amountCents: number;
}

/**
 * Looks the price up on the server from the item's id. The browser never supplies
 * the amount: anything it sends as a price is ignored.
 */
export async function resolveCheckoutItem(input: { templateId?: unknown; bundleId?: unknown }): Promise<PricedItem | null> {
    if (input.bundleId !== undefined && input.bundleId !== null && input.bundleId !== "") {
        const bundle = findBundle(String(input.bundleId));
        if (!bundle) return null;
        return { kind: "bundle", id: String(bundle.id), name: bundle.title, coverImage: bundle.image, amountCents: Math.round(bundle.priceUsd * 100) };
    }
    if (typeof input.templateId === "string" && input.templateId) {
        const templates = await getAllTemplates();
        const t = templates.find((x) => x.id === input.templateId || x.slug === input.templateId);
        if (!t) return null;
        const price = Number(t.price) || 0;
        return { kind: "template", id: t.id, name: t.name, coverImage: t.coverImage, amountCents: Math.round(price * 100) };
    }
    return null;
}
