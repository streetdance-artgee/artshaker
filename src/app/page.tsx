"use client"; // This component needs client-side interactivity

import { useState } from 'react';
import Link from "next/link"; // Import Link for navigation
import { AboutModal } from "@/components/AboutModal"; // Import AboutModal

export default function Home() {
  const [isShaking, setIsShaking] = useState(false);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false); // State for About Modal

  const doHandShake = () => {
    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
      alert("🤝 환영합니다!\n아티스트와 기획자의 매칭을 시작합니다.");
    }, 500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header - This should ideally be a separate component or part of layout */}
      {/* This header is duplicated here for direct conversion from index.html, consider moving it to a shared layout or component */}
      <header className="flex justify-between items-center px-6 md:px-12 py-5 bg-navy/[0.9] fixed w-full top-0 z-10 backdrop-blur-md">
        <div className="text-2xl font-extrabold tracking-tight text-white">
          ART <span className="text-orange">SHAKER</span>
        </div>
        <nav>
          <ul className="flex list-none gap-8">
            <li><button onClick={() => setIsAboutModalOpen(true)} className="text-white/80 hover:text-orange transition-colors bg-transparent border-none cursor-pointer p-0 m-0 text-base">About</button></li>
            <li><Link href="/artists" className="text-white/80 hover:text-orange transition-colors">Artists</Link></li>
            <li><Link href="#" className="text-white/80 hover:text-orange transition-colors">Directors</Link></li>
            <li><Link href="#" className="text-white/80 hover:text-orange transition-colors">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center px-5 pt-20">
        {/* Background Effect (Tailwind doesn't have radial-gradient background directly, requires custom CSS or inline style) */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-orange/[0.15] blur-3xl opacity-70 animate-pulse-custom -z-10"></div>
        
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-5">
          Jump over <br />
          <span className="text-orange block">the boundaries</span>
        </h1>
        <p className="text-lg md:text-xl text-secondary-gray max-w-xl mb-12">
          개인의 한계를 넘어, 분야의 경계를 넘어.<br />
          아티스트와 기획자가 만나는 새로운 창조의 공간.
        </p>
        
        <button 
          className="bg-orange text-white px-10 py-4 text-xl font-bold rounded-full cursor-pointer transition-all duration-200 flex items-center gap-3 hover:translate-y-[-3px] hover:shadow-lg hover:shadow-orange/[0.4]"
          onClick={doHandShake}
        >
          <span className={`inline-block ${isShaking ? 'animate-shake-custom' : ''}`}>🤝</span> 
          Hand Shake (매칭 시작)
        </button>
      </section>

      {/* Features Section */}
      <section className="flex flex-wrap justify-center gap-8 py-24 px-5 bg-white/[0.05]">
        <div className="bg-navy/[0.5] border border-white/[0.1] p-10 rounded-xl w-72 text-center transition-all duration-300 hover:border-orange hover:translate-y-[-10px]">
          <h3 className="mb-4 text-2xl text-white font-semibold">🎨 Auto Archive</h3>
          <p className="text-gray-400 text-sm">포스터 이미지만 올리세요.<br />AI가 당신의 경력을 자동으로 정리하여<br />멋진 이력서를 만들어줍니다.</p>
        </div>
        <div className="bg-navy/[0.5] border border-white/[0.1] p-10 rounded-xl w-72 text-center transition-all duration-300 hover:border-orange hover:translate-y-[-10px]">
          <h3 className="mb-4 text-2xl text-white font-semibold">⚡️ Smart Match</h3>
          <p className="text-gray-400 text-sm">기획자가 필요한 순간,<br />원하는 장르와 스타일의 아티스트를<br />가장 빠르게 연결합니다.</p>
        </div>
        <div className="bg-navy/[0.5] border border-white/[0.1] p-10 rounded-xl w-72 text-center transition-all duration-300 hover:border-orange hover:translate-y-[-10px]">
          <h3 className="mb-4 text-2xl text-white font-semibold">🧩 Collaboration</h3>
          <p className="text-gray-400 text-sm">서로 다른 물방울이 만나<br />새로운 흐름을 만들듯,<br />다양한 협업 기회를 제공합니다.</p>
        </div>
      </section>

      {/* About Modal */}
      <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />
    </div>
  );
}
