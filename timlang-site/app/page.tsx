
'use client';
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Instagram, Mail } from 'lucide-react';

const LOGO_SRC = "/logo.png";
const HERO_YT_ID = "TIadjNM1Kls"; // starts at 229s
const PLAYLIST_ID = "PLRq7byYSRP7i6wsGB6cHTnT9wCn4z5Q44";
const CONTACT_EMAIL = "tim@lang.ch";
const IG_USERNAME = "timlangproductions";

// Styles
function Splash() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.2, duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
    >
      <motion.img
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        src={LOGO_SRC}
        alt="Tim Lang Productions"
        className="w-40 h-auto"
      />
    </motion.div>
  );
}

function StickyInfo() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300, 800], [-80, 0, 0]);
  const opacity = useTransform(scrollY, [0, 300], [0, 1]);
  return (
    <motion.div
      style={{ y, opacity }}
      className="fixed top-[60px] left-0 right-0 z-30 mx-auto w-full"
    >
      <div className="container">
        <div className="rounded-2xl backdrop-blur bg-white/5 border border-white/10 px-4 py-3 flex items-center justify-between">
          <div className="text-sm text-gray-200 hidden md:block">
            Jetzt verfügbar für Musikvideos, Image- & Werbeproduktionen.
          </div>
          <div className="flex gap-2">
            <a href="#portfolio" className="hidden sm:inline-block bg-white text-black rounded-xl px-4 py-2 font-semibold hover:bg-neutral-200">Portfolio</a>
            <a href="#kontakt" className="bg-blue-600 text-white rounded-xl px-4 py-2 font-semibold hover:bg-blue-500">Projekt anfragen</a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

const btnPrimary = "bg-white text-black hover:bg-neutral-200 transition-colors rounded-xl px-5 py-3 font-semibold";
const btnAccent = "bg-blue-600 text-white hover:bg-blue-500 transition-colors rounded-xl px-5 py-3 font-semibold";
const btnOutline = "border border-white/60 text-white hover:bg-white hover:text-black transition-colors rounded-xl px-5 py-3 font-semibold";
const field = "w-full rounded-xl bg-neutral-800/90 text-white placeholder-gray-300 border border-white/30 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 outline-none px-3 py-3";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="sticky top-0 z-40 bg-black/70 backdrop-blur border-b border-white/10"
    >
      <div className="container py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img src={LOGO_SRC} alt="Tim Lang Productions" className="h-8 w-auto" />
        </a>
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          {["Home", "Portfolio", "Musikvideos", "Kontakt"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-200 hover:text-white">
              {item}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yVideo = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacityText = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const scaleTitle = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const yTitle = useSpring(yVideo, { stiffness: 100, damping: 20 });

  return (
    <section id="home" ref={ref} className="relative overflow-hidden">
      <motion.div className="absolute inset-0 bg-gradient-to-b from-blue-950/40 to-black/90" style={{ opacity: opacityText }} />
      <div className="container relative z-10 py-24 md:py-40">
        <motion.h1 style={{ scale: scaleTitle, opacity: opacityText }} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
          Tim Lang<br/>Productions
        </motion.h1>
        <motion.p style={{ opacity: opacityText }} className="text-xl md:text-2xl text-gray-200 mb-8">
          Musikvideos, Image- & Werbevideos
        </motion.p>
        <motion.div style={{ opacity: opacityText }} className="flex gap-3">
          <a href="#portfolio" className={btnPrimary}>Portfolio ansehen</a>
          <a href="#contact" className={btnAccent}>Projekt anfragen</a>
        </motion.div>
      </div>
      <motion.div style={{ y: yVideo }} className="w-full aspect-video overflow-hidden relative">
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${HERO_YT_ID}?rel=0&modestbranding=1&start=229&autoplay=1&mute=1&loop=1&playlist=${HERO_YT_ID}`}
          title="Tim Lang — Intro"
          frameBorder={0}
          allow="autoplay; fullscreen; picture-in-picture"
        />
      </motion.div>
    </section>
  );
}

function Portfolio() {
  return (
    <section id="portfolio" className="border-t border-white/10 bg-neutral-900">
      <Reveal>
        <div className="container py-20">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-3">Portfolio</h2>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            {/* LightWidget Instagram Feed */}
            <script src="https://cdn.lightwidget.com/widgets/lightwidget.js"></script>
            <iframe
              src="//lightwidget.com/widgets/f7b7821c911d563c8bf8325a72462291.html"
              scrolling="no"
              className="lightwidget-widget w-full"
              style={{ border: 0, width: "100%", height: "600px", overflow: "hidden" }}
              allowTransparency
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function MusicVideos() {
  return (
    <section id="musikvideos" className="border-t border-white/10 bg-black">
      <Reveal>
        <div className="container py-20">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-3">Musikvideos</h2>
          </div>
          <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.5 }} className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 aspect-video bg-black">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/videoseries?list=${PLAYLIST_ID}&rel=0&modestbranding=1`}
              title="Tim Lang – Musikvideos"
              frameBorder={0}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontakt" className="border-t border-white/10 bg-neutral-900">
      <Reveal>
        <div className="container py-20">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-bold mb-3">Kontakt</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="flex flex-col gap-3">
                <a href={`https://instagram.com/${IG_USERNAME}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-gray-200 hover:text-white">
                  <Instagram className="w-5 h-5" /> @{IG_USERNAME}
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 text-gray-200 hover:text-white">
                  <Mail className="w-5 h-5" /> {CONTACT_EMAIL}
                </a>
              </div>
            </div>
            <div className="rounded-2xl bg-neutral-950 border border-white/15 shadow-2xl p-6">
              {/* mailto fallback - no server needed */}
              <form action={`mailto:${CONTACT_EMAIL}`} method="post" encType="text/plain" className="grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-100">Name</label>
                    <input name="name" placeholder="Dein Name" className={field} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-100">E-Mail</label>
                    <input name="email" type="email" placeholder="dein@email.ch" className={field} />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-100">Nachricht</label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Worum geht's? Ziel/Stimmung, Timing, Budgetrahmen (optional). Links sind willkommen."
                    className={field}
                  />
                </div>
                <div className="flex gap-3">
                  <button type="submit" className={btnAccent}>Nachricht senden</button>
                  <a href={`mailto:${CONTACT_EMAIL}`} className={btnOutline}>Direkt per E‑Mail</a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <motion.footer initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} className="bg-black border-t border-white/10">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} Tim Lang Productions</p>
        <div className="flex items-center gap-4">
          <a href={`https://instagram.com/${IG_USERNAME}`} target="_blank" rel="noreferrer" className="text-gray-200 hover:text-white">
            <Instagram className="w-5 h-5" />
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-200 hover:text-white">
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Splash />
      <StickyInfo />
      <Header />
      <Hero />
      <Portfolio />
      <MusicVideos />
      <Contact />
      <Footer />
    </div>
  );
}
