"use client";

import { Template } from "@/types";
import { TemplateGrid } from "@/components/TemplateGrid";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, SlidersHorizontal, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TemplatesClientProps {
    templates: Template[];
}

export function TemplatesClient({ templates }: TemplatesClientProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);
    const [selectedApps, setSelectedApps] = useState<string[]>([]);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    // Extract Unique Data
    const categories = useMemo(() => ["All", ...Array.from(new Set(templates.map(t => t.category)))], [templates]);
    const apps = useMemo(() => {
        const allApps = templates.flatMap(t => t.requiredServices || t.tags || []);
        return Array.from(new Set(allApps)).slice(0, 20); // Top 20 for UI
    }, [templates]);

    // Filter Logic
    const filteredTemplates = useMemo(() => {
        return templates.filter(t => {
            const matchCategory = selectedCategory === "All" || t.category === selectedCategory;
            const matchDifficulty = selectedDifficulty.length === 0 || selectedDifficulty.includes(t.complexity);
            const matchApps = selectedApps.length === 0 || selectedApps.some(app => (t.requiredServices || []).includes(app));
            return matchCategory && matchDifficulty && matchApps;
        });
    }, [templates, selectedCategory, selectedDifficulty, selectedApps]);

    const toggleDifficulty = (d: string) => {
        setSelectedDifficulty(prev => prev.includes(d) ? prev.filter(i => i !== d) : [...prev, d]);
    };

    const toggleApp = (a: string) => {
        setSelectedApps(prev => prev.includes(a) ? prev.filter(i => i !== a) : [...prev, a]);
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Mobile Filter Toggle */}
            <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden flex items-center justify-center gap-2 w-full py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-medium"
            >
                <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>

            {/* Sidebar */}
            <aside className={`
                ${showMobileFilters ? 'block' : 'hidden'} lg:block 
                w-full lg:w-64 space-y-8 shrink-0 transition-all
            `}>
                {/* Apps Filter */}
                <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Apps</h3>
                    <div className="flex flex-wrap gap-2">
                        {apps.map(app => (
                            <Badge
                                key={app}
                                variant={selectedApps.includes(app) ? "default" : "outline"}
                                className="cursor-pointer capitalize hover:opacity-80 transition-opacity"
                                onClick={() => toggleApp(app)}
                            >
                                {app}
                                {selectedApps.includes(app) && <X className="w-3 h-3 ml-1" />}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Categories */}
                <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Categories</h3>
                    <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                        {categories.map(cat => (
                            <li
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`cursor-pointer transition-colors flex items-center justify-between
                                    ${selectedCategory === cat ? 'font-medium text-blue-600 dark:text-blue-400' : 'hover:text-slate-900 dark:hover:text-white'}
                                `}
                            >
                                {cat}
                                {selectedCategory === cat && <Check className="w-3.5 h-3.5" />}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Complexity */}
                <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Complexity</h3>
                    <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                        {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                            <li
                                key={level}
                                onClick={() => toggleDifficulty(level)}
                                className={`cursor-pointer flex items-center gap-2
                                     ${selectedDifficulty.includes(level) ? 'text-slate-900 dark:text-white font-medium' : 'hover:text-slate-900 dark:hover:text-white'}
                                `}
                            >
                                <div className={`w-4 h-4 rounded border flex items-center justify-center
                                    ${selectedDifficulty.includes(level) ? 'bg-blue-600 border-blue-600' : 'border-slate-300 dark:border-slate-600'}
                                `}>
                                    {selectedDifficulty.includes(level) && <Check className="w-3 h-3 text-white" />}
                                </div>
                                {level}
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>

            {/* Grid */}
            <div className="flex-1">
                <div className="mb-4 text-sm text-slate-500">
                    Showing {filteredTemplates.length} {filteredTemplates.length === 1 ? 'result' : 'results'}
                </div>
                <TemplateGrid templates={filteredTemplates} />
            </div>
        </div>
    );
}
