
"use client";
import React from "react";
import { motion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";

export function LampDemo() {
  console.log("Rendering LampDemo component");
  
  return (
    <div className="relative w-full">
      {/* Background video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.4)" }}
        >
          <source
            src="https://cdn.lovable.dev/lovable-uploads/9266e913-db86-4bbb-958b-5f1cffbf55e0.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
      
      <LampContainer className="min-h-[calc(100vh-4rem)]">
        <motion.h1
          initial={{ opacity: 0.5, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
        >
          Breizhteam <br /> Connections
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="mt-4 text-slate-300 text-center text-lg max-w-2xl"
        >
          Le réseau d'entrepreneurs en Bretagne qui connecte les talents, développe les opportunités et valorise le territoire.
        </motion.p>
      </LampContainer>
    </div>
  );
}
