const photos = [
  {
    src: "/images/gallery-1.jpg",
    alt: "La terrasse ombragée de Braise",
    span: "large",
  },
  {
    src: "/images/gallery-2.jpg",
    alt: "Côte d'agneau au feu de bois",
    span: "small",
  },
  {
    src: "/images/gallery-3.jpg",
    alt: "L'intérieur du mas en pierre",
    span: "small",
  },
  {
    src: "/images/gallery-4.jpg",
    alt: "Table dressée en terrasse",
    span: "small",
  },
  {
    src: "/images/gallery-5.jpg",
    alt: "La cuisine au feu de bois",
    span: "medium",
  },
  { src: "/images/gallery-6.jpg", alt: "Cave de vins du Gard", span: "medium" },
];

import Image from "next/image";

export default function Gallery() {
  return (
    <section id="galerie" className="bg-[#F5F0E8] text-[#2C1A0E]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 py-24 md:py-32">
        {/* En-tête */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-[#9A7B5A] text-[11px] tracking-[0.3em] uppercase mb-4">
              Galerie
            </p>
            <h2
              className="text-4xl md:text-5xl font-light leading-[1.1]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              L&apos;ambiance,
              <br />
              <span className="italic text-[#9A7B5A]">en images.</span>
            </h2>
          </div>
          <p
            className="text-[#9A7B5A] text-sm font-light max-w-xs leading-relaxed italic"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "17px",
            }}
          >
            « La lumière du soir sur la pierre, le crépitement du feu,
            l&apos;odeur du romarin. »
          </p>
        </div>

        {/* Mosaïque asymétrique */}
        <div className="grid grid-cols-12 grid-rows-[280px_280px] gap-3 md:gap-4">
          {/* Grande photo — occupe 7 colonnes sur 2 lignes */}
          <div className="col-span-12 md:col-span-7 row-span-2 relative overflow-hidden bg-[#E8DFD0] group">
            <Image
              src={photos[0].src}
              alt={photos[0].alt}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-[#2C1A0E]/0 group-hover:bg-[#2C1A0E]/10 transition-colors duration-500" />
          </div>

          {/* Photo haute droite */}
          <div className="col-span-6 md:col-span-5 row-span-1 relative overflow-hidden bg-[#E8DFD0] group">
            <Image
              src={photos[1].src}
              alt={photos[1].alt}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </div>

          {/* Photo basse droite */}
          <div className="col-span-6 md:col-span-5 row-span-1 relative overflow-hidden bg-[#E8DFD0] group">
            <Image
              src={photos[2].src}
              alt={photos[2].alt}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </div>

          {/* Ligne du bas : 3 photos égales */}
          <div className="col-span-12 md:col-span-4 h-[220px] relative overflow-hidden bg-[#E8DFD0] group">
            <Image
              src={photos[3].src}
              alt={photos[3].alt}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </div>
          <div className="col-span-12 md:col-span-4 h-[220px] relative overflow-hidden bg-[#E8DFD0] group">
            <Image
              src={photos[4].src}
              alt={photos[4].alt}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </div>
          <div className="col-span-12 md:col-span-4 h-[220px] relative overflow-hidden bg-[#E8DFD0] group">
            <Image
              src={photos[5].src}
              alt={photos[5].alt}
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </div>
        </div>

        {/* CTA Instagram discret */}
        <div className="mt-10 flex justify-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[12px] tracking-[0.2em] uppercase font-medium text-[#9A7B5A] hover:text-[#2C1A0E] transition-colors"
          >
            <span className="w-8 h-px bg-current" />
            Nous suivre sur Instagram
            <span className="w-8 h-px bg-current" />
          </a>
        </div>
      </div>
    </section>
  );
}
