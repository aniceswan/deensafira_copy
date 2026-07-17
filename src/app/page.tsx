import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { IslamicDivider, StarOctagon, GeometricPatternBg, ArabesqueCorner, BatikBorder } from "@/components/ui/islamic-patterns";

const modules = [
  {
    title: "Al-Quran",
    description: "Baca Al-Quran lengkap dengan terjemahan bahasa Indonesia per surah dan juz.",
    href: "/quran",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
        <path d="M2 6s1.5-2 5-2 5 2 5 2v14s-1.5-1-5-1-5 1-5 1V6z" />
        <path d="M12 6s1.5-2 5-2 5 2 5 2v14s-1.5-1-5-1-5 1-5 1V6z" />
      </svg>
    ),
  },
  {
    title: "Hadits",
    description: "Jelajahi koleksi hadits dari Shahih Bukhari, Shahih Muslim, dan Arbain Nawawi.",
    href: "/hadith",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
        <path d="M16 6H3" />
        <path d="M21 12H3" />
        <path d="M21 18H3" />
        <path d="M16 6a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2z" />
      </svg>
    ),
  },
  {
    title: "Fiqh",
    description: "Pelajari hukum-hukum Islam terstruktur dengan dalil langsung dari Al-Quran dan Hadits.",
    href: "/fiqh",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
        <path d="M12 20h9" />
        <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
      </svg>
    ),
  },
  {
    title: "Tanya Safir",
    description: "Tanyakan tentang agama Islam — dijawab oleh AI dengan dalil dari Al-Quran dan Hadits.",
    href: "/chat",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" />
        <path d="M8 12h.01" />
        <path d="M12 12h.01" />
        <path d="M16 12h.01" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden islamic-pattern-bg">
        {/* Glow effect */}
        <div className="hero-glow absolute inset-0" />

        {/* Decorative corners */}
        <div className="absolute top-0 left-0 text-primary">
          <ArabesqueCorner />
        </div>
        <div className="absolute top-0 right-0 text-primary">
          <ArabesqueCorner flip />
        </div>

        {/* Floating star octagons — gold */}
        <div className="absolute top-10 left-[12%]">
          <StarOctagon size={36} />
        </div>
        <div className="absolute top-16 right-[18%]">
          <StarOctagon size={28} />
        </div>
        <div className="absolute bottom-20 left-[8%]">
          <StarOctagon size={24} />
        </div>
        <div className="absolute bottom-14 right-[10%]">
          <StarOctagon size={32} />
        </div>
        <div className="absolute top-[40%] left-[5%]">
          <StarOctagon size={20} />
        </div>
        <div className="absolute top-[35%] right-[6%]">
          <StarOctagon size={22} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <div className="relative inline-block">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading text-foreground tracking-tight">
              <span className="text-gold-shimmer">Deen</span>safira
            </h1>
            <span className="absolute -bottom-4 right-0 text-xs font-semibold text-primary/70 uppercase tracking-widest px-1">
              beta
            </span>
          </div>
          <p className="mt-4 text-2xl text-gold font-medium font-arabic tracking-wider">
            دين سفيرة
          </p>
          <p className="mt-6 text-lg sm:text-xl text-foreground/90 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            Bekal perjalanan dunia — mendekatkan diri kepada ilmu agama melalui
            Al-Quran, Hadits, Fiqh, dan Tanya Safir dalam satu platform.
          </p>

          <IslamicDivider className="mt-10 max-w-xs mx-auto" />
        </div>
      </section>

      {/* Batik border strip */}
      <BatikBorder />

      {/* Feature Cards */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod) => (
            <Link key={mod.href} href={mod.href}>
              <Card className="group relative h-full overflow-hidden transition-all hover:shadow-lg hover:shadow-primary/5 hover:border-primary/30 hover:-translate-y-1">
                {/* Subtle pattern overlay on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <GeometricPatternBg className="text-primary" />
                </div>
                <CardHeader className="relative">
                  <div className="mb-2 text-primary group-hover:text-primary/80 transition-colors">
                    {mod.icon}
                  </div>
                  <CardTitle className="font-heading">{mod.title}</CardTitle>
                </CardHeader>
                <CardContent className="relative">
                  <CardDescription className="text-sm">
                    {mod.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Batik border strip */}
      <BatikBorder />

      {/* Quran Quote Section */}
      <section className="relative islamic-pattern-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <Card className="relative overflow-hidden border-primary/20 surah-header-gradient">
            {/* Corner ornaments */}
            <div className="absolute top-0 left-0 text-primary">
              <ArabesqueCorner />
            </div>
            <div className="absolute top-0 right-0 text-primary">
              <ArabesqueCorner flip />
            </div>

            <CardContent className="relative py-10 text-center">
              <StarOctagon className="text-gold mx-auto mb-4" size={32} />

              <p className="arabic-text text-primary mb-4">
                اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ
              </p>

              <IslamicDivider className="max-w-[200px] mx-auto my-5" />

              <p className="text-muted-foreground italic text-lg">
                &ldquo;Bacalah dengan (menyebut) nama Tuhanmu yang menciptakan&rdquo;
              </p>
              <p className="text-sm text-gold mt-3 font-medium">
                — QS. Al-&apos;Alaq: 1
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
