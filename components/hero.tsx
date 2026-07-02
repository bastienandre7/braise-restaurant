import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Image de fond */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Braise — Restaurant de terroir à Uzès"
          fill
          priority
          className="object-cover object-center brightness-[0.75]"
          sizes="100vw"
        />
        {/* Overlay chaud : tire vers le beige/ocre, pas le noir */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A0E]/80 via-[#3D2512]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C1A0E]/70 via-[#2C1A0E]/20 to-transparent" />
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-12 w-full">
        <div className="max-w-2xl space-y-7">
          {/* Ancrage local — sobre, pas de point qui pulse */}
          <p className="text-[#D4B483] text-xs tracking-[0.3em] uppercase font-light">
            Uzès, Gard · Depuis 1994
          </p>

          {/* Titre : élégant, pas spectaculaire */}
          <div className="space-y-1">
            <h1
              className="text-[#F5ECD7] leading-[1.1] tracking-tight"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(3rem, 7vw, 5.5rem)",
                fontWeight: 300,
              }}
            >
              Une table au cœur
              <br />
              <span
                className="italic text-[#D4B483]"
                style={{ fontWeight: 400 }}
              >
                de la garrigue.
              </span>
            </h1>
          </div>

          {/* Description */}
          <p className="text-[#C8B99A] text-base sm:text-lg leading-relaxed font-light max-w-lg">
            Cuisine de saison au feu de bois d&apos;olivier, produits des
            maraîchers du Gard et cave de vins de la région. Une adresse simple
            et sincère, dans un mas en pierre du XVIIIe siècle.
          </p>

          {/* Séparateur provençal */}
          <div className="flex items-center gap-4">
            <div className="h-px w-8 bg-[#D4B483]/50" />
            <span className="text-[#D4B483]/70 text-xs tracking-widest uppercase">
              Ouvert du mardi au dimanche
            </span>
          </div>

          {/* Boutons : sobre, pas de gradient flamboyant */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="#menu"
              className="inline-flex items-center justify-center px-8 py-4 text-sm tracking-widest uppercase font-medium text-[#2C1A0E] bg-[#D4B483] hover:bg-[#C8A870] transition-all duration-300 rounded-none"
              style={{
                letterSpacing: "0.15em",
              }}
            >
              Découvrir la carte
            </a>
            <a
              href="#reservation"
              className="inline-flex items-center justify-center px-8 py-4 text-sm tracking-widest uppercase font-medium text-[#F5ECD7] border border-[#D4B483]/40 hover:border-[#D4B483] hover:bg-[#D4B483]/10 transition-all duration-300 rounded-none"
              style={{
                letterSpacing: "0.15em",
              }}
            >
              Réserver une table
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator — très discret */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
        <span className="text-[#D4B483]/50 text-[10px] tracking-[0.3em] uppercase">
          Défiler
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-[#D4B483]/40 to-transparent" />
      </div>
    </section>
  );
}
