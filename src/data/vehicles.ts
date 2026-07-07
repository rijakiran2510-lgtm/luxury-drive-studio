import car1 from "@/assets/cars/car-1.jpg";
import car2 from "@/assets/cars/car-2.jpg";
import car3 from "@/assets/cars/car-3.jpg";
import car4 from "@/assets/cars/car-4.jpg";
import car5 from "@/assets/cars/car-5.jpg";
import car6 from "@/assets/cars/car-6.jpg";

export interface Vehicle {
  id: string;
  images: string[];
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  demandPrice?: number;
  currency: string;
  mileage: number;
  fuelType: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  transmission: "Automatic" | "Manual";
  engine: string;
  horsepower: number;
  torque: number;
  drivetrain: "AWD" | "RWD" | "FWD";
  topSpeed: number;
  acceleration0to100: number;
  exteriorColor: string;
  interiorColor: string;
  vin?: string;
  registrationCity?: string;
  condition: "New" | "Used" | "Certified Pre-Owned";
  warranty?: string;
  availability: "Available" | "Reserved" | "Sold";
  bodyType: string;
  category: "Sports" | "Sedan" | "SUV" | "Electric" | "Executive" | "Supercar";
  description: string;
  features: string[];
  dealer: {
    name: string;
    phone: string;
    email: string;
    whatsapp: string;
    mapsUrl: string;
  };
}

const dealer = {
  name: "Car Home — Flagship Showroom",
  phone: "+92 300 1234567",
  email: "sales@carhome.pk",
  whatsapp: "+923001234567",
  mapsUrl: "https://maps.google.com/?q=Lahore",
};

export const vehicles: Vehicle[] = [
  {
    id: "ch-001",
    images: [car1],
    title: "Obsidian GT Coupe",
    brand: "Aurelia",
    model: "GT Coupe",
    year: 2024,
    price: 45500000,
    demandPrice: 47000000,
    currency: "PKR",
    mileage: 3200,
    fuelType: "Petrol",
    transmission: "Automatic",
    engine: "4.0L Twin-Turbo V8",
    horsepower: 612,
    torque: 800,
    drivetrain: "RWD",
    topSpeed: 318,
    acceleration0to100: 3.4,
    exteriorColor: "Obsidian Black",
    interiorColor: "Saddle Tan",
    registrationCity: "Lahore",
    condition: "New",
    warranty: "3 Years / Unlimited km",
    availability: "Available",
    bodyType: "Coupe",
    category: "Sports",
    description:
      "A hand-finished grand tourer that fuses race-bred aerodynamics with bespoke cabin craftsmanship for effortless daily luxury.",
    features: ["Carbon Ceramic Brakes", "Adaptive Suspension", "Bang & Olufsen Audio", "Heads-Up Display", "Ventilated Seats"],
    dealer,
  },
  {
    id: "ch-002",
    images: [car2],
    title: "Lumina EV Sedan",
    brand: "Voltaire",
    model: "Lumina",
    year: 2025,
    price: 38900000,
    currency: "PKR",
    mileage: 800,
    fuelType: "Electric",
    transmission: "Automatic",
    engine: "Dual Motor AWD",
    horsepower: 578,
    torque: 900,
    drivetrain: "AWD",
    topSpeed: 250,
    acceleration0to100: 3.1,
    exteriorColor: "Glacier White",
    interiorColor: "Arctic Grey",
    registrationCity: "Islamabad",
    condition: "New",
    warranty: "8 Years Battery",
    availability: "Available",
    bodyType: "Sedan",
    category: "Electric",
    description:
      "Silent, instant, and endlessly refined — a fully electric flagship with 620 km range and a minimalist glass cockpit.",
    features: ["620 km Range", "Autopilot Ready", "Panoramic Glass Roof", "Over-the-Air Updates", "22-Speaker Audio"],
    dealer,
  },
  {
    id: "ch-003",
    images: [car3],
    title: "Everest Prestige SUV",
    brand: "Meridian",
    model: "Everest Prestige",
    year: 2024,
    price: 52000000,
    demandPrice: 54500000,
    currency: "PKR",
    mileage: 5400,
    fuelType: "Hybrid",
    transmission: "Automatic",
    engine: "3.0L I6 Hybrid",
    horsepower: 523,
    torque: 750,
    drivetrain: "AWD",
    topSpeed: 250,
    acceleration0to100: 4.6,
    exteriorColor: "Platinum Silver",
    interiorColor: "Espresso Brown",
    registrationCity: "Karachi",
    condition: "Certified Pre-Owned",
    warranty: "2 Years Certified",
    availability: "Reserved",
    bodyType: "SUV",
    category: "SUV",
    description:
      "Commanding presence, seven-seat versatility, and a hushed hybrid drivetrain built for both boardrooms and mountain passes.",
    features: ["Air Suspension", "Night Vision", "Executive Rear Seats", "Massage Function", "360° Camera"],
    dealer,
  },
  {
    id: "ch-004",
    images: [car4],
    title: "Azure Sport Fastback",
    brand: "Aurelia",
    model: "Azure",
    year: 2023,
    price: 41200000,
    currency: "PKR",
    mileage: 11800,
    fuelType: "Petrol",
    transmission: "Automatic",
    engine: "3.8L Twin-Turbo V6",
    horsepower: 543,
    torque: 700,
    drivetrain: "AWD",
    topSpeed: 305,
    acceleration0to100: 3.6,
    exteriorColor: "Riviera Blue",
    interiorColor: "Charcoal",
    registrationCity: "Lahore",
    condition: "Used",
    warranty: "1 Year Extended",
    availability: "Available",
    bodyType: "Fastback",
    category: "Sports",
    description:
      "A sculpted fastback with launch control, active aero, and a driver-focused cockpit for pure connection to the road.",
    features: ["Launch Control", "Active Rear Wing", "Sport Exhaust", "Alcantara Trim", "Track Telemetry"],
    dealer,
  },
  {
    id: "ch-005",
    images: [car5],
    title: "Fenix Track Edition",
    brand: "Strada",
    model: "Fenix",
    year: 2025,
    price: 98500000,
    demandPrice: 105000000,
    currency: "PKR",
    mileage: 400,
    fuelType: "Petrol",
    transmission: "Automatic",
    engine: "6.5L NA V12",
    horsepower: 819,
    torque: 720,
    drivetrain: "AWD",
    topSpeed: 355,
    acceleration0to100: 2.6,
    exteriorColor: "Matte Titanium",
    interiorColor: "Carbon Black",
    registrationCity: "Islamabad",
    condition: "New",
    warranty: "3 Years Factory",
    availability: "Available",
    bodyType: "Supercar",
    category: "Supercar",
    description:
      "A limited-run hypercar with a naturally aspirated V12 heart, carbon monocoque, and uncompromising track performance.",
    features: ["Carbon Monocoque", "Race Aero Kit", "Ceramic Brakes", "Telemetry Suite", "Bucket Race Seats"],
    dealer,
  },
  {
    id: "ch-006",
    images: [car6],
    title: "Sovereign L Executive",
    brand: "Meridian",
    model: "Sovereign L",
    year: 2024,
    price: 67000000,
    currency: "PKR",
    mileage: 2100,
    fuelType: "Petrol",
    transmission: "Automatic",
    engine: "6.0L Twin-Turbo V12",
    horsepower: 563,
    torque: 900,
    drivetrain: "RWD",
    topSpeed: 250,
    acceleration0to100: 4.8,
    exteriorColor: "Champagne Gold",
    interiorColor: "Cream Nappa",
    registrationCity: "Karachi",
    condition: "New",
    warranty: "4 Years Chauffeur",
    availability: "Available",
    bodyType: "Sedan",
    category: "Executive",
    description:
      "The pinnacle of chauffeur-driven luxury — a whisper-quiet cabin wrapped in hand-stitched nappa leather and lambswool.",
    features: ["Starlight Headliner", "Rear Theatre", "Champagne Cooler", "Lambswool Mats", "Bespoke Fragrance"],
    dealer,
  },
];
