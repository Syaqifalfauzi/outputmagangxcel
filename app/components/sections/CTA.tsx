import Link from "next/link";

export default function CTA() {
  return (
    <section id="cta" className="py-24 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6">

        <div className="relative bg-white border border-border
        rounded-2xl p-12
        flex flex-col md:flex-row items-center
        justify-between gap-10 overflow-hidden">

          {/* Decorative accent */}
          <div className="absolute -top-24 -right-24 w-72 h-72
            bg-primary/5 rounded-full blur-3xl" />

          {/* Text */}
          <div className="relative max-w-xl">
            <span className="inline-block mb-4 text-sm font-medium
              text-primary tracking-wide uppercase">
              Peta Proyek
            </span>

            <h2 className="text-3xl font-semibold mb-4 leading-snug">
              Eksplorasi Lokasi Survey <br />
              Dan Hasil Proyek Kami
            </h2>

            <p className="text-muted leading-relaxed">
              Jelajahi peta interaktif kami untuk menemukan lokasi survey dan
              hasil proyek yang telah kami selesaikan. Dapatkan wawasan mendalam
              tentang dampak nyata dari pekerjaan kami di berbagai wilayah.
            </p>
          </div>

          {/* CTA Button */}
          <Link
            href="/map"
            className="relative inline-flex items-center justify-center
            bg-primary text-primary-foreground
            px-8 py-4 rounded-full
            hover:bg-primary-hover transition
            text-sm font-medium whitespace-nowrap"
          >
            Lihat Peta Proyek
          </Link>

        </div>

      </div>
    </section>
  );
}
