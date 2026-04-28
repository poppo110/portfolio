import FadeInSection from "@/components/FadeInSection";
import FaqAccordion from "@/components/FaqAccordion";
import {
  caseStudies,
  faqItems,
  flowSteps,
  heroContent,
  profile,
  reasons,
  reassurance,
  reassurancePoints,
  services,
  works,
} from "@/data/siteContent";

export default function Home() {
  return (
    <main className="pb-20">
      <FadeInSection className="container pt-24 md:pt-32">
        <p className="mb-5 inline-block rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1 text-sm text-cyan-200">
          中小企業・個人事業主向け AI活用支援
        </p>
        <h1 className="max-w-4xl text-4xl font-bold leading-tight text-slate-50 md:text-6xl">
          {heroContent.title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-100">{heroContent.description}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            {heroContent.ctaPrimary}
          </a>
          <a
            href="#services"
            className="rounded-lg border border-white/40 px-6 py-3 font-semibold text-white transition hover:border-cyan-200 hover:text-cyan-100"
          >
            {heroContent.ctaSecondary}
          </a>
        </div>
      </FadeInSection>

      <FadeInSection id="services" className="container mt-24">
        <h2 className="section-title">サービス紹介</h2>
        <p className="section-description">現場で使われることを最優先に、導入から運用まで一気通貫で支援します。</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-700 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-cyan-300/40"
            >
              <h3 className="text-xl font-semibold text-slate-100">{service.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-300">{service.description}</p>
            </article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="container mt-24">
        <h2 className="section-title">{reassurance.title}</h2>
        <p className="section-description whitespace-pre-line">{reassurance.body}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {reassurancePoints.map((point) => (
            <div
              key={point}
              className="rounded-xl border border-slate-700 bg-slate-900/65 p-5 transition hover:border-cyan-300/40"
            >
              <p className="text-sm font-semibold text-cyan-200">{point}</p>
            </div>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="container mt-24">
        <h2 className="section-title">導入事例</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {caseStudies.map((item) => (
            <article key={item.industry} className="rounded-2xl border border-slate-700 bg-slate-900/60 p-6">
              <p className="text-sm font-semibold text-cyan-200">{item.industry}</p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                <span className="font-semibold text-slate-100">課題:</span> {item.challenge}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                <span className="font-semibold text-slate-100">成果:</span> {item.result}
              </p>
            </article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="container mt-24">
        <h2 className="section-title">制作実績</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <article key={work.title} className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900/70">
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-blue-900 to-slate-800 text-sm text-slate-300">
                Demo Thumbnail
              </div>
              <div className="p-4">
                <p className="text-sm text-cyan-200">{work.tag}</p>
                <h3 className="mt-1 font-semibold text-slate-100">{work.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="container mt-24">
        <h2 className="section-title">選ばれる理由</h2>
        <p className="section-description">
          まだ実績を積み上げている途中だからこそ、プロセスと向き合い方を大切にしています。
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {reasons.map((item) => (
            <article key={item.title} className="rounded-2xl border border-slate-700 bg-slate-900/60 p-6">
              <h3 className="text-lg font-semibold text-slate-100">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="container mt-24">
        <h2 className="section-title">導入の流れ</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {flowSteps.map((step, index) => (
            <article key={step.title} className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
              <p className="text-sm text-cyan-200">STEP {index + 1}</p>
              <h3 className="mt-2 font-semibold text-slate-100">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </FadeInSection>

      <FadeInSection className="container mt-24">
        <h2 className="section-title">よくある質問</h2>
        <p className="section-description">導入前によくいただくご質問をまとめました。</p>
        <div className="mt-8">
          <FaqAccordion items={faqItems} />
        </div>
      </FadeInSection>

      <FadeInSection className="container mt-24">
        <h2 className="section-title">プロフィール</h2>
        <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-900/60 p-7">
          <p className="text-sm font-semibold tracking-wider text-cyan-200">{profile.name}</p>
          <h3 className="text-2xl font-semibold text-slate-50">{profile.headline}</h3>
          <p className="mt-4 leading-relaxed text-slate-300">{profile.bio}</p>
          <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-cyan-200">スキル</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-slate-600 px-3 py-1 text-sm text-slate-200">
                {skill}
              </span>
            ))}
          </div>
          <p className="mt-5 leading-relaxed text-slate-300">{profile.mission}</p>
        </div>
      </FadeInSection>

      <FadeInSection id="contact" className="container mt-24">
        <h2 className="section-title">お問い合わせ</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <form className="rounded-2xl border border-slate-700 bg-slate-900/60 p-6">
            <label className="mb-2 block text-sm text-slate-300" htmlFor="name">
              お名前
            </label>
            <input
              id="name"
              required
              className="mb-4 w-full rounded-lg border border-slate-600 bg-slate-950 px-4 py-3 text-slate-100 outline-none ring-cyan-300 focus:ring"
              placeholder="山田 太郎"
            />
            <label className="mb-2 block text-sm text-slate-300" htmlFor="email">
              メールアドレス
            </label>
            <input
              id="email"
              type="email"
              required
              className="mb-4 w-full rounded-lg border border-slate-600 bg-slate-950 px-4 py-3 text-slate-100 outline-none ring-cyan-300 focus:ring"
              placeholder="example@company.jp"
            />
            <label className="mb-2 block text-sm text-slate-300" htmlFor="message">
              ご相談内容
            </label>
            <textarea
              id="message"
              required
              rows={4}
              className="w-full rounded-lg border border-slate-600 bg-slate-950 px-4 py-3 text-slate-100 outline-none ring-cyan-300 focus:ring"
              placeholder="現在の課題や相談したい内容をご記入ください"
            />
            <button
              type="submit"
              className="mt-5 w-full rounded-lg bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              送信する
            </button>
          </form>
          <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-6">
            <h3 className="text-lg font-semibold text-slate-100">連絡先</h3>
            <p className="mt-3 text-slate-300">mail: poppobjne@gmail.com</p>
            <p className="mt-1 text-slate-300">tel: 09063095183</p>
            <p className="mt-8 rounded-lg border border-cyan-300/30 bg-cyan-400/10 p-4 text-sm leading-relaxed text-cyan-100">
              初回相談は無料です。オンラインで30〜60分、現状ヒアリングと削減可能な業務の方向性をご提案します。
            </p>
          </div>
        </div>
      </FadeInSection>
    </main>
  );
}
