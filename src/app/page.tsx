"use client";

import { Button } from "@/components/ui/button";
import {
  Code2,
  Database,
  Zap,
  Palette,
  Lock,
  Sparkles,
  ArrowRight,
  Github,
  ExternalLink,
} from "lucide-react";
import { motion } from "motion/react";
import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const features = [
  {
    icon: Code2,
    title: "Next.js 16 + React 19",
    description: "Latest App Router with React Server Components",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    description: "Modern utility-first styling with dark mode",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Database,
    title: "Drizzle ORM + Neon",
    description: "Type-safe database queries with PostgreSQL",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Lock,
    title: "Typesafe Environment",
    description: "Validated environment variables with Zod",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Zap,
    title: "Motion & Animations",
    description: "Scroll-driven transitions and interactions",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Code2,
    title: "Biome Formatting",
    description: "Lightning-fast linting and formatting",
    color: "from-indigo-500 to-blue-500",
  },
];

const FeatureCard = ({
  icon: Icon,
  title,
  description,
  color,
  index,
}: (typeof features)[0] & { index: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0.5]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -20]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale, y }}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-linear-to-br from-white/5 to-white/2 p-6 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-linear-to-br hover:from-white/10 hover:to-white/5"
    >
      <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
        <div className={`absolute inset-0 bg-linear-to-br ${color} opacity-5`} />
      </div>

      <div className="relative z-10">
        <div
          className={`mb-4 inline-flex rounded-lg bg-linear-to-br ${color} p-3 text-white`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mb-2 font-semibold text-white">{title}</h3>
        <p className="text-sm text-white/60">{description}</p>
      </div>
    </motion.div>
  );
};

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden bg-black">
      {/* Animated background gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-br from-blue-950/20 via-black to-purple-950/20" />
        <motion.div
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.1) 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />
      </div>

      {/* Hero Section */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center">
          {/* Animated title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Next.js Starter
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/60 mb-8 max-w-2xl mx-auto"
          >
            A beautifully crafted template for building modern web applications
            with the latest technologies and best practices
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 gap-2"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/20 hover:bg-white/5 gap-2"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </Button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <div className="flex flex-col items-center gap-2 text-white/40">
              <span className="text-sm">Scroll to explore</span>
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Features Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Everything you need to build production-ready applications
            </p>
          </motion.div>

          {/* Features grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Modern Tech Stack
              </span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: "Next.js 16", icon: "⚡" },
              { name: "React 19", icon: "⚛️" },
              { name: "TypeScript", icon: "📘" },
              { name: "Tailwind CSS", icon: "🎨" },
              { name: "Shadcn UI", icon: "🎭" },
              { name: "Drizzle ORM", icon: "🗄️" },
              { name: "Neon Postgres", icon: "🐘" },
              { name: "Motion/React", icon: "✨" },
            ].map((tech, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-lg border border-white/10 bg-white/5 p-6 text-center hover:border-white/20 hover:bg-white/10 transition-all"
              >
                <div className="text-3xl mb-2">{tech.icon}</div>
                <p className="font-semibold text-white text-sm">{tech.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative rounded-2xl border border-white/10 bg-linear-to-br from-white/5 to-white/2 p-12 text-center backdrop-blur-sm overflow-hidden"
          >
            <div className="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to build something amazing?
              </h2>
              <p className="text-white/60 mb-8 text-lg">
                Start building with this powerful starter template today
              </p>
              <Button
                size="lg"
                className="bg-linear-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white border-0 gap-2"
              >
                Start Building
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>© 2024 Next.js Starter. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-white transition-colors">
                GitHub
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
