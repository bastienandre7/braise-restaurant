import Image from "next/image";

const stats = [
  { value: "18", label: "Couverts" },
  { value: "1994", label: "Depuis" },
  { value: "100%", label: "Produits locaux" },
  { value: "XVIIIe", label: "Siècle, le mas" },
];

export default function About() {
  return (
    <section id="histoire" className="bg-[#F5F0E8] text-[#2C1A0E]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Colonne image */}
          <div className="relative">
            <div className="aspect-[3/4] rounded-none overflow-hidden bg-[#E8DFD0]">
              <Image
                src="/images/about.jpg"
                alt="L'intérieur du mas Braise à Uzès"
                fill
                className="object-cover"
              />
            </div>
            {/* Encart flottant — ancrage local */}
            <div className="absolute -bottom-6 -right-6 bg-[#2C1A0E] px-8 py-6 hidden md:block">
              <p className="text-[#D4B483] text-[11px] tracking-[0.25em] uppercase mb-1">
                Le mas
              </p>
              <p
                className="text-[#F5ECD7] text-2xl font-light leading-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Uzès,
                <br />
                <span className="italic text-[#D4B483]">Gard</span>
              </p>
            </div>
          </div>

          {/* Colonne texte */}
          <div className="space-y-8">
            <div>
              <p className="text-[#9A7B5A] text-[11px] tracking-[0.3em] uppercase mb-5">
                L&apos;esprit du lieu
              </p>
              <h2
                className="text-4xl md:text-5xl leading-[1.1] font-light mb-6"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Une cuisine sincère,
                <br />
                <span className="italic text-[#9A7B5A]">
                  au rythme des saisons.
                </span>
              </h2>
              <div className="space-y-4">
                <p className="text-[#5C3D2A] leading-relaxed text-base font-light">
                  Installé dans un mas en pierre du XVIIIe siècle au cœur
                  d&apos;Uzès, Braise est une table de terroir où le feu de bois
                  d&apos;olivier rythme chaque service.
                </p>
                <p className="text-[#5C3D2A] leading-relaxed text-base font-light">
                  Nos produits viennent des maraîchers et éleveurs du Gard,
                  sélectionnés semaine après semaine. Pas de carte figée — juste
                  ce que le marché propose de meilleur, travaillé simplement.
                </p>
              </div>
            </div>

            {/* Séparateur */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-[#D4B483]/30" />
              <span className="text-[#9A7B5A] text-[10px] tracking-[0.3em] uppercase">
                En chiffres
              </span>
              <div className="h-px flex-1 bg-[#D4B483]/30" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map(({ value, label }) => (
                <div key={label} className="space-y-1">
                  <p
                    className="text-3xl font-light text-[#2C1A0E]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {value}
                  </p>
                  <p className="text-[#9A7B5A] text-[11px] tracking-[0.2em] uppercase">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA discret */}
            <a
              href="#menu"
              className="inline-flex items-center gap-3 text-[12px] tracking-[0.2em] uppercase font-medium text-[#2C1A0E] hover:text-[#9A7B5A] transition-colors pt-2"
            >
              <span className="w-8 h-px bg-current" />
              Découvrir la carte
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
