// Menu.jsx — Restaurant Braise
// Section "La Carte" — 3 grandes familles + plats signatures
// Ambiance : sobre, gastronomique, provençal
//
// Images recommandées (Unsplash) :
// - /public/images/menu-entrees.jpg  → "provence appetizer burrata tomato"
// - /public/images/menu-viandes.jpg  → "grilled meat wood fire provence"
// - /public/images/menu-desserts.jpg → "french dessert lavender honey"

import Image from "next/image";

const categories = [
  {
    id: "entrees",
    label: "Entrées",
    tagline: "Du jardin à l'assiette",
    image: "/images/menu-entrees.jpg",
    plats: [
      {
        nom: "Burrata des Cévennes",
        description:
          "Tomates anciennes, basilic frais, huile d'olive du moulin",
        prix: "14€",
      },
      {
        nom: "Tapenade maison & crudités",
        description:
          "Olives noires du Gard, anchois, câpres, légumes du marché",
        prix: "10€",
      },
      {
        nom: "Soupe de poisson de roche",
        description: "Rouille, gruyère râpé, croûtons à l'ail",
        prix: "12€",
      },
    ],
  },
  {
    id: "viandes",
    label: "Au feu de bois",
    tagline: "L'âme du restaurant",
    image: "/images/menu-viandes.jpg",
    plats: [
      {
        nom: "Côte d'agneau de Sisteron",
        description: "Herbes de Provence, jus de cuisson, gratin dauphinois",
        prix: "28€",
      },
      {
        nom: "Épaule de cochon confite",
        description: "Miel de garrigue, romarin, purée de pommes de terre",
        prix: "24€",
      },
      {
        nom: "Daurade royale à la flamme",
        description: "Fenouil, citron confit, huile d'olive vierge",
        prix: "26€",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    tagline: "Douceurs du terroir",
    image: "/images/menu-desserts.jpg",
    plats: [
      {
        nom: "Crème brûlée à la lavande",
        description: "Lavande de Provence, caramel légèrement ambré",
        prix: "8€",
      },
      {
        nom: "Tarte aux figues & amandes",
        description: "Figues du Gard, crème d'amandes, pâte sablée maison",
        prix: "9€",
      },
      {
        nom: "Fromages affinés",
        description: "Sélection de fromages régionaux, confiture de figue",
        prix: "11€",
      },
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="bg-[#2C1A0E] text-[#F5ECD7]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 py-24 md:py-32">
        {/* En-tête */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <p className="text-[#D4B483] text-[11px] tracking-[0.3em] uppercase mb-4">
              La carte
            </p>
            <h2
              className="text-4xl md:text-5xl font-light leading-[1.1]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Nos spécialités,
              <br />
              <span className="italic text-[#D4B483]">au fil des saisons.</span>
            </h2>
          </div>
          <p className="text-[#C8B99A] text-sm font-light max-w-xs leading-relaxed">
            La carte évolue chaque semaine selon les arrivages du marché. Venez
            découvrir ce que le Gard a de meilleur.
          </p>
        </div>

        {/* Grille des catégories */}
        <div className="space-y-24">
          {categories.map(({ id, label, tagline, image, plats }, index) => (
            <div
              key={id}
              className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center ${
                index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Photo */}
              <div className="aspect-[4/3] overflow-hidden bg-[#3D2512] relative">
                <Image
                  src={image}
                  alt={label}
                  fill
                  className="object-cover opacity-90 hover:opacity-100 hover:scale-[1.03] transition-all duration-700 ease-out"
                />
                {/* Label catégorie sur la photo */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#2C1A0E]/80 to-transparent">
                  <p className="text-[#D4B483] text-[10px] tracking-[0.3em] uppercase mb-1">
                    {tagline}
                  </p>
                  <p
                    className="text-[#F5ECD7] text-2xl font-light"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {label}
                  </p>
                </div>
              </div>

              {/* Liste de plats */}
              <div className="space-y-0">
                {plats.map(({ nom, description, prix }, i) => (
                  <div
                    key={nom}
                    className={`py-6 flex items-start justify-between gap-6 ${
                      i < plats.length - 1 ? "border-b border-[#D4B483]/15" : ""
                    }`}
                  >
                    <div className="flex-1">
                      <h3
                        className="text-xl font-light text-[#F5ECD7] mb-1.5"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {nom}
                      </h3>
                      <p className="text-[#9A7B5A] text-sm font-light leading-relaxed">
                        {description}
                      </p>
                    </div>
                    <span
                      className="text-[#D4B483] text-lg font-light shrink-0 mt-0.5"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {prix}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Note de bas de carte */}
        <div className="mt-24 pt-10 border-t border-[#D4B483]/15 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p
            className="text-[#9A7B5A] text-sm font-light italic"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "17px",
            }}
          >
            Tous nos plats sont préparés à la commande avec des produits frais.
          </p>
          <a
            href="#reservation"
            className="inline-flex items-center justify-center px-8 py-3.5 text-[12px] tracking-[0.15em] uppercase font-medium text-[#2C1A0E] bg-[#D4B483] hover:bg-[#C8A870] transition-colors duration-300 shrink-0"
          >
            Réserver une table
          </a>
        </div>
      </div>
    </section>
  );
}
