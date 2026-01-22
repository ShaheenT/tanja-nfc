"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function VIPLandingPage() {
  const [showConfetti, setShowConfetti] = useState(false);

  const handleTap = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1500);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-start bg-[#1a264c] px-6 pt-12 relative">
      {/* Banner + Profile */}
      <div className="relative w-full max-w-sm h-44 mb-20">
        {/* Banner Image */}
        <img
          src="/bgimg.jpeg"
          alt="Banner"
          className="w-full h-full object-cover rounded-xl shadow-md"
        />

        {/* Profile Image */}
        <img
          src="/tanja.jpeg"
          alt="Tanja Rousalis"
          className="w-32 h-32 rounded-full shadow-lg border-4 border-white object-cover absolute left-1/2 -bottom-16 transform -translate-x-1/2"
        />
      </div>

      {/* Name and Title */}
      <h1 className="text-3xl font-bold text-white mb-1 text-center">
        Tanja Rousalis
      </h1>
      <p className="text-white text-lg font-medium mb-8 opacity-90 text-center">
        Co-Founder Silvermist Academy
      </p>

      {/* VIP Buttons */}
      <div className="w-full max-w-sm flex flex-col gap-4">
        <a
          href="https://www.linkedin.com/in/tanja-rousalis-1b12678b"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleTap}
          className="w-full bg-white text-[#6f8f7a] font-semibold py-4 rounded-xl shadow-md active:scale-95 transition text-center"
        >
          LinkedIn
        </a>

        <a
          href="mailto:tanjarousalis@example.com"
          onClick={handleTap}
          className="w-full bg-white text-[#6f8f7a] font-semibold py-4 rounded-xl shadow-md active:scale-95 transition text-center"
        >
          Email
        </a>

        <a
          href="tel:+27612167644"
          onClick={handleTap}
          className="w-full bg-white text-[#6f8f7a] font-semibold py-4 rounded-xl shadow-md active:scale-95 transition text-center"
        >
          Contact
        </a>

        <a
          href="https://wa.me/27612167644"
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleTap}
          className="w-full bg-green-500 text-white font-semibold py-4 rounded-xl shadow-md active:scale-95 transition text-center"
        >
          WhatsApp
        </a>

        <a
          href="/book-appointment"
          onClick={handleTap}
          className="w-full bg-white text-[#6f8f7a] font-semibold py-4 rounded-xl shadow-md active:scale-95 transition text-center"
        >
          Book an Appointment
        </a>
      </div>

      {/* Confetti on tap */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
              style={{
                top: Math.random() * 100 + "%",
                left: Math.random() * 100 + "%",
                animationDelay: `${Math.random()}s`,
              }}
            />
          ))}
        </div>
      )}
    </main>
  );
}
