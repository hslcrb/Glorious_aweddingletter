"use client";

import { motion } from "framer-motion";
import {
  Heart,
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
    <main className="relative flex flex-col items-center px-6 py-20 gap-16 max-w-md mx-auto min-h-screen overflow-hidden">

      {/* Background Decorative Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[40%] bg-gold-start/10 blur-[120px] rounded-full rotate-12" />
        <div className="absolute bottom-[10%] right-[-30%] w-[90%] h-[50%] bg-charcoal/50 blur-[100px] border border-gold-start/5 rounded-full" />
        <div className="absolute top-[40%] right-[-10%] w-[40%] h-[20%] bg-gold-end/5 blur-[80px] rounded-full" />
      </div>

      {/* Top Decorative Line */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center gap-2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-gold-start/50 to-transparent" />
        <span className="font-serif text-[10px] tracking-[0.3em] uppercase text-gold-start/70">Our Wedding Invitation</span>
      </motion.div>

      {/* Hero Section */}
      <section className="text-center flex flex-col gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col gap-4"
        >
          <h2 className="font-serif text-3xl md:text-4xl tracking-widest text-gold drop-shadow-sm">
            [신랑 이름] <span className="text-xl mx-2 opacity-30">&</span> [신부 이름]
          </h2>
          <p className="font-sans text-xs tracking-[0.2em] text-gold/60 uppercase">
            Are getting married
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="flex flex-col gap-2"
        >
          <div className="font-serif text-lg tracking-widest">
            [20xx. xx. xx]
          </div>
          <div className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40">
            [요일] [오전/오후 x시]
          </div>
        </motion.div>
      </section>

      {/* Main Greeting */}
      <GlassCard delay={0.8} className="text-center flex flex-col gap-8">
        <div className="flex justify-center">
          <Heart size={24} className="gold-icon opacity-80" />
        </div>

        <div className="flex flex-col gap-6 font-serif leading-relaxed text-sm tracking-wide">
          <p>
            여기에 청첩장 인사말 내용을 입력하세요.<br />
            두 사람이 만나 하나의 길을 걷고자 합니다.
          </p>
          <p>
            격조 있는 자리에 소중한 분들을 모십니다.<br />
            부디 오셔서 저희의 시작을 축복해주세요.
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-4 border-t border-gold/10">
          <div className="font-serif text-base">[신랑 아버지] · [신랑 어머니] <span className="text-xs opacity-40 mx-1">의 장남</span> [신랑 이름]</div>
          <div className="font-serif text-base">[신부 아버지] · [신부 어머니] <span className="text-xs opacity-40 mx-1">의 장녀</span> [신부 이름]</div>
        </div>
      </GlassCard>

      {/* Calendar Section */}
      <GlassCard delay={1} className="flex flex-col gap-6">
        <div className="flex items-center gap-4 border-b border-gold/10 pb-4">
          <Calendar size={20} className="gold-icon" />
          <h3 className="font-serif text-lg tracking-wider">The Day</h3>
        </div>

        <div className="flex flex-col gap-1 text-center">
          <span className="font-serif text-xl text-gold">[20xx년 x월 xx일]</span>
          <span className="font-sans text-xs tracking-widest opacity-60">[요일 오후 x시]</span>
        </div>

        <div className="grid grid-cols-7 gap-y-2 text-center text-[10px] font-sans opacity-80 px-2 mt-4">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <div key={i} className={cn("py-1 font-bold", i === 0 && "text-red-400/70")}>{d}</div>
          ))}
          {Array.from({ length: 31 }).map((_, i) => (
            <div key={i} className={cn(
              "py-1 relative",
              i + 1 === 24 ? "text-gold font-bold bg-gold/10 rounded-full" : "opacity-60"
            )}>
              {i + 1}
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Location Section */}
      <GlassCard delay={1.2} className="flex flex-col gap-6">
        <div className="flex items-center gap-4 border-b border-gold/10 pb-4">
          <MapPin size={20} className="gold-icon" />
          <h3 className="font-serif text-lg tracking-wider">Location</h3>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-serif text-base text-gold">[예식장 장소 이름]</span>
          <span className="font-sans text-xs opacity-60">[서울 특별시 어느 구 어느 도로명 주소 xxxx]</span>
        </div>

        <div className="aspect-video w-full rounded-xl overflow-hidden glass relative group">
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <div className="flex flex-col items-center gap-2 opacity-40 group-hover:opacity-60 transition-opacity">
              <MapPin size={32} />
              <span className="text-[10px] uppercase tracking-widest text-center">Interactive Map<br />[지도 위치]</span>
            </div>
          </div>
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,rgba(212,175,55,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
        </div>

        <div className="flex flex-col gap-3">
          <SkeuoButton className="w-full text-[11px]">네이버 지도 바로가기</SkeuoButton>
          <SkeuoButton className="w-full text-[11px]">카카오 내비 길안내</SkeuoButton>
        </div>
      </GlassCard>

      {/* Gallery Section */}
      <GlassCard delay={1.4} className="flex flex-col gap-6">
        <div className="flex items-center gap-4 border-b border-gold/10 pb-4">
          <Info size={20} className="gold-icon" />
          <h3 className="font-serif text-lg tracking-wider">Our Moments</h3>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="aspect-[3/4] rounded-xl overflow-hidden glass relative">
            <img src="/images/gallery-1.png" alt="Gallery Placeholder" className="object-cover w-full h-full grayscale-[0.3] hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          <div className="flex flex-col gap-3">
            <div className="aspect-square rounded-xl overflow-hidden glass relative">
              <img src="/images/gallery-1.png" alt="Gallery Placeholder" className="object-cover w-full h-full grayscale-[0.3] hover:grayscale-0 transition-all duration-700 scale-150 rotate-12" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div className="aspect-square rounded-xl overflow-hidden glass relative flex items-center justify-center p-4">
              <span className="font-serif text-[10px] text-center text-gold/60 leading-relaxed uppercase tracking-widest">[갤러리 설명문]<br />소중한 순간들</span>
            </div>
          </div>
        </div>
        <SkeuoButton className="w-full text-[11px]">갤러리 사진 확인하기</SkeuoButton>
      </GlassCard>

      {/* Bank Account Section */}
      <GlassCard delay={1.6} className="flex flex-col gap-8">
        <div className="flex items-center gap-4 border-b border-gold/10 pb-4">
          <CreditCard size={20} className="gold-icon" />
          <h3 className="font-serif text-lg tracking-wider">Precious Support</h3>
        </div>

        <div className="flex flex-col gap-6">
          <p className="font-serif text-[11px] text-center opacity-60 leading-relaxed">
            축하의 마음을 담아 마음 전하실 곳입니다.<br />
            직접 찾아뵙지 못하는 분들을 위해 안내드립니다.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 p-4 rounded-xl bg-black/20 border border-gold/5">
              <span className="text-[10px] uppercase tracking-widest opacity-40">신랑측 계좌</span>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs font-serif">[은행명] [계좌번호 123-456-789]</span>
                <SkeuoButton className="px-3 py-1 text-[8px] rounded-lg">복사</SkeuoButton>
              </div>
              <span className="text-[10px] opacity-40 mt-1">예금주 : [성함]</span>
            </div>

            <div className="flex flex-col gap-2 p-4 rounded-xl bg-black/20 border border-gold/5">
              <span className="text-[10px] uppercase tracking-widest opacity-40">신부측 계좌</span>
              <div className="flex justify-between items-center mt-1">
                <span className="text-xs font-serif">[은행명] [계좌번호 123-456-789]</span>
                <SkeuoButton className="px-3 py-1 text-[8px] rounded-lg">복사</SkeuoButton>
              </div>
              <span className="text-[10px] opacity-40 mt-1">예금주 : [성함]</span>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Guestbook Section */}
      <GlassCard delay={1.8} className="flex flex-col gap-8">
        <div className="flex items-center gap-4 border-b border-gold/10 pb-4">
          <ChevronDown size={20} className="gold-icon" />
          <h3 className="font-serif text-lg tracking-wider">Guestbook</h3>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="bg-black/20 p-4 rounded-xl border border-gold/5 italic font-serif text-xs opacity-70">
              "[여기에 방명록 축하 메시지가 표시됩니다]"
              <div className="mt-2 text-[10px] not-italic opacity-40">— [작성자 성함]</div>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-4">
            <SkeuoInput label="Your Name" placeholder="성함을 입력하세요" />
            <SkeuoInput label="Message" placeholder="축하의 메시지를 남겨보세요" />
            <SkeuoButton className="mt-2 w-full text-[11px] bg-gold-start/10 border border-gold-start/20">
              방명록 남기기
            </SkeuoButton>
          </div>
        </div>
      </GlassCard>

      {/* Footer Contact */}
      <GlassCard delay={2.0} className="flex flex-col gap-8">
        <div className="flex items-center gap-4 border-b border-gold/10 pb-4">
          <Info size={20} className="gold-icon" />
          <h3 className="font-serif text-lg tracking-wider">Contact</h3>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-[10px] opacity-40 uppercase tracking-widest">Groom</span>
              <span className="font-serif text-base text-gold">[신랑 이름]</span>
            </div>
            <div className="flex gap-2">
              <SkeuoButton className="px-3 py-3 rounded-full"><Phone size={14} /></SkeuoButton>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <span className="text-[10px] opacity-40 uppercase tracking-widest">Bride</span>
              <span className="font-serif text-base text-gold">[신부 이름]</span>
            </div>
            <div className="flex gap-2">
              <SkeuoButton className="px-3 py-3 rounded-full"><Phone size={14} /></SkeuoButton>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Footer */}
      <footer className="mt-10 mb-20 flex flex-col items-center gap-4 opacity-30">
        <Music size={16} className="gold-icon" />
        <p className="font-sans text-[8px] uppercase tracking-[0.5em]">
          Love for a lifetime
        </p>
        <div className="w-12 h-[1px] bg-gold/30" />
      </footer>
    </main>
  );
}
