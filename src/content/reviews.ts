/**
 * Client reviews shown on the homepage.
 *
 * Source: AOL Accountants' public Google Business Profile (reviews left by clients on Google).
 * Quotes are verbatim; "…" marks text left out. Reviewer names are shortened to first name +
 * surname initial. Staff names inside reviews are left out (see README "Privacy").
 * Collected 8 December 2026. To add or swap a review, copy it from Google exactly.
 */
export interface Review {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title?: string;
  quote: string;
  when: string;
}

export const REVIEWS: Review[] = [
  {
    name: "Johan G.",
    rating: 5,
    title: "Great price",
    quote:
      "Great work from AOL Accountants, I referred my Friend to them and they also did a good work for her atleast got the benefits for that, they usually conduct meetings on teams Saturday and Sunday to teach business people many things we are unaware of it for free. …",
    when: "October 2026",
  },
  {
    name: "Snqobile M.",
    rating: 5,
    quote:
      "Thanks to AOL Accountants … what impressed me they are not just a Firm that has just accountants but they have specialists in different field of Accounting and Taxation.",
    when: "October 2026",
  },
  {
    name: "Thokozani M.",
    rating: 5,
    title: "Great price",
    quote: "I'm impressed that AOL specialists understand embroidery industries.",
    when: "October 2026",
  },
];

/** Opens AOL Accountants on Google Maps, where every review can be read. */
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/search/?api=1&query=AOL%20Accountants%2C%2027%20Bram%20Fischer%20Road%2C%20North%20Beach%2C%20Durban";
