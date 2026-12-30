/** GROQ queries. Texts come back in both languages; lib/content.ts picks one. */

const image = /* groq */ `{ alt, asset->{ url, metadata { lqip, dimensions { width, height } } } }`;

export const settingsQuery = /* groq */ `
  *[_type == "siteSettings"][0] {
    background, intro, instagram, email, aboutText, imprint, privacy, terms,
    portrait ${image}
  }
`;

export const worksQuery = /* groq */ `
  *[_type == "work" && defined(slug.current) && defined(image.asset)]
    | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
    _id, title, "slug": slug.current, kind, year, caption, image ${image}
  }
`;

const productFields = /* groq */ `
  _id, title, "slug": slug.current, price, sizes, description, soldOut,
  images[] ${image}
`;

export const productsQuery = /* groq */ `
  *[_type == "product" && defined(slug.current)]
    | order(coalesce(sortOrder, 9999) asc, _createdAt desc) { ${productFields} }
`;
