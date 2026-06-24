import Link from 'next/link';
import { Layers, Kanban, Zap, GitBranch, Shield, BarChart3, ArrowRight, Check } from 'lucide-react';

const features = [
  { icon: Kanban, title: 'Sezgisel Kanban Tahtaları', desc: 'Trello kalitesinde sürükle-bırak tahtalar, özelleştirilebilir sütunlar ve anlık durum güncellemeleri.' },
  { icon: Zap, title: 'Velocity-Aware Sprint Planlama', desc: 'Geçmiş sprint velocity verisine dayalı otomatik kapasite hesaplama ve kapsam önerisi — planlama süresini %60 kısaltın.' },
  { icon: GitBranch, title: 'Cross-Board Bağımlılık Grafiği', desc: 'Görevler arası blocks/blocked-by ilişkilerini görselleştirin, kritik yolu vurgulayın. Trello\'da yok, Jira\'da eklenti gerektirir.' },
  { icon: Shield, title: 'KVKK Uyumlu Denetim İzi', desc: 'Her işlem kaydı, kim-ne-zaman izlenebilirliği. Kurumsal IT departmanları için yerleşik uyumluluk.' },
  { icon: BarChart3, title: 'Burndown & Velocity Analitiği', desc: 'Sprint burndown grafikleri, ekip velocity trendleri ve kapasite planlama metrikleri tek panelde.' },
  { icon: Layers, title: 'Türk Sprint Seremonileri', desc: 'Standup zamanlayıcı, retrospektif şablonları ve Türk resmi tatil takvimi entegrasyonu.' },
];

const plans = [
  { name: 'Başlangıç', price: 'Ücretsiz', period: '', highlight: false, items: ['3 tahta', '5 kullanıcı', 'Temel kanban', '1 aktif sprint', 'E-posta desteği'] },
  { name: 'Pro', price: '₺299', period: '/ay', highlight: true, items: ['Sınırsız tahta', '25 kullanıcı', 'Velocity planner', 'Bağımlılık grafiği', 'Burndown analitiği', 'Öncelikli destek'] },
  { name: 'Kurumsal', price: 'Özel', period: '', highlight: false, items: ['Sınırsız kullanıcı', 'SSO/SAML', 'KVKK denetim raporları', 'API & webhook', 'Özel hesap yöneticisi', 'White-label portal'] },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet text-primary-foreground">
              <Layers className="h-5 w-5" />
            </div>
            <span className="font-display text-lg font-extrabold">LineForge</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/pricing" className="hidden text-sm font-medium text-muted-foreground hover:text-foreground sm:inline">Fiyatlandırma</Link>
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">Giriş</Link>
            <Link href="/register" className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-violet-dark">
              Ücretsiz Başla <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="forge-hero">
        <div className="mx-auto max-w-6xl px-4 py-24 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet/30 bg-violet/10 px-3 py-1 text-xs font-medium text-violet-light">
            Jira karmaşıklığı olmadan, Trello sadeliğinde
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight text-surface-foreground sm:text-6xl">
            Türk ekipleri için <span className="text-violet-light">velocity-aware</span> proje yönetimi
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
            LineForge; kanban tahtaları, sprint planlama, bağımlılık grafiği ve KVKK uyumlu denetim izini
            tek bir premium platformda birleştirir. Linear ve Stripe kalibresinde veri yoğunluğu, tam Türkçe arayüz.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-medium text-primary-foreground hover:bg-violet-dark">
              14 gün ücretsiz dene <ArrowRight className="h-5 w-5" />
            </Link>
            <Link href="/login" className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 text-base font-medium text-surface-foreground hover:bg-white/5">
              Demo paneli gör
            </Link>
          </div>
          <div className="mx-auto mt-14 flex items-center justify-center gap-8 text-sm text-slate-400">
            <span className="font-mono">50+ aktif workspace</span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span className="font-mono">%40 daha hızlı sprint planlama</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
            <span className="hidden font-mono sm:inline">KVKK uyumlu</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-center font-display text-3xl font-bold">Agile operasyonunun tamamı</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
          Jira&apos;nın sprint gücü, Trello&apos;nun sezgisi ve Türk ekiplerine özel üç kritik mutasyon bir arada.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="surface-card p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-violet/10 text-violet-light">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-center font-display text-3xl font-bold">Ekibinize uygun plan</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Freemium başlangıç, Pro abonelik ve kurumsal lisanslama — büyüdükçe ölçeklenin.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={p.highlight ? 'surface-card-accent p-7' : 'surface-card p-7'}>
                {p.highlight && <span className="mb-3 inline-block rounded-full bg-violet px-3 py-1 text-xs font-semibold text-primary-foreground">En popüler</span>}
                <h3 className="font-display text-xl font-bold">{p.name}</h3>
                <div className="mt-3 flex items-end gap-1">
                  <span className="font-display text-4xl font-bold">{p.price}</span>
                  <span className="mb-1 text-sm text-muted-foreground">{p.period}</span>
                </div>
                <ul className="mt-6 space-y-3 text-sm">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-light" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={p.highlight
                  ? 'mt-7 inline-flex w-full items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-violet-dark'
                  : 'mt-7 inline-flex w-full items-center justify-center rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-muted'}>
                  Seç
                </Link>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Detaylı karşılaştırma için <Link href="/pricing" className="font-medium text-violet-light hover:underline">fiyatlandırma sayfasına</Link> göz atın.
          </p>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-4 py-10 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} LineForge · Türk yazılım ekipleri için üretildi.</p>
      </footer>
    </div>
  );
}
