"use client";

import React, { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, Mountain, Instagram, Facebook, Linkedin, Ship, MapPin } from 'lucide-react';

export default function ComingSoon() {
  const [email, setEmail] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically send the email to your backend or a service like Mailchimp
    console.log('Target Email:', email);
    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050a05]">
      {/* Background with parallax-like feel */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 hover:scale-110"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1589182397057-b82d511d0b5c?auto=format&fit=crop&q=80&w=2000')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#050a05]/90 via-[#050a05]/60 to-[#050a05]/95" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16 text-center">

        {/* Brand Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="mb-6 p-4 rounded-full bg-amber-500/10 border border-amber-500/20">
            <Mountain className="text-amber-500 w-12 h-12" />
          </div>
          <p className="text-amber-500 tracking-[0.4em] font-medium text-xs uppercase mb-3">
            Premium Himalayan Exports
          </p>
          <h1 className="text-4xl md:text-7xl font-serif text-white font-bold tracking-tight leading-tight">
            Pure Himalayan <br />
            <span className="italic font-light text-amber-200">Ayurveda Exports</span>
          </h1>
        </motion.div>

        {/* Global Export Status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap justify-center gap-6 mb-12 text-gray-300 text-sm md:text-base font-light"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-amber-500" />
            <span>Sourced in Nepal</span>
          </div>
          <div className="flex items-center gap-2 border-x border-white/20 px-6">
            <Ship className="w-4 h-4 text-amber-500" />
            <span>Global Export</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-amber-500" />
            <span>Worldwide Delivery</span>
          </div>
        </motion.div>

        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-light">
            We are curating the finest Ayurvedic herbs, oils, and traditional wellness
            products from the heart of the Himalayas. Our global export platform
            will soon connect Nepal’s ancient healing secrets to homes worldwide.
          </p>
        </motion.div>

        {/* Email Capture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="max-w-md mx-auto"
        >
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-amber-900/20"
              >
                JOIN WAITLIST
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="p-4 bg-emerald-900/30 border border-emerald-500/40 rounded-lg text-emerald-200"
            >
              Thank you! You will be the first to know when we ship.
            </motion.div>
          )}
          <p className="mt-6 text-gray-500 text-xs tracking-widest uppercase italic">
            Expanding the Reach of Himalayan Wisdom
          </p>
        </motion.div>

        {/* Social Links Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div className="text-gray-500 text-xs font-medium tracking-tighter">
            © 2024 PURE HIMALAYAN AYURVEDA EXPORTS. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-8">
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors"><Instagram size={18} /></a>
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors"><Facebook size={18} /></a>
            <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors"><Linkedin size={18} /></a>
          </div>
        </motion.div>
      </div>
    </main>
  );
}