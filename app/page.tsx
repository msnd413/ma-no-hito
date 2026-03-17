export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f0e8]">
      {/* Header */}
      <header className="fixed top-0 w-full bg-[#0a0a0a]/90 backdrop-blur-md z-50 border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <span className="text-lg font-medium tracking-wide">M&Aの人</span>
          <a
            href="#contact"
            className="text-sm border border-[#f5f0e8]/30 px-5 py-2 rounded-full hover:bg-[#f5f0e8] hover:text-[#0a0a0a] transition-all duration-300"
          >
            Contact
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-32 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-8">M&A Advisory</p>
          <h1 className="font-[var(--font-playfair)] text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tight mb-8">
            M&A and<br />
            Succession<br />
            <span className="text-[#f5f0e8]/40">made clear.</span>
          </h1>
          <p className="text-lg md:text-xl text-[#f5f0e8]/60 max-w-xl leading-relaxed">
            大手IT → ベンチャーキャピタル → M&A仲介。<br />
            現場を知る仲介者が、売却・承継のリアルを発信します。<br />
            オーナー経営者の意思決定に、少しでも役立てれば。
          </p>
        </div>
      </section>

      {/* About */}
      <section className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">About</p>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl leading-tight mb-8">
            Who I am.
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <p className="text-[#f5f0e8]/60 text-lg leading-relaxed">
              大手IT企業でテクノロジーの最前線を経験し、
              ベンチャーキャピタルで数多くのスタートアップの成長と出口戦略を見てきました。
              現在はM&A仲介会社で、中小企業の売却・承継を支援しています。
            </p>
            <p className="text-[#f5f0e8]/60 text-lg leading-relaxed">
              「売るべきか、残すべきか」——
              オーナー経営者にとって最も大きな決断に、
              テクノロジー × ファイナンスの視点から伴走します。
              このメディアでは、M&Aの速報からノウハウまで、リアルな情報をお届けします。
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">Content</p>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl leading-tight mb-16">
            What I cover.
          </h2>
          <div className="space-y-16">
            {[
              {
                num: "01",
                title: "Breaking News",
                titleJa: "M&A速報",
                desc: "大型TOB・注目M&Aをいち早くキャッチ。ディールの背景や戦略的意図まで踏み込んで解説します。",
              },
              {
                num: "02",
                title: "Succession Tips",
                titleJa: "事業承継ノウハウ",
                desc: "後継者不在、株価対策、磨き上げ——売却・承継を考え始めたオーナーが知っておくべきことを体系的にお伝えします。",
              },
              {
                num: "03",
                title: "Market Insight",
                titleJa: "市場データ・分析",
                desc: "M&A市場の最新トレンド、業界別の売却倍率、成約事例の分析など、データに基づいた情報を発信します。",
              },
              {
                num: "04",
                title: "Owner&apos;s Column",
                titleJa: "オーナー向けコラム",
                desc: "「売り時はいつか」「DD（デューデリジェンス）で何を見られるか」「PMIの落とし穴」——現場から見たリアルな話。",
              },
            ].map((item, i) => (
              <div key={i} className="grid md:grid-cols-[80px_1fr] gap-8">
                <span className="font-[var(--font-playfair)] text-2xl text-[#f5f0e8]/20">{item.num}</span>
                <div className="border-t border-white/10 pt-8">
                  <h3 className="font-[var(--font-playfair)] text-2xl md:text-3xl mb-2">{item.title}</h3>
                  <p className="text-[#f5f0e8]/40 text-sm mb-4">{item.titleJa}</p>
                  <p className="text-[#f5f0e8]/60 text-base leading-relaxed max-w-2xl">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest */}
      <section className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">Latest</p>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-5xl leading-tight mb-16">
            Recent articles.
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "2026年上半期のM&A市場を振り返る", tag: "Market" },
              { title: "売却前にやっておくべき3つの「磨き上げ」", tag: "Tips" },
              { title: "後継者不在率70%時代の選択肢", tag: "Column" },
            ].map((item, i) => (
              <a
                key={i}
                href="https://note.com/ma_no_hitodesu"
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-white/10 rounded-lg p-6 hover:border-white/20 transition-all duration-300"
              >
                <p className="text-xs text-[#f5f0e8]/30 tracking-wide mb-4">{item.tag}</p>
                <h3 className="text-base font-medium leading-relaxed group-hover:text-white transition-colors">{item.title}</h3>
                <p className="text-sm text-[#f5f0e8]/30 mt-4 group-hover:text-[#f5f0e8]/50 transition-colors">→ Read on note</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 md:py-32 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm tracking-[0.2em] uppercase text-[#f5f0e8]/40 mb-6">Contact</p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-6xl leading-tight mb-8">
            Let&apos;s talk about<br />your future.
          </h2>
          <p className="text-[#f5f0e8]/60 text-lg leading-relaxed max-w-xl mb-12">
            売却・承継について、まずは気軽にお話しませんか。<br />
            秘密厳守。無理な営業は一切いたしません。
          </p>
          <a
            href="https://x.com/ma_no_hitodesu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-[#f5f0e8]/30 px-8 py-4 rounded-full text-base hover:bg-[#f5f0e8] hover:text-[#0a0a0a] transition-all duration-300"
          >
            X（Twitter）でDMする →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <span className="text-sm font-medium tracking-wide">M&Aの人</span>
          <div className="flex items-center gap-8 text-sm text-[#f5f0e8]/30">
            <a href="https://x.com/ma_no_hitodesu" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5f0e8]/60 transition-colors">X</a>
            <a href="https://note.com/ma_no_hitodesu" target="_blank" rel="noopener noreferrer" className="hover:text-[#f5f0e8]/60 transition-colors">note</a>
          </div>
          <p className="text-xs text-[#f5f0e8]/20">&copy; 2026 M&Aの人</p>
        </div>
      </footer>
    </div>
  );
}
