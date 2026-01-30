import Link from "next/link"
import Image from "next/image"
import { Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-navy border-t border-white/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center mb-4">
              <Image
                src="/images/logo-vertical.png"
                alt="ART SHAKER"
                width={80}
                height={100}
                className="h-24 w-auto invert"
              />
            </Link>
            <p className="text-white/60 max-w-sm leading-relaxed mb-6">
              경계를 뛰어넘어 새로운 연결을 만들어가는 ART SHAKER.
              아티스트와 연출가의 만남을 위한 혁신적인 플랫폼입니다.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-orange hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-orange hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white/60 hover:bg-orange hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-[var(--font-heading)] font-semibold text-white mb-4">서비스</h4>
            <ul className="space-y-3">
              <li><Link href="/artist" className="text-white/60 hover:text-orange transition-colors">아티스트 모드</Link></li>
              <li><Link href="/director" className="text-white/60 hover:text-orange transition-colors">연출가 모드</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-orange transition-colors">요금 안내</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-orange transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-[var(--font-heading)] font-semibold text-white mb-4">회사</h4>
            <ul className="space-y-3">
              <li><Link href="#" className="text-white/60 hover:text-orange transition-colors">소개</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-orange transition-colors">블로그</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-orange transition-colors">이용약관</Link></li>
              <li><Link href="#" className="text-white/60 hover:text-orange transition-colors">개인정보처리방침</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2026 ART SHAKER. All rights reserved.
          </p>
          <p className="text-white/40 text-sm">
            Made with love for artists and directors
          </p>
        </div>
      </div>
    </footer>
  )
}
