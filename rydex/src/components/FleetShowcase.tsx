"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, ShieldCheck, Star, Users, Briefcase } from "lucide-react";

const fleets = [
  {
    id: 1,
    name: "Rydex Economy",
    description: "Affordable, everyday rides for everyone.",
    price: "$",
    capacity: 4,
    features: ["Standard AC", "Clean interiors", "Verified Drivers"],
    icon: <Users className="w-6 h-6 text-blue-400" />,
    color: "from-blue-500/20 to-cyan-500/10",
    border: "border-blue-500/30",
  },
  {
    id: 2,
    name: "Rydex Premium",
    description: "Spacious rides with top-rated drivers.",
    price: "$$",
    capacity: 4,
    features: ["Extra Legroom", "Top 10% Drivers", "Priority Pickup"],
    icon: <Star className="w-6 h-6 text-purple-400" />,
    color: "from-purple-500/20 to-pink-500/10",
    border: "border-purple-500/30",
  },
  {
    id: 3,
    name: "Rydex Luxe",
    description: "The ultimate luxury experience for VIPs.",
    price: "$$$",
    capacity: 4,
    features: ["Luxury Vehicles", "Professional Chauffeurs", "Complimentary Water"],
    icon: <Briefcase className="w-6 h-6 text-amber-400" />,
    color: "from-amber-500/20 to-orange-500/10",
    border: "border-amber-500/30",
  },
  {
    id: 4,
    name: "Rydex Eco",
    description: "Zero emissions, 100% electric rides.",
    price: "$$",
    capacity: 4,
    features: ["EV Only", "Silent Ride", "Eco-Friendly"],
    icon: <Zap className="w-6 h-6 text-emerald-400" />,
    color: "from-emerald-500/20 to-green-500/10",
    border: "border-emerald-500/30",
  },
];

export default function FleetShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % fleets.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + fleets.length) % fleets.length);

  return (
    <section className="w-full py-20 bg-gray-950 text-white overflow-hidden relative">
      {/* Background glowing orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
          >
            Choose Your Ride
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto"
          >
            From everyday commutes to luxury experiences, we have the perfect vehicle for every occasion.
          </motion.p>
        </div>

        <div className="relative h-[450px] flex items-center justify-center">
          <AnimatePresence mode="popLayout">
            {fleets.map((fleet, index) => {
              if (index !== activeIndex) return null;

              return (
                <motion.div
                  key={fleet.id}
                  initial={{ opacity: 0, scale: 0.8, x: 100 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: -100 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className={`absolute w-full max-w-md bg-gradient-to-br ${fleet.color} backdrop-blur-xl border ${fleet.border} p-8 rounded-3xl shadow-2xl`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-gray-900/50 rounded-2xl">
                      {fleet.icon}
                    </div>
                    <div className="flex space-x-1">
                      {[...Array(3)].map((_, i) => (
                        <span
                          key={i}
                          className={`text-xl font-bold ${
                            i < fleet.price.length ? "text-white" : "text-gray-600"
                          }`}
                        >
                          $
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold mb-2">{fleet.name}</h3>
                  <p className="text-gray-300 mb-6">{fleet.description}</p>

                  <div className="space-y-3 mb-8">
                    {fleet.features.map((feature, i) => (
                      <div key={i} className="flex items-center space-x-3 text-gray-200">
                        <ShieldCheck className="w-5 h-5 text-indigo-400" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-white/10">
                    <div className="flex items-center space-x-2 text-gray-400">
                      <Users className="w-5 h-5" />
                      <span>{fleet.capacity} Seats</span>
                    </div>
                    <button className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors">
                      Book Now
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 md:px-12 pointer-events-none">
            <button
              onClick={prevSlide}
              className="pointer-events-auto p-4 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white transition-all transform hover:scale-110"
            >
              ←
            </button>
            <button
              onClick={nextSlide}
              className="pointer-events-auto p-4 rounded-full bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white transition-all transform hover:scale-110"
            >
              →
            </button>
          </div>
        </div>
        
        {/* Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {fleets.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === activeIndex ? "w-8 bg-indigo-500" : "bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
