export type TransportBookingMode = "trains" | "flights" | "bus" | "hotels" | "metro" | "food";

export interface StationHalt {
  code: string;
  name: string;
  arrival: string;
  departure: string;
  halt: string;
  distanceKm: number;
  day: number;
  platform: string;
}

export interface TrainDetailExtension {
  trainId: string;
  type: string;
  zone: string;
  runningDays: string[];
  pantry: boolean;
  coaches: string[];
  amenities: string[];
  haltingStations: StationHalt[];
  liveStatus: {
    currentStationCode: string;
    currentStationName: string;
    delayMinutes: number;
    lastUpdated: string;
    nextStation: string;
    nextEta: string;
  };
}

export interface FlightListingItem {
  id: string;
  airline: string;
  airlineCode: string;
  flightNumber: string;
  fromCode: string;
  fromCity: string;
  fromTerminal: string;
  toCode: string;
  toCity: string;
  toTerminal: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  stopLabel: string;
  aircraft: string;
  baggageCabin: string;
  baggageCheckin: string;
  fares: {
    tier: "Saver" | "Flexi" | "Business";
    price: number;
    seatsLeft: number;
    refundable: boolean;
    dateChangeFee: string;
    mealIncluded: boolean;
  }[];
  amenities: string[];
}

export interface BusSeatSpec {
  id: string;
  deck: "lower" | "upper";
  row: number;
  col: number;
  price: number;
  status: "available" | "booked" | "female";
}

export interface BusListingItem {
  id: string;
  operator: string;
  busType: string;
  isAC: boolean;
  isSleeper: boolean;
  fromCity: string;
  toCity: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  rating: number;
  reviewsCount: string;
  price: number;
  seatsAvailable: number;
  amenities: string[];
  boardingPoints: string[];
  droppingPoints: string[];
  seats: BusSeatSpec[];
}

export interface HotelRoomOption {
  id: string;
  name: string;
  sizeSqFt: number;
  bedType: string;
  maxGuests: number;
  pricePerNight: number;
  originalPrice: number;
  breakfastIncluded: boolean;
  freeCancellation: boolean;
  inclusions: string[];
}

export interface ExtendedHotelItem {
  id: string;
  name: string;
  city: string;
  address: string;
  rating: number;
  ratingLabel: string;
  reviewsCount: string;
  price: number;
  image: string;
  stars: number;
  description: string;
  checkInTime: string;
  checkOutTime: string;
  amenities: string[];
  rooms: HotelRoomOption[];
}

export interface CategorizedOffer {
  id: string;
  category: "trains" | "flights" | "bus" | "hotels" | "bank";
  bgColor: string;
  image: string;
  imageWrapClass: string;
  isDarkText: boolean;
  eyebrow?: string;
  headline: string;
  subline: string;
  promoCode: string;
  discountPercent: number;
  maxDiscount: number;
  bankLogo?: string;
  bankLogoType?: "hsbc" | "hdfc";
  validTill: string;
  terms: string;
}

export interface MetroNetwork {
  id: string;
  city: string;
  name: string;
  lines: string[];
  stations: string[];
  baseFare: number;
  perHopFare: number;
}

export interface CateringMenuItem {
  id: string;
  restaurant: string;
  station: string;
  name: string;
  category: "Thali" | "Snacks" | "South Indian" | "Beverages" | "Jain";
  veg: boolean;
  price: number;
  rating: number;
  prepMinutes: number;
}

export interface PopularRouteGuide {
  id: string;
  mode: "trains" | "flights" | "bus";
  from: string;
  to: string;
  duration: string;
  startingFare: number;
  frequency: string;
  highlight: string;
  href: string;
}

export interface RecommendedDestinationGuide {
  id: string;
  city: string;
  region: string;
  type: "Domestic" | "International";
  bestSeason: string;
  startingFare: number;
  image: string;
  summary: string;
  tags: string[];
  href: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  city: string;
  mode: "Trains" | "Flights" | "Bus" | "Hotels";
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FaqEntry {
  id: string;
  category: "Bookings" | "Cancellations & Refunds" | "Tatkal & PNR" | "Flights, Bus & Hotels" | "Account & E-Wallet";
  question: string;
  answer: string;
}

export const TRAIN_DETAILS_MAP: Record<string, TrainDetailExtension> = {
  "20495": {
    trainId: "20495",
    type: "Superfast Express",
    zone: "North Western Railway (NWR)",
    runningDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    pantry: true,
    coaches: ["ENG", "SLR", "GS", "S1", "S2", "S3", "S4", "M1", "B1", "B2", "B3", "A1", "H1", "SLR"],
    amenities: ["E-Catering Available", "USB Charging Points", "LHB Bio-Toilets", "Clean Linen in AC"],
    haltingStations: [
      { code: "JU", name: "Jodhpur Jn", arrival: "Starts", departure: "22:00", halt: "-", distanceKm: 0, day: 1, platform: "2" },
      { code: "JWB", name: "Jawai Bandh (JWB)", arrival: "00:18", departure: "00:20", halt: "2m", distanceKm: 132, day: 2, platform: "1" },
      { code: "FA", name: "Falna", arrival: "00:39", departure: "00:41", halt: "2m", distanceKm: 156, day: 2, platform: "1" },
      { code: "ABR", name: "Abu Road", arrival: "02:05", departure: "02:15", halt: "10m", distanceKm: 255, day: 2, platform: "2" },
      { code: "ADI", name: "Ahmedabad Jn", arrival: "05:30", departure: "05:45", halt: "15m", distanceKm: 441, day: 2, platform: "4" },
      { code: "BRC", name: "Vadodara Jn", arrival: "07:28", departure: "07:33", halt: "5m", distanceKm: 541, day: 2, platform: "1" },
      { code: "ST", name: "Surat", arrival: "09:15", departure: "09:20", halt: "5m", distanceKm: 670, day: 2, platform: "3" },
      { code: "KYN", name: "Bandra Terminus", arrival: "13:12", departure: "Ends", halt: "-", distanceKm: 932, day: 2, platform: "5" },
    ],
    liveStatus: {
      currentStationCode: "BRC",
      currentStationName: "Vadodara Jn",
      delayMinutes: 4,
      lastUpdated: "2 mins ago",
      nextStation: "Surat (ST)",
      nextEta: "09:19",
    },
  },
  "12952": {
    trainId: "12952",
    type: "Rajdhani Express",
    zone: "Western Railway (WR)",
    runningDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    pantry: true,
    coaches: ["ENG", "EOG", "B1", "B2", "B3", "B4", "B5", "PC", "A1", "A2", "H1", "EOG"],
    amenities: ["Complimentary Catering", "High-Speed LHB Rake", "Reading Lights", "Attendant Service"],
    haltingStations: [
      { code: "NDLS", name: "New Delhi (NDLS)", arrival: "Starts", departure: "16:00", halt: "-", distanceKm: 0, day: 1, platform: "3" },
      { code: "KOTA", name: "Kota Jn", arrival: "20:55", departure: "21:05", halt: "10m", distanceKm: 465, day: 1, platform: "1" },
      { code: "RTM", name: "Ratlam", arrival: "23:45", departure: "23:48", halt: "3m", distanceKm: 731, day: 1, platform: "4" },
      { code: "BRC", name: "Vadodara Jn", arrival: "03:05", departure: "03:15", halt: "10m", distanceKm: 993, day: 2, platform: "2" },
      { code: "ST", name: "Surat", arrival: "04:42", departure: "04:47", halt: "5m", distanceKm: 1122, day: 2, platform: "1" },
      { code: "MMCT", name: "Mumbai Central", arrival: "05:30", departure: "Ends", halt: "-", distanceKm: 1384, day: 2, platform: "1" },
    ],
    liveStatus: {
      currentStationCode: "RTM",
      currentStationName: "Ratlam",
      delayMinutes: 0,
      lastUpdated: "Just now",
      nextStation: "Vadodara Jn (BRC)",
      nextEta: "03:05",
    },
  },
  "18215": {
    trainId: "18215",
    type: "Shatabdi Express",
    zone: "Northern Railway (NR)",
    runningDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    pantry: true,
    coaches: ["ENG", "EOG", "C1", "C2", "C3", "C4", "E1", "S1", "EOG"],
    amenities: ["Onboard Breakfast", "Executive Reclining Seats", "Wifi Entertainment", "USB Sockets"],
    haltingStations: [
      { code: "BE", name: "Bareilly", arrival: "Starts", departure: "06:45", halt: "-", distanceKm: 0, day: 1, platform: "1" },
      { code: "SPN", name: "Shahjahanpur", arrival: "07:42", departure: "07:44", halt: "2m", distanceKm: 71, day: 1, platform: "2" },
      { code: "LKO", name: "Lucknow NR", arrival: "09:30", departure: "09:40", halt: "10m", distanceKm: 235, day: 1, platform: "1" },
      { code: "CNB", name: "Kanpur Central", arrival: "11:00", departure: "Ends", halt: "-", distanceKm: 309, day: 1, platform: "6" },
    ],
    liveStatus: {
      currentStationCode: "LKO",
      currentStationName: "Lucknow NR",
      delayMinutes: 0,
      lastUpdated: "5 mins ago",
      nextStation: "Kanpur Central (CNB)",
      nextEta: "11:00",
    },
  },
  "12001": {
    trainId: "12001",
    type: "Duronto Express",
    zone: "Eastern Railway (ER)",
    runningDays: ["Mon", "Wed", "Fri", "Sat"],
    pantry: true,
    coaches: ["ENG", "EOG", "S1", "S2", "S3", "M1", "B1", "B2", "A1", "H1", "EOG"],
    amenities: ["Technical Halts Only", "Meals Included in AC", "CCTV Surveillance", "Zero Waitlist Guarantee"],
    haltingStations: [
      { code: "HWH", name: "Howrah (HWH)", arrival: "Starts", departure: "17:40", halt: "-", distanceKm: 0, day: 1, platform: "9" },
      { code: "DHN", name: "Dhanbad", arrival: "20:05", departure: "20:10", halt: "5m", distanceKm: 259, day: 1, platform: "3" },
      { code: "DDU", name: "Pt. DD Upadhyaya Jn", arrival: "02:15", departure: "02:25", halt: "10m", distanceKm: 662, day: 2, platform: "4" },
      { code: "CNB", name: "Kanpur Central", arrival: "07:50", departure: "07:55", halt: "5m", distanceKm: 1009, day: 2, platform: "2" },
      { code: "NDLS", name: "New Delhi", arrival: "22:00", departure: "Ends", halt: "-", distanceKm: 1447, day: 2, platform: "12" },
    ],
    liveStatus: {
      currentStationCode: "DDU",
      currentStationName: "Pt. DD Upadhyaya Jn",
      delayMinutes: 12,
      lastUpdated: "1 min ago",
      nextStation: "Kanpur Central (CNB)",
      nextEta: "08:02",
    },
  },
  "11029": {
    trainId: "11029",
    type: "Garib Rath Express",
    zone: "Western Railway (WR)",
    runningDays: ["Tue", "Thu", "Sun"],
    pantry: false,
    coaches: ["ENG", "G1", "G2", "G3", "G4", "G5", "S1", "S2", "A1", "SLR"],
    amenities: ["Budget AC Comfort", "E-Catering Pre-order", "Bio-Toilets", "Digital Station Display"],
    haltingStations: [
      { code: "MMCT", name: "Mumbai Central", arrival: "Starts", departure: "20:10", halt: "-", distanceKm: 0, day: 1, platform: "4" },
      { code: "ST", name: "Surat", arrival: "23:50", departure: "23:55", halt: "5m", distanceKm: 263, day: 1, platform: "2" },
      { code: "BRC", name: "Vadodara Jn", arrival: "05:10", departure: "05:20", halt: "10m", distanceKm: 392, day: 2, platform: "3" },
      { code: "ADI", name: "Ahmedabad", arrival: "14:55", departure: "Ends", halt: "-", distanceKm: 492, day: 2, platform: "1" },
    ],
    liveStatus: {
      currentStationCode: "ST",
      currentStationName: "Surat",
      delayMinutes: 0,
      lastUpdated: "3 mins ago",
      nextStation: "Vadodara Jn (BRC)",
      nextEta: "05:10",
    },
  },
};

export const FLIGHT_LISTINGS: FlightListingItem[] = [
  {
    id: "fl-6e-241",
    airline: "IndiGo",
    airlineCode: "6E",
    flightNumber: "6E 241",
    fromCode: "AMD",
    fromCity: "Ahmedabad",
    fromTerminal: "T1",
    toCode: "BOM",
    toCity: "Mumbai",
    toTerminal: "T2",
    departureTime: "07:15",
    arrivalTime: "08:40",
    duration: "1h 25m",
    stops: 0,
    stopLabel: "Non-stop",
    aircraft: "Airbus A320neo",
    baggageCabin: "7 kg",
    baggageCheckin: "15 kg",
    amenities: ["On-time 94%", "Zero Convenience Fee", "Web Check-in"],
    fares: [
      { tier: "Saver", price: 4290, seatsLeft: 9, refundable: false, dateChangeFee: "₹2,750", mealIncluded: false },
      { tier: "Flexi", price: 5490, seatsLeft: 6, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
      { tier: "Business", price: 11200, seatsLeft: 3, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
    ],
  },
  {
    id: "fl-ai-614",
    airline: "Air India",
    airlineCode: "AI",
    flightNumber: "AI 614",
    fromCode: "AMD",
    fromCity: "Ahmedabad",
    fromTerminal: "T1",
    toCode: "BOM",
    toCity: "Mumbai",
    toTerminal: "T2",
    departureTime: "10:30",
    arrivalTime: "11:50",
    duration: "1h 20m",
    stops: 0,
    stopLabel: "Non-stop",
    aircraft: "Airbus A321neo",
    baggageCabin: "7 kg",
    baggageCheckin: "20 kg",
    amenities: ["Hot Meal Included", "Extra Legroom", "Star Alliance"],
    fares: [
      { tier: "Saver", price: 4920, seatsLeft: 12, refundable: false, dateChangeFee: "₹2,200", mealIncluded: true },
      { tier: "Flexi", price: 6490, seatsLeft: 7, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
      { tier: "Business", price: 14850, seatsLeft: 4, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
    ],
  },
  {
    id: "fl-ix-412",
    airline: "Air India Express",
    airlineCode: "IX",
    flightNumber: "IX 412",
    fromCode: "DEL",
    fromCity: "New Delhi",
    fromTerminal: "T3",
    toCode: "DXB",
    toCity: "Dubai",
    toTerminal: "T2",
    departureTime: "18:45",
    arrivalTime: "21:25",
    duration: "4h 10m",
    stops: 0,
    stopLabel: "Non-stop",
    aircraft: "Boeing 737 MAX 8",
    baggageCabin: "7 kg",
    baggageCheckin: "30 kg",
    amenities: ["30 kg Baggage", "Hot Gourmair Meal", "Fast Track"],
    fares: [
      { tier: "Saver", price: 13950, seatsLeft: 8, refundable: false, dateChangeFee: "₹3,500", mealIncluded: false },
      { tier: "Flexi", price: 16890, seatsLeft: 5, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
      { tier: "Business", price: 31500, seatsLeft: 2, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
    ],
  },
  {
    id: "fl-ek-507",
    airline: "Emirates",
    airlineCode: "EK",
    flightNumber: "EK 507",
    fromCode: "BOM",
    fromCity: "Mumbai",
    fromTerminal: "T2",
    toCode: "DXB",
    toCity: "Dubai",
    toTerminal: "T3",
    departureTime: "15:35",
    arrivalTime: "17:20",
    duration: "3h 15m",
    stops: 0,
    stopLabel: "Non-stop",
    aircraft: "Boeing 777-300ER",
    baggageCabin: "7 kg",
    baggageCheckin: "35 kg",
    amenities: ["ICE Entertainment", "Multi-Course Meal", "Complimentary WiFi"],
    fares: [
      { tier: "Saver", price: 18400, seatsLeft: 11, refundable: false, dateChangeFee: "₹4,000", mealIncluded: true },
      { tier: "Flexi", price: 22900, seatsLeft: 5, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
      { tier: "Business", price: 54900, seatsLeft: 3, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
    ],
  },
  {
    id: "fl-6e-1052",
    airline: "IndiGo",
    airlineCode: "6E",
    flightNumber: "6E 1052",
    fromCode: "DEL",
    fromCity: "New Delhi",
    fromTerminal: "T3",
    toCode: "BKK",
    toCity: "Bangkok",
    toTerminal: "Suvarnabhumi",
    departureTime: "23:10",
    arrivalTime: "04:55",
    duration: "4h 15m",
    stops: 0,
    stopLabel: "Non-stop",
    aircraft: "Airbus A321XLR",
    baggageCabin: "7 kg",
    baggageCheckin: "20 kg",
    amenities: ["Red-eye Direct", "Zero Cancellation Cover", "Pre-book Meals"],
    fares: [
      { tier: "Saver", price: 12650, seatsLeft: 14, refundable: false, dateChangeFee: "₹3,000", mealIncluded: false },
      { tier: "Flexi", price: 15200, seatsLeft: 6, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
      { tier: "Business", price: 27400, seatsLeft: 2, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
    ],
  },
  {
    id: "fl-ai-161",
    airline: "Air India",
    airlineCode: "AI",
    flightNumber: "AI 161",
    fromCode: "DEL",
    fromCity: "New Delhi",
    fromTerminal: "T3",
    toCode: "LHR",
    toCity: "London",
    toTerminal: "T2",
    departureTime: "13:15",
    arrivalTime: "18:30",
    duration: "9h 45m",
    stops: 0,
    stopLabel: "Non-stop",
    aircraft: "Airbus A350-900",
    baggageCabin: "8 kg",
    baggageCheckin: "46 kg (2×23kg)",
    amenities: ["A350 Suite", "Unlimited Entertainment", "Full International Meal"],
    fares: [
      { tier: "Saver", price: 42500, seatsLeft: 6, refundable: false, dateChangeFee: "₹6,500", mealIncluded: true },
      { tier: "Flexi", price: 49900, seatsLeft: 4, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
      { tier: "Business", price: 118000, seatsLeft: 2, refundable: true, dateChangeFee: "₹0", mealIncluded: true },
    ],
  },
];

function createBusSeats(basePrice: number, bookedIds: string[], femaleIds: string[]): BusSeatSpec[] {
  const seats: BusSeatSpec[] = [];
  for (const deck of ["lower", "upper"] as const) {
    const prefix = deck === "lower" ? "L" : "U";
    let num = 1;
    for (let row = 1; row <= 5; row++) {
      for (const col of [1, 2, 3]) {
        const id = `${prefix}${num++}`;
        const status: BusSeatSpec["status"] = bookedIds.includes(id)
          ? "booked"
          : femaleIds.includes(id)
            ? "female"
            : "available";
        seats.push({
          id,
          deck,
          row,
          col,
          price: deck === "lower" ? basePrice : Math.max(450, basePrice - 80),
          status,
        });
      }
    }
  }
  return seats;
}

export const BUS_LISTINGS: BusListingItem[] = [
  {
    id: "bus-rsrtc-101",
    operator: "Shrinath Solitaire Premium",
    busType: "Bharat Benz A/C Sleeper (2+1)",
    isAC: true,
    isSleeper: true,
    fromCity: "Ahmedabad",
    toCity: "Takhatgarh",
    departureTime: "21:30",
    arrivalTime: "05:15",
    duration: "7h 45m",
    rating: 4.8,
    reviewsCount: "2.1k",
    price: 780,
    seatsAvailable: 21,
    amenities: ["Live GPS", "Blanket & Pillow", "USB Charging", "Water Bottle"],
    boardingPoints: ["Gita Mandir Bus Stand (21:30)", "Naroda Patiya (22:00)", "Chiloda Circle (22:25)"],
    droppingPoints: ["Takhatgarh Bus Stand (05:15)", "Sumerpur Bypass (05:45)"],
    seats: createBusSeats(780, ["L1", "L2", "L7", "U3", "U8", "U9"], ["L4", "U5"]),
  },
  {
    id: "bus-gsrtc-204",
    operator: "GSRTC Volvo Express",
    busType: "Volvo 9600 Multi-Axle A/C Sleeper",
    isAC: true,
    isSleeper: true,
    fromCity: "Ahmedabad",
    toCity: "Takhatgarh",
    departureTime: "22:45",
    arrivalTime: "06:10",
    duration: "7h 25m",
    rating: 4.6,
    reviewsCount: "1.4k",
    price: 890,
    seatsAvailable: 19,
    amenities: ["IRCTC Assured", "Emergency Exit", "Reading Lamp", "CCTV"],
    boardingPoints: ["Ranip Bus Terminal (22:45)", "Adalaj Cross Road (23:10)"],
    droppingPoints: ["Takhatgarh Main Circle (06:10)", "Sanderao Toll (06:35)"],
    seats: createBusSeats(890, ["L3", "L5", "L11", "U1", "U6", "U12", "U14"], ["L6", "U4"]),
  },
  {
    id: "bus-neeta-309",
    operator: "Neeta Travels Royal",
    busType: "Non-A/C Seater + Sleeper (2+2)",
    isAC: false,
    isSleeper: false,
    fromCity: "Ahmedabad",
    toCity: "Udaipur",
    departureTime: "23:15",
    arrivalTime: "04:45",
    duration: "5h 30m",
    rating: 4.2,
    reviewsCount: "980",
    price: 540,
    seatsAvailable: 24,
    amenities: ["On-Time Guarantee", "Charging Point", "Sanitized Cabin"],
    boardingPoints: ["CTM Crossroads (23:15)", "Paldi Travels Plaza (23:40)"],
    droppingPoints: ["Udaipole Bus Stand (04:45)", "Reti Stand (05:00)"],
    seats: createBusSeats(540, ["L2", "L9", "U2", "U11"], ["L8", "U7"]),
  },
  {
    id: "bus-zing-412",
    operator: "Zingbus Plus EV",
    busType: "Electric A/C Seater Executive (2+2)",
    isAC: true,
    isSleeper: false,
    fromCity: "Mumbai",
    toCity: "Pune",
    departureTime: "07:00",
    arrivalTime: "10:15",
    duration: "3h 15m",
    rating: 4.9,
    reviewsCount: "3.8k",
    price: 620,
    seatsAvailable: 18,
    amenities: ["Zero Noise EV", "Free WiFi", "Live Tracking", "Lounge Access"],
    boardingPoints: ["Dadar East TT Circle (07:00)", "Sion Hospital (07:20)", "Vashi Plaza (07:45)"],
    droppingPoints: ["Wakad Flyover (09:45)", "Shivajinagar (10:15)"],
    seats: createBusSeats(620, ["L1", "L4", "L6", "L10", "U1", "U2", "U9", "U13"], ["L5", "U10"]),
  },
  {
    id: "bus-patel-515",
    operator: "Patel Tours & Travels",
    busType: "Scania Metrolink A/C Sleeper",
    isAC: true,
    isSleeper: true,
    fromCity: "Ahmedabad",
    toCity: "Jaipur",
    departureTime: "20:00",
    arrivalTime: "07:30",
    duration: "11h 30m",
    rating: 4.7,
    reviewsCount: "1.9k",
    price: 1180,
    seatsAvailable: 16,
    amenities: ["Washroom Onboard", "Blanket", "Free WiFi", "Bottled Water"],
    boardingPoints: ["Iskcon Cross Road (20:00)", "Subhash Bridge (20:30)"],
    droppingPoints: ["Sindhi Camp (07:30)", "200 Feet Bypass (07:00)"],
    seats: createBusSeats(1180, ["L2", "L3", "L8", "L12", "U3", "U5", "U7", "U15"], ["L7", "U8"]),
  },
];

export const HOTEL_LISTINGS: ExtendedHotelItem[] = [
  {
    id: "taj-1",
    name: "The Taj Skyline, Dubai",
    city: "Dubai",
    address: "Downtown Burj Khalifa Street, Dubai 8489",
    rating: 8.9,
    ratingLabel: "Excellent",
    reviewsCount: "1.5k Users",
    price: 3647,
    image: "/images/hotels/taj-skyline-1.png",
    stars: 5,
    description:
      "Overlooking the Dubai Fountain promenade with rooftop infinity pool, 24-hour concierge, and direct metro skywalk access.",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    amenities: ["Infinity Pool", "Free High-Speed WiFi", "Airport Shuttle", "Spa & Fitness", "Breakfast Available"],
    rooms: [
      {
        id: "taj1-deluxe",
        name: "Deluxe Skyline King Room",
        sizeSqFt: 420,
        bedType: "1 King Bed",
        maxGuests: 2,
        pricePerNight: 3647,
        originalPrice: 5200,
        breakfastIncluded: false,
        freeCancellation: true,
        inclusions: ["Free Cancellation till 24h", "City View", "High-Speed WiFi"],
      },
      {
        id: "taj1-club",
        name: "Executive Club Lounge Room",
        sizeSqFt: 540,
        bedType: "1 King Bed + Daybed",
        maxGuests: 3,
        pricePerNight: 4890,
        originalPrice: 6800,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Breakfast Buffet Included", "Evening Lounge Access", "Late Check-out"],
      },
      {
        id: "taj1-suite",
        name: "Family Burj View Suite",
        sizeSqFt: 780,
        bedType: "2 Queen Beds",
        maxGuests: 4,
        pricePerNight: 7450,
        originalPrice: 9900,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Complimentary Breakfast", "Private Balcony", "Airport Transfer"],
      },
    ],
  },
  {
    id: "taj-2",
    name: "The Taj Skyline Marina",
    city: "Dubai",
    address: "JBR Walk Promenade, Dubai Marina 4120",
    rating: 9.1,
    ratingLabel: "Superb",
    reviewsCount: "2.2k Users",
    price: 4290,
    image: "/images/hotels/taj-skyline-2.png",
    stars: 5,
    description:
      "Waterfront luxury suites steps away from Marina Beach with private cabanas and panoramic Gulf sunset views.",
    checkInTime: "15:00",
    checkOutTime: "12:00",
    amenities: ["Beach Access", "Poolside Bar", "Free WiFi", "Valet Parking", "24/7 Dining"],
    rooms: [
      {
        id: "taj2-deluxe",
        name: "Marina Harbour Queen",
        sizeSqFt: 440,
        bedType: "1 Queen Bed",
        maxGuests: 2,
        pricePerNight: 4290,
        originalPrice: 5900,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Breakfast Included", "Private Beach Pass", "Free Cancellation"],
      },
      {
        id: "taj2-suite",
        name: "Oceanfront Panorama Suite",
        sizeSqFt: 720,
        bedType: "1 King Bed + Sofa",
        maxGuests: 4,
        pricePerNight: 6990,
        originalPrice: 8900,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Sea View Balcony", "Breakfast Included", "Spa Credit ₹1,500"],
      },
    ],
  },
  {
    id: "taj-3",
    name: "Rove Creek Heritage, Dubai",
    city: "Dubai",
    address: "Al Seef Waterfront, Dubai Creek 1902",
    rating: 8.7,
    ratingLabel: "Very Good",
    reviewsCount: "1.1k Users",
    price: 3150,
    image: "/images/hotels/taj-skyline-3.png",
    stars: 4,
    description:
      "Modern smart stay nestled along historic Dubai Creek souks with co-working lounges and metro connectivity.",
    checkInTime: "14:00",
    checkOutTime: "11:00",
    amenities: ["Outdoor Pool", "Co-Working Lounge", "Free WiFi", "Breakfast Buffet"],
    rooms: [
      {
        id: "taj3-rover",
        name: "Rover Creek Twin Room",
        sizeSqFt: 320,
        bedType: "2 Twin Beds",
        maxGuests: 2,
        pricePerNight: 3150,
        originalPrice: 4200,
        breakfastIncluded: false,
        freeCancellation: true,
        inclusions: ["Free Cancellation", "Early Check-in Subject to Availability"],
      },
      {
        id: "taj3-family",
        name: "Connecting Creek Family Stay",
        sizeSqFt: 580,
        bedType: "1 King + 2 Twins",
        maxGuests: 4,
        pricePerNight: 5600,
        originalPrice: 7100,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Breakfast Included", "Kids Stay Free", "24h Gym Access"],
      },
    ],
  },
  {
    id: "taj-4",
    name: "Palm Crescent Suites",
    city: "Dubai",
    address: "West Crescent Road, Palm Jumeirah, Dubai",
    rating: 9.3,
    ratingLabel: "Exceptional",
    reviewsCount: "3.0k Users",
    price: 5420,
    image: "/images/hotels/taj-skyline-4.png",
    stars: 5,
    description:
      "Resort-style beachfront sanctuary featuring private lagoon pools, family suites, and fine Indian & Mediterranean dining.",
    checkInTime: "15:00",
    checkOutTime: "12:00",
    amenities: ["Private Lagoon", "Kids Club", "Free WiFi", "Airport Limo", "Spa"],
    rooms: [
      {
        id: "taj4-resort",
        name: "Resort Garden King",
        sizeSqFt: 490,
        bedType: "1 King Bed",
        maxGuests: 2,
        pricePerNight: 5420,
        originalPrice: 7200,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Breakfast Included", "Lagoon Access", "Zero Cancellation Fee"],
      },
    ],
  },
  {
    id: "htl-adi-1",
    name: "Courtyard Sabarmati Suites",
    city: "Ahmedabad",
    address: "Ramdev Nagar Cross Road, Satellite, Ahmedabad",
    rating: 8.8,
    ratingLabel: "Excellent",
    reviewsCount: "1.8k Users",
    price: 3450,
    image: "/images/places/mumbai.png",
    stars: 5,
    description:
      "Contemporary business and family hotel 15 minutes from Ahmedabad Junction with pool, fitness center, and Gujarati thali dining.",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    amenities: ["Swimming Pool", "Free WiFi", "Station Pickup", "Pure Veg Kitchen"],
    rooms: [
      {
        id: "adi-deluxe",
        name: "Premier City King Room",
        sizeSqFt: 380,
        bedType: "1 King Bed",
        maxGuests: 2,
        pricePerNight: 3450,
        originalPrice: 4600,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Breakfast Included", "Free WiFi", "Zero Cancellation Fee"],
      },
      {
        id: "adi-suite",
        name: "Executive Sabarmati Suite",
        sizeSqFt: 620,
        bedType: "1 King + Lounge",
        maxGuests: 3,
        pricePerNight: 5200,
        originalPrice: 6800,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Breakfast Included", "Station Drop", "Late Check-out"],
      },
    ],
  },
  {
    id: "htl-del-1",
    name: "Connaught Heritage Residency",
    city: "New Delhi",
    address: "Barakhamba Lane, Connaught Place, New Delhi",
    rating: 9.0,
    ratingLabel: "Superb",
    reviewsCount: "2.6k Users",
    price: 4120,
    image: "/images/places/new-delhi.png",
    stars: 5,
    description:
      "Steps from New Delhi Railway Station and Rajiv Chowk Metro with serene courtyard gardens and 24-hour multi-cuisine café.",
    checkInTime: "14:00",
    checkOutTime: "12:00",
    amenities: ["Metro Walkable", "Free WiFi", "Airport & Rail Shuttle", "Rooftop Dining"],
    rooms: [
      {
        id: "del-classic",
        name: "Heritage Deluxe Queen",
        sizeSqFt: 360,
        bedType: "1 Queen Bed",
        maxGuests: 2,
        pricePerNight: 4120,
        originalPrice: 5400,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Breakfast Buffet", "NDLS Station Drop", "Free Cancellation"],
      },
    ],
  },
  {
    id: "htl-goa-1",
    name: "Calangute Bay Resort",
    city: "Goa",
    address: "Baga-Calangute Coastal Lane, North Goa",
    rating: 8.6,
    ratingLabel: "Very Good",
    reviewsCount: "1.9k Users",
    price: 3890,
    image: "/images/places/goa.png",
    stars: 4,
    description:
      "Palm-fringed boutique resort 400m from the beach with lagoon pool, bicycle rentals, and coastal Konkan kitchen.",
    checkInTime: "14:00",
    checkOutTime: "11:00",
    amenities: ["Lagoon Pool", "Beach Walk", "Free WiFi", "Scooter Desk"],
    rooms: [
      {
        id: "goa-pool",
        name: "Poolside Verandah Room",
        sizeSqFt: 410,
        bedType: "1 King Bed",
        maxGuests: 3,
        pricePerNight: 3890,
        originalPrice: 5200,
        breakfastIncluded: true,
        freeCancellation: true,
        inclusions: ["Pool Facing Balcony", "Breakfast Included", "Free Cancellation"],
      },
    ],
  },
];

export const ALL_CATEGORIZED_OFFERS: CategorizedOffer[] = [
  {
    id: "offer-flat45",
    category: "hotels",
    bgColor: "#ffd88e",
    image: "/images/offers/hotel-flat-45.png",
    imageWrapClass: "h-[598.844px] left-0 top-[-299.42px] w-[451.125px]",
    isDarkText: true,
    eyebrow: "Flat",
    headline: "45% Off",
    subline: "on Hotel bookings",
    promoCode: "FLAT45",
    discountPercent: 15,
    maxDiscount: 1200,
    validTill: "31 Aug 2026",
    terms: "Applicable on minimum stay value ₹2,500 across participating IRCTC partner stays.",
  },
  {
    id: "offer-hsbc",
    category: "bank",
    bgColor: "#ffd88e",
    image: "/images/offers/hsbc-hotel-15.png",
    imageWrapClass: "h-[1076.638px] left-0 top-[-350.57px] w-[717.759px]",
    isDarkText: true,
    headline: "Flat 15% Off",
    subline: "On domestic Hotels with HSBC credit card + interest free EMI",
    promoCode: "HSBC15",
    discountPercent: 15,
    maxDiscount: 1500,
    bankLogo: "/images/offers/bank-hsbc.png",
    bankLogoType: "hsbc",
    validTill: "30 Sep 2026",
    terms: "Instant discount valid on HSBC Credit Cards & EMI transactions once per card per month.",
  },
  {
    id: "offer-hdfc-700",
    category: "flights",
    bgColor: "#efedf2",
    image: "/images/offers/hdfc-hotel-700.png",
    imageWrapClass: "h-[745.742px] left-[133.23px] top-[-238.75px] w-[497.161px]",
    isDarkText: true,
    headline: "Flat ₹700 Off",
    subline: "On domestic Flights & Stays with HDFC Credit Card EMI",
    promoCode: "HDFC700",
    discountPercent: 10,
    maxDiscount: 700,
    bankLogo: "/images/offers/bank-hdfc.png",
    bankLogoType: "hdfc",
    validTill: "15 Aug 2026",
    terms: "Valid on minimum booking of ₹4,500 via HDFC Bank cards or EasyEMI.",
  },
  {
    id: "offer-hdfc-15",
    category: "trains",
    bgColor: "#ffd88e",
    image: "/images/offers/hdfc-hotel-15.png",
    imageWrapClass: "h-[542.779px] left-0 top-[-89.52px] w-[963.53px]",
    isDarkText: true,
    headline: "Flat 15% Off",
    subline: "Zero PG charge on IRCTC Rail & Vande Bharat bookings",
    promoCode: "RAIL100",
    discountPercent: 12,
    maxDiscount: 400,
    bankLogo: "/images/offers/bank-hdfc.png",
    bankLogoType: "hdfc",
    validTill: "31 Dec 2026",
    terms: "Saves up to ₹400 on executive & AC class tickets paid via UPI or IRCTC E-Wallet.",
  },
  {
    id: "offer-bus-40",
    category: "bus",
    bgColor: "#ffd88e",
    image: "/images/offers/bus-upto-40.png",
    imageWrapClass: "h-[903.529px] left-0 top-[-342.86px] w-[602.353px]",
    isDarkText: false,
    eyebrow: "Upto",
    headline: "40% Off",
    subline: "on intercity AC sleeper & Volvo bus bookings",
    promoCode: "BUS40",
    discountPercent: 20,
    maxDiscount: 350,
    validTill: "30 Jul 2026",
    terms: "Valid on first 3 bus ticket bookings on IRCTC Bus across India.",
  },
  {
    id: "offer-irctc-all",
    category: "trains",
    bgColor: "#efedf2",
    image: "/images/offers/hdfc-hotel-700.png",
    imageWrapClass: "h-[745.742px] left-[133.23px] top-[-238.75px] w-[497.161px]",
    isDarkText: true,
    headline: "₹0 Fee",
    subline: "Instant full refund on Zero Cancellation assured tickets",
    promoCode: "IRCTC15",
    discountPercent: 15,
    maxDiscount: 600,
    validTill: "31 Dec 2026",
    terms: "Get up to 15% instant discount (max ₹600) across Trains, Flights, Bus & Hotels.",
  },
];

export const PROMO_CODES: Record<string, { label: string; percent: number; maxDiscount: number }> = {
  FLAT45: { label: "15% Instant Savings (max ₹1,200)", percent: 15, maxDiscount: 1200 },
  IRCTC15: { label: "15% Travel Festival Off (max ₹600)", percent: 15, maxDiscount: 600 },
  RAIL100: { label: "12% Rail & Convenience Saver (max ₹400)", percent: 12, maxDiscount: 400 },
  HSBC15: { label: "15% HSBC Card Offer (max ₹1,500)", percent: 15, maxDiscount: 1500 },
  HDFC700: { label: "10% HDFC Card Offer (max ₹700)", percent: 10, maxDiscount: 700 },
  BUS40: { label: "20% Bus Saver (max ₹350)", percent: 20, maxDiscount: 350 },
};

export const METRO_NETWORKS: MetroNetwork[] = [
  {
    id: "delhi-metro",
    city: "New Delhi",
    name: "Delhi Metro (DMRC)",
    lines: ["Yellow Line", "Blue Line", "Airport Express"],
    stations: [
      "New Delhi Railway Station",
      "Rajiv Chowk",
      "Kashmere Gate",
      "Hauz Khas",
      "Noida City Centre",
      "IGI Airport T3",
      "Dwarka Sec 21",
    ],
    baseFare: 20,
    perHopFare: 10,
  },
  {
    id: "mumbai-metro",
    city: "Mumbai",
    name: "Mumbai Metro Rail (MMRDA)",
    lines: ["Line 1 Versova-Ghatkopar", "Line 2A Dahisar-DN Nagar", "Aqua Line 3"],
    stations: [
      "Bandra Kurla Complex",
      "Andheri East",
      "Ghatkopar",
      "Dadar",
      "CSMT Terminal",
      "Versova",
      "Lower Parel",
    ],
    baseFare: 20,
    perHopFare: 10,
  },
  {
    id: "ahmedabad-metro",
    city: "Ahmedabad",
    name: "Ahmedabad Metro (GMRC)",
    lines: ["Blue Line East-West", "Red Line North-South"],
    stations: [
      "Kalupur Railway Station",
      "Old High Court",
      "Thaltej Gam",
      "Motera Stadium",
      "Sabarmati",
      "Paldi",
    ],
    baseFare: 15,
    perHopFare: 5,
  },
  {
    id: "bengaluru-metro",
    city: "Bengaluru",
    name: "Namma Metro (BMRCL)",
    lines: ["Purple Line", "Green Line"],
    stations: [
      "Majestic (KSR City)",
      "MG Road",
      "Indiranagar",
      "Whitefield",
      "Yeshwantpur",
      "Jayanagar",
    ],
    baseFare: 20,
    perHopFare: 10,
  },
];

export const CATERING_MENU: CateringMenuItem[] = [
  {
    id: "food-thali-maharaja",
    restaurant: "Sattvik Rail Kitchen",
    station: "Vadodara Jn (BRC)",
    name: "Maharaja Deluxe Veg Thali",
    category: "Thali",
    veg: true,
    price: 249,
    rating: 4.8,
    prepMinutes: 20,
  },
  {
    id: "food-thali-jain",
    restaurant: "Bikanervala Express Hub",
    station: "Ratlam Jn (RTM)",
    name: "Pure Jain Special Thali (No Onion/Garlic)",
    category: "Jain",
    veg: true,
    price: 265,
    rating: 4.9,
    prepMinutes: 18,
  },
  {
    id: "food-biryani-veg",
    restaurant: "Haldiram's Trackside",
    station: "Surat (ST)",
    name: "Hyderabadi Subz Dum Biryani + Raita",
    category: "Thali",
    veg: true,
    price: 215,
    rating: 4.6,
    prepMinutes: 15,
  },
  {
    id: "food-dosa-combo",
    restaurant: "Udupi Rail Café",
    station: "Ahmedabad Jn (ADI)",
    name: "Ghee Roast Masala Dosa + Filter Coffee",
    category: "South Indian",
    veg: true,
    price: 165,
    rating: 4.7,
    prepMinutes: 12,
  },
  {
    id: "food-pavbhaji",
    restaurant: "Mumbai Express Bites",
    station: "Bandra Terminus (BDTS)",
    name: "Amul Butter Pav Bhaji (2 Pav)",
    category: "Snacks",
    veg: true,
    price: 145,
    rating: 4.5,
    prepMinutes: 10,
  },
  {
    id: "food-chicken-bowl",
    restaurant: "Coastal Spice Kitchen",
    station: "Surat (ST)",
    name: "Butter Chicken + 2 Butter Naan Box",
    category: "Thali",
    veg: false,
    price: 295,
    rating: 4.7,
    prepMinutes: 22,
  },
  {
    id: "food-chai-samosa",
    restaurant: "Sattvik Rail Kitchen",
    station: "Vadodara Jn (BRC)",
    name: "Kulhad Masala Chai (2 Cups) + Punjabi Samosa",
    category: "Beverages",
    veg: true,
    price: 95,
    rating: 4.8,
    prepMinutes: 8,
  },
  {
    id: "food-idli-vada",
    restaurant: "Udupi Rail Café",
    station: "Ahmedabad Jn (ADI)",
    name: "Steamed Idli & Medu Vada Platter",
    category: "South Indian",
    veg: true,
    price: 120,
    rating: 4.6,
    prepMinutes: 10,
  },
];

export const POPULAR_ROUTES: PopularRouteGuide[] = [
  {
    id: "rt-jwb-bdts",
    mode: "trains",
    from: "Jawai Bandh (JWB)",
    to: "Bandra Terminus",
    duration: "7h 25m",
    startingFare: 453,
    frequency: "7 trains / week",
    highlight: "Direct Western Corridor Superfast via Ahmedabad & Surat",
    href: "/trains/search?from=Jawai+Bandh+(JWB)&to=Bandra+Terminus",
  },
  {
    id: "rt-ndls-mmct",
    mode: "trains",
    from: "New Delhi (NDLS)",
    to: "Mumbai Central (MMCT)",
    duration: "13h 30m",
    startingFare: 520,
    frequency: "Daily Rajdhani",
    highlight: "Premium overnight Rajdhani with LHB coaches & onboard dining",
    href: "/trains/search?from=New+Delhi+(NDLS)&to=Mumbai+Central+(MMCT)",
  },
  {
    id: "rt-amd-bom",
    mode: "flights",
    from: "AMD Ahmedabad",
    to: "BOM - Mumbai",
    duration: "1h 20m",
    startingFare: 4290,
    frequency: "14 flights / day",
    highlight: "Zero convenience fee partner airfares on IndiGo & Air India",
    href: "/flights/search?from=AMD+Ahmedabad&to=BOM+-+Mumbai",
  },
  {
    id: "rt-del-dxb",
    mode: "flights",
    from: "DEL - New Delhi",
    to: "DXB - Dubai",
    duration: "4h 10m",
    startingFare: 13950,
    frequency: "9 daily non-stops",
    highlight: "Generous 30 kg check-in baggage + flexible date change",
    href: "/flights/search?from=DEL+-+New+Delhi&to=DXB+-+Dubai",
  },
  {
    id: "rt-adi-tkg",
    mode: "bus",
    from: "Ahmedabad",
    to: "Takhatgarh",
    duration: "7h 25m",
    startingFare: 540,
    frequency: "8 overnight buses",
    highlight: "Volvo Multi-Axle & Bharat Benz A/C Sleepers with live tracking",
    href: "/bus/search?from=Ahmedabad&to=Takhatgarh",
  },
  {
    id: "rt-bom-pnq",
    mode: "bus",
    from: "Mumbai",
    to: "Pune",
    duration: "3h 15m",
    startingFare: 620,
    frequency: "Every 20 mins",
    highlight: "Whisper-quiet Electric A/C coaches with expressway priority",
    href: "/bus/search?from=Mumbai&to=Pune",
  },
];

export const RECOMMENDED_DESTINATIONS: RecommendedDestinationGuide[] = [
  {
    id: "dest-delhi",
    city: "New Delhi",
    region: "DELHI",
    type: "Domestic",
    bestSeason: "Oct – Mar",
    startingFare: 520,
    image: "/images/places/new-delhi.png",
    summary: "Architectural boulevards, heritage monuments, and India's premier rail & metro hub.",
    tags: ["256 Trains", "Metro Network", "Heritage"],
    href: "/trains/search?to=New+Delhi+(NDLS)",
  },
  {
    id: "dest-goa",
    city: "Goa",
    region: "WEST COAST",
    type: "Domestic",
    bestSeason: "Nov – Feb",
    startingFare: 690,
    image: "/images/places/goa.png",
    summary: "Scenic Konkan Railway bridges leading to sun-drenched beaches and coastal stays.",
    tags: ["Konkan Rail", "Beach Stays", "Resorts"],
    href: "/hotels/search?city=Goa",
  },
  {
    id: "dest-mumbai",
    city: "Mumbai",
    region: "MAHARASHTRA",
    type: "Domestic",
    bestSeason: "Nov – Mar",
    startingFare: 453,
    image: "/images/places/mumbai.png",
    summary: "Gateway of India seafront, marine drive sunsets, and seamless Bandra/CSMT links.",
    tags: ["345 Trains", "Express Air", "Seafront"],
    href: "/trains/search?to=Bandra+Terminus",
  },
  {
    id: "dest-dubai",
    city: "Dubai",
    region: "UAE",
    type: "International",
    bestSeason: "Nov – Apr",
    startingFare: 13950,
    image: "/images/places/dubai.png",
    summary: "World-class skyline suites, Burj Khalifa promenade, and 3.5-hour direct flights.",
    tags: ["231 Flights", "5-Star Hotels", "Tax-Free"],
    href: "/hotels/search?city=Dubai",
  },
  {
    id: "dest-bangkok",
    city: "Bangkok",
    region: "THAILAND",
    type: "International",
    bestSeason: "Nov – Feb",
    startingFare: 12650,
    image: "/images/places/bangkok.png",
    summary: "Golden riverside temples, floating markets, and visa-free Indian arrivals.",
    tags: ["132 Flights", "Night Markets", "Wellness"],
    href: "/flights/search?to=BKK+-+Bangkok",
  },
  {
    id: "dest-london",
    city: "London",
    region: "UK",
    type: "International",
    bestSeason: "May – Sep",
    startingFare: 42500,
    image: "/images/places/london.png",
    summary: "Direct A350 flights into Heathrow T2 with iconic West End & Thames landmarks.",
    tags: ["153 Flights", "A350 Non-stop", "Culture"],
    href: "/flights/search?to=LHR+-+London",
  },
];

export const DEFAULT_REVIEWS: CustomerReview[] = [
  {
    id: "rev-1",
    author: "Aarav Mehta",
    city: "Ahmedabad",
    mode: "Trains",
    rating: 5,
    title: "Seamless train search to instant PNR PDF",
    comment:
      "Booked 20495 from Jawai Bandh to Bandra Terminus in under two minutes. Zero cancellation assurance and clean berth selection made planning effortless.",
    date: "12 Jun 2026",
    verified: true,
  },
  {
    id: "rev-2",
    author: "Priya Nair",
    city: "Mumbai",
    mode: "Flights",
    rating: 5,
    title: "Saved ₹700 with zero convenience fees",
    comment:
      "The flight fare comparison between Saver and Flexi made baggage rules crystal clear. Confirmation email and ticket PDF appeared immediately.",
    date: "10 Jun 2026",
    verified: true,
  },
  {
    id: "rev-3",
    author: "Rohan Sharma",
    city: "New Delhi",
    mode: "Bus",
    rating: 5,
    title: "Upper & lower deck sleeper picker works smoothly",
    comment:
      "Picked lower berths L4 and L5 for our family overnight trip to Takhatgarh. Live boarding point details were accurate down to the minute.",
    date: "08 Jun 2026",
    verified: true,
  },
  {
    id: "rev-4",
    author: "Sneha Kulkarni",
    city: "Pune",
    mode: "Hotels",
    rating: 4,
    title: "Great rates on The Taj Skyline, Dubai",
    comment:
      "Compared room tiers with breakfast included and applied FLAT45 directly at payment. Check-in voucher was accepted without any hassle.",
    date: "05 Jun 2026",
    verified: true,
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: "faq-1",
    category: "Bookings",
    question: "How does Zero Cancellation Fee protection work?",
    answer:
      "Eligible train bookings carry ₹0 IRCTC platform cancellation charges when cancelled prior to chart preparation (typically 4 hours before scheduled departure). Full base ticket refunds are credited directly to your IRCTC E-Wallet or original payment method.",
  },
  {
    id: "faq-2",
    category: "Tatkal & PNR",
    question: "What are official Tatkal booking timings?",
    answer:
      "Tatkal booking opens 1 day in advance (excluding date of journey): 10:00 AM IST for AC classes (2A, 3A, 3E, CC, EC) and 11:00 AM IST for Non-AC classes (SL).",
  },
  {
    id: "faq-3",
    category: "Tatkal & PNR",
    question: "Where can I check my live PNR confirmation status and coach position?",
    answer:
      "Visit the PNR Status page or click Alerts / My Bookings after signing in. All bookings created in this portal generate a 10-digit PNR that can be tracked and downloaded as PDF anytime.",
  },
  {
    id: "faq-4",
    category: "Cancellations & Refunds",
    question: "How long do instant refunds take?",
    answer:
      "IRCTC E-Wallet refunds are credited instantaneously upon confirmation. UPI and card refunds simulate within 15–30 minutes in demo mode (1–3 business days on banking rails).",
  },
  {
    id: "faq-5",
    category: "Flights, Bus & Hotels",
    question: "Can I book flights, sleeper buses, and hotels using the same IRCTC account?",
    answer:
      "Yes! All Trains, Flights, Intercity Buses, Metro Passes, E-Catering orders, and Hotel stays live inside a single unified My Bookings dashboard with unified wallet & notifications.",
  },
  {
    id: "faq-6",
    category: "Account & E-Wallet",
    question: "How do I save family travellers for faster Tatkal checkout?",
    answer:
      "Open Profile -> Saved Master List to add travellers once with age and preferred berth (Lower, Side Lower, Window). On any passenger details form, click a saved profile to auto-fill instantly.",
  },
];
