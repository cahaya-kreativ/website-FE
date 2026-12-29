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
