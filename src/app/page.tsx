"use client";

import { motion } from "framer-motion";
import {
  Plus,
  MapPin,
  Calendar,
  Phone,
  Music,
  ChevronDown,
  Info,
  CreditCard
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SkeuoButton from "@/components/ui/SkeuoButton";
import SkeuoInput from "@/components/ui/SkeuoInput";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <main className="relative flex flex-col items-center px-6 py-24 gap-20 max-w-md mx-auto min-h-screen overflow-hidden selection:bg-gold-start/30 selection:text-white">

      {/* Background Decorative Glows - Much subtler */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-5%] left-[-10%] w-[60%] h-[30%] bg-gold-start/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-[5%] right-[-10%] w-[60%] h-[30%] bg-white/[0.02] blur-[100px] rounded-full" />
      </div>

      {/* Top Decoration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-6"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-start/30 to-transparent" />
        <span className="font-serif text-[10px] tracking-[0.5em] uppercase text-gold-start/50">M & S</span>
      </motion.div>

      {/* Hero Section */}
      <section className="text-center flex flex-col gap-10 py-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-1">
            <span className="font-sans text-[10px] tracking-[0.4em] text-gold-start/40 uppercase">WE ARE GETTING MARRIED</span>
          </div>
          <h2 className="font-serif text-4xl tracking-[0.15em] leading-tight">
            [신랑이름]<br />
            <span className="text-2xl font-sans font-light opacity-20 block my-2">&</span>
            [신부이름]
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 2 }}
          className="flex flex-col gap-3"
        >
          <div className="font-serif text-xl tracking-[0.2em] text-gold">
            20xx. xx. xx
          </div>
          <div className="font-sans text-[9px] uppercase tracking-[0.4em] opacity-30">
            [요일] Afternoon [x시]
          </div>
        </motion.div>
      </section>

      {/* Main Greeting */}
      <section className="w-full">
        <GlassCard delay={0.4} className="text-center">
          <div className="flex flex-col gap-12 py-4">
            <div className="flex flex-col gap-8 font-serif leading-relaxed text-[15px] tracking-wide text-foreground/90">
              <p>
                서로의 결이 닮은 두 사람이 만나<br />
                이제 하나의 삶을 약속하려 합니다.
              </p>
              <p>
                저희의 소중한 시작을<br />
                함께 축복해주시면 감사하겠습니다.
              </p>
            </div>

            <div className="flex flex-col gap-4 pt-12 border-t border-gold-start/5">
              <div className="flex items-center justify-center gap-4">
                <div className="flex flex-col gap-1 text-right">
                  <span className="font-serif text-sm">[신랑 아버지] · [신랑 어머니]</span>
                  <span className="text-[10px] font-sans uppercase tracking-widest opacity-30 text-right">Parents of Groom</span>
                </div>
                <div className="w-[1px] h-6 bg-gold-start/10" />
                <div className="flex flex-col items-start min-w-[60px]">
                  <span className="font-serif text-sm">차남 [신랑]</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4 mt-2">
                <div className="flex flex-col gap-1 text-right">
                  <span className="font-serif text-sm">[신부 아버지] · [신부 어머니]</span>
                  <span className="text-[10px] font-sans uppercase tracking-widest opacity-30 text-right">Parents of Bride</span>
                </div>
                <div className="w-[1px] h-6 bg-gold-start/10" />
                <div className="flex flex-col items-start min-w-[60px]">
                  <span className="font-serif text-sm">장녀 [신부]</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Calendar Section */}
      <section className="w-full flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2">
          <span className="font-serif text-xs tracking-widest text-gold-start/60">DATE & TIME</span>
          <div className="w-8 h-[1px] bg-gold-start/20" />
        </div>

        <GlassCard delay={0.2}>
          <div className="flex flex-col gap-10">
            <div className="text-center font-serif flex flex-col gap-2">
              <span className="text-2xl text-gold tracking-widest">05. 24</span>
              <span className="text-[10px] font-sans tracking-[0.3em] opacity-40 uppercase">Sunday Afternoon 12:00</span>
            </div>

            <div className="grid grid-cols-7 gap-y-4 text-center text-[10px] font-sans px-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                <div key={i} className={cn("pb-2 font-bold opacity-30", i === 0 && "text-red-400/50")}>{d}</div>
              ))}
              {Array.from({ length: 31 }).map((_, i) => (
                <div key={i} className={cn(
                  "py-2 relative flex items-center justify-center",
                  i + 1 === 24 ? "text-gold font-bold scale-110" : "opacity-60 font-light"
                )}>
                  {i + 1 === 24 && <div className="absolute inset-0 border border-gold/30 rounded-full scale-125" />}
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Location Section */}
      <section className="w-full flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2">
          <span className="font-serif text-xs tracking-widest text-gold-start/60">LOCATION</span>
          <div className="w-8 h-[1px] bg-gold-start/20" />
        </div>

        <GlassCard delay={0.2} className="flex flex-col gap-8">
          <div className="flex flex-col gap-2 text-center">
            <h4 className="font-serif text-lg tracking-wide">[럭셔리 호텔 서울, 볼룸]</h4>
            <span className="font-sans text-[10px] opacity-40 tracking-widest uppercase">Seoul, Teheran-ro 123</span>
          </div>

          <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden glass relative group">
            <div className="absolute inset-0 bg-[url('/images/gallery-1.png')] bg-cover bg-center grayscale opacity-10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <MapPin size={24} className="gold-icon opacity-40" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <SkeuoButton className="py-3">NAVER MAP</SkeuoButton>
            <SkeuoButton className="py-3">KAKAO NAVI</SkeuoButton>
          </div>
        </GlassCard>
      </section>

      {/* Gallery Section */}
      <section className="w-full flex flex-col gap-8">
        <div className="flex flex-col items-center gap-2">
          <span className="font-serif text-xs tracking-widest text-gold-start/60">GALLERY</span>
          <div className="w-8 h-[1px] bg-gold-start/20" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="aspect-[3/4] rounded-3xl overflow-hidden glass">
            <img src="/images/gallery-1.png" className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-1000" />
          </motion.div>
          <div className="flex flex-col gap-4">
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="aspect-square rounded-3xl overflow-hidden glass">
              <img src="/images/gallery-1.png" className="w-full h-full object-cover grayscale-[0.5] hover:grayscale-0 transition-all duration-1000 scale-125" />
            </motion.div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex-1 rounded-3xl glass flex items-center justify-center p-6 text-center">
              <span className="font-serif text-[10px] tracking-[0.2em] text-gold-start/40 uppercase leading-loose">The Eternal<br />Beauty</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RSVP / Account */}
      <section className="w-full flex flex-col gap-12">
        <GlassCard delay={0.2} className="flex flex-col gap-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <CreditCard size={20} className="gold-icon opacity-50" />
            <h3 className="font-serif text-base tracking-widest uppercase">Conveying Your Heart</h3>
            <p className="font-sans text-[10px] opacity-40 tracking-wider">따뜻한 마음을 전하실 곳을 안내드립니다.</p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3 p-6 rounded-3xl bg-white/[0.01] border border-white/5">
              <span className="text-[10px] font-sans tracking-[0.3em] opacity-30">GROOM'S SIDE</span>
              <div className="flex justify-between items-center">
                <span className="font-serif text-sm opacity-80">[은행명] [계좌번호]</span>
                <button className="text-[9px] font-sans tracking-widest text-gold-start py-1 border-b border-gold-start/30">COPY</button>
              </div>
            </div>
            <div className="flex flex-col gap-3 p-6 rounded-3xl bg-white/[0.01] border border-white/5">
              <span className="text-[10px] font-sans tracking-[0.3em] opacity-30">BRIDE'S SIDE</span>
              <div className="flex justify-between items-center">
                <span className="font-serif text-sm opacity-80">[은행명] [계좌번호]</span>
                <button className="text-[9px] font-sans tracking-widest text-gold-start py-1 border-b border-gold-start/30">COPY</button>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard delay={0.4} className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <ChevronDown size={20} className="gold-icon opacity-50" />
            <h3 className="font-serif text-base tracking-widest uppercase">Guestbook</h3>
          </div>

          <div className="flex flex-col gap-4">
            <SkeuoInput label="GUEST NAME" placeholder="Your name" />
            <SkeuoInput label="WISHES" placeholder="Write your message..." />
            <SkeuoButton className="mt-4">SEND MESSAGE</SkeuoButton>
          </div>
        </GlassCard>
      </section>

      {/* Footer */}
      <footer className="mt-20 mb-10 flex flex-col items-center gap-6 opacity-30">
        <Plus size={16} className="gold-icon" />
        <div className="flex flex-col items-center gap-2">
          <p className="font-sans text-[9px] uppercase tracking-[0.6em]">Love Is Patient</p>
          <div className="w-16 h-[1px] bg-gold-start/20" />
        </div>
      </footer>
    </main>
  );
}
