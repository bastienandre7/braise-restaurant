export default function StorefrontMap() {
  return (
    <section id="acces" className="bg-[#F5F0E8] text-[#2C1A0E]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 py-24 md:py-32">
        {/* En-tête de la section */}
        <div className="mb-16 text-center md:text-left">
          <p className="text-[#9A7B5A] text-[11px] tracking-[0.3em] uppercase mb-4">
            Nous trouver
          </p>
          <h2
            className="text-4xl md:text-5xl font-light leading-[1.1]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Au cœur d&apos;Uzès,
            <br />
            <span className="italic text-[#9A7B5A]">
              flânerie & gastronomie.
            </span>
          </h2>
        </div>

        {/* Conteneur principal : flex-col sur mobile pour empiler, relative sur desktop */}
        <div className="relative w-full flex flex-col md:block gap-6">
          {/* La Carte : On augmente la hauteur sur mobile avec h-64 ou aspect-video pour qu'elle respire */}
          <div className="w-full h-64 sm:h-80 md:h-auto md:aspect-[21/9] rounded-none overflow-hidden bg-[#E8DFD0] border border-[#D4B483]/20 shadow-md order-1">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2874.321852467657!2d4.4172825!3d44.0116674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12b5b91b93f0b2f5%3A0x40819a5fd96b900!2sUz%C3%A8s!5e0!3m2!1sfr!2sfr!4v1719840000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale contrast-[0.95] sepia-[0.3] hue-rotate-[12deg] brightness-[0.95]"
            ></iframe>
          </div>

          {/* Encart d'adresse : block normal sur mobile (en dessous), absolute sur desktop */}
          <div className="w-full md:w-auto md:absolute md:-bottom-8 md:left-12 bg-[#2C1A0E] px-6 py-6 sm:px-8 sm:py-6 shadow-xl md:max-w-sm border border-[#D4B483]/10 order-2">
            <p className="text-[#D4B483] text-[11px] tracking-[0.25em] uppercase mb-2">
              Adresse & Accès
            </p>
            <p
              className="text-[#F5ECD7] text-xl font-light leading-snug mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              12 Rue de la Calade
              <br />
              30700 Uzès, Gard
            </p>
            <p className="text-[#C8B99A] text-xs font-light leading-relaxed border-t border-[#D4B483]/15 pt-3">
              Parking gratuit place du Duché à 5 min à pied.
              <br />
              Suivre les panneaux directionnels &quot;Centre Historique&quot;.
            </p>
          </div>
        </div>

        {/* Espace de compensation uniquement visible sur desktop puisque l'encart ne dépasse plus sur mobile */}
        <div className="hidden md:block h-12" />
      </div>
    </section>
  );
}
