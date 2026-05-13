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
    slug: "tempo-traveller",
    img: busTempo,
    name: "Tempo Traveller",
    plate: "TN-01-AB-1234",
    capacity: 17,
    status: "Available",
    lastService: "12 Oct 2024",
    type: "AC",
    color: "from-blue-600 to-cyan-500",
    features: ["Push-back seats", "LED lighting", "Music system", "Ample luggage space", "First aid kit"],
    description: "Our premium Tempo Traveller is perfect for family trips, small groups, and corporate outings. Experience the comfort of reclining seats and a powerful air conditioning system designed for long journeys across Tamil Nadu.",
    specs: {
      engine: "2.6L Turbo Diesel",
      entertainment: "LCD TV + Music System",
      safety: "GPS Tracking + First Aid",
      comfort: "Luxury Pushback Seats"
    }
  },
  {
    id: 2,
    slug: "mini-coach",
    img: busMini,
    name: "Mini Coach",
    plate: "TN-05-CD-5678",
    capacity: 25,
    status: "On Trip",
    lastService: "05 Nov 2024",
    type: "AC / Non-AC",
    color: "from-indigo-600 to-blue-500",
    features: ["Spacious cabin", "Luggage rack", "First aid", "Reading lights", "Pillow headrests"],
    description: "The Mini Coach offers a balanced mix of agility and capacity. Ideal for wedding guests, school excursions, and medium-sized pilgrimage groups looking for a comfortable yet economical travel option.",
    specs: {
      engine: "3.8L Diesel",
      entertainment: "Premium Audio System",
      safety: "ABS + Fire Extinguisher",
      comfort: "Individual Reading Lights"
    }
  },
  {
    id: 3,
    slug: "ac-luxury-bus",
    img: busAc,
    name: "AC Luxury Bus",
    plate: "TN-09-EF-9012",
    capacity: 40,
    status: "Maintenance",
    lastService: "20 Nov 2024",
    type: "AC",
    color: "from-ocean to-sky",
    features: ["Reclining seats", "Charging ports", "Premium interiors", "Air suspension", "Ambient lighting"],
    description: "Travel in true luxury with our 40-seater AC bus. Featuring state-of-the-art air suspension and ergonomic reclining seats, this vehicle ensures a fatigue-free journey even on the longest routes.",
    specs: {
      engine: "6-Cylinder Turbo",
      entertainment: "Dual 24' Screens",
      safety: "CCTV + GPS + Fire Alarm",
      comfort: "Full Air Suspension"
    }
  },
  {
    id: 4,
    slug: "tourist-coach",
    img: busTourist,
    name: "Tourist Coach",
    plate: "TN-02-GH-3456",
    capacity: 49,
    status: "Available",
    lastService: "15 Oct 2024",
    type: "AC / Non-AC",
    color: "from-navy to-ocean",
    features: ["Large windows", "Onboard mic", "GPS tracked", "Spacious boot", "Overhead racks"],
    description: "Our flagship Tourist Coach is designed for large groups. With massive panoramic windows and a professional PA system, it's the preferred choice for organized tours, college industrial visits, and large-scale events.",
    specs: {
      engine: "Heavy Duty Diesel",
      entertainment: "PA System + Video",
      safety: "Speed Governor + GPS",
      comfort: "Panoramic Windows"
    }
  },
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
  { id: 1, vehicle: "Tempo Traveller (12+1)", ac: "AC", local: "₹22 / km", outstation: "₹24 / km", driver: "₹500 / day" },
  { id: 2, vehicle: "Tempo Traveller (17+1)", ac: "AC", local: "₹26 / km", outstation: "₹28 / km", driver: "₹500 / day" },
  { id: 3, vehicle: "Mini Coach (20–25)", ac: "Non-AC", local: "₹32 / km", outstation: "₹34 / km", driver: "₹600 / day" },
  { id: 4, vehicle: "Mini Coach (20–25)", ac: "AC", local: "₹38 / km", outstation: "₹40 / km", driver: "₹700 / day" },
  { id: 5, vehicle: "Tourist Bus (35–40)", ac: "AC Luxury", local: "₹50 / km", outstation: "₹54 / km", driver: "₹800 / day" },
  { id: 6, vehicle: "Tourist Bus (45–49)", ac: "AC Luxury", local: "₹58 / km", outstation: "₹62 / km", driver: "₹900 / day" },
];

export const TARIFF_INCLUSIONS = [
  "Driver bata as listed",
  "Vehicle insurance & permits",
  "Fuel as per actual run",
  "Toll / parking on actuals",
];
