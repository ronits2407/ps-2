"use client";

import React, { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, Users, DollarSign, Activity } from "lucide-react";

// Mock Data
const data = [
  { name: "Mon", earnings: 400, rides: 24 },
  { name: "Tue", earnings: 300, rides: 18 },
  { name: "Wed", earnings: 550, rides: 32 },
  { name: "Thu", earnings: 450, rides: 28 },
  { name: "Fri", earnings: 700, rides: 45 },
  { name: "Sat", earnings: 900, rides: 60 },
  { name: "Sun", earnings: 850, rides: 55 },
];

const stats = [
  {
    title: "Total Earnings",
    value: "$4,150",
    change: "+12.5%",
    isPositive: true,
    icon: <DollarSign className="w-6 h-6 text-emerald-400" />,
  },
  {
    title: "Total Rides",
    value: "262",
    change: "+8.2%",
    isPositive: true,
    icon: <Users className="w-6 h-6 text-blue-400" />,
  },
  {
    title: "Acceptance Rate",
    value: "94%",
    change: "-1.1%",
    isPositive: false,
    icon: <Activity className="w-6 h-6 text-purple-400" />,
  },
  {
    title: "Driver Rating",
    value: "4.9",
    change: "+0.1",
    isPositive: true,
    icon: <TrendingUp className="w-6 h-6 text-amber-400" />,
  },
];

export default function AdvancedVendorAnalytics() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="w-full bg-gray-950 p-6 md:p-8 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Performance Overview
          </h2>
          <p className="text-gray-400">
            Track your earnings, rides, and overall metrics in real-time.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-gray-900/50 backdrop-blur-md p-6 rounded-2xl border border-gray-800/50 flex flex-col justify-between hover:border-gray-700 transition-colors"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-gray-800/50 rounded-xl">
                  {stat.icon}
                </div>
                <span
                  className={`text-sm font-medium px-2.5 py-1 rounded-full ${
                    stat.isPositive
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <div>
                <h3 className="text-gray-400 text-sm mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Chart Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gray-900/50 backdrop-blur-md p-6 rounded-2xl border border-gray-800/50"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">
              Earnings vs. Rides (Last 7 Days)
            </h3>
            <select className="bg-gray-800 border border-gray-700 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2.5 outline-none">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRides" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis yAxisId="left" stroke="#6b7280" />
                <YAxis yAxisId="right" orientation="right" stroke="#6b7280" />
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111827",
                    borderColor: "#374151",
                    borderRadius: "0.5rem",
                    color: "#fff"
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="earnings"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorEarnings)"
                  name="Earnings ($)"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="rides"
                  stroke="#6366f1"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRides)"
                  name="Total Rides"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
