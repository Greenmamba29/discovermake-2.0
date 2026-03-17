
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, CheckCircle, AlertCircle, Database, Server, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils'; // Assuming this exists, if not I'll remove
import { MotionBox, MotionText, FadeIn } from '@/components/ui/motion-primitives';

export default function AdminDashboard() {
    const [isSyncing, setIsSyncing] = useState(false);
    const [lastSync, setLastSync] = useState<string | null>('Today, 10:42 AM');
    const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleSync = async () => {
        setIsSyncing(true);
        setSyncStatus('idle');

        // Real API call to our own backend route
        try {
            // We need to fetch 8000+ templates. 8000 / 50 = 160 pages.
            // For the demo/prototype, let's fetch the first 5 pages (250 templates) to prove it works
            // In production, you would run this background job.

            const TOTAL_PAGES_TO_FETCH = 5;

            for (let i = 0; i < TOTAL_PAGES_TO_FETCH; i++) {
                const offset = i * 50;
                console.log(`Syncing batch ${i + 1}/${TOTAL_PAGES_TO_FETCH} (Offset: ${offset})...`);

                const response = await fetch('/api/webhooks/make-sync', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        webhookUrl: 'https://hook.us1.make.com/your-webhook-id', // Grab from input in real app
                        offset: offset
                    })
                });

                if (!response.ok) throw new Error(`Batch ${i} failed`);

                // Optional: Update UI with progress?
                setLastSync(`Synced ${offset + 50} templates...`);
                // Wait a bit to not rate limit the webhook
                await new Promise(r => setTimeout(r, 1000));
            }

            setLastSync('Just now (250 templates updated)');
            setSyncStatus('success');
        } catch (error) {
            console.error(error);
            setSyncStatus('error');
        } finally {
            setIsSyncing(false);
        }
    };

    const downloadData = (format: 'csv' | 'json') => {
        // Mock data for demo - in real app this would fetch from API/DB
        const data = [
            { id: 1, name: "Notion to Slack Sync", tools: ["Notion", "Slack"], downloads: 1240 },
            { id: 2, name: "Instagram Auto-Reply", tools: ["Instagram", "ChatGPT"], downloads: 850 },
            { id: 3, name: "Lead Scoring", tools: ["HubSpot", "Clearbit"], downloads: 2100 },
        ];

        let content = '';
        let filename = `templates_export_${new Date().toISOString().split('T')[0]}`;
        let type = '';

        if (format === 'json') {
            content = JSON.stringify(data, null, 2);
            filename += '.json';
            type = 'application/json';
        } else {
            // Simple CSV conversion
            const headers = Object.keys(data[0]).join(',');
            const rows = data.map(row => Object.values(row).map(v => Array.isArray(v) ? `"${v.join(',')}"` : v).join(','));
            content = [headers, ...rows].join('\n');
            filename += '.csv';
            type = 'text/csv';
        }

        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white p-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-12">

                {/* Header */}
                <div className="flex justify-between items-end border-b border-white/10 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                            Admin Control Center
                        </h1>
                        <p className="text-slate-400 mt-2">Manage your DiscoverMake platform data and configurations.</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        System Operational
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard
                        icon={<Database className="w-6 h-6 text-blue-400" />}
                        label="Total Templates"
                        value="8,421"
                        trend="+12 this week"
                    />
                    <StatCard
                        icon={<Server className="w-6 h-6 text-purple-400" />}
                        label="API Requests"
                        value="142k"
                        trend="99.9% uptime"
                    />
                    <StatCard
                        icon={<Smartphone className="w-6 h-6 text-pink-400" />}
                        label="Active Users"
                        value="1,204"
                        trend="+18% vs last mo"
                    />
                </div>

                {/* Sync Control Section */}
                <MotionBox
                    className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 backdrop-blur-xl relative overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div className="max-w-xl">
                            <h2 className="text-2xl font-semibold text-white mb-2 flex items-center gap-2">
                                <RefreshCw className={cn("w-6 h-6", isSyncing && "animate-spin")} />
                                Identify & Sync Templates
                            </h2>
                            <p className="text-slate-400 leading-relaxed">
                                Trigger the <span className="text-blue-300 font-mono">Make.com Master Scenario</span> to fetch the latest public templates.
                                This will scrape the directory, process metadata, and update your local database (or Airtable).
                            </p>
                            <div className="mt-4 flex items-center gap-4 text-sm text-slate-500 font-mono">
                                <span>Last run: {lastSync}</span>
                                {syncStatus === 'success' && <span className="text-green-400 flex items-center gap-1"><CheckCircle className="w-4 h-4" /> Success</span>}
                                {syncStatus === 'error' && <span className="text-red-400 flex items-center gap-1"><AlertCircle className="w-4 h-4" /> Failed</span>}
                            </div>
                        </div>

                        <button
                            onClick={handleSync}
                            disabled={isSyncing}
                            className={cn(
                                "group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-lg shadow-lg shadow-blue-500/20 transition-all hover:scale-105 hover:shadow-blue-500/40 active:scale-95",
                                isSyncing && "opacity-70 cursor-wait"
                            )}
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isSyncing ? 'Syncing...' : 'Run Update Sequence'}
                                {!isSyncing && <Server className="w-5 h-5 group-hover:rotate-12 transition-transform" />}
                            </span>
                        </button>
                    </div>
                </MotionBox>

                {/* Quick Actions */}
                <div className="flex justify-end gap-4">
                     <button
                        onClick={async () => {
                             setIsSyncing(true);
                             try {
                                 // Call an API route that runs the indexer script
                                 // For now we will simulate it or call the same hook logic
                                 // In a real app we'd have a specific route
                                 const res = await fetch('/api/webhooks/make-sync', {
                                     method: 'POST',
                                     body: JSON.stringify({ action: 'reindex_db', webhookUrl: 'skip' })
                                 });
                                 if(res.ok) setSyncStatus('success');
                             } finally { setIsSyncing(false); }
                        }}
                        className="text-xs font-mono text-slate-500 hover:text-blue-400 underline"
                     >
                        Re-Generate Search Index
                     </button>

                    <button
                        onClick={async () => {
                            setIsSyncing(true);
                            try {
                                const res = await fetch('/api/webhooks/make-sync', {
                                    method: 'POST',
                                    body: JSON.stringify({ action: 'import_seed', webhookUrl: 'skip' })
                                });
                                if (res.ok) setSyncStatus('success'); else setSyncStatus('error');
                            } finally { setIsSyncing(false); }
                        }}
                        className="text-xs font-mono text-slate-500 hover:text-blue-400 underline"
                    >
                        Force Import Local Seed Data
                    </button>
                </div>

                {/* Export Control Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <MotionBox
                        className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl hover:bg-slate-900/60 transition-colors flex flex-col justify-between"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-green-500/10 rounded-lg">
                                    <Database className="w-6 h-6 text-green-400" />
                                </div>
                                <h3 className="text-xl font-semibold text-white">Export Database</h3>
                            </div>
                            <p className="text-slate-400 text-sm mb-6">
                                Download the current template dataset to back up your work or import into another tool (e.g., Google Sheets).
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => downloadData('csv')}
                                className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium text-sm transition-colors border border-white/10"
                            >
                                Download CSV
                            </button>
                            <button
                                onClick={() => downloadData('json')}
                                className="flex-1 py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium text-sm transition-colors border border-white/10"
                            >
                                Download JSON
                            </button>
                        </div>
                    </MotionBox>

                    {/* Configuration (Moved here) */}
                    <div className="p-6 rounded-2xl border border-white/5 bg-slate-900/40">
                        <h3 className="text-lg font-semibold mb-4 text-slate-300">Webhook Configuration</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs uppercase tracking-wider text-slate-500 font-bold block mb-1">Make.com Trigger URL</label>
                                <input
                                    type="text"
                                    defaultValue="https://hook.us1.make.com/your-webhook-id"
                                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-300 font-mono text-sm focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* System Logs */}
                <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02]">
                    <h3 className="text-lg font-semibold mb-4 text-slate-300">System Logs</h3>
                    <div className="bg-slate-950 rounded-lg p-4 h-48 overflow-y-auto font-mono text-xs text-slate-400 space-y-2 border border-black/50 shadow-inner">
                        <p><span className="text-green-500">[10:42:01]</span> Sync started by admin...</p>
                        <p><span className="text-blue-500">[10:42:05]</span> Webhook sent to Make.com (200 OK)</p>
                        <p><span className="text-blue-500">[10:42:15]</span> Received batch 1 (50 items)</p>
                        <p><span className="text-blue-500">[10:42:18]</span> Received batch 2 (50 items)</p>
                        <p><span className="text-green-500">[10:42:22]</span> Sync completed successfully.</p>
                        <p><span className="text-slate-600">[10:00:00]</span> System initialized.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}

function StatCard({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string, trend: string }) {
    return (
        <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl hover:bg-slate-900/60 transition-colors">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-slate-800 rounded-lg">{icon}</div>
                <span className="text-xs font-mono text-green-400 bg-green-500/10 px-2 py-1 rounded-full">{trend}</span>
            </div>
            <div className="text-3xl font-bold text-white mb-1">{value}</div>
            <div className="text-sm text-slate-400">{label}</div>
        </div>
    );
}
