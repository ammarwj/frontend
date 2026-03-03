import Link from "next/link";
import { Activity, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Activity className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">RunUp</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Platform event fun trail terbaik di Indonesia. Memberikan pengalaman lari yang tak terlupakan dengan sistem manajemen modern.
            </p>
            <div className="flex gap-4 mt-6">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/events" className="hover:text-foreground transition-colors">Cari Event</Link>
              </li>
              <li>
                <Link href="/leaderboard" className="hover:text-foreground transition-colors">Leaderboard</Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-foreground transition-colors">Fitur Kami</Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-foreground transition-colors">Harga Organizer</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Dukungan</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <Link href="/help" className="hover:text-foreground transition-colors">Pusat Bantuan</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground transition-colors">Hubungi Kami</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-foreground transition-colors">Syarat & Ketentuan</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-foreground transition-colors">Kebijakan Privasi</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Newsletter</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Dapatkan info event trail terbaru langsung di inbox-mu.
            </p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email kamu" 
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              />
              <button 
                type="submit"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2"
              >
                Kirim
              </button>
            </form>
          </div>
        </div>
        <div className="border-t py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} RunUp.id. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <span>Dibuat dengan ❤️ di Indonesia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
