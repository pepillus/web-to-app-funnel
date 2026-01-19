"use client";

import { useState, useMemo } from 'react';
import { useSessions, SessionLog } from '@/context/FunnelContext';
import { Users, TrendingUp, DollarSign, Clock, Filter } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
    const allSessions = useSessions();
    const [dateFilter, setDateFilter] = useState<'today' | '7days'>('today');
    const [sourceFilter, setSourceFilter] = useState<'all' | 'Meta' | 'TikTok' | 'Google'>('all');

    // Filter sessions
    const filteredSessions = useMemo(() => {
        let filtered = [...allSessions];

        // Date filter
        const now = Date.now();
        const oneDayMs = 24 * 60 * 60 * 1000;
        if (dateFilter === 'today') {
            filtered = filtered.filter(s => now - s.startTime < oneDayMs);
        } else {
            filtered = filtered.filter(s => now - s.startTime < 7 * oneDayMs);
        }

        // Source filter
        if (sourceFilter !== 'all') {
            filtered = filtered.filter(s => s.trafficSource === sourceFilter);
        }

        return filtered.sort((a, b) => b.startTime - a.startTime);
    }, [allSessions, dateFilter, sourceFilter]);

    // Calculate KPIs
    const kpis = useMemo(() => {
        const total = filteredSessions.length;
        const completed = filteredSessions.filter(s => s.status === 'completed').length;
        const conversionRate = total > 0 ? (completed / total) * 100 : 0;

        // Calculate revenue (mock prices)
        const planPrices = { free: 0, pro: 29, enterprise: 99 };
        const revenue = filteredSessions.reduce((sum, s) => {
            if (s.selectedPlan && s.status === 'completed') {
                return sum + (planPrices[s.selectedPlan as keyof typeof planPrices] || 0);
            }
            return sum;
        }, 0);

        // Average completion time
        const completedWithTime = filteredSessions.filter(s => s.status === 'completed' && s.endTime);
        const avgTime = completedWithTime.length > 0
            ? completedWithTime.reduce((sum, s) => sum + (s.endTime! - s.startTime), 0) / completedWithTime.length
            : 0;

        return {
            totalVisitors: total,
            conversionRate: conversionRate.toFixed(1),
            revenue,
            avgCompletionTime: Math.round(avgTime / 1000), // in seconds
        };
    }, [filteredSessions]);

    // Funnel breakdown
    const funnelData = useMemo(() => {
        const total = filteredSessions.length;
        if (total === 0) return [];

        const stepCounts = {
            Landing: filteredSessions.filter(s => s.currentStep >= 1).length,
            Quiz: filteredSessions.filter(s => s.currentStep >= 2).length,
            Analysis: filteredSessions.filter(s => s.currentStep >= 3).length,
            Pricing: filteredSessions.filter(s => s.currentStep >= 4).length,
            Success: filteredSessions.filter(s => s.currentStep >= 5).length,
        };

        return Object.entries(stepCounts).map(([step, count]) => ({
            step,
            count,
            percentage: ((count / total) * 100).toFixed(1),
        }));
    }, [filteredSessions]);

    // Traffic breakdown
    const trafficData = useMemo(() => {
        const total = filteredSessions.length;
        if (total === 0) return [];

        const sourceCounts = {
            Meta: filteredSessions.filter(s => s.trafficSource === 'Meta').length,
            TikTok: filteredSessions.filter(s => s.trafficSource === 'TikTok').length,
            Google: filteredSessions.filter(s => s.trafficSource === 'Google').length,
        };

        return Object.entries(sourceCounts).map(([source, count]) => ({
            source,
            count,
            percentage: ((count / total) * 100).toFixed(1),
        }));
    }, [filteredSessions]);

    return (
        <div className="fixed inset-0 z-50 bg-white overflow-auto">
            <div className="w-full px-4 py-6 md:px-6 md:py-8 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 md:mb-8">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">Admin Dashboard</h1>
                            <p className="text-xs md:text-sm text-gray-500">Funnel Performance Analytics</p>
                        </div>
                        <Link
                            href="/"
                            className="text-xs md:text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors self-start sm:self-auto"
                        >
                            ← Back to Funnel
                        </Link>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6">
                        <div className="flex items-center gap-2">
                            <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <select
                                value={dateFilter}
                                onChange={(e) => setDateFilter(e.target.value as any)}
                                className="flex-1 sm:flex-initial px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                            >
                                <option value="today">Today</option>
                                <option value="7days">Last 7 Days</option>
                            </select>
                        </div>
                        <select
                            value={sourceFilter}
                            onChange={(e) => setSourceFilter(e.target.value as any)}
                            className="w-full sm:w-auto px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                        >
                            <option value="all">All Sources</option>
                            <option value="Meta">Meta Ads</option>
                            <option value="TikTok">TikTok Ads</option>
                            <option value="Google">Google Ads</option>
                        </select>
                    </div>

                    {/* KPI Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
                        <KPICard
                            title="Total Visitors"
                            value={kpis.totalVisitors.toString()}
                            icon={<Users className="w-4 h-4 md:w-5 md:h-5" />}
                        />
                        <KPICard
                            title="Conversion Rate"
                            value={`${kpis.conversionRate}%`}
                            icon={<TrendingUp className="w-4 h-4 md:w-5 md:h-5" />}
                        />
                        <KPICard
                            title="Mock Revenue"
                            value={`$${kpis.revenue}`}
                            icon={<DollarSign className="w-4 h-4 md:w-5 md:h-5" />}
                        />
                        <KPICard
                            title="Avg. Time"
                            value={`${kpis.avgCompletionTime}s`}
                            icon={<Clock className="w-4 h-4 md:w-5 md:h-5" />}
                        />
                    </div>

                    {/* Charts Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                        {/* Funnel Chart */}
                        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-lg p-4 md:p-6">
                            <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Funnel Breakdown</h2>
                            <div className="space-y-3">
                                {funnelData.map((item) => (
                                    <div key={item.step}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-medium text-gray-700">{item.step}</span>
                                            <span className="text-gray-500">{item.percentage}% ({item.count})</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <div
                                                className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${item.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Traffic Attribution */}
                        <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6">
                            <h2 className="text-base md:text-lg font-semibold text-gray-900 mb-4">Traffic Sources</h2>
                            <div className="space-y-4">
                                {trafficData.map((item) => (
                                    <div key={item.source}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-medium text-gray-700">{item.source}</span>
                                            <span className="text-gray-500">{item.percentage}%</span>
                                        </div>
                                        <div className="w-full bg-gray-100 rounded-full h-2">
                                            <div
                                                className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${item.percentage}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Session Table */}
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                        <div className="p-4 md:p-6 border-b border-gray-200">
                            <h2 className="text-base md:text-lg font-semibold text-gray-900">Recent Sessions</h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[640px]">{/* Added min-width for mobile scroll */}
                                <thead className="bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                            Session ID
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                            Last Step
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                            Source
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                            Plan
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                            Time
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {filteredSessions.slice(0, 20).map((session, idx) => (
                                        <tr key={session.sessionId} className={idx % 2 === 0 ? 'bg-white' : 'bg-blue-50/30'}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">
                                                {session.sessionId.slice(0, 8)}...
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span
                                                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${session.status === 'completed'
                                                        ? 'bg-green-100 text-green-700'
                                                        : session.status === 'active'
                                                            ? 'bg-blue-100 text-blue-700'
                                                            : 'bg-gray-100 text-gray-600'
                                                        }`}
                                                >
                                                    {session.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {session.lastStepName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {session.trafficSource}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {session.selectedPlan || '-'}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-xs text-gray-500">
                                                {new Date(session.startTime).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {filteredSessions.length === 0 && (
                            <div className="p-8 text-center text-gray-500">
                                No sessions found for the selected filters.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// KPI Card Component
function KPICard({ title, value, icon }: { title: string; value: string; icon: React.ReactNode }) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-2 md:mb-3">
                <span className="text-xs md:text-sm font-medium text-gray-500">{title}</span>
                <div className="text-blue-500">{icon}</div>
            </div>
            <div className="text-xl md:text-2xl font-bold text-gray-900">{value}</div>
        </div>
    );
}
