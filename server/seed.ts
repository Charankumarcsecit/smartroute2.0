import { db } from "./db";
import { essentialServices, emergencyContacts } from "@shared/schema";

// Emergency contacts for India
const emergencyContactsData = [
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

// Essential services data
const essentialServicesData = [
  // Delhi region
  { name: "Indian Oil - Delhi Ring Road", type: "petrol", lat: 28.5721, lng: 77.1850, address: "Ring Road, New Delhi", phone: "+91 11 2614 5555", rating: 4.2, isOpen: true, city: "New Delhi", state: "Delhi" },
  { name: "AIIMS Hospital", type: "hospital", lat: 28.5672, lng: 77.2100, address: "Ansari Nagar, New Delhi", phone: "+91 11 2658 8500", rating: 4.8, isOpen: true, city: "New Delhi", state: "Delhi" },
  { name: "Gurugram Toll Plaza", type: "toll", lat: 28.4595, lng: 77.0266, address: "NH-48, Gurugram", phone: "+91 124 425 0000", rating: 3.9, isOpen: true, city: "Gurugram", state: "Haryana" },
  { name: "Tata Power EV Station Delhi", type: "ev", lat: 28.5355, lng: 77.2510, address: "Connaught Place, New Delhi", phone: "+91 11 4560 0000", rating: 4.5, isOpen: true, city: "New Delhi", state: "Delhi" },
  { name: "Murthal Sukhdev Dhaba", type: "dhaba", lat: 29.0271, lng: 77.0572, address: "GT Road, Murthal", phone: "+91 130 295 7777", rating: 4.6, isOpen: true, city: "Murthal", state: "Haryana" },
  { name: "Delhi Highway Rest Area", type: "rest", lat: 28.6562, lng: 77.1850, address: "NH-44, Near Delhi", phone: "+91 11 2780 0000", rating: 4.0, isOpen: true, city: "New Delhi", state: "Delhi" },
  
  // Mumbai region
  { name: "Bharat Petroleum - Mumbai", type: "petrol", lat: 19.0760, lng: 72.8777, address: "Western Express Highway, Mumbai", phone: "+91 22 2496 5555", rating: 4.3, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { name: "Lilavati Hospital", type: "hospital", lat: 19.0509, lng: 72.8296, address: "Bandra West, Mumbai", phone: "+91 22 2675 1000", rating: 4.9, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { name: "Dahisar Toll Plaza", type: "toll", lat: 19.2543, lng: 72.8642, address: "Western Express Highway, Mumbai", phone: "+91 22 2896 0000", rating: 3.7, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { name: "Ather Grid Bandra", type: "ev", lat: 19.0596, lng: 72.8295, address: "Bandra Kurla Complex, Mumbai", phone: "+91 22 6262 0000", rating: 4.6, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { name: "Highway King Dhaba Mumbai", type: "dhaba", lat: 19.1176, lng: 72.9060, address: "Eastern Express Highway, Mumbai", phone: "+91 22 2564 8888", rating: 4.2, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  { name: "Mumbai Pune Expressway Rest", type: "rest", lat: 18.9256, lng: 73.1198, address: "Mumbai-Pune Expressway", phone: "+91 22 2675 0000", rating: 4.1, isOpen: true, city: "Mumbai", state: "Maharashtra" },
  
  // Bangalore region
  { name: "Indian Oil - Bangalore", type: "petrol", lat: 12.9716, lng: 77.5946, address: "MG Road, Bangalore", phone: "+91 80 2558 5555", rating: 4.2, isOpen: true, city: "Bangalore", state: "Karnataka" },
  { name: "Manipal Hospital", type: "hospital", lat: 12.9636, lng: 77.5959, address: "HAL Airport Road, Bangalore", phone: "+91 80 2502 4444", rating: 4.8, isOpen: true, city: "Bangalore", state: "Karnataka" },
  { name: "Electronic City Toll", type: "toll", lat: 12.8458, lng: 77.6619, address: "NICE Road, Bangalore", phone: "+91 80 2852 0000", rating: 4.0, isOpen: true, city: "Bangalore", state: "Karnataka" },
  { name: "Bounce Infinity Station", type: "ev", lat: 12.9279, lng: 77.6271, address: "Koramangala, Bangalore", phone: "+91 80 4648 0000", rating: 4.4, isOpen: true, city: "Bangalore", state: "Karnataka" },
  { name: "Kamat Highway Restaurant", type: "dhaba", lat: 12.8121, lng: 77.6623, address: "Bangalore-Mysore Highway", phone: "+91 80 2654 9999", rating: 4.5, isOpen: true, city: "Bangalore", state: "Karnataka" },
  
  // Chennai region
  { name: "Shell Petrol Pump Chennai", type: "petrol", lat: 13.0827, lng: 80.2707, address: "Anna Salai, Chennai", phone: "+91 44 2852 5555", rating: 4.4, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { name: "Apollo Hospital Chennai", type: "hospital", lat: 13.0631, lng: 80.2340, address: "Greams Road, Chennai", phone: "+91 44 2829 3333", rating: 4.9, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { name: "Vandalur Toll Plaza", type: "toll", lat: 12.8871, lng: 80.0817, address: "NH-45, Vandalur", phone: "+91 44 2275 0000", rating: 3.6, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  { name: "EESL EV Station Chennai", type: "ev", lat: 13.0500, lng: 80.2500, address: "OMR Road, Chennai", phone: "+91 44 2485 6000", rating: 4.2, isOpen: true, city: "Chennai", state: "Tamil Nadu" },
  
  // Hyderabad region
  { name: "Reliance Petrol Hyderabad", type: "petrol", lat: 17.3850, lng: 78.4867, address: "HITEC City, Hyderabad", phone: "+91 40 2356 5555", rating: 4.1, isOpen: true, city: "Hyderabad", state: "Telangana" },
  { name: "KIMS Hospital", type: "hospital", lat: 17.4156, lng: 78.4347, address: "Secunderabad, Hyderabad", phone: "+91 40 4488 5000", rating: 4.7, isOpen: true, city: "Hyderabad", state: "Telangana" },
  { name: "ORR Toll Plaza Hyderabad", type: "toll", lat: 17.4239, lng: 78.3294, address: "Outer Ring Road, Hyderabad", phone: "+91 40 2378 0000", rating: 4.1, isOpen: true, city: "Hyderabad", state: "Telangana" },
  { name: "Tata Power EV Hyderabad", type: "ev", lat: 17.4400, lng: 78.3489, address: "Gachibowli, Hyderabad", phone: "+91 40 4565 0000", rating: 4.3, isOpen: true, city: "Hyderabad", state: "Telangana" },
  { name: "Chutneys Restaurant", type: "dhaba", lat: 17.4260, lng: 78.4480, address: "Banjara Hills, Hyderabad", phone: "+91 40 2355 8888", rating: 4.6, isOpen: true, city: "Hyderabad", state: "Telangana" },
  
  // Kolkata region
  { name: "BPCL Kolkata", type: "petrol", lat: 22.5726, lng: 88.3639, address: "Park Street, Kolkata", phone: "+91 33 2229 5555", rating: 4.0, isOpen: true, city: "Kolkata", state: "West Bengal" },
  { name: "AMRI Hospital Kolkata", type: "hospital", lat: 22.5284, lng: 88.3624, address: "Dhakuria, Kolkata", phone: "+91 33 6606 3800", rating: 4.6, isOpen: true, city: "Kolkata", state: "West Bengal" },
  { name: "Dankuni Toll Plaza", type: "toll", lat: 22.6867, lng: 88.2898, address: "NH-19, Dankuni", phone: "+91 33 2654 0000", rating: 3.5, isOpen: true, city: "Kolkata", state: "West Bengal" },
  { name: "EV Charging Kolkata", type: "ev", lat: 22.5450, lng: 88.3500, address: "Salt Lake, Kolkata", phone: "+91 33 4056 0000", rating: 4.1, isOpen: true, city: "Kolkata", state: "West Bengal" },
  
  // Ahmedabad region
  { name: "HP Petrol Pump Ahmedabad", type: "petrol", lat: 23.0225, lng: 72.5714, address: "SG Highway, Ahmedabad", phone: "+91 79 2685 5555", rating: 4.1, isOpen: true, city: "Ahmedabad", state: "Gujarat" },
  { name: "Apollo Hospital Ahmedabad", type: "hospital", lat: 23.0469, lng: 72.5308, address: "Ashram Road, Ahmedabad", phone: "+91 79 6670 1800", rating: 4.7, isOpen: true, city: "Ahmedabad", state: "Gujarat" },
  { name: "Vadodara Toll Plaza", type: "toll", lat: 22.3072, lng: 73.1812, address: "NH-48, Vadodara", phone: "+91 265 235 0000", rating: 3.8, isOpen: true, city: "Vadodara", state: "Gujarat" },
  { name: "EESL EV Charging Surat", type: "ev", lat: 21.1702, lng: 72.8311, address: "Ring Road, Surat", phone: "+91 261 234 5678", rating: 4.3, isOpen: true, city: "Surat", state: "Gujarat" },
  { name: "Highway Dhaba Vadodara", type: "dhaba", lat: 22.2728, lng: 73.2176, address: "NH-48, Near Vadodara", phone: "+91 265 234 5678", rating: 4.4, isOpen: true, city: "Vadodara", state: "Gujarat" },
  
  // Pune region
  { name: "Indian Oil Pune", type: "petrol", lat: 18.5204, lng: 73.8567, address: "FC Road, Pune", phone: "+91 20 2567 5555", rating: 4.2, isOpen: true, city: "Pune", state: "Maharashtra" },
  { name: "Ruby Hall Clinic Pune", type: "hospital", lat: 18.5362, lng: 73.8850, address: "Sassoon Road, Pune", phone: "+91 20 2612 3391", rating: 4.7, isOpen: true, city: "Pune", state: "Maharashtra" },
  { name: "Khed Shivapur Toll", type: "toll", lat: 18.4108, lng: 73.7679, address: "Mumbai-Pune Expressway", phone: "+91 20 2690 0000", rating: 4.0, isOpen: true, city: "Pune", state: "Maharashtra" },
  { name: "Tata Power EV Pune", type: "ev", lat: 18.5089, lng: 73.9260, address: "Koregaon Park, Pune", phone: "+91 20 4567 0000", rating: 4.4, isOpen: true, city: "Pune", state: "Maharashtra" },
  
  // Jaipur region
  { name: "HPCL Jaipur", type: "petrol", lat: 26.9124, lng: 75.7873, address: "MI Road, Jaipur", phone: "+91 141 256 5555", rating: 4.0, isOpen: true, city: "Jaipur", state: "Rajasthan" },
  { name: "Fortis Hospital Jaipur", type: "hospital", lat: 26.8877, lng: 75.8028, address: "JLN Marg, Jaipur", phone: "+91 141 254 7000", rating: 4.6, isOpen: true, city: "Jaipur", state: "Rajasthan" },
  { name: "Jaipur Toll Plaza", type: "toll", lat: 27.0238, lng: 75.7689, address: "Delhi-Jaipur Highway", phone: "+91 141 270 0000", rating: 3.7, isOpen: true, city: "Jaipur", state: "Rajasthan" },
  { name: "Highway King Jaipur", type: "dhaba", lat: 26.9500, lng: 75.8200, address: "Ajmer Road, Jaipur", phone: "+91 141 268 8888", rating: 4.3, isOpen: true, city: "Jaipur", state: "Rajasthan" },
];

export async function seedDatabase() {
  try {
    console.log("Seeding database...");
    
    // Check if data already exists
    const existingContacts = await db.select().from(emergencyContacts).limit(1);
    const existingServices = await db.select().from(essentialServices).limit(1);
    
    if (existingContacts.length === 0) {
      console.log("Seeding emergency contacts...");
      await db.insert(emergencyContacts).values(emergencyContactsData);
      console.log(`Inserted ${emergencyContactsData.length} emergency contacts`);
    } else {
      console.log("Emergency contacts already exist, skipping...");
    }
    
    if (existingServices.length === 0) {
      console.log("Seeding essential services...");
      await db.insert(essentialServices).values(essentialServicesData);
      console.log(`Inserted ${essentialServicesData.length} essential services`);
    } else {
      console.log("Essential services already exist, skipping...");
    }
    
    console.log("Database seeding complete!");
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
}
