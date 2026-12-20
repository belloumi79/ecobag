"use client";

import { useState } from "react";
import { catalogue, catalogueTitle, catalogueSubtitle, catalogueAll, videos, videosTitle, type Lang } from "../data/catalogue";

function Spin3D({ src, alt, delay }: { src: string; alt: string; delay: number }) {
  // Fausse 3D : face avant + tranche (couches empilées) + dos, rotation continue sur l'axe Y.
  const layers = [1, 2, 3, 4, 5];
  return (
    <div className="spin-stage">
      <div className="spin-obj" style={{ animationDelay: `-${delay}s` }}>
        {layers.map((z) => (
          <img key={z} src={src} alt="" aria-hidden="true" className="spin-layer" style={{ transform: `translateZ(-${z}px)` }} />
        ))}
        <img src={src} alt={alt} className="spin-face" loading="lazy" />
        <img src={src} alt="" aria-hidden="true" className="spin-face spin-back" loading="lazy" />
      </div>
      <div className="spin-shadow" style={{ animationDelay: `-${delay}s` }} />
    </div>
  );
}

export default function Catalogue3D({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<string>("all");
  const shown = catalogue.filter((c) => cat === "all" || c.id === cat);
  const rtl = lang === "ar";

  return (
    <section id="catalogue" className="py-16 bg-gradient-to-b from-white to-green-50" dir={rtl ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">{catalogueTitle[lang]}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">{catalogueSubtitle[lang]}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist">
          {[{ id: "all", label: catalogueAll[lang] }, ...catalogue.map((c) => ({ id: c.id, label: c.name[lang] }))].map((b) => (
            <button
              key={b.id}
              role="tab"
              aria-selected={cat === b.id}
              onClick={() => setCat(b.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition border ${
                cat === b.id ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-700 border-gray-200 hover:border-green-500"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="space-y-14">
          {shown.map((c) => (
            <div key={c.id}>
              <div className={`mb-6 ${rtl ? "text-right" : ""}`}>
                <h3 className="text-2xl font-bold text-green-800">{c.name[lang]}</h3>
                <p className="text-gray-600">{c.desc[lang]}</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {c.items.map((it, i) => (
                  <figure key={it.img} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition border border-gray-100 p-4 flex flex-col items-center">
                    <Spin3D src={it.img} alt={`${it.name[lang]} – ECO BAG Tunisie`} delay={i * 1.7} />
                    <figcaption className="mt-3 text-center font-semibold text-sm">{it.name[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-8">{videosTitle[lang]}</h3>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x justify-start lg:justify-center">
            {videos.map((v) => (
              <figure key={v.src} className="snap-center shrink-0 w-44 sm:w-52">
                <video
                  src={v.src}
                  poster={v.poster}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="w-full aspect-[9/16] object-contain rounded-2xl shadow-lg bg-white"
                  aria-label={v.name[lang]}
                />
                <figcaption className="mt-2 text-center text-sm text-gray-700">{v.name[lang]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
