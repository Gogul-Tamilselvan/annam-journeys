export const brand = {
  name: "Sree Annam Travels",
  tagline: "Premium Tours & Travels — Tamil Nadu",
  email: "sreeannamtravels@gmail.com",
  phones: ["9344010158", "7338793656"],
  primaryPhone: "9344010158",
  whatsapp: "https://wa.me/919344010158",
  address: "No 171/239 EH Road, Sharma Nagar, Vyasarpadi, Chennai - 600039",
  mapsUrl:
    "https://maps.google.com/maps?q=13.12144947052002%2C80.2531509399414&z=17&hl=en",
  mapsEmbed:
    "https://www.google.com/maps?q=13.12144947052002,80.2531509399414&z=17&output=embed",
  reviewsUrl:
    "https://www.google.com/search?q=Sree+Annam+Travels+Vyasarpadi+Chennai+reviews",
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  geo: { lat: 13.12144947, lng: 80.25315094 },
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/bus-types", label: "Bus Types" },
  { to: "/services", label: "Services" },
  { to: "/packages", label: "Tour Packages" },
  { to: "/gallery", label: "Gallery" },
  { to: "/tariff", label: "Tariff" },
  { to: "/contact", label: "Contact" },
] as const;
