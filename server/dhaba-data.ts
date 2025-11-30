// Dhaba and Restaurant Data with Regional Specialties
export interface Dhaba {
  id: number;
  name: string;
  nameLocal: string;
  type: "dhaba" | "restaurant" | "cafe" | "sweet-shop";
  cuisine: string[];
  lat: number;
  lng: number;
  address: string;
  city: string;
  state: string;
  highway?: string;
  phone: string;
  rating: number;
  priceRange: "₹" | "₹₹" | "₹₹₹";
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  specialties: string[];
  hygieneScore: number; // 1-10
  trustedByTruckers: boolean;
  parkingAvailable: boolean;
  vegetarian: boolean;
  description: string;
  popularDishes: {
    name: string;
    nameLocal: string;
    price: number;
    spiceLevel?: "mild" | "medium" | "hot" | "very-hot";
    vegetarian: boolean;
  }[];
}

export const dhabaData: Dhaba[] = [
  // North India - Delhi to Jaipur Route
  {
    id: 1,
    name: "Amrik Sukhdev Dhaba",
    nameLocal: "अमृक सुखदेव ढाबा",
    type: "dhaba",
    cuisine: ["Punjabi", "North Indian"],
    lat: 28.7575,
    lng: 77.0807,
    address: "NH-8, Murthal, Sonipat",
    city: "Murthal",
    state: "Haryana",
    highway: "NH-44",
    phone: "+91 130 246 0000",
    rating: 4.4,
    priceRange: "₹₹",
    isOpen: true,
    openTime: "24/7",
    closeTime: "24/7",
    specialties: ["Parathas", "Lassi", "Butter Chicken"],
    hygieneScore: 8,
    trustedByTruckers: true,
    parkingAvailable: true,
    vegetarian: false,
    description: "Famous for stuffed parathas and authentic Punjabi food",
    popularDishes: [
      { name: "Aloo Paratha", nameLocal: "आलू पराठा", price: 80, spiceLevel: "mild", vegetarian: true },
      { name: "Paneer Paratha", nameLocal: "पनीर पराठा", price: 120, spiceLevel: "mild", vegetarian: true },
      { name: "Butter Chicken", nameLocal: "बटर चिकन", price: 280, spiceLevel: "medium", vegetarian: false },
      { name: "Sweet Lassi", nameLocal: "मीठी लस्सी", price: 60, vegetarian: true }
    ]
  },
  {
    id: 2,
    name: "Garam Dharam Dhaba",
    nameLocal: "गरम धरम ढाबा",
    type: "dhaba",
    cuisine: ["Punjabi", "North Indian"],
    lat: 28.7580,
    lng: 77.0820,
    address: "NH-44, Murthal",
    city: "Murthal",
    state: "Haryana",
    highway: "NH-44",
    phone: "+91 130 246 1111",
    rating: 4.3,
    priceRange: "₹₹",
    isOpen: true,
    openTime: "06:00",
    closeTime: "23:00",
    specialties: ["Dal Makhani", "Tandoori Items", "Kadhai Paneer"],
    hygieneScore: 8,
    trustedByTruckers: true,
    parkingAvailable: true,
    vegetarian: false,
    description: "Bollywood themed dhaba with great North Indian food",
    popularDishes: [
      { name: "Dal Makhani", nameLocal: "दाल मखनी", price: 200, spiceLevel: "mild", vegetarian: true },
      { name: "Kadhai Paneer", nameLocal: "कढ़ाई पनीर", price: 250, spiceLevel: "medium", vegetarian: true },
      { name: "Tandoori Roti", nameLocal: "तंदूरी रोटी", price: 20, vegetarian: true }
    ]
  },
  
  // South India - Chennai Route
  {
    id: 3,
    name: "Murugan Idli Shop",
    nameLocal: "முருகன் இட்லி கடை",
    type: "restaurant",
    cuisine: ["South Indian", "Tamil"],
    lat: 13.0381,
    lng: 80.2572,
    address: "T Nagar, Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    phone: "+91 44 2434 5678",
    rating: 4.5,
    priceRange: "₹",
    isOpen: true,
    openTime: "06:00",
    closeTime: "22:00",
    specialties: ["Idli", "Dosa", "Filter Coffee"],
    hygieneScore: 9,
    trustedByTruckers: false,
    parkingAvailable: false,
    vegetarian: true,
    description: "Legendary idli shop known for soft idlis and authentic filter coffee",
    popularDishes: [
      { name: "Idli Sambar", nameLocal: "இட்லி சாம்பார்", price: 50, spiceLevel: "mild", vegetarian: true },
      { name: "Masala Dosa", nameLocal: "மசாலா தோசை", price: 80, spiceLevel: "medium", vegetarian: true },
      { name: "Filter Coffee", nameLocal: "வடிகட்டிய காபி", price: 30, vegetarian: true },
      { name: "Pongal", nameLocal: "பொங்கல்", price: 60, spiceLevel: "mild", vegetarian: true }
    ]
  },
  {
    id: 4,
    name: "A2B - Adyar Ananda Bhavan",
    nameLocal: "அடையார் ஆனந்த பவன்",
    type: "restaurant",
    cuisine: ["South Indian", "Sweets"],
    lat: 13.0104,
    lng: 80.2569,
    address: "ECR, Chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    highway: "ECR",
    phone: "+91 44 2491 2222",
    rating: 4.3,
    priceRange: "₹₹",
    isOpen: true,
    openTime: "07:00",
    closeTime: "22:30",
    specialties: ["Sweets", "Tiffin Items", "Thali"],
    hygieneScore: 9,
    trustedByTruckers: true,
    parkingAvailable: true,
    vegetarian: true,
    description: "Famous sweet shop chain with excellent South Indian meals",
    popularDishes: [
      { name: "Mini Tiffin", nameLocal: "மினி டிஃபின்", price: 120, vegetarian: true },
      { name: "Ghee Roast Dosa", nameLocal: "நெய் தோசை", price: 100, spiceLevel: "mild", vegetarian: true },
      { name: "Mysore Pak", nameLocal: "மைசூர் பாகு", price: 180, vegetarian: true }
    ]
  },
  
  // Mumbai - Pune Route
  {
    id: 5,
    name: "Lonavala Restaurant",
    nameLocal: "लोनावला रेस्टोरंट",
    type: "restaurant",
    cuisine: ["Maharashtrian", "North Indian"],
    lat: 18.7537,
    lng: 73.4135,
    address: "Mumbai-Pune Expressway, Lonavala",
    city: "Lonavala",
    state: "Maharashtra",
    highway: "NH-48",
    phone: "+91 2114 273 333",
    rating: 4.2,
    priceRange: "₹₹",
    isOpen: true,
    openTime: "07:00",
    closeTime: "23:00",
    specialties: ["Vada Pav", "Misal Pav", "Chikki"],
    hygieneScore: 8,
    trustedByTruckers: true,
    parkingAvailable: true,
    vegetarian: true,
    description: "Popular stopover on Mumbai-Pune route, famous for chikki",
    popularDishes: [
      { name: "Vada Pav", nameLocal: "वडा पाव", price: 40, spiceLevel: "medium", vegetarian: true },
      { name: "Misal Pav", nameLocal: "मिसळ पाव", price: 80, spiceLevel: "hot", vegetarian: true },
      { name: "Groundnut Chikki", nameLocal: "मूंगफली चिक्की", price: 100, vegetarian: true }
    ]
  },
  
  // Delhi - Agra Route
  {
    id: 6,
    name: "Gulati Restaurant",
    nameLocal: "गुलाटी रेस्टोरंट",
    type: "restaurant",
    cuisine: ["Mughlai", "North Indian"],
    lat: 27.1767,
    lng: 78.0081,
    address: "NH-2, Agra",
    city: "Agra",
    state: "Uttar Pradesh",
    highway: "NH-44",
    phone: "+91 562 222 6666",
    rating: 4.4,
    priceRange: "₹₹",
    isOpen: true,
    openTime: "11:00",
    closeTime: "23:00",
    specialties: ["Mughlai Cuisine", "Kebabs", "Biryani"],
    hygieneScore: 7,
    trustedByTruckers: false,
    parkingAvailable: true,
    vegetarian: false,
    description: "Famous for Mughlai cuisine near Taj Mahal",
    popularDishes: [
      { name: "Chicken Biryani", nameLocal: "चिकन बिरयानी", price: 280, spiceLevel: "medium", vegetarian: false },
      { name: "Seekh Kebab", nameLocal: "सीख कबाब", price: 320, spiceLevel: "medium", vegetarian: false },
      { name: "Petha", nameLocal: "पेठा", price: 150, vegetarian: true }
    ]
  },
  
  // Bangalore - Mysore Route
  {
    id: 7,
    name: "Kamat Lokaruchi",
    nameLocal: "ಕಾಮತ್ ಲೋಕರುಚಿ",
    type: "restaurant",
    cuisine: ["Karnataka", "South Indian"],
    lat: 12.6092,
    lng: 76.8976,
    address: "Bangalore-Mysore Highway",
    city: "Ramanagara",
    state: "Karnataka",
    highway: "NH-275",
    phone: "+91 80 2727 3333",
    rating: 4.3,
    priceRange: "₹₹",
    isOpen: true,
    openTime: "07:00",
    closeTime: "22:00",
    specialties: ["Karnataka Meals", "Ragi Mudde", "Bisi Bele Bath"],
    hygieneScore: 8,
    trustedByTruckers: true,
    parkingAvailable: true,
    vegetarian: true,
    description: "Authentic Karnataka cuisine on highway",
    popularDishes: [
      { name: "Karnataka Meals", nameLocal: "ಕರ್ನಾಟಕ ಊಟ", price: 150, vegetarian: true },
      { name: "Bisi Bele Bath", nameLocal: "ಬಿಸಿ ಬೇಳೆ ಬಾತ್", price: 100, spiceLevel: "mild", vegetarian: true },
      { name: "Ragi Mudde", nameLocal: "ರಾಗಿ ಮುದ್ದೆ", price: 80, vegetarian: true }
    ]
  },
  
  // Kolkata - Digha Route
  {
    id: 8,
    name: "Highway King Dhaba",
    nameLocal: "হাইওয়ে কিং ঢাবা",
    type: "dhaba",
    cuisine: ["Bengali", "North Indian"],
    lat: 22.3569,
    lng: 87.5281,
    address: "NH-116, Kolaghat",
    city: "Kolaghat",
    state: "West Bengal",
    highway: "NH-116",
    phone: "+91 3211 255 555",
    rating: 4.0,
    priceRange: "₹₹",
    isOpen: true,
    openTime: "06:00",
    closeTime: "23:00",
    specialties: ["Fish Curry", "Chicken Kosha", "Bengali Sweets"],
    hygieneScore: 7,
    trustedByTruckers: true,
    parkingAvailable: true,
    vegetarian: false,
    description: "Popular highway dhaba with Bengali specialties",
    popularDishes: [
      { name: "Fish Curry Rice", nameLocal: "মাছের ঝোল ভাত", price: 200, spiceLevel: "medium", vegetarian: false },
      { name: "Chicken Kosha", nameLocal: "মুরগির কষা", price: 250, spiceLevel: "hot", vegetarian: false },
      { name: "Rasgulla", nameLocal: "রসগোল্লা", price: 80, vegetarian: true }
    ]
  },
  
  // Jaipur - Udaipur Route
  {
    id: 9,
    name: "Rajasthani Rasoi",
    nameLocal: "राजस्थानी रसोई",
    type: "restaurant",
    cuisine: ["Rajasthani"],
    lat: 25.3177,
    lng: 73.8439,
    address: "NH-58, Rajsamand",
    city: "Rajsamand",
    state: "Rajasthan",
    highway: "NH-58",
    phone: "+91 2952 222 444",
    rating: 4.5,
    priceRange: "₹₹₹",
    isOpen: true,
    openTime: "11:00",
    closeTime: "22:30",
    specialties: ["Dal Baati Churma", "Laal Maas", "Ker Sangri"],
    hygieneScore: 9,
    trustedByTruckers: false,
    parkingAvailable: true,
    vegetarian: false,
    description: "Authentic Rajasthani thali experience",
    popularDishes: [
      { name: "Dal Baati Churma", nameLocal: "दाल बाटी चूरमा", price: 350, spiceLevel: "mild", vegetarian: true },
      { name: "Laal Maas", nameLocal: "लाल मांस", price: 450, spiceLevel: "very-hot", vegetarian: false },
      { name: "Ker Sangri", nameLocal: "केर सांगरी", price: 280, spiceLevel: "medium", vegetarian: true }
    ]
  },
  
  // Hyderabad Routes
  {
    id: 10,
    name: "Paradise Biryani",
    nameLocal: "పారడైజ్ బిర్యానీ",
    type: "restaurant",
    cuisine: ["Hyderabadi", "Mughlai"],
    lat: 17.4399,
    lng: 78.4983,
    address: "Secunderabad, Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    phone: "+91 40 2784 2121",
    rating: 4.6,
    priceRange: "₹₹",
    isOpen: true,
    openTime: "11:00",
    closeTime: "23:00",
    specialties: ["Hyderabadi Biryani", "Haleem", "Kebabs"],
    hygieneScore: 9,
    trustedByTruckers: false,
    parkingAvailable: true,
    vegetarian: false,
    description: "Iconic Hyderabadi biryani restaurant",
    popularDishes: [
      { name: "Chicken Biryani", nameLocal: "చికెన్ బిర్యానీ", price: 350, spiceLevel: "medium", vegetarian: false },
      { name: "Mutton Biryani", nameLocal: "మటన్ బిర్యానీ", price: 420, spiceLevel: "medium", vegetarian: false },
      { name: "Double Ka Meetha", nameLocal: "డబుల్ కా మీఠా", price: 120, vegetarian: true }
    ]
  }
];

// Cuisine filters
export const cuisineTypes = [
  "Punjabi", "South Indian", "Maharashtrian", "Mughlai", "Bengali", 
  "Rajasthani", "Hyderabadi", "Karnataka", "Tamil", "North Indian"
];

// Dietary preferences
export const dietaryFilters = ["Vegetarian", "Non-Vegetarian", "Jain", "Vegan"];
