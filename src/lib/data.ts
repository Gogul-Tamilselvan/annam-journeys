import busMini from "@/assets/bus-mini.jpg";
import busAc from "@/assets/bus-ac-luxury.jpg";
import busTempo from "@/assets/bus-tempo.jpg";
import busTourist from "@/assets/bus-tourist.jpg";

import temple from "@/assets/pkg-temple.jpg";
import ooty from "@/assets/pkg-ooty.jpg";
import kodai from "@/assets/pkg-kodai.jpg";
import chennai from "@/assets/pkg-chennai.jpg";
import pondy from "@/assets/pkg-pondy.jpg";
import family from "@/assets/pkg-family.jpg";

export const FLEET_DATA = [
  {
    id: 1,
    slug: "30-seater-bus",
    img: busMini,
    name: "30 Seater Bus",
    plate: "TN-01-AB-1234",
    capacity: 30,
    status: "Available",
    lastService: "12 Oct 2024",
    type: "AC / Non-AC",
    color: "from-blue-600 to-cyan-500",
    features: ["Push-back seats", "LED lighting", "Music system", "Ample luggage space", "First aid kit"],
    description: "Our 30 Seater Bus is perfect for medium groups, family trips, and outings. Experience the comfort of reclining seats designed for long journeys.",
    specs: { engine: "Heavy Duty Diesel", entertainment: "Music System", safety: "GPS Tracking + First Aid", comfort: "Pushback Seats" }
  },
  {
    id: 2,
    slug: "35-seater-bus",
    img: busTourist,
    name: "35 Seater Bus",
    plate: "TN-05-CD-5678",
    capacity: 35,
    status: "Available",
    lastService: "05 Nov 2024",
    type: "AC / Non-AC",
    color: "from-indigo-600 to-blue-500",
    features: ["Spacious cabin", "Luggage rack", "First aid", "Reading lights", "Comfortable seating"],
    description: "The 35 Seater Bus offers a balanced mix of agility and capacity. Ideal for wedding guests, school excursions, and pilgrimages.",
    specs: { engine: "Heavy Duty Diesel", entertainment: "Audio System", safety: "First Aid Kit", comfort: "Spacious Cabin" }
  },
  {
    id: 3,
    slug: "40-seater-bus",
    img: busAc,
    name: "40 Seater Bus",
    plate: "TN-09-EF-9012",
    capacity: 40,
    status: "Available",
    lastService: "20 Nov 2024",
    type: "AC / Non-AC",
    color: "from-ocean to-sky",
    features: ["Reclining seats", "Charging ports", "Premium interiors", "Air suspension", "Ambient lighting"],
    description: "Travel in comfort with our 40-seater bus. Ensuring a fatigue-free journey even on the longest routes.",
    specs: { engine: "Heavy Duty Diesel", entertainment: "Audio/Video", safety: "GPS + Fire Extinguisher", comfort: "Air Suspension" }
  },
  {
    id: 4,
    slug: "44-seater-bus",
    img: busTourist,
    name: "44 Seater Bus",
    plate: "TN-02-GH-3456",
    capacity: 44,
    status: "Available",
    lastService: "15 Oct 2024",
    type: "AC / Non-AC",
    color: "from-navy to-ocean",
    features: ["Large windows", "Onboard mic", "GPS tracked", "Spacious boot", "Overhead racks"],
    description: "Designed for large groups, our 44 Seater Bus features panoramic windows and is the preferred choice for organized tours.",
    specs: { engine: "Heavy Duty Diesel", entertainment: "PA System", safety: "Speed Governor + GPS", comfort: "Panoramic Windows" }
  },
  {
    id: 5,
    slug: "50-seater-bus",
    img: busAc,
    name: "50 Seater Bus",
    plate: "TN-03-IJ-7890",
    capacity: 50,
    status: "Available",
    lastService: "01 Nov 2024",
    type: "AC / Non-AC",
    color: "from-blue-600 to-indigo-600",
    features: ["Max capacity", "Push-back seats", "Premium audio", "Air suspension", "Wide gangway"],
    description: "The 50 Seater Bus is perfect for large events, college tours, and massive family gatherings, offering excellent comfort.",
    specs: { engine: "Heavy Duty Diesel", entertainment: "Premium Audio", safety: "GPS Tracking", comfort: "Push-back Seats" }
  },
  {
    id: 6,
    slug: "55-seater-bus",
    img: busTourist,
    name: "55 Seater Bus",
    plate: "TN-04-KL-1234",
    capacity: 55,
    status: "Available",
    lastService: "10 Nov 2024",
    type: "AC / Non-AC",
    color: "from-cyan-600 to-blue-500",
    features: ["Extra large capacity", "Overhead racks", "Ample luggage", "GPS tracking", "PA system"],
    description: "Our largest vehicle, the 55 Seater Bus, accommodates huge groups comfortably for long-distance and outstation trips.",
    specs: { engine: "Heavy Duty Diesel", entertainment: "PA System", safety: "Speed Governor", comfort: "Wide Seating" }
  }
];

export const DUMMY_SERVICES = [
  { id: 1, name: "Corporate Tours", status: "Active", clients: 42, icon: "🏢" },
  { id: 2, name: "Wedding Transport", status: "Active", clients: 128, icon: "💒" },
  { id: 3, name: "Temple Pilgrimages", status: "Active", clients: 85, icon: "🛕" },
  { id: 4, name: "College IV Trips", status: "Inactive", clients: 0, icon: "🎓" },
  { id: 5, name: "Family Tours", status: "Active", clients: 210, icon: "👨‍👩‍👧‍👦" },
];

export const DUMMY_PACKAGES = [
  { 
    id: 1, 
    slug: "tamil-nadu-temple-tour",
    img: temple, 
    title: "Tamil Nadu Temple Tour", 
    tag: "Pilgrimage", 
    desc: "Madurai · Rameshwaram · Trichy · Thanjavur", 
    duration: "5 Days", 
    price: "12,500", 
    destinations: 8, 
    bookings: 42,
    details: "Explore the architectural marvels of South India. This tour takes you through the most sacred and historical temples of Tamil Nadu, featuring massive gopurams and intricate stone carvings.",
    itinerary: [
      { day: "Day 1", activity: "Arrival in Madurai, Meenakshi Amman Temple visit" },
      { day: "Day 2", activity: "Drive to Rameshwaram, Agni Theertham & Ramanathaswamy Temple" },
      { day: "Day 3", activity: "Dhanushkodi sightseeing & return to Madurai" },
      { day: "Day 4", activity: "Trichy Srirangam Temple & Rockfort visit" },
      { day: "Day 5", activity: "Thanjavur Brihadisvara Temple & departure" }
    ]
  },
  { 
    id: 2, 
    slug: "ooty-hill-escape",
    img: ooty, 
    title: "Ooty Hill Escape", 
    tag: "Hill station", 
    desc: "Tea gardens, Doddabetta peak & Coonoor heritage", 
    duration: "3 Days", 
    price: "8,200", 
    destinations: 5, 
    bookings: 128,
    details: "Known as the 'Queen of Hill Stations', Ooty offers breathtaking views of the Nilgiris. This package is perfect for couples and families looking for a cool, serene getaway.",
    itinerary: [
      { day: "Day 1", activity: "Botanical Garden, Ooty Lake & Rose Garden" },
      { day: "Day 2", activity: "Coonoor Heritage Train Ride & Tea Factory" },
      { day: "Day 3", activity: "Doddabetta Peak & Pykara Falls" }
    ]
  },
  { 
    id: 3, 
    slug: "kodaikanal-getaway",
    img: kodai, 
    title: "Kodaikanal Getaway", 
    tag: "Hill station", 
    desc: "Lake boating, pine forests & Coaker's Walk", 
    duration: "3 Days", 
    price: "7,800", 
    destinations: 6, 
    bookings: 95,
    details: "The 'Princess of Hill Stations', Kodaikanal is a mist-covered paradise. Explore pine forests, pristine lakes, and scenic viewpoints on this relaxing 3-day tour.",
    itinerary: [
      { day: "Day 1", activity: "Kodai Lake, Bryant Park & Coaker's Walk" },
      { day: "Day 2", activity: "Pine Forest, Guna Caves & Pillar Rocks" },
      { day: "Day 3", activity: "Silver Cascade Falls & Departure" }
    ]
  },
  { 
    id: 4, 
    slug: "pondicherry-weekend",
    img: pondy, 
    title: "Pondicherry Weekend", 
    tag: "Coastal", 
    desc: "French quarter, Auroville & beach promenade", 
    duration: "2 Days", 
    price: "4,500", 
    destinations: 4, 
    bookings: 85,
    details: "Experience the unique blend of French architecture and Indian culture. A perfect short break featuring beaches, spiritual retreats, and vibrant colonial streets.",
    itinerary: [
      { day: "Day 1", activity: "Auroville, Matrimandir & Serenity Beach" },
      { day: "Day 2", activity: "French Colony, Promenade Beach & Aurobindo Ashram" }
    ]
  }
];

export const DUMMY_VEHICLES = FLEET_DATA;

export const TARIFF_DATA = [
  { id: 1, vehicle: "30 Seater Bus", ac: "₹75 / km", nonAc: "₹65 / km" },
  { id: 2, vehicle: "35 Seater Bus", ac: "₹75 / km", nonAc: "₹65 / km" },
  { id: 3, vehicle: "40 Seater Bus", ac: "₹75 / km", nonAc: "₹65 / km" },
  { id: 4, vehicle: "44 Seater Bus", ac: "₹75 / km", nonAc: "₹65 / km" },
  { id: 5, vehicle: "50 Seater Bus", ac: "₹75 / km", nonAc: "₹65 / km" },
  { id: 6, vehicle: "55 Seater Bus", ac: "₹75 / km", nonAc: "₹65 / km" },
];

export const TARIFF_INCLUSIONS = [
  "Vehicle insurance & permits",
  "Fuel as per actual run",
];

export const TARIFF_EXCLUSIONS = [
  "Toll gate & Parking (Separate charges on actuals)",
  "Driver Bata: ₹1500 / day",
  "Hill Charge: ₹3000",
  "Permit: ₹3000 (if applicable)",
];
