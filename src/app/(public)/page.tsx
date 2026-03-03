import Link from "next/link";
import { Activity, ArrowRight, Calendar, MapPin, Search, Trophy, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0 bg-grid-slate-100/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-900/[0.04] dark:bg-[bottom_1px_center]" />
        
        {/* Decorative Gradients */}
        <div className="absolute top-0 left-1/2 -ml-[40rem] w-[80rem] h-[60rem] blur-[120px] pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-blue-50 dark:from-blue-900/40 dark:to-transparent opacity-80 mix-blend-multiply dark:mix-blend-screen" />
        </div>

        <div className="container relative z-10 px-4 md:px-6 mx-auto text-center">
          <Badge variant="secondary" className="mb-6 rounded-full px-4 py-1.5 text-sm font-medium border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
            Platform Fun Trail #1 di Indonesia 🏃‍♂️
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl mx-auto leading-tight mb-8">
            Eksplorasi Alam Tanpa Batas Bersama <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">RunUp</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Daftar, berlari, dan temukan event trail favoritmu. Kelola peserta dan e-bib lebih mudah untuk para organizer.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/events">
              <Button size="lg" className="rounded-full h-14 px-8 text-lg font-medium shadow-xl shadow-blue-500/20 hover:scale-105 transition-transform">
                Cari Event Sekarang <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/register">
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-medium border-2 hover:bg-muted transition-colors">
                Gabung sebagai Organizer
              </Button>
            </Link>
          </div>

          {/* Quick Search Bar */}
          <div className="mt-20 max-w-4xl mx-auto bg-background p-2 rounded-full shadow-lg border flex items-center gap-2">
            <div className="flex-1 flex items-center pl-4 gap-2">
              <Search className="h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Cari nama event atau lokasi..." 
                className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0 bg-transparent text-base shadow-none px-0"
              />
            </div>
            <div className="w-px h-8 bg-border hidden sm:block" />
            <div className="hidden sm:flex flex-1 items-center px-4 gap-2 border-l border-transparent">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <select className="w-full bg-transparent border-none text-base focus:ring-0 cursor-pointer text-foreground outline-none">
                <option value="">Semua Lokasi</option>
                <option value="jabar">Jawa Barat</option>
                <option value="jatim">Jawa Timur</option>
                <option value="bali">Bali</option>
              </select>
            </div>
            <Button className="rounded-full px-8 h-12 shadow-sm shrink-0">
              Cari
            </Button>
          </div>
        </div>
      </section>

      {/* Stats/Logo Banner */}
      <section className="border-y bg-muted/40 overflow-hidden">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-wrap justify-center md:justify-around items-center gap-8 md:gap-16 text-muted-foreground font-semibold text-lg">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-foreground mb-1">50+</span>
              <span className="text-sm">Komunitas Aktif</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-foreground mb-1">120+</span>
              <span className="text-sm">Event Sukses</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-foreground mb-1">15K+</span>
              <span className="text-sm">Pelari Terdaftar</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-foreground mb-1">100%</span>
              <span className="text-sm">E-BIB Otomatis</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Event Terdekat</h2>
              <p className="text-lg text-muted-foreground">Siapkan staminamu. Cek jadwal trail terdekat dan segera amankan tiketmu sebelum kehabisan kuota!</p>
            </div>
            <Button variant="ghost" className="shrink-0 group">
              Lihat Semua Event <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Dummy Event Cards */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="group rounded-2xl border bg-card text-card-foreground shadow-sm overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                  {/* Decorative placeholder for banner */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-teal-100 dark:from-blue-900/50 dark:to-teal-900/50" />
                  <div className="absolute inset-0 flex items-center justify-center mix-blend-overlay opacity-30">
                    <Activity className="h-24 w-24" />
                  </div>
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                    Sisa 15 Kuota
                  </div>
                  <div className="absolute bottom-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-md text-sm font-bold shadow-sm">
                    Registrasi Buka
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3 text-blue-600 font-medium">
                    <Calendar className="h-4 w-4" /> 24 Agustus 2026
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    Manglayang Trail Fun {i}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <MapPin className="h-4 w-4" /> Bandung Timur, Jawa Barat
                  </div>
                  <div className="flex items-center gap-4 text-sm font-medium pt-4 border-t">
                    <div className="flex items-center gap-1"><Trophy className="h-4 w-4 text-yellow-500" /> 2 Categories</div>
                    <div className="flex items-center gap-1"><Users className="h-4 w-4 text-blue-500" /> 500 Peserta</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30 border-y relative overflow-hidden">
        <div className="absolute w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full top-1/2 -left-[300px] -translate-y-1/2 pointer-events-none" />
        <div className="absolute w-[600px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full top-1/2 -right-[300px] -translate-y-1/2 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Platform Anti-Ribet untuk Semua</h2>
            <p className="text-lg text-muted-foreground">RunUp didesain khusus agar penyelenggara fokus ke teknikal lapangan, dan sistem pendaftaran biar kami yang handle.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div className="bg-background border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-14 w-14 bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300 rounded-xl flex items-center justify-center mb-6 mx-auto md:mx-0 shadow-inner">
                <Zap className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Otomatisasi Penuh</h3>
              <p className="text-muted-foreground leading-relaxed">Dari generate QR E-BIB saat register hingga E-Certificate setelah finish, semua terotomasi tanpa manual export-import excel.</p>
            </div>
            <div className="bg-background border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow relative top-0 md:top-8">
              <div className="h-14 w-14 bg-teal-100 text-teal-600 dark:bg-teal-900 dark:text-teal-300 rounded-xl flex items-center justify-center mb-6 mx-auto md:mx-0 shadow-inner">
                <Search className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Check-in QR Praktis</h3>
              <p className="text-muted-foreground leading-relaxed">Cukup gunakan kamera HP panitia untuk scan QR peserta di Race Pack Collection (RPC) maupun garis start/finish.</p>
            </div>
            <div className="bg-background border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-14 w-14 bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300 rounded-xl flex items-center justify-center mb-6 mx-auto md:mx-0 shadow-inner">
                <Trophy className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Live Leaderboard</h3>
              <p className="text-muted-foreground leading-relaxed">Catat waktu DNF/Finish dan data langsung terupdate secara real-time di halaman publik tanpa perlu refresh halaman.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden border-b">
        <div className="absolute inset-0 bg-blue-600 dark:bg-blue-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-500 opacity-90 mix-blend-multiply" />
        
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Siap Membuka Eventmu?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto font-light">
            Gabung bersama ratusan komunitas lainnya dan mulai kelola event larimu lebih profesional dalam hitungan menit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" variant="secondary" className="rounded-full h-14 px-8 text-lg font-bold w-full sm:w-auto hover:bg-white/90">
                Buat Komunitas Sekarang <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg font-medium border-white/30 text-white hover:bg-white/10 w-full sm:w-auto border-2">
                Hubungi Admin
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
