import Link from "next/link";

const LINKS_MAIN = [
  { label: "L'Histoire", href: "#histoire" },
  { label: "La Carte", href: "#menu" },
  { label: "Réservations", href: "#reservation" },
  { label: "Accès & Contact", href: "#acces" },
];

const LINKS_LEGAL = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "CGV", href: "/cgv" },
];

export default function Footer() {
  return (
    <footer className="bg-[#2C1A0E] text-[#F5ECD7] border-t border-[#D4B483]/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 items-start mb-16">
          {/* Identité */}
          <div className="space-y-4 md:col-span-1">
            <h3
              className="text-3xl font-light tracking-wide text-[#F5ECD7]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Braise
            </h3>
            <p className="text-[#C8B99A] text-sm font-light leading-relaxed max-w-[200px]">
              Cuisine de feu & de terroir au cœur du Gard historique.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <p className="text-[#D4B483] text-[10px] tracking-[0.3em] uppercase">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {LINKS_MAIN.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-light text-[#C8B99A] hover:text-[#F5ECD7] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Horaires */}
          <div className="space-y-4">
            <p className="text-[#D4B483] text-[10px] tracking-[0.3em] uppercase">
              Horaires d&apos;ouverture
            </p>
            <div className="text-sm font-light space-y-1.5">
              <p className="text-[#C8B99A]">
                Mardi – Samedi : 12h–14h · 19h–22h
              </p>
              <p className="text-[#C8B99A]">Dimanche : 12h–15h</p>
              <p className="text-[#8A7A6A] italic">Lundi : Fermé</p>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div className="space-y-4">
            <p className="text-[#D4B483] text-[10px] tracking-[0.3em] uppercase">
              Suivez-nous
            </p>
            <div className="flex gap-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-light text-[#C8B99A] hover:text-[#F5ECD7] transition-colors underline underline-offset-4"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-light text-[#C8B99A] hover:text-[#F5ECD7] transition-colors underline underline-offset-4"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Ligne du bas */}
        <div className="border-t border-[#D4B483]/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[#8A7A6A] text-xs font-light">
            &copy; {new Date().getFullYear()} Braise Uzès. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            {LINKS_LEGAL.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[#8A7A6A] text-xs font-light hover:text-[#C8B99A] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
