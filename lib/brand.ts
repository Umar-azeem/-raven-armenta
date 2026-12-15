/**
 * Single source of truth for Raven Armenta's brand, contact details and assets.
 * Update values here instead of hunting through components.
 */
export const brand = {
  name: "Raven Armenta",
  title: "Mortgage Loan Specialist",
  brand: "Your Loan Geek",
  company: "General Mortgage Capital Corporation",
  companyShort: "GMCC",
  nmls: "1820007",
  location: "Los Angeles, California, United States",

  email: "raven.armenta@gmccloan.com",
  phoneDisplay: "(818) 399-0410",
  phoneDisplay2: "(213) 468-7373",
  phoneHref: "tel:+18183990410",
  address: {
    line1: "1350 Bayshore Hwy Ste 740",
    city: "Burlingame",
    state: "CA",
    zip: "94010",
    full: "1350 Bayshore Hwy Ste 740, Burlingame, CA 94010",
  },

  social: {
    linkedin: "https://www.linkedin.com/in/yourloangeek",
    youtube: "https://www.youtube.com/@YourLoanGeek",
    instagram: "https://www.instagram.com/your_loan_geek/",
    facebook: "https://www.facebook.com/profile.php?id=61574522675929",
  },


  assets: {
    logo: "/img/gmc.webp", 
    logoWhite: "/img/gmc.webp", 
    profile: "/img/ra3.jpeg", 
  },
} as const;

export type Brand = typeof brand;
