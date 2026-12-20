// Catalogue ECO BAG : articles détourés, classés selon la typologie des sacs non-tissés
// (Box bag, Handle bag, T-shirt bag, D-cut bag, Shoes bag) + housses & rangement.
export type Lang = "fr" | "ar" | "en";
type L = Record<Lang, string>;

export interface CatalogueItem { img: string; name: L; }
export interface CatalogueCategory { id: string; name: L; desc: L; items: CatalogueItem[]; }

export const catalogueTitle: L = {
  fr: "Catalogue 3D par catégorie",
  ar: "الكتالوج ثلاثي الأبعاد حسب الفئة",
  en: "3D catalogue by category",
};
export const catalogueSubtitle: L = {
  fr: "Sacs et housses en tissu non-tissé (polypropylène), réutilisables et personnalisables avec votre logo. Survolez un article pour l'arrêter.",
  ar: "أكياس وأغطية من القماش غير المنسوج (بولي بروبيلين)، قابلة لإعادة الاستخدام والتخصيص بشعاركم. مرّر المؤشر على المنتج لإيقافه.",
  en: "Reusable non-woven polypropylene bags and covers, customisable with your logo. Hover an item to pause it.",
};
export const catalogueAll: L = { fr: "Tout", ar: "الكل", en: "All" };
export const catalogueNav: L = { fr: "Catalogue 3D", ar: "الكتالوج 3D", en: "3D Catalogue" };
export const videosTitle: L = {
  fr: "Nos sacs en mouvement",
  ar: "أكياسنا في حركة",
  en: "Our bags in motion",
};

export const catalogue: CatalogueCategory[] = [
  {
    id: "box-bag",
    name: { fr: "Sacs box à soufflet", ar: "أكياس صندوقية بجوانب", en: "Box bags" },
    desc: {
      fr: "Fond et soufflets latéraux, anses cousues : idéal boutiques, pâtisseries, cosmétiques.",
      ar: "قاع وجوانب مطوية ومقابض مخيطة: مثالية للمتاجر والحلويات ومستحضرات التجميل.",
      en: "Gusseted base and sides with sewn handles: ideal for shops, pastry and cosmetics.",
    },
    items: [
      { img: "/catalogue/box-maison-hachicha.webp", name: { fr: "Sac box impression dorée", ar: "كيس صندوقي بطباعة ذهبية", en: "Box bag, gold print" } },
      { img: "/catalogue/box-patisserie.webp", name: { fr: "Sac box pâtisserie", ar: "كيس صندوقي للحلويات", en: "Pastry box bag" } },
      { img: "/catalogue/box-enfants.webp", name: { fr: "Sacs box enfants illustrés", ar: "أكياس صندوقية مصورة للأطفال", en: "Illustrated kids box bags" } },
      { img: "/catalogue/box-jaune.webp", name: { fr: "Sac box couleur unie", ar: "كيس صندوقي بلون موحد", en: "Plain colour box bag" } },
    ],
  },
  {
    id: "handle-bag",
    name: { fr: "Sacs à anses", ar: "أكياس بمقابض", en: "Handle bags" },
    desc: {
      fr: "Sac plat avec anses longues, grande surface d'impression pour votre marque.",
      ar: "كيس مسطح بمقابض طويلة ومساحة طباعة كبيرة لعلامتكم.",
      en: "Flat bag with long handles and a large print area for your brand.",
    },
    items: [
      { img: "/catalogue/anses-barsha.webp", name: { fr: "Sac à anses noires, logo grand format", ar: "كيس بمقابض سوداء وشعار كبير", en: "Black-handle bag, large logo" } },
    ],
  },
  {
    id: "t-shirt-bag",
    name: { fr: "Sacs bretelles", ar: "أكياس بحمالات", en: "T-shirt bags" },
    desc: {
      fr: "Forme bretelles comme le sac plastique, en version réutilisable : supermarchés, pharmacies, agriculture.",
      ar: "بشكل الكيس البلاستيكي التقليدي لكن قابل لإعادة الاستخدام: للمساحات التجارية والصيدليات والفلاحة.",
      en: "The classic vest shape, reusable: supermarkets, pharmacies, agriculture.",
    },
    items: [
      { img: "/catalogue/tshirt-bayer.webp", name: { fr: "Sac bretelles bleu imprimé", ar: "كيس بحمالات أزرق مطبوع", en: "Printed blue T-shirt bag" } },
    ],
  },
  {
    id: "d-cut-bag",
    name: { fr: "Sacs poignée découpée", ar: "أكياس بمقبض مقطوع", en: "D-cut bags" },
    desc: {
      fr: "Poignée intégrée découpée, léger et économique : boutiques, salons, événements.",
      ar: "مقبض مدمج مقطوع، خفيف واقتصادي: للمحلات والمعارض والتظاهرات.",
      en: "Die-cut integrated handle, light and economical: shops, fairs, events.",
    },
    items: [
      { img: "/catalogue/dcut-zen.webp", name: { fr: "Sac poignée découpée blanc", ar: "كيس أبيض بمقبض مقطوع", en: "White D-cut bag" } },
    ],
  },
  {
    id: "shoes-bag",
    name: { fr: "Sacs chaussures & pochettes", ar: "أكياس الأحذية والجيوب", en: "Shoe bags & pouches" },
    desc: {
      fr: "Pochettes respirantes pour chaussures, textiles et kits de voyage.",
      ar: "جيوب تسمح بمرور الهواء للأحذية والملابس وأطقم السفر.",
      en: "Breathable pouches for shoes, textiles and travel kits.",
    },
    items: [
      { img: "/catalogue/chaussures.webp", name: { fr: "Pochettes à chaussures", ar: "جيوب للأحذية", en: "Shoe pouches" } },
      { img: "/catalogue/pochette-plate.webp", name: { fr: "Pochettes plates imprimées", ar: "جيوب مسطحة مطبوعة", en: "Printed flat pouches" } },
    ],
  },
  {
    id: "covers",
    name: { fr: "Housses & rangement", ar: "أغطية وتخزين", en: "Covers & storage" },
    desc: {
      fr: "Housses de vêtements, sacs de rangement pour linge de maison, housses de matelas.",
      ar: "أغطية للملابس، أكياس لتخزين البياضات، أغطية للمراتب.",
      en: "Garment covers, home-linen storage bags, mattress covers.",
    },
    items: [
      { img: "/catalogue/housse-vetement.webp", name: { fr: "Housse de vêtement", ar: "غطاء ملابس", en: "Garment cover" } },
      { img: "/catalogue/rangement-linge.webp", name: { fr: "Sac de rangement linge de maison", ar: "كيس تخزين للبياضات", en: "Home-linen storage bag" } },
      { img: "/catalogue/housse-matelas.webp", name: { fr: "Housse de matelas", ar: "غطاء مرتبة", en: "Mattress cover" } },
    ],
  },
];

export const videos: { src: string; poster: string; name: L }[] = [
  { src: "/videos/sac-box-jaune-360.mp4", poster: "/videos/sac-box-jaune-360.jpg", name: { fr: "Sac box, vue 360°", ar: "كيس صندوقي بزاوية 360°", en: "Box bag, 360° view" } },
  { src: "/videos/sac-maison-hachicha-3d.mp4", poster: "/videos/sac-maison-hachicha-3d.jpg", name: { fr: "Sac box impression dorée", ar: "كيس بطباعة ذهبية", en: "Gold-print box bag" } },
  { src: "/videos/sac-dcut-zen-3d.mp4", poster: "/videos/sac-dcut-zen-3d.jpg", name: { fr: "Sac poignée découpée", ar: "كيس بمقبض مقطوع", en: "D-cut bag" } },
  { src: "/videos/sacs-enfants-3d.mp4", poster: "/videos/sacs-enfants-3d.jpg", name: { fr: "Sacs enfants illustrés", ar: "أكياس الأطفال", en: "Kids bags" } },
  { src: "/videos/pochettes-buta-3d.mp4", poster: "/videos/pochettes-buta-3d.jpg", name: { fr: "Pochettes imprimées", ar: "جيوب مطبوعة", en: "Printed pouches" } },
];
