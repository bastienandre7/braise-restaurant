"use client";

import { useState } from "react";

const PERSONNES = [
  "1 personne",
  "2 personnes",
  "3 personnes",
  "4 personnes",
  "5 personnes",
  "6 personnes et plus",
];

const HORAIRES = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

const TEL = "04 66 00 00 00";
const TEL_HREF = "tel:+33466000000";

const inputClass =
  "w-full bg-[#3D2512] border border-[#D4B483]/15 text-[#F5ECD7] px-4 py-3 text-sm placeholder:text-[#6B5040] focus:outline-none focus:border-[#D4B483]/50 transition-colors";

const labelClass =
  "block text-[10px] tracking-[0.22em] uppercase text-[#B09070] mb-3";

const Arrow = () => (
  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#D4B483]/60">
    <svg className="fill-current h-3 w-3" viewBox="0 0 20 20">
      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
    </svg>
  </div>
);

export default function Reservation() {
  const [personnes, setPersonnes] = useState("");
  const [date, setDate] = useState("");
  const [horaire, setHoraire] = useState("");
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log({ personnes, date, horaire, nom, email, message });
    setSubmitted(true);
  };

  return (
    <section id="reservation" className="bg-[#2C1A0E] text-[#F5ECD7]">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 py-24 md:py-32">
        <p className="text-[#D4B483] text-[11px] tracking-[0.3em] uppercase mb-4">
          Réservation & Contact
        </p>
        <h2
          className="text-4xl md:text-5xl font-light leading-[1.1] mb-16"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Réservez votre table,
          <br />
          <span className="italic text-[#D4B483]">nous vous attendons.</span>
        </h2>

        <div className="grid md:grid-cols-[1.3fr_1fr] gap-16 md:gap-24 items-start">
          {/* ── Formulaire ── */}
          <div>
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <p
                  className="text-3xl font-light text-[#D4B483]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  Demande envoyée.
                </p>
                <p className="text-[#C8B99A] text-sm font-light leading-relaxed">
                  Nous vous confirmons votre réservation dans les meilleurs
                  délais.
                  <br />
                  Sans confirmation de notre part, celle-ci ne sera pas prise en
                  compte.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-[11px] tracking-[0.2em] uppercase text-[#D4B483] hover:text-[#F5ECD7] transition-colors underline underline-offset-4"
                >
                  Nouvelle réservation
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className={labelClass}>Nombre de personnes</label>
                  <div className="relative">
                    <select
                      value={personnes}
                      onChange={(e) => setPersonnes(e.target.value)}
                      required
                      className={`${inputClass} appearance-none cursor-pointer`}
                    >
                      <option value="" disabled className="bg-[#2C1A0E]">
                        Sélectionnez le nombre d&apos;invités
                      </option>
                      {PERSONNES.map((p) => (
                        <option key={p} value={p} className="bg-[#2C1A0E]">
                          {p}
                        </option>
                      ))}
                    </select>
                    <Arrow />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      required
                      className={inputClass}
                      style={{ colorScheme: "dark" }}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Horaire</label>
                    <div className="relative">
                      <select
                        value={horaire}
                        onChange={(e) => setHoraire(e.target.value)}
                        required
                        className={`${inputClass} appearance-none cursor-pointer`}
                      >
                        <option value="" disabled className="bg-[#2C1A0E]">
                          Heure
                        </option>
                        {HORAIRES.map((h) => (
                          <option key={h} value={h} className="bg-[#2C1A0E]">
                            {h}
                          </option>
                        ))}
                      </select>
                      <Arrow />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Nom complet</label>
                    <input
                      type="text"
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      placeholder="Jean Dupont"
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jean@exemple.fr"
                      required
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Message (optionnel)</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Allergie, occasion spéciale, chaise haute..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 text-[11px] tracking-[0.2em] uppercase font-medium text-[#2C1A0E] bg-[#D4B483] hover:bg-[#C8A870] transition-colors duration-300"
                >
                  Réserver une table
                </button>

                <p className="text-[#9A8A78] text-xs leading-relaxed text-center">
                  Sans confirmation de notre part, la réservation ne sera pas
                  prise en compte.
                  <br />
                  Ou appelez-nous au{" "}
                  <a
                    href={TEL_HREF}
                    className="text-[#D4B483] hover:text-[#F5ECD7] transition-colors"
                  >
                    {TEL}
                  </a>
                </p>
              </form>
            )}
          </div>

          {/* ── Infos contact ── */}
          <div className="space-y-6 md:pt-1">
            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#B09070] mb-2">
                Téléphone
              </p>
              <a
                href={TEL_HREF}
                className="text-[22px] font-light text-[#F5ECD7] hover:text-[#D4B483] transition-colors"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {TEL}
              </a>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#B09070] mb-2">
                Adresse
              </p>
              <p className="text-[#C8B99A] text-sm font-light leading-relaxed">
                12 Rue de la Calade
                <br />
                30700 Uzès, Gard
              </p>
            </div>

            <div className="h-px bg-[#D4B483]/15" />

            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#B09070] mb-3">
                Horaires
              </p>
              <div className="space-y-2.5">
                {[
                  { jour: "Mardi – Vendredi", h: "12h–14h · 19h–22h" },
                  { jour: "Samedi", h: "12h–14h30 · 19h–22h30" },
                  { jour: "Dimanche", h: "12h–15h" },
                  { jour: "Lundi", h: "Fermé", closed: true },
                ].map(({ jour, h, closed }) => (
                  <div
                    key={jour}
                    className="flex justify-between gap-8 text-sm"
                  >
                    <span className="text-[#B09070]">{jour}</span>
                    <span
                      className={closed ? "text-[#8A7A6A]" : "text-[#D4C4A8]"}
                    >
                      {h}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-px bg-[#D4B483]/15" />

            <div>
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#B09070] mb-2">
                Accès
              </p>
              <p className="text-[#C8B99A] text-sm font-light leading-relaxed">
                Parking gratuit place du Duché.
                <br />À 5 minutes à pied du centre d&apos;Uzès.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <div className="h-px flex-1 bg-[#D4B483]/15" />
              <span className="text-[#B09070] text-[10px] tracking-[0.25em] uppercase whitespace-nowrap">
                Uzès · Gard · Depuis 1994
              </span>
              <div className="h-px flex-1 bg-[#D4B483]/15" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
