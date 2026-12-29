// Foto dari Unsplash (Unsplash License: gratis, boleh untuk komersial).
const unsplash = (id, width) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=80&w=${width}`;

export const HERO_PHOTO = unsplash("1548502499-ef49e8cf98d4", 1920);
export const CONTACT_PHOTO = unsplash("1758873269811-4e62e346b4b7", 1920);

const wedding = unsplash("1606216794079-73f85bbd57d5", 800);
const graduation = unsplash("1624727828618-ee42ef2ec5cf", 800);
const event = unsplash("1700936655679-83f4b37d7d74", 800);
const socialMedia = unsplash("1759215524500-8834e4935603", 800);
const software = unsplash("1614741118887-7a4ee193a5fa", 800);

export const GALLERY_PHOTOS = {
  graduation,
  wedding,
  event,
  sosmed: socialMedia,
  it_solution: software,
};

export const CATEGORY_PHOTOS = {
  "Documentation Independent": graduation,
  "Documentation Event": event,
  "Social Media Management": socialMedia,
  "IT Inovasi dan Solusi": software,
};

// Satu foto per paket (kunci: id produk).
const PRODUCT_PHOTOS = {
  1: "1665567032056-4d22d92638da",
  2: "1541339907198-e08756dedf3f",
  3: "1627556704283-452301a45fd0",
  4: "1606800052052-a08af7148866",
  5: "1595407753234-0882f1e77954",
  6: "1529636798458-92182e662485",
  7: "1459749411175-04bf5292ceea",
  8: "1540575467063-178a50c2df87",
  9: "1533174072545-7a4b6ad7a6c3",
  10: "1594122230689-45899d9e6f69",
  11: "1540039155733-5bb30b53aa14",
  12: "1544531586-fde5298cdd40",
  13: "1726066012749-f81bf4422d4e",
  14: "1630797160666-38e8c5ba44c1",
  15: "1592179900431-1e021ea53b28",
  16: "1629131726692-1accd0c53ce0",
  17: "1551288049-bebda4e38f71",
};

// Hanya gambar bawaan (dipakai bersama) yang diganti.
// Foto yang diunggah admin lewat dashboard tetap tampil apa adanya.
const DEFAULT_IMAGE = /\/cahayakreativ\/product\/|^\/img\/IT\//;

export const productPhoto = (product) => {
  const id = PRODUCT_PHOTOS[product?.id];
  return id && DEFAULT_IMAGE.test(product.image)
    ? unsplash(id, 900)
    : product?.image;
};
