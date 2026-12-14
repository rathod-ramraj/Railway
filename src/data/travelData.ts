export type TravelMode = "trains" | "flights" | "bus" | "hotels";

export interface DestinationItem {
  id: string;
  city: string;
  region: string;
  count: number;
  unitLabel: string;
  image: string;
  stationValue: string;
  imageStyleClass?: string;
}

export interface OfferCardItem {
  id: string;
  bgColor: string;
  image: string;
  imageWrapClass: string;
  isDarkText: boolean;
  eyebrow?: string;
  headline: string;
  subline: string;
  promoCode?: string;
  bankLogo?: string;
  bankLogoType?: "hsbc" | "hdfc";
}

export interface HotelItem {
  id: string;
  name: string;
  address: string;
  rating: number;
  ratingLabel: string;
  reviewsCount: string;
  price: number;
  image: string;
  stars: number;
}

export interface QuickServiceItem {
  id: string;
  lines: string[];
  label: string;
  icon: string;
  iconWidth: number;
  iconHeight: number;
  description: string;
  inputLabel: string;
  inputPlaceholder: string;
  sampleOutput: string;
}

export interface TrainClassFare {
  code: string;
  price: number;
  availability: string;
  status: "Confirmed" | "Waitlist";
  isAC: boolean;
  hasTatkal?: boolean;
}

export interface TrainListingItem {
  id: string;
  number: string;
  name: string;
  departureTime: string;
  arrivalTime: string;
  fromCode: string;
  toCode: string;
  fromStation: string;
  toStation: string;
  duration: string;
  departureDate: string;
  arrivalDate: string;
  dateNumber: number;
  hasAlternateTrip: boolean;
  classes: TrainClassFare[];
}

export interface PromoSlideItem {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  targetHref: string;
}

export const MODE_TABS: {
  id: TravelMode;
  label: string;
  href: string;
  iconActive: string;
  iconInactive: string;
  iconWidth: number;
  iconHeight: number;
}[] = [
  {
    id: "trains",
    label: "Trains",
    href: "/",
    iconActive: "/icons/modes/trains-active.svg",
    iconInactive: "/icons/modes/trains-inactive.svg",
    iconWidth: 20,
    iconHeight: 15,
  },
  {
    id: "flights",
    label: "Flights",
    href: "/flights",
    iconActive: "/icons/modes/flights-active.svg",
    iconInactive: "/icons/modes/flights-inactive.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
  {
    id: "bus",
    label: "Bus",
    href: "/bus",
    iconActive: "/icons/modes/bus-active.svg",
    iconInactive: "/icons/modes/bus-inactive.svg",
    iconWidth: 22,
    iconHeight: 22,
  },
  {
    id: "hotels",
    label: "Hotels",
    href: "/hotels",
    iconActive: "/icons/modes/hotels-active.svg",
    iconInactive: "/icons/modes/hotels-inactive.svg",
    iconWidth: 24,
    iconHeight: 24,
  },
];

export const NAV_LINKS = [
  { id: "meal", label: "Meal" },
  { id: "ewallet", label: "E-wallet" },
  { id: "alerts", label: "Alerts" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact us" },
] as const;

export const SEARCH_BENEFITS = [
  {
    id: "cancel",
    label: "₹0 cancelation fee",
    icon: "/icons/benefits/zero-cancellation.svg",
    w: 17,
    h: 14,
  },
  {
    id: "refund",
    label: "Instant full refund",
    icon: "/icons/benefits/instant-refund.svg",
    w: 18,
    h: 18,
  },
  {
    id: "support",
    label: "24*7 IRCTC support",
    icon: "/icons/benefits/support-24x7.svg",
    w: 18,
    h: 18,
  },
  {
    id: "docs",
    label: "No documentation required",
    icon: "/icons/benefits/no-documentation.svg",
    w: 13,
    h: 15,
  },
];

export const TRAIN_STATIONS = [
  "Jawai Bandh (JWB)",
  "Bandra Terminus",
  "New Delhi (NDLS)",
  "Mumbai Central (MMCT)",
  "Ahmedabad (ADI)",
  "Falna (FA)",
  "Ratlam (RTM)",
  "Surat (ST)",
  "Dhanbad (DHN)",
  "Howrah (HWH)",
  "Chennai Central (MAS)",
  "Goa (MAO)",
];

export const FLIGHT_AIRPORTS = [
  "AMD Ahmedabad",
  "BOM - Mumbai",
  "DEL - New Delhi",
  "DXB - Dubai",
  "BKK - Bangkok",
  "HKG - Hong Kong",
  "MFM - Macao",
  "LHR - London",
];

export const BUS_CITIES = [
  "Ahmedabad",
  "Takhatgarh",
  "Mumbai",
  "Udaipur",
  "Jaipur",
  "Pune",
  "Surat",
  "Jodhpur",
];

export const HOTEL_CITIES = [
  "Ahmedabad",
  "Dubai",
  "New Delhi",
  "Goa",
  "Mumbai",
  "Chennai",
  "Kolkata",
];

export const TRAIN_QUICK_SERVICES: QuickServiceItem[] = [
  {
    id: "running-status",
    lines: ["Running", "Status"],
    label: "Running Status",
    icon: "/icons/services/running-status.svg",
    iconWidth: 32,
    iconHeight: 32,
    description: "Check live train running status, platform number, and delay updates.",
    inputLabel: "Train Number or Name",
    inputPlaceholder: "e.g. 12952 Rajdhani Express",
    sampleOutput: "12952 Rajdhani Express is running On Time — Next halt: Surat (19:42).",
  },
  {
    id: "pnr-status",
    lines: ["PNR", "Status"],
    label: "PNR Status",
    icon: "/icons/services/pnr-status.svg",
    iconWidth: 32,
    iconHeight: 32,
    description: "Check real-time PNR confirmation prediction and coach/berth position.",
    inputLabel: "10-Digit PNR Number",
    inputPlaceholder: "e.g. 2418956320",
    sampleOutput: "PNR 2418956320: Passenger 1 — CNF (B4, 34 Lower) | Chart Prepared.",
  },
  {
    id: "metro-ticket",
    lines: ["Metro", "Ticket"],
    label: "Metro Ticket",
    icon: "/icons/services/metro-ticket.svg",
    iconWidth: 24,
    iconHeight: 29,
    description: "Book instant QR metro tickets across Delhi, Mumbai, Bengaluru & Kolkata.",
    inputLabel: "Metro Network & Route",
    inputPlaceholder: "e.g. New Delhi Metro -> Rajiv Chowk",
    sampleOutput: "QR Metro Pass ready for Delhi Metro Blue/Yellow Line — Fare ₹30.",
  },
  {
    id: "order-food",
    lines: ["Order Food", "On Train"],
    label: "Order Food On Train",
    icon: "/icons/services/order-food.svg",
    iconWidth: 32,
    iconHeight: 32,
    description: "Order fresh e-catering meals delivered directly to your train berth.",
    inputLabel: "PNR or Train Number",
    inputPlaceholder: "e.g. 2418956320",
    sampleOutput: "E-Catering available at Vadodara Jn & Ratlam Jn — 18 restaurants open.",
  },
  {
    id: "train-by-name",
    lines: ["Train by", "Name/No."],
    label: "Train by Name/No.",
    icon: "/icons/services/train-search.svg",
    iconWidth: 32,
    iconHeight: 32,
    description: "Find full train timetable, route map, and running days.",
    inputLabel: "Train Name or Number",
    inputPlaceholder: "e.g. 20495",
    sampleOutput: "20495 JU HDP SF EXP — Daily | Falna (00:41) -> Bandra Terminus (13:12).",
  },
  {
    id: "seat-availability",
    lines: ["Seat", "Availability"],
    label: "Seat Availability",
    icon: "/icons/services/seat-availability.svg",
    iconWidth: 32,
    iconHeight: 32,
    description: "Inspect live berth availability across SL, 3E, 3A, 2A, and 1A classes.",
    inputLabel: "Route or Train Number",
    inputPlaceholder: "e.g. 12952 (Ratlam to Mumbai Central)",
    sampleOutput: "SL: CNF (₹520) | 3E: WL 5 (₹1390) | 2A: CNF (₹2100).",
  },
  {
    id: "tatkal",
    lines: ["Tatkal", "Reservation"],
    label: "Tatkal Reservation",
    icon: "/icons/services/tatkal-reservation.svg",
    iconWidth: 32,
    iconHeight: 32,
    description: "Fast-track Tatkal booking opens at 10:00 AM (AC) and 11:00 AM (Non-AC).",
    inputLabel: "Train & Quota",
    inputPlaceholder: "e.g. 12952 — Tatkal 3A",
    sampleOutput: "Tatkal quota opens daily 10:00 AM IST for AC classes, 11:00 AM for SL.",
  },
  {
    id: "station-status",
    lines: ["Station", "Status"],
    label: "Station Status",
    icon: "/icons/services/station-status.svg",
    iconWidth: 26,
    iconHeight: 26,
    description: "Live arrival and departure board for any Indian Railways station.",
    inputLabel: "Station Code or Name",
    inputPlaceholder: "e.g. JWB (Jawai Bandh) or BDTS",
    sampleOutput: "Live Board BDTS: 4 arrivals and 6 departures within the next 2 hours.",
  },
];

export const DOMESTIC_TRAIN_DESTINATIONS: DestinationItem[] = [
  {
    id: "new-delhi",
    city: "New Delhi",
    region: "DELHI",
    count: 256,
    unitLabel: "Trains",
    image: "/images/places/new-delhi.png",
    stationValue: "New Delhi (NDLS)",
  },
  {
    id: "goa",
    city: "Goa",
    region: "DELHI",
    count: 656,
    unitLabel: "Trains",
    image: "/images/places/goa.png",
    stationValue: "Goa (MAO)",
  },
  {
    id: "chennai",
    city: "Chennai",
    region: "DELHI",
    count: 231,
    unitLabel: "Trains",
    image: "/images/places/chennai.png",
    stationValue: "Chennai Central (MAS)",
  },
  {
    id: "mumbai",
    city: "Mumbai",
    region: "DELHI",
    count: 345,
    unitLabel: "Trains",
    image: "/images/places/mumbai.png",
    stationValue: "Bandra Terminus",
  },
  {
    id: "kolkata",
    city: "Kolkata",
    region: "DELHI",
    count: 164,
    unitLabel: "Trains",
    image: "/images/places/kolkata.png",
    stationValue: "Howrah (HWH)",
  },
];

export const DOMESTIC_HOTEL_DESTINATIONS: DestinationItem[] = [
  {
    id: "new-delhi-h",
    city: "New Delhi",
    region: "DELHI",
    count: 4588,
    unitLabel: "Properties",
    image: "/images/places/new-delhi.png",
    stationValue: "New Delhi",
  },
  {
    id: "goa-h",
    city: "Goa",
    region: "DELHI",
    count: 3454,
    unitLabel: "Properties",
    image: "/images/places/goa.png",
    stationValue: "Goa",
  },
  {
    id: "chennai-h",
    city: "Chennai",
    region: "DELHI",
    count: 2435,
    unitLabel: "Properties",
    image: "/images/places/chennai.png",
    stationValue: "Chennai",
  },
  {
    id: "mumbai-h",
    city: "Mumbai",
    region: "DELHI",
    count: 3524,
    unitLabel: "Properties",
    image: "/images/places/mumbai.png",
    stationValue: "Mumbai",
  },
  {
    id: "kolkata-h",
    city: "Kolkata",
    region: "DELHI",
    count: 2573,
    unitLabel: "Properties",
    image: "/images/places/kolkata.png",
    stationValue: "Kolkata",
  },
];

export const INTERNATIONAL_FLIGHT_DESTINATIONS: DestinationItem[] = [
  {
    id: "dubai",
    city: "Dubai",
    region: "UAE",
    count: 231,
    unitLabel: "Flights",
    image: "/images/places/dubai.png",
    stationValue: "DXB - Dubai",
  },
  {
    id: "bangkok",
    city: "Bangkok",
    region: "THAILAND",
    count: 132,
    unitLabel: "Flights",
    image: "/images/places/bangkok.png",
    stationValue: "BKK - Bangkok",
  },
  {
    id: "hong-kong",
    city: "Hong Kong",
    region: "CHINA",
    count: 89,
    unitLabel: "Flights",
    image: "/images/places/hong-kong.png",
    stationValue: "HKG - Hong Kong",
  },
  {
    id: "macao",
    city: "Macao",
    region: "CHINA",
    count: 96,
    unitLabel: "Flights",
    image: "/images/places/macao.png",
    stationValue: "MFM - Macao",
  },
  {
    id: "london",
    city: "London",
    region: "UK",
    count: 153,
    unitLabel: "Flights",
    image: "/images/places/london.png",
    stationValue: "LHR - London",
  },
];

export const TOP_HOTELS_DUBAI: HotelItem[] = [
  {
    id: "taj-1",
    name: "The Taj skyline, Dubai",
    address: "Downtown Burj Khalifa Street Dubai, 8489",
    rating: 8.9,
    ratingLabel: "Excellent",
    reviewsCount: "1.5k Users",
    price: 3647,
    image: "/images/hotels/taj-skyline-1.png",
    stars: 5,
  },
  {
    id: "taj-2",
    name: "The Taj skyline, Dubai",
    address: "Downtown Burj Khalifa Street Dubai, 8489",
    rating: 8.9,
    ratingLabel: "Excellent",
    reviewsCount: "1.5k Users",
    price: 3647,
    image: "/images/hotels/taj-skyline-2.png",
    stars: 5,
  },
  {
    id: "taj-3",
    name: "The Taj skyline, Dubai",
    address: "Downtown Burj Khalifa Street Dubai, 8489",
    rating: 8.9,
    ratingLabel: "Excellent",
    reviewsCount: "1.5k Users",
    price: 3647,
    image: "/images/hotels/taj-skyline-3.png",
    stars: 5,
  },
  {
    id: "taj-4",
    name: "The Taj skyline, Dubai",
    address: "Downtown Burj Khalifa Street Dubai, 8489",
    rating: 8.9,
    ratingLabel: "Excellent",
    reviewsCount: "1.5k Users",
    price: 3647,
    image: "/images/hotels/taj-skyline-4.png",
    stars: 5,
  },
];

export const GENERAL_OFFERS: OfferCardItem[] = [
  {
    id: "offer-flat45",
    bgColor: "#ffd88e",
    image: "/images/offers/hotel-flat-45.png",
    imageWrapClass: "h-[598.844px] left-0 top-[-299.42px] w-[451.125px]",
    isDarkText: true,
    eyebrow: "Flat",
    headline: "45% Off",
    subline: "on Hotel bookings",
    promoCode: "FLAT45",
  },
  {
    id: "offer-hsbc",
    bgColor: "#ffd88e",
    image: "/images/offers/hsbc-hotel-15.png",
    imageWrapClass: "h-[1076.638px] left-0 top-[-350.57px] w-[717.759px]",
    isDarkText: true,
    headline: "Flat 15% Off",
    subline: "On domestic Hotels with HSBC credit card + interest free EMI",
    bankLogo: "/images/offers/bank-hsbc.png",
    bankLogoType: "hsbc",
  },
  {
    id: "offer-hdfc-700",
    bgColor: "#efedf2",
    image: "/images/offers/hdfc-hotel-700.png",
    imageWrapClass: "h-[745.742px] left-[133.23px] top-[-238.75px] w-[497.161px]",
    isDarkText: true,
    headline: "Flat ₹700 Off",
    subline: "On domestic Hotels with HSBC credit card + interest free EMI",
    bankLogo: "/images/offers/bank-hdfc.png",
    bankLogoType: "hdfc",
  },
  {
    id: "offer-hdfc-15",
    bgColor: "#ffd88e",
    image: "/images/offers/hdfc-hotel-15.png",
    imageWrapClass: "h-[542.779px] left-0 top-[-89.52px] w-[963.53px]",
    isDarkText: true,
    headline: "Flat 15% Off",
    subline: "On domestic Hotels with HSBC credit card + interest free EMI",
    bankLogo: "/images/offers/bank-hdfc.png",
    bankLogoType: "hdfc",
  },
];

export const BUS_OFFERS: OfferCardItem[] = [
  {
    id: "bus-offer-40",
    bgColor: "#ffd88e",
    image: "/images/offers/bus-upto-40.png",
    imageWrapClass: "h-[903.529px] left-0 top-[-342.86px] w-[602.353px]",
    isDarkText: false,
    eyebrow: "Upto",
    headline: "40% Off",
    subline: "on bus bookings",
    promoCode: "FLAT45",
  },
  {
    id: "bus-offer-hdfc-700",
    bgColor: "#efedf2",
    image: "/images/offers/hdfc-hotel-700.png",
    imageWrapClass: "h-[745.742px] left-[133.23px] top-[-238.75px] w-[497.161px]",
    isDarkText: true,
    headline: "Flat ₹700 Off",
    subline: "On domestic Hotels with HSBC credit card + interest free EMI",
    bankLogo: "/images/offers/bank-hdfc.png",
    bankLogoType: "hdfc",
  },
  {
    id: "bus-offer-hdfc-15",
    bgColor: "#ffd88e",
    image: "/images/offers/hdfc-hotel-15.png",
    imageWrapClass: "h-[542.779px] left-0 top-[-89.52px] w-[963.53px]",
    isDarkText: true,
    headline: "Flat 15% Off",
    subline: "On domestic Hotels with HSBC credit card + interest free EMI",
    bankLogo: "/images/offers/bank-hdfc.png",
    bankLogoType: "hdfc",
  },
  {
    id: "bus-offer-hsbc",
    bgColor: "#ffd88e",
    image: "/images/offers/hsbc-hotel-15.png",
    imageWrapClass: "h-[1076.638px] left-0 top-[-350.57px] w-[717.759px]",
    isDarkText: true,
    headline: "Flat 15% Off",
    subline: "On domestic Hotels with HSBC credit card + interest free EMI",
    bankLogo: "/images/offers/bank-hsbc.png",
    bankLogoType: "hsbc",
  },
];

export const PROMO_SLIDES: PromoSlideItem[] = [
  {
    id: "glance-2025",
    title: "Train at a glance 2025",
    subtitle: "with effect from 1 January 2025 ₹100",
    cta: "Book Now",
    targetHref: "/trains/search",
  },
  {
    id: "vande-sleeper",
    title: "Vande Bharat Express",
    subtitle: "Semi-high-speed comfort across 100+ routes",
    cta: "Book Now",
    targetHref: "/trains/search",
  },
  {
    id: "rail-connect",
    title: "Zero Cancellation Cover",
    subtitle: "Full refund assurance on eligible train bookings",
    cta: "Book Now",
    targetHref: "/trains/search",
  },
  {
    id: "e-catering",
    title: "Fresh Meals on Rails",
    subtitle: "Pre-order curated regional thalis at your seat",
    cta: "Book Now",
    targetHref: "/trains/search",
  },
];

export const SEARCH_DATES = [
  { day: 16, weekday: "Tue", label: "Tue, 16 June" },
  { day: 17, weekday: "Wed", label: "Wed, 17 June" },
  { day: 18, weekday: "Thu", label: "Thu, 18 June" },
  { day: 19, weekday: "Fri", label: "Fri, 19 June" },
  { day: 20, weekday: "Sat", label: "Sat, 20 June" },
  { day: 21, weekday: "Sun", label: "Sun, 21 June" },
  { day: 22, weekday: "Tue", label: "Tue, 22 June" },
  { day: 23, weekday: "Wed", label: "Wed, 23 June" },
  { day: 24, weekday: "Thu", label: "Thu, 24 June" },
  { day: 25, weekday: "Fri", label: "Fri, 25 June" },
  { day: 26, weekday: "Sat", label: "Sat, 26 June" },
  { day: 27, weekday: "Sun", label: "Sun, 27 June" },
  { day: 28, weekday: "Mon", label: "Mon, 28 June" },
];

export const TRAIN_LISTINGS: TrainListingItem[] = [
  {
    id: "20495",
    number: "20495",
    name: "20495 Ju Hdp Sf Exp",
    departureTime: "00:41",
    arrivalTime: "13:12",
    fromCode: "FA",
    toCode: "KYN",
    fromStation: "Falna",
    toStation: "Bandra Terminus",
    duration: "7h 25m",
    departureDate: "Jun 17, Wed",
    arrivalDate: "Jun 17, Wed",
    dateNumber: 17,
    hasAlternateTrip: true,
    classes: [
      { code: "SL", price: 453, availability: "WL 13", status: "Waitlist", isAC: false, hasTatkal: true },
      { code: "3E", price: 1121, availability: "WL 16", status: "Waitlist", isAC: true, hasTatkal: true },
      { code: "3A", price: 1276, availability: "WL 9", status: "Waitlist", isAC: true, hasTatkal: true },
      { code: "2A", price: 1675, availability: "WL 13", status: "Waitlist", isAC: true },
      { code: "1A", price: 2531, availability: "WL 13", status: "Waitlist", isAC: true },
    ],
  },
  {
    id: "12952",
    number: "12952",
    name: "12952 Rajdhani Express",
    departureTime: "16:00",
    arrivalTime: "05:30",
    fromCode: "SG",
    toCode: "NDLS",
    fromStation: "Ratlam",
    toStation: "Mumbai Central",
    duration: "13h 30m",
    departureDate: "Jun 18, Thu",
    arrivalDate: "Jun 18, Thu",
    dateNumber: 18,
    hasAlternateTrip: false,
    classes: [
      { code: "SL", price: 520, availability: "CNF", status: "Confirmed", isAC: false, hasTatkal: true },
      { code: "3E", price: 1390, availability: "WL 5", status: "Waitlist", isAC: true, hasTatkal: true },
      { code: "3A", price: 1560, availability: "WL 2", status: "Waitlist", isAC: true, hasTatkal: true },
      { code: "2A", price: 2100, availability: "CNF", status: "Confirmed", isAC: true, hasTatkal: true },
      { code: "1A", price: 3000, availability: "WL 1", status: "Waitlist", isAC: true },
      { code: "EC", price: 3250, availability: "CNF", status: "Confirmed", isAC: true },
      { code: "CC", price: 1890, availability: "CNF", status: "Confirmed", isAC: true },
    ],
  },
  {
    id: "18215",
    number: "18215",
    name: "18215 Shatabdi Express",
    departureTime: "06:45",
    arrivalTime: "11:00",
    fromCode: "SG",
    toCode: "LKO",
    fromStation: "Bareilly",
    toStation: "Kanpur Central",
    duration: "4h 15m",
    departureDate: "Jun 19, Fri",
    arrivalDate: "Jun 19, Fri",
    dateNumber: 19,
    hasAlternateTrip: true,
    classes: [
      { code: "SL", price: 300, availability: "CNF", status: "Confirmed", isAC: false },
      { code: "3E", price: 820, availability: "CNF", status: "Confirmed", isAC: true, hasTatkal: true },
      { code: "1A", price: 1900, availability: "WL 4", status: "Waitlist", isAC: true },
    ],
  },
  {
    id: "12001",
    number: "12001",
    name: "12001 Duronto Express",
    departureTime: "20:10",
    arrivalTime: "22:00",
    fromCode: "FA",
    toCode: "HWH",
    fromStation: "Dhanbad",
    toStation: "New Delhi",
    duration: "25h 50m",
    departureDate: "Jun 20, Sat",
    arrivalDate: "Jun 20, Sat",
    dateNumber: 20,
    hasAlternateTrip: false,
    classes: [
      { code: "SL", price: 700, availability: "WL 7", status: "Waitlist", isAC: false, hasTatkal: true },
      { code: "3E", price: 1800, availability: "WL 9", status: "Waitlist", isAC: true, hasTatkal: true },
      { code: "3A", price: 2100, availability: "WL 5", status: "Waitlist", isAC: true, hasTatkal: true },
      { code: "2A", price: 2700, availability: "WL 11", status: "Waitlist", isAC: true },
      { code: "1A", price: 3900, availability: "WL 6", status: "Waitlist", isAC: true },
    ],
  },
  {
    id: "11029",
    number: "11029",
    name: "11029 Garib Rath",
    departureTime: "23:55",
    arrivalTime: "14:55",
    fromCode: "SG",
    toCode: "BCT",
    fromStation: "Surat",
    toStation: "Ahmedabad",
    duration: "15h 00m",
    departureDate: "Jun 21, Sun",
    arrivalDate: "Jun 21, Sun",
    dateNumber: 21,
    hasAlternateTrip: true,
    classes: [
      { code: "SL", price: 320, availability: "CNF", status: "Confirmed", isAC: false, hasTatkal: true },
      { code: "3E", price: 880, availability: "WL 2", status: "Waitlist", isAC: true, hasTatkal: true },
      { code: "3A", price: 1000, availability: "WL 7", status: "Waitlist", isAC: true, hasTatkal: true },
      { code: "1A", price: 2000, availability: "CNF", status: "Confirmed", isAC: true },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Popular Cities",
    links: [
      "Delhi",
      "Mumbai",
      "Chennai",
      "Kolkata",
      "Bangalore",
      "Amritsar",
      "Agra",
      "Goa",
    ],
  },
  {
    title: "Services",
    links: [
      "Retiring Rooms",
      "Hotels",
      "Tour Packages",
      "Lounge",
      "Ferry",
      "Flights",
      "E-Catering",
      "E-Ticketing",
    ],
  },
  {
    title: "Partners",
    links: [
      "MakeMyTrip",
      "MP Tourism",
      "Best Western Hotels",
      "KTDC",
      "Offers",
      "Popular Routes",
    ],
  },
  {
    title: "About Us",
    links: [
      "About Us",
      "Contact Us",
      "Help & Support",
      "Customer Reviews",
      "Travel Agents",
      "FAQs",
      "Privacy Policy",
      "Term & Conditions",
    ],
  },
];
