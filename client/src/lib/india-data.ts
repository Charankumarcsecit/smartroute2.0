import type { IndianCity, NationalHighway, WeatherData } from "@shared/schema";

// Major Indian Cities with coordinates
export const indianCities: IndianCity[] = [
  { name: "New Delhi", state: "Delhi", lat: 28.6139, lng: 77.2090, population: 32941000, isMetro: true },
  { name: "Mumbai", state: "Maharashtra", lat: 19.0760, lng: 72.8777, population: 21297000, isMetro: true },
  { name: "Bangalore", state: "Karnataka", lat: 12.9716, lng: 77.5946, population: 13193000, isMetro: true },
  { name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707, population: 11503000, isMetro: true },
  { name: "Kolkata", state: "West Bengal", lat: 22.5726, lng: 88.3639, population: 15134000, isMetro: true },
  { name: "Hyderabad", state: "Telangana", lat: 17.3850, lng: 78.4867, population: 10534000, isMetro: true },
  { name: "Pune", state: "Maharashtra", lat: 18.5204, lng: 73.8567, population: 6987000, isMetro: true },
  { name: "Ahmedabad", state: "Gujarat", lat: 23.0225, lng: 72.5714, population: 8253000, isMetro: true },
  { name: "Jaipur", state: "Rajasthan", lat: 26.9124, lng: 75.7873, population: 3073000, isMetro: false },
  { name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lng: 80.9462, population: 3382000, isMetro: false },
  { name: "Surat", state: "Gujarat", lat: 21.1702, lng: 72.8311, population: 6538000, isMetro: false },
  { name: "Kanpur", state: "Uttar Pradesh", lat: 26.4499, lng: 80.3319, population: 3124000, isMetro: false },
  { name: "Nagpur", state: "Maharashtra", lat: 21.1458, lng: 79.0882, population: 2893000, isMetro: false },
  { name: "Indore", state: "Madhya Pradesh", lat: 22.7196, lng: 75.8577, population: 2467000, isMetro: false },
  { name: "Thane", state: "Maharashtra", lat: 19.2183, lng: 72.9781, population: 2167000, isMetro: false },
  { name: "Bhopal", state: "Madhya Pradesh", lat: 23.2599, lng: 77.4126, population: 2064000, isMetro: false },
  { name: "Visakhapatnam", state: "Andhra Pradesh", lat: 17.6868, lng: 83.2185, population: 2035000, isMetro: false },
  { name: "Patna", state: "Bihar", lat: 25.5941, lng: 85.1376, population: 2480000, isMetro: false },
  { name: "Vadodara", state: "Gujarat", lat: 22.3072, lng: 73.1812, population: 2065000, isMetro: false },
  { name: "Ghaziabad", state: "Uttar Pradesh", lat: 28.6692, lng: 77.4538, population: 1729000, isMetro: false },
  { name: "Ludhiana", state: "Punjab", lat: 30.9010, lng: 75.8573, population: 1649000, isMetro: false },
  { name: "Agra", state: "Uttar Pradesh", lat: 27.1767, lng: 78.0081, population: 1760000, isMetro: false },
  { name: "Nashik", state: "Maharashtra", lat: 19.9975, lng: 73.7898, population: 1562000, isMetro: false },
  { name: "Faridabad", state: "Haryana", lat: 28.4089, lng: 77.3178, population: 1414000, isMetro: false },
  { name: "Meerut", state: "Uttar Pradesh", lat: 28.9845, lng: 77.7064, population: 1424000, isMetro: false },
  { name: "Rajkot", state: "Gujarat", lat: 22.3039, lng: 70.8022, population: 1390000, isMetro: false },
  { name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lng: 82.9739, population: 1201000, isMetro: false },
  { name: "Srinagar", state: "Jammu & Kashmir", lat: 34.0837, lng: 74.7973, population: 1180000, isMetro: false },
  { name: "Aurangabad", state: "Maharashtra", lat: 19.8762, lng: 75.3433, population: 1175000, isMetro: false },
  { name: "Dhanbad", state: "Jharkhand", lat: 23.7957, lng: 86.4304, population: 1161000, isMetro: false },
  { name: "Amritsar", state: "Punjab", lat: 31.6340, lng: 74.8723, population: 1132000, isMetro: false },
  { name: "Navi Mumbai", state: "Maharashtra", lat: 19.0330, lng: 73.0297, population: 1120000, isMetro: false },
  { name: "Allahabad", state: "Uttar Pradesh", lat: 25.4358, lng: 81.8463, population: 1117000, isMetro: false },
  { name: "Ranchi", state: "Jharkhand", lat: 23.3441, lng: 85.3096, population: 1073000, isMetro: false },
  { name: "Howrah", state: "West Bengal", lat: 22.5958, lng: 88.2636, population: 1072000, isMetro: false },
  { name: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lng: 76.9558, population: 1061000, isMetro: false },
  { name: "Jabalpur", state: "Madhya Pradesh", lat: 23.1815, lng: 79.9864, population: 1055000, isMetro: false },
  { name: "Gwalior", state: "Madhya Pradesh", lat: 26.2183, lng: 78.1828, population: 1054000, isMetro: false },
  { name: "Vijayawada", state: "Andhra Pradesh", lat: 16.5062, lng: 80.6480, population: 1048000, isMetro: false },
  { name: "Jodhpur", state: "Rajasthan", lat: 26.2389, lng: 73.0243, population: 1033000, isMetro: false },
  { name: "Madurai", state: "Tamil Nadu", lat: 9.9252, lng: 78.1198, population: 1017000, isMetro: false },
  { name: "Raipur", state: "Chhattisgarh", lat: 21.2514, lng: 81.6296, population: 1010000, isMetro: false },
  { name: "Kota", state: "Rajasthan", lat: 25.2138, lng: 75.8648, population: 1001000, isMetro: false },
  { name: "Chandigarh", state: "Chandigarh", lat: 30.7333, lng: 76.7794, population: 1055000, isMetro: false },
  { name: "Guwahati", state: "Assam", lat: 26.1445, lng: 91.7362, population: 968000, isMetro: false },
  { name: "Solapur", state: "Maharashtra", lat: 17.6599, lng: 75.9064, population: 951000, isMetro: false },
  { name: "Hubli-Dharwad", state: "Karnataka", lat: 15.3647, lng: 75.1240, population: 943000, isMetro: false },
  { name: "Mysore", state: "Karnataka", lat: 12.2958, lng: 76.6394, population: 920000, isMetro: false },
  { name: "Tiruchirappalli", state: "Tamil Nadu", lat: 10.7905, lng: 78.7047, population: 916000, isMetro: false },
  { name: "Bareilly", state: "Uttar Pradesh", lat: 28.3670, lng: 79.4304, population: 903000, isMetro: false },
];

// National Highways of India
export const nationalHighways: NationalHighway[] = [
  { number: "NH-44", name: "North-South Corridor", startCity: "Srinagar", endCity: "Kanyakumari", length: 4112, states: ["J&K", "Punjab", "Haryana", "Delhi", "UP", "MP", "Maharashtra", "Telangana", "AP", "Karnataka", "Tamil Nadu"] },
  { number: "NH-48", name: "Delhi-Chennai Expressway", startCity: "Delhi", endCity: "Chennai", length: 2807, states: ["Delhi", "Haryana", "Rajasthan", "Gujarat", "Maharashtra", "Karnataka", "AP", "Tamil Nadu"] },
  { number: "NH-27", name: "East-West Corridor", startCity: "Porbandar", endCity: "Silchar", length: 3633, states: ["Gujarat", "Rajasthan", "MP", "UP", "Bihar", "WB", "Assam"] },
  { number: "NH-19", name: "Grand Trunk Road", startCity: "Delhi", endCity: "Kolkata", length: 1435, states: ["Delhi", "UP", "Bihar", "Jharkhand", "WB"] },
  { number: "NH-52", name: "Sangrur-Ankola", startCity: "Sangrur", endCity: "Ankola", length: 1845, states: ["Punjab", "Haryana", "Rajasthan", "Gujarat", "Maharashtra", "Goa", "Karnataka"] },
  { number: "NH-66", name: "Mumbai-Kanyakumari Coastal", startCity: "Mumbai", endCity: "Kanyakumari", length: 1622, states: ["Maharashtra", "Goa", "Karnataka", "Kerala", "Tamil Nadu"] },
  { number: "NH-30", name: "Sitapur-Varanasi", startCity: "Sitapur", endCity: "Varanasi", length: 321, states: ["UP"] },
  { number: "NH-53", name: "Hajira-Kolkata", startCity: "Hajira", endCity: "Kolkata", length: 1949, states: ["Gujarat", "Maharashtra", "Chhattisgarh", "Odisha", "Jharkhand", "WB"] },
  { number: "NH-65", name: "Pune-Machilipatnam", startCity: "Pune", endCity: "Machilipatnam", length: 841, states: ["Maharashtra", "Karnataka", "Telangana", "AP"] },
  { number: "NH-71", name: "Jalandhar-Katra", startCity: "Jalandhar", endCity: "Katra", length: 171, states: ["Punjab", "J&K"] },
];

// Emergency contacts for India
export const emergencyNumbers = [
  { name: "Police", number: "100", type: "police", description: "For any police emergency or crime reporting", isNational: true },
  { name: "Ambulance", number: "108", type: "ambulance", description: "Emergency medical services and ambulance", isNational: true },
  { name: "Fire Brigade", number: "101", type: "fire", description: "Fire emergency and rescue services", isNational: true },
  { name: "Women Helpline", number: "1091", type: "women", description: "24x7 helpline for women in distress", isNational: true },
  { name: "Highway Helpline", number: "1033", type: "highway", description: "National Highway emergency assistance", isNational: true },
  { name: "Disaster Management", number: "1078", type: "disaster", description: "National Disaster Response Force", isNational: true },
  { name: "Child Helpline", number: "1098", type: "child", description: "Child abuse and emergency helpline", isNational: true },
  { name: "Senior Citizen Helpline", number: "14567", type: "senior", description: "Helpline for senior citizens", isNational: true },
  { name: "Road Accident Emergency", number: "1073", type: "accident", description: "Road accident emergency response", isNational: true },
  { name: "Tourist Helpline", number: "1363", type: "tourist", description: "Tourist information and assistance", isNational: true },
  { name: "Railway Enquiry", number: "139", type: "railway", description: "Indian Railways enquiry and emergency", isNational: true },
  { name: "IRCTC Customer Care", number: "14646", type: "railway", description: "IRCTC booking and support", isNational: true },
];

// Essential service types
export const serviceTypes = [
  // Transportation Points
  { id: "airport", name: "Airports", icon: "Plane", category: "transportation" },
  { id: "railway", name: "Railway Stations", icon: "Train", category: "transportation" },
  { id: "busstand", name: "Bus Stands", icon: "Bus", category: "transportation" },
  { id: "taxi", name: "Taxi Services", icon: "Car", category: "transportation" },
  
  // Accommodation
  { id: "hotel", name: "Hotels", icon: "Hotel", category: "accommodation" },
  { id: "hostel", name: "Hostels", icon: "Home", category: "accommodation" },
  { id: "homestay", name: "Homestays", icon: "Home", category: "accommodation" },
  { id: "resort", name: "Resorts", icon: "Building", category: "accommodation" },
  
  // Food & Dining
  { id: "restaurant", name: "Restaurants", icon: "UtensilsCrossed", category: "food" },
  { id: "cafe", name: "Cafés", icon: "Coffee", category: "food" },
  { id: "streetfood", name: "Street Food", icon: "UtensilsCrossed", category: "food" },
  
  // Emergency Services
  { id: "hospital", name: "Hospitals", icon: "Hospital", category: "emergency" },
  { id: "clinic", name: "Clinics", icon: "Hospital", category: "emergency" },
  { id: "police", name: "Police Stations", icon: "Building", category: "emergency" },
  { id: "pharmacy", name: "Pharmacies", icon: "Hospital", category: "emergency" },
  
  // Finance & Money Access
  { id: "atm", name: "ATMs", icon: "CreditCard", category: "finance" },
  { id: "bank", name: "Banks", icon: "Banknote", category: "finance" },
  { id: "exchange", name: "Currency Exchange", icon: "DollarSign", category: "finance" },
  
  // Shopping & Daily Needs
  { id: "supermarket", name: "Supermarkets", icon: "ShoppingCart", category: "shopping" },
  { id: "localstore", name: "Local Stores", icon: "Store", category: "shopping" },
  { id: "mall", name: "Shopping Malls", icon: "Building2", category: "shopping" },
  
  // Tourist Attractions
  { id: "monument", name: "Monuments", icon: "Landmark", category: "tourist" },
  { id: "museum", name: "Museums", icon: "Camera", category: "tourist" },
  { id: "park", name: "Parks", icon: "Trees", category: "tourist" },
  { id: "adventure", name: "Adventure Spots", icon: "Mountain", category: "tourist" },
  
  // Fuel (keeping for compatibility)
  { id: "petrol", name: "Petrol Pumps", icon: "Fuel", category: "fuel" },
  { id: "ev", name: "EV Charging", icon: "Zap", category: "fuel" },
];

// Mock essential services data for major Indian cities with comprehensive categories
export const mockEssentialServices = [
  // DELHI - Transportation Points
  { name: "Indira Gandhi International Airport", type: "airport", lat: 28.5562, lng: 77.1000, address: "New Delhi, Terminal 3", phone: "+91 11 2437 6000", rating: 4.5, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "New Delhi Railway Station", type: "railway", lat: 28.6430, lng: 77.2197, address: "Paharganj, New Delhi", phone: "+91 139", rating: 4.2, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Kashmere Gate ISBT", type: "busstand", lat: 28.6692, lng: 77.2281, address: "Kashmere Gate, Delhi", phone: "+91 11 2396 0290", rating: 4.0, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Uber Taxi Stand - Connaught Place", type: "taxi", lat: 28.6315, lng: 77.2167, address: "Connaught Place, Delhi", phone: "+91 11 2334 4567", rating: 4.3, city: "New Delhi", state: "Delhi", isOpen: true },
  
  // DELHI - Accommodation
  { name: "The Taj Mahal Hotel", type: "hotel", lat: 28.6127, lng: 77.2197, address: "Mansingh Road, New Delhi", phone: "+91 11 6656 6162", rating: 4.8, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Zostel Delhi", type: "hostel", lat: 28.6458, lng: 77.2167, address: "Arakashan Road, Paharganj", phone: "+91 11 4560 1234", rating: 4.4, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Delhi Homestay Experience", type: "homestay", lat: 28.5355, lng: 77.2502, address: "Defence Colony, Delhi", phone: "+91 98100 12345", rating: 4.6, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "The Leela Palace", type: "resort", lat: 28.5920, lng: 77.1913, address: "Chanakyapuri, New Delhi", phone: "+91 11 3933 1234", rating: 4.9, city: "New Delhi", state: "Delhi", isOpen: true },
  
  // DELHI - Food & Dining
  { name: "Karim's Restaurant", type: "restaurant", lat: 28.6505, lng: 77.2303, address: "Jama Masjid, Old Delhi", phone: "+91 11 2326 4981", rating: 4.7, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Indian Coffee House", type: "cafe", lat: 28.6289, lng: 77.2065, address: "Baba Kharak Singh Marg, CP", phone: "+91 11 2336 7812", rating: 4.3, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Paranthe Wali Gali", type: "streetfood", lat: 28.6506, lng: 77.2303, address: "Chandni Chowk, Old Delhi", phone: "+91 98101 23456", rating: 4.8, city: "New Delhi", state: "Delhi", isOpen: true },
  
  // DELHI - Emergency Services
  { name: "AIIMS Hospital", type: "hospital", lat: 28.5672, lng: 77.2100, address: "Ansari Nagar, New Delhi", phone: "+91 11 2658 8500", rating: 4.9, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Max Healthcare Clinic", type: "clinic", lat: 28.5494, lng: 77.2001, address: "Saket, New Delhi", phone: "+91 11 2651 5050", rating: 4.5, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Connaught Place Police Station", type: "police", lat: 28.6315, lng: 77.2195, address: "Connaught Place, Delhi", phone: "+91 11 2336 2222", rating: 4.0, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Apollo Pharmacy", type: "pharmacy", lat: 28.6139, lng: 77.2090, address: "Rajiv Chowk, CP", phone: "+91 11 2341 5678", rating: 4.4, city: "New Delhi", state: "Delhi", isOpen: true },
  
  // DELHI - Finance & Money Access
  { name: "HDFC ATM Connaught Place", type: "atm", lat: 28.6304, lng: 77.2177, address: "Connaught Place, Delhi", phone: "+91 11 2336 1234", rating: 4.2, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "State Bank of India", type: "bank", lat: 28.6289, lng: 77.2065, address: "Parliament Street, Delhi", phone: "+91 11 2336 5432", rating: 4.3, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Thomas Cook Currency Exchange", type: "exchange", lat: 28.6328, lng: 77.2197, address: "Connaught Place, Delhi", phone: "+91 11 4151 5678", rating: 4.5, city: "New Delhi", state: "Delhi", isOpen: true },
  
  // DELHI - Shopping & Daily Needs
  { name: "Big Bazaar Rajouri Garden", type: "supermarket", lat: 28.6419, lng: 77.1212, address: "Rajouri Garden, Delhi", phone: "+91 11 4560 7890", rating: 4.1, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Khan Market Stores", type: "localstore", lat: 28.6013, lng: 77.2264, address: "Khan Market, Delhi", phone: "+91 98100 98765", rating: 4.4, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Select Citywalk Mall", type: "mall", lat: 28.5494, lng: 77.2215, address: "Saket, New Delhi", phone: "+91 11 4279 5000", rating: 4.6, city: "New Delhi", state: "Delhi", isOpen: true },
  
  // DELHI - Tourist Attractions
  { name: "India Gate", type: "monument", lat: 28.6129, lng: 77.2295, address: "Rajpath, New Delhi", phone: "+91 11 2336 5358", rating: 4.8, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "National Museum", type: "museum", lat: 28.6115, lng: 77.2196, address: "Janpath, New Delhi", phone: "+91 11 2301 9272", rating: 4.5, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Lodhi Garden", type: "park", lat: 28.5933, lng: 77.2197, address: "Lodhi Road, New Delhi", phone: "+91 11 2436 5358", rating: 4.7, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "Adventure Island", type: "adventure", lat: 28.6707, lng: 77.1463, address: "Rohini, Delhi", phone: "+91 11 2757 1111", rating: 4.3, city: "New Delhi", state: "Delhi", isOpen: true },
  
  // MUMBAI - Transportation Points
  { name: "Chhatrapati Shivaji International Airport", type: "airport", lat: 19.0896, lng: 72.8656, address: "Andheri East, Mumbai", phone: "+91 22 6685 1010", rating: 4.6, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Chhatrapati Shivaji Terminus", type: "railway", lat: 18.9398, lng: 72.8355, address: "Fort, Mumbai", phone: "+91 139", rating: 4.7, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Dadar Bus Depot", type: "busstand", lat: 19.0176, lng: 72.8472, address: "Dadar East, Mumbai", phone: "+91 22 2413 6835", rating: 4.1, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Ola Taxi Stand - Bandra", type: "taxi", lat: 19.0596, lng: 72.8295, address: "Bandra West, Mumbai", phone: "+91 22 4040 4040", rating: 4.4, city: "Mumbai", state: "Maharashtra", isOpen: true },
  
  // MUMBAI - Accommodation
  { name: "Taj Mahal Palace Hotel", type: "hotel", lat: 18.9217, lng: 72.8331, address: "Colaba, Mumbai", phone: "+91 22 6665 3366", rating: 4.9, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Backpacker Panda Andheri", type: "hostel", lat: 19.1136, lng: 72.8697, address: "Andheri West, Mumbai", phone: "+91 22 6754 3210", rating: 4.3, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Mumbai Homestay - Bandra", type: "homestay", lat: 19.0544, lng: 72.8406, address: "Bandra East, Mumbai", phone: "+91 98200 12345", rating: 4.5, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "The Leela Mumbai", type: "resort", lat: 19.0896, lng: 72.8656, address: "Andheri Kurla Road, Mumbai", phone: "+91 22 6691 1234", rating: 4.8, city: "Mumbai", state: "Maharashtra", isOpen: true },
  
  // MUMBAI - Food & Dining
  { name: "Leopold Cafe", type: "restaurant", lat: 18.9220, lng: 72.8310, address: "Colaba Causeway, Mumbai", phone: "+91 22 2282 8185", rating: 4.6, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Cafe Mondegar", type: "cafe", lat: 18.9220, lng: 72.8316, address: "Colaba, Mumbai", phone: "+91 22 2202 0591", rating: 4.5, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Mohammad Ali Road Food Street", type: "streetfood", lat: 18.9550, lng: 72.8310, address: "Mohammad Ali Road, Mumbai", phone: "+91 98201 23456", rating: 4.9, city: "Mumbai", state: "Maharashtra", isOpen: true },
  
  // MUMBAI - Emergency Services
  { name: "Lilavati Hospital", type: "hospital", lat: 19.0509, lng: 72.8296, address: "Bandra West, Mumbai", phone: "+91 22 2675 1000", rating: 4.9, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Breach Candy Hospital Clinic", type: "clinic", lat: 18.9712, lng: 72.8055, address: "Breach Candy, Mumbai", phone: "+91 22 2367 1888", rating: 4.6, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Colaba Police Station", type: "police", lat: 18.9067, lng: 72.8147, address: "Colaba, Mumbai", phone: "+91 22 2281 4444", rating: 4.1, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "MedPlus Pharmacy", type: "pharmacy", lat: 19.0596, lng: 72.8295, address: "Bandra West, Mumbai", phone: "+91 22 2640 5678", rating: 4.4, city: "Mumbai", state: "Maharashtra", isOpen: true },
  
  // BANGALORE - Transportation Points
  { name: "Kempegowda International Airport", type: "airport", lat: 13.1979, lng: 77.7068, address: "Devanahalli, Bangalore", phone: "+91 80 6678 2251", rating: 4.5, city: "Bangalore", state: "Karnataka", isOpen: true },
  { name: "Bangalore City Railway Station", type: "railway", lat: 12.9767, lng: 77.5712, address: "Majestic, Bangalore", phone: "+91 139", rating: 4.2, city: "Bangalore", state: "Karnataka", isOpen: true },
  { name: "Kempegowda Bus Station", type: "busstand", lat: 12.9770, lng: 77.5713, address: "Majestic, Bangalore", phone: "+91 80 2287 2377", rating: 4.0, city: "Bangalore", state: "Karnataka", isOpen: true },
  { name: "Namma Yatri Auto Stand", type: "taxi", lat: 12.9716, lng: 77.5946, address: "MG Road, Bangalore", phone: "+91 80 4040 5050", rating: 4.3, city: "Bangalore", state: "Karnataka", isOpen: true },
  
  // BANGALORE - Accommodation
  { name: "The Leela Palace Bangalore", type: "hotel", lat: 12.9333, lng: 77.6167, address: "HAL Airport Road, Bangalore", phone: "+91 80 2521 1234", rating: 4.8, city: "Bangalore", state: "Karnataka", isOpen: true },
  { name: "Zostel Bangalore", type: "hostel", lat: 12.9716, lng: 77.6412, address: "Indiranagar, Bangalore", phone: "+91 80 6745 6789", rating: 4.4, city: "Bangalore", state: "Karnataka", isOpen: true },
  { name: "Coorg Homestay Bangalore", type: "homestay", lat: 12.9352, lng: 77.6245, address: "Whitefield, Bangalore", phone: "+91 98450 12345", rating: 4.5, city: "Bangalore", state: "Karnataka", isOpen: true },
  { name: "Taj West End Resort", type: "resort", lat: 12.9983, lng: 77.5968, address: "Race Course Road, Bangalore", phone: "+91 80 6660 5660", rating: 4.7, city: "Bangalore", state: "Karnataka", isOpen: true },
  
  // CHENNAI - Transportation Points
  { name: "Chennai International Airport", type: "airport", lat: 12.9941, lng: 80.1709, address: "Meenambakkam, Chennai", phone: "+91 44 2234 0551", rating: 4.4, city: "Chennai", state: "Tamil Nadu", isOpen: true },
  { name: "Chennai Central Railway Station", type: "railway", lat: 13.0827, lng: 80.2707, address: "Park Town, Chennai", phone: "+91 139", rating: 4.3, city: "Chennai", state: "Tamil Nadu", isOpen: true },
  { name: "CMBT Bus Terminus", type: "busstand", lat: 13.0103, lng: 80.2082, address: "Koyambedu, Chennai", phone: "+91 44 2472 1835", rating: 4.1, city: "Chennai", state: "Tamil Nadu", isOpen: true },
  { name: "FastTrack Taxi Service", type: "taxi", lat: 13.0827, lng: 80.2707, address: "Anna Salai, Chennai", phone: "+91 44 3030 4040", rating: 4.2, city: "Chennai", state: "Tamil Nadu", isOpen: true },
  
  // HYDERABAD - Finance & Shopping
  { name: "ICICI Bank Banjara Hills", type: "bank", lat: 17.4126, lng: 78.4489, address: "Banjara Hills, Hyderabad", phone: "+91 40 2335 4567", rating: 4.4, city: "Hyderabad", state: "Telangana", isOpen: true },
  { name: "Inorbit Mall", type: "mall", lat: 17.4399, lng: 78.3908, address: "HITEC City, Hyderabad", phone: "+91 40 6688 8888", rating: 4.5, city: "Hyderabad", state: "Telangana", isOpen: true },
  
  // KOLKATA - Tourist Attractions
  { name: "Victoria Memorial", type: "monument", lat: 22.5448, lng: 88.3426, address: "Maidan, Kolkata", phone: "+91 33 2223 5142", rating: 4.7, city: "Kolkata", state: "West Bengal", isOpen: true },
  { name: "Indian Museum", type: "museum", lat: 22.5582, lng: 88.3520, address: "Chowringhee, Kolkata", phone: "+91 33 2249 9902", rating: 4.5, city: "Kolkata", state: "West Bengal", isOpen: true },
  
  // FUEL STATIONS (keeping for compatibility)
  { name: "Indian Oil - Delhi Ring Road", type: "petrol", lat: 28.5721, lng: 77.1850, address: "Ring Road, New Delhi", phone: "+91 11 2614 5555", rating: 4.2, city: "New Delhi", state: "Delhi", isOpen: true },
  { name: "HP Petrol Pump - Ahmedabad", type: "petrol", lat: 23.0225, lng: 72.5714, address: "SG Highway, Ahmedabad", phone: "+91 79 2685 5555", rating: 4.1, city: "Ahmedabad", state: "Gujarat", isOpen: true },
  { name: "Bharat Petroleum - Mumbai", type: "petrol", lat: 19.0760, lng: 72.8777, address: "Western Express Highway, Mumbai", phone: "+91 22 2496 5555", rating: 4.3, city: "Mumbai", state: "Maharashtra", isOpen: true },
  { name: "Shell Petrol Pump Chennai", type: "petrol", lat: 13.0827, lng: 80.2707, address: "Anna Salai, Chennai", phone: "+91 44 2852 5555", rating: 4.4, city: "Chennai", state: "Tamil Nadu", isOpen: true },
  { name: "Tata Power EV Station", type: "ev", lat: 28.4089, lng: 77.3178, address: "Sector 21, Faridabad", phone: "+91 129 428 5000", rating: 4.5, city: "Faridabad", state: "Haryana", isOpen: true },
  { name: "Ather Grid Bandra", type: "ev", lat: 19.0596, lng: 72.8295, address: "Bandra Kurla Complex, Mumbai", phone: "+91 22 6262 0000", rating: 4.6, city: "Mumbai", state: "Maharashtra", isOpen: true },
];

// Weather conditions for Indian regions
export const getWeatherForCity = (cityName: string): WeatherData => {
  const now = new Date();
  const month = now.getMonth();
  const isMonsoonSeason = month >= 5 && month <= 9;
  
  const baseConditions: Record<string, Partial<WeatherData>> = {
    "New Delhi": { temperature: 32, humidity: 65, condition: "Partly Cloudy", windSpeed: 12 },
    "Mumbai": { temperature: 29, humidity: 85, condition: "Humid", windSpeed: 18 },
    "Bangalore": { temperature: 26, humidity: 70, condition: "Pleasant", windSpeed: 10 },
    "Chennai": { temperature: 33, humidity: 78, condition: "Hot & Humid", windSpeed: 15 },
    "Kolkata": { temperature: 31, humidity: 80, condition: "Humid", windSpeed: 14 },
    "Hyderabad": { temperature: 30, humidity: 60, condition: "Warm", windSpeed: 11 },
    "Pune": { temperature: 27, humidity: 55, condition: "Pleasant", windSpeed: 13 },
    "Ahmedabad": { temperature: 35, humidity: 45, condition: "Hot & Dry", windSpeed: 16 },
    "Jaipur": { temperature: 36, humidity: 35, condition: "Hot & Dry", windSpeed: 20 },
    "Lucknow": { temperature: 33, humidity: 70, condition: "Warm & Humid", windSpeed: 9 },
  };
  
  const cityWeather = baseConditions[cityName] || baseConditions["New Delhi"];
  
  const alerts: string[] = [];
  if (isMonsoonSeason) {
    alerts.push("Monsoon season - expect heavy rainfall");
    if (cityWeather.humidity && cityWeather.humidity > 75) {
      alerts.push("High humidity - drive carefully");
    }
  }
  if (cityWeather.temperature && cityWeather.temperature > 35) {
    alerts.push("Heat advisory - stay hydrated");
  }
  if (cityWeather.windSpeed && cityWeather.windSpeed > 18) {
    alerts.push("Strong winds expected");
  }
  
  return {
    temperature: cityWeather.temperature || 30,
    humidity: cityWeather.humidity || 60,
    condition: cityWeather.condition || "Clear",
    windSpeed: cityWeather.windSpeed || 10,
    isMonsoon: isMonsoonSeason,
    alerts,
  };
};

// Calculate distance between two coordinates using Haversine formula
export const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Estimate travel time based on distance and road type
export const estimateTravelTime = (distanceKm: number, isHighway: boolean = true): number => {
  const avgSpeed = isHighway ? 70 : 40; // km/h
  return Math.round((distanceKm / avgSpeed) * 60); // returns minutes
};

// Calculate fuel cost in INR
export const calculateFuelCost = (distanceKm: number, vehicleType: string = "car"): number => {
  const fuelPrices: Record<string, { mileage: number; pricePerLiter: number }> = {
    car: { mileage: 15, pricePerLiter: 102 }, // km per liter, price in INR
    suv: { mileage: 12, pricePerLiter: 102 },
    bike: { mileage: 45, pricePerLiter: 102 },
    truck: { mileage: 5, pricePerLiter: 90 }, // diesel
  };
  
  const vehicle = fuelPrices[vehicleType] || fuelPrices.car;
  const litersNeeded = distanceKm / vehicle.mileage;
  return Math.round(litersNeeded * vehicle.pricePerLiter);
};

// Format currency in Indian style
export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format distance in km
export const formatDistance = (km: number): string => {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
};

// Format duration in hours and minutes
export const formatDuration = (minutes: number): string => {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
};

// Get traffic level based on time
export const getTrafficLevel = (hour?: number): 'low' | 'moderate' | 'high' | 'severe' => {
  const currentHour = hour ?? new Date().getHours();
  if (currentHour >= 8 && currentHour <= 10) return 'high';
  if (currentHour >= 17 && currentHour <= 20) return 'severe';
  if (currentHour >= 11 && currentHour <= 16) return 'moderate';
  return 'low';
};

// Get traffic color
export const getTrafficColor = (level: string): string => {
  switch (level) {
    case 'low': return 'text-green-500';
    case 'moderate': return 'text-yellow-500';
    case 'high': return 'text-orange-500';
    case 'severe': return 'text-red-500';
    default: return 'text-gray-500';
  }
};

// Major toll roads and expressways in India
const TOLL_ROUTES = [
  { cities: ['Delhi', 'Mumbai', 'Ahmedabad', 'Surat', 'Vadodara'], highway: 'NH-48', ratePerKm: 2.5 },
  { cities: ['Delhi', 'Jaipur', 'Ajmer'], highway: 'NH-48', ratePerKm: 2.3 },
  { cities: ['Delhi', 'Agra', 'Lucknow'], highway: 'NH-44', ratePerKm: 2.0 },
  { cities: ['Mumbai', 'Pune'], highway: 'Expressway', ratePerKm: 3.0 },
  { cities: ['Delhi', 'Chandigarh', 'Amritsar'], highway: 'NH-44', ratePerKm: 2.2 },
  { cities: ['Bangalore', 'Chennai'], highway: 'NH-48', ratePerKm: 2.0 },
  { cities: ['Bangalore', 'Hyderabad'], highway: 'NH-44', ratePerKm: 2.1 },
  { cities: ['Chennai', 'Bangalore', 'Mysore'], highway: 'NH-275', ratePerKm: 1.8 },
  { cities: ['Kolkata', 'Asansol'], highway: 'NH-19', ratePerKm: 1.9 },
  { cities: ['Hyderabad', 'Vijayawada'], highway: 'NH-65', ratePerKm: 2.0 },
  { cities: ['Ahmedabad', 'Vadodara', 'Surat'], highway: 'NH-48', ratePerKm: 2.4 },
  { cities: ['Pune', 'Solapur'], highway: 'NH-65', ratePerKm: 2.0 },
  { cities: ['Gurgaon', 'Jaipur'], highway: 'NH-48', ratePerKm: 2.5 },
  { cities: ['Noida', 'Agra'], highway: 'Expressway', ratePerKm: 3.2 },
];

// Calculate toll cost based on route cities and distance
const calculateTollCost = (originCity: string, destCity: string, distance: number, routeType: 'fastest' | 'scenic' | 'economical'): number | null => {
  // Economical routes specifically avoid tolls
  if (routeType === 'economical') {
    return null;
  }

  // Check if route is on a known toll corridor
  const tollRoute = TOLL_ROUTES.find(route => {
    const cities = route.cities.map(c => c.toLowerCase());
    const origin = originCity.toLowerCase();
    const dest = destCity.toLowerCase();
    
    return (cities.some(c => origin.includes(c)) && cities.some(c => dest.includes(c))) ||
           (cities.some(c => c.includes(origin.split(',')[0])) && cities.some(c => c.includes(dest.split(',')[0])));
  });

  if (!tollRoute) {
    // Check distance - long distance routes (>150km) on NHs likely have tolls
    if (distance > 150 && routeType === 'fastest') {
      return Math.round(distance * 1.5); // ₹1.5 per km average
    }
    // Short distance or scenic routes may not have tolls
    return null;
  }

  // Calculate based on toll rate
  const baseToll = Math.round(distance * tollRoute.ratePerKm);
  
  // Fastest routes use more toll roads
  if (routeType === 'fastest') {
    return baseToll;
  }
  
  // Scenic routes use fewer toll roads (30-50% of fastest route)
  if (routeType === 'scenic') {
    return Math.round(baseToll * 0.4);
  }

  return null;
};

// Generate mock route options
export const generateRouteOptions = (origin: IndianCity, destination: IndianCity, vehicleType: string = "car"): any[] => {
  const directDistance = calculateDistance(origin.lat, origin.lng, destination.lat, destination.lng);
  
  const fastestDistance = directDistance * 1.2;
  const scenicDistance = directDistance * 1.5;
  const economicalDistance = directDistance * 1.35;

  const fastestToll = calculateTollCost(origin.name, destination.name, fastestDistance, 'fastest');
  const scenicToll = calculateTollCost(origin.name, destination.name, scenicDistance, 'scenic');
  const economicalToll = calculateTollCost(origin.name, destination.name, economicalDistance, 'economical');
  
  return [
    {
      id: '1',
      name: 'Fastest Route via NH',
      distance: fastestDistance,
      duration: estimateTravelTime(fastestDistance, true),
      fuelCost: calculateFuelCost(fastestDistance, vehicleType),
      tollCost: fastestToll,
      hasToll: fastestToll !== null,
      safetyScore: 8,
      trafficLevel: getTrafficLevel(),
      weatherCondition: 'Clear',
      highlights: fastestToll !== null 
        ? ['National Highway', 'Well-maintained roads', 'Regular patrol', 'Toll roads']
        : ['National Highway', 'Well-maintained roads', 'Regular patrol'],
      warnings: ['Heavy traffic expected near cities', 'Speed limit zones ahead'],
      waypoints: [
        { lat: origin.lat, lng: origin.lng, name: origin.name },
        { lat: (origin.lat + destination.lat) / 2, lng: (origin.lng + destination.lng) / 2, name: 'Midpoint' },
        { lat: destination.lat, lng: destination.lng, name: destination.name },
      ],
    },
    {
      id: '2',
      name: 'Scenic Route',
      distance: scenicDistance,
      duration: estimateTravelTime(scenicDistance, false),
      fuelCost: calculateFuelCost(scenicDistance, vehicleType),
      tollCost: scenicToll,
      hasToll: scenicToll !== null,
      safetyScore: 6,
      trafficLevel: 'low',
      weatherCondition: 'Partly Cloudy',
      highlights: scenicToll !== null
        ? ['Beautiful countryside views', 'Local eateries', 'Less traffic', 'Minimal tolls']
        : ['Beautiful countryside views', 'Local eateries', 'Less traffic', 'No toll charges'],
      warnings: ['Road quality varies', 'Limited fuel stations'],
      waypoints: [
        { lat: origin.lat, lng: origin.lng, name: origin.name },
        { lat: origin.lat + 0.5, lng: origin.lng + 0.3, name: 'Scenic Point 1' },
        { lat: destination.lat - 0.3, lng: destination.lng - 0.2, name: 'Scenic Point 2' },
        { lat: destination.lat, lng: destination.lng, name: destination.name },
      ],
    },
    {
      id: '3',
      name: 'Economical Route',
      distance: economicalDistance,
      duration: estimateTravelTime(economicalDistance, true),
      fuelCost: calculateFuelCost(economicalDistance, vehicleType),
      tollCost: economicalToll,
      hasToll: false,
      safetyScore: 7,
      trafficLevel: 'moderate',
      weatherCondition: 'Clear',
      highlights: ['No toll charges', 'State highways', 'Good road connectivity', 'Cost-effective'],
      warnings: ['Slightly longer duration', 'Mixed road conditions'],
      waypoints: [
        { lat: origin.lat, lng: origin.lng, name: origin.name },
        { lat: (origin.lat + destination.lat) / 2 + 0.2, lng: (origin.lng + destination.lng) / 2 - 0.1, name: 'Alternative Midpoint' },
        { lat: destination.lat, lng: destination.lng, name: destination.name },
      ],
    },
  ];
};

// India map center coordinates
export const INDIA_CENTER = { lat: 20.5937, lng: 78.9629 };
export const INDIA_BOUNDS = {
  north: 35.5,
  south: 6.5,
  east: 97.5,
  west: 68.0,
};
