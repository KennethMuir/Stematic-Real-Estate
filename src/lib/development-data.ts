export type Development = {
  slug: string;
  name: string;
  eyebrow: string;
  headline: string;
  location: string;
  summary: string;
  price: string;
  completion: string;
  residenceType: string;
  bedrooms: string;
  payment?: string;
  overview: string;
  highlights: string[];
  lifestyleTitle: string;
  lifestyleDescription: string;
  amenities: string[];
  gallery: string[];
  locationDescription: string;
  availability?: string;
  resources?: { label: string; href: string }[];
};

export const developments: Record<string, Development> = {
  sensei: {
    slug: "sensei",
    name: "SENSEI",
    eyebrow: "WELCOME TO SENSEI",
    headline: "NYALI'S MOST PRESTIGIOUS BEACHFRONT ADDRESS",
    location: "Greenwood Drive, Nyali, Mombasa",
    summary:
      "A rare collection of oceanfront residences overlooking the Indian Ocean, conceived around resort-inspired living and the exceptional setting of the Kenyan coast.",
    price: "From KSh 24,000,000",
    completion: "Q3 2029",
    residenceType: "Apartments and duplex residences",
    bedrooms: "1, 2, 3 and 4 bedroom residences",
    payment: "Payment over 30 months",
    overview:
      "Set along prestigious Greenwood Drive, Sensei spans 1.89 acres with 67 metres of direct beachfront. Its collection of 111 residences brings together one, two and three-bedroom apartments alongside one to four-bedroom duplex residences. The development is designed as a low-density coastal sanctuary with panoramic ocean views.",
    highlights: [
      "1.89-acre beachfront development",
      "67 metres of direct beachfront",
      "111 residences",
      "Direct Indian Ocean outlook",
      "Professional property management and lettings",
      "Resident experience and community programming",
    ],
    lifestyleTitle: "A PRIVATE COASTAL RESORT",
    lifestyleDescription:
      "Sensei brings together spaces for fitness, work, entertainment, wellness and family experiences. Its shared spaces are designed to make coastal living an everyday experience.",
    amenities: [
      "Infinity lagoon and seaside lookout",
      "Fully fitted gym",
      "Film lounge and entertainment spaces",
      "Beach cabanas and lounge islands",
      "Work studio",
      "Kids' sand play park and tide pool",
      "Resident events and curated experiences",
      "Landscaped courtyards",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "Located on Greenwood Drive in Nyali, Mombasa, Sensei occupies a beachfront setting on Kenya's Indian Ocean coastline.",
  },

  enchantingoaks: {
    slug: "enchantingoaks",
    name: "ENCHANTING OAKS",
    eyebrow: "WELCOME TO ENCHANTING OAKS",
    headline: "YOUR SANCTUARY IN THE HEART OF GREVILLEA GROVE",
    location: "Grevillea Grove, Spring Valley, Nairobi",
    summary:
      "An exclusive collection of bespoke family villas offering generous living spaces, privacy and an address in one of Nairobi's established residential neighbourhoods.",
    price: "From USD 698,500",
    completion: "Q4 2027",
    residenceType: "Luxury family villas",
    bedrooms: "4 bedroom villas",
    payment: "Payment over 20 months",
    overview:
      "Set across 2.133 acres, Enchanting Oaks comprises twenty bespoke residences on Grevillea Grove. Each villa spans approximately 5,392 square feet across three levels, with a double-height lounge, garden terrace, family kitchen, chef's kitchen, butler's pantry, laundry room and staff quarters.",
    highlights: [
      "2.133-acre development",
      "Twenty bespoke residences",
      "Approximately 5,392 sq. ft. per villa",
      "Three-level family homes",
      "Double-height lounge",
      "Garden terrace and landscaped surroundings",
    ],
    lifestyleTitle: "AN INVITATION TO INSPIRED LIVING",
    lifestyleDescription:
      "Designed around family life, Enchanting Oaks combines private living spaces with outdoor amenities and carefully considered interiors. Ensuite bedrooms and flexible spaces create room for work, relaxation and family time.",
    amenities: [
      "Swimming pool",
      "Double-height gym",
      "Landscaped gardens",
      "Garden terraces",
      "Private lounge spaces",
      "Family-oriented outdoor spaces",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "Grevillea Grove in Spring Valley places the development near Brookside International School, Nairobi Montessori School, Sarit Centre and Westgate Shopping Mall.",
  },

  ankori: {
    slug: "ankori",
    name: "ANKORI",
    eyebrow: "WELCOME TO ANKORI",
    headline: "THE ART OF URBAN RESORT LIVING",
    location: "Rhapta Road, Westlands, Nairobi",
    summary:
      "A contemporary urban resort development offering a choice of city-facing and valley-facing residences in one of Nairobi's dynamic neighbourhoods.",
    price: "From KSh 6,500,000",
    completion: "Q4 2028",
    residenceType: "Luxury apartments",
    bedrooms: "1, 2 and 3 bedroom apartments",
    payment: "Payment over 30 months",
    overview:
      "Set on 1.9 acres along Rhapta Road, Ankori brings together three residential blocks—A, B and C—around a landscaped central courtyard. The development offers two distinct residential experiences: City Side apartments with contemporary urban outlooks and Valley Side homes with calmer green views.",
    highlights: [
      "1.9-acre development",
      "Three residential blocks",
      "Central landscaped courtyard",
      "City Side and Valley Side residences",
      "Contemporary open-plan layouts",
      "Rhapta Road location",
    ],
    lifestyleTitle: "ELEVATED RESIDENT EXPERIENCES",
    lifestyleDescription:
      "Ankori combines shared spaces for wellness, fitness, work, entertainment and everyday convenience. Its resident experience hub is designed to extend life beyond the individual apartment.",
    amenities: [
      "Rooftop Oasis",
      "Coffee Bar and Provisions Store",
      "Fitness Studio",
      "Residents Lounge",
      "Home Cinema and Gaming Lounge",
      "Sky Terrace and Signature Terrace",
      "Indoor and outdoor kids' play areas",
      "Peace Garden and landscaped spaces",
      "Resident community events",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "Rhapta Road places Ankori within reach of Westlands' business, retail, education and lifestyle destinations, including ABC Place and local shopping and dining options.",
  },

  "1870west": {
    slug: "1870west",
    name: "1870 WEST",
    eyebrow: "WELCOME TO 1870 WEST",
    headline: "SET TO BE WESTLANDS' CROWN JEWEL",
    location: "Lower Kabete Road and Peponi Road, Westlands, Nairobi",
    summary:
      "An iconic residential tower in the heart of Westlands, with elevated leisure, fitness and entertainment spaces above the city.",
    price: "Sold out",
    completion: "Q4 2026",
    residenceType: "Luxury apartments",
    bedrooms: "1, 2 and 3 bedroom apartments",
    overview:
      "Rising beside Sarit Centre at the crossroads of Lower Kabete and Peponi roads, 1870 West is a 29-level residential tower crowned by a 30th-floor amenity destination. Its apartments combine contemporary interiors, versatile layouts and balconies that connect indoor and outdoor living.",
    highlights: [
      "29 residential levels",
      "30th-floor leisure and entertainment destination",
      "Adjacent to Sarit Centre",
      "One, two and three-bedroom apartments",
      "Curvilinear balconies",
      "Contemporary interior design",
    ],
    lifestyleTitle: "WHERE LEISURE LIVES LOCAL",
    lifestyleDescription:
      "The uppermost level brings together leisure, fitness, work and entertainment spaces. Residents are also steps away from Sarit Centre and Westgate's retail, dining and social experiences.",
    amenities: [
      "Rooftop heated swimming pool",
      "Firepit and lounge",
      "Indoor and outdoor gymnasium",
      "Yoga garden",
      "Residents lounge",
      "Home theatre",
      "Games room",
      "Landscaped podiums and water features",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "The development occupies a prominent Westlands address next to Sarit Centre and close to Westgate, at the junction of Lower Kabete and Peponi roads.",
    availability: "The reference website currently marks this development as sold out.",
  },

  nouveau: {
    slug: "nouveau",
    name: "NOUVEAU",
    eyebrow: "WELCOME TO NOUVEAU",
    headline: "THE FUTURE OF CITY LIVING",
    location: "Lenana Road, Nairobi",
    summary:
      "A mixed-use development combining contemporary city residences, curated retail and rooftop leisure in a well-connected Nairobi location.",
    price: "From KSh 6,500,000",
    completion: "Q4 2028",
    residenceType: "Apartments",
    bedrooms: "1 and 2 bedroom apartments",
    payment: "Payment over 28 months",
    overview:
      "Nouveau introduces a mixed-use residential concept along Lenana Road, close to Upper Hill, Kileleshwa and Westlands. The development combines one- and two-bedroom apartments with two floors of curated retail, bringing everyday services and lifestyle conveniences close to home.",
    highlights: [
      "Lenana Road location",
      "One and two-bedroom apartments",
      "Two floors of curated retail",
      "Rooftop leisure destination",
      "Access to Nairobi's business districts",
      "Off-plan investment opportunity",
    ],
    lifestyleTitle: "ROOFTOP LUXURIES AND CITY CONVENIENCE",
    lifestyleDescription:
      "Nouveau combines convenient retail access with a rooftop environment for relaxation and social interaction. Its residential interiors are designed around open-plan layouts and contemporary finishes.",
    amenities: [
      "Rooftop infinity pool",
      "Rooftop lounge",
      "Residents lounge",
      "Fully fitted gym",
      "Lush landscaped garden",
      "Alfresco cookout area",
      "Poolside cabanas",
      "Visitor reception",
      "High-speed lifts",
      "Access control and manned security",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "Lenana Road provides access to Upper Hill, Kileleshwa and Westlands, as well as Nairobi's diplomatic, commercial and professional districts.",
  },
  kai: {
    slug: "kai",
    name: "KAI",
    eyebrow: "WELCOME TO KAI",
    headline: "THE ULTIMATE SEASIDE ESCAPE",
    location: "Diani, Kwale County, Kenya",
    summary:
      "A collection of resort-inspired one- and two-bedroom residences in Diani, combining coastal architecture, ocean views and a relaxed rooftop experience.",
    price: "From KSh 10,500,000",
    completion: "Q1 2028",
    residenceType: "Seaside apartments",
    bedrooms: "1 and 2 bedroom apartments",
    payment: "Payment over 18 months",
    overview:
      "Kai is a four-floor residential development in Diani, a short stroll from the beach. Its one- and two-bedroom residences are designed around natural light, coastal views and an elevated rooftop experience. The development brings together the privacy of a residence and the atmosphere of a resort-inspired retreat.",
    highlights: [
      "Diani coastal location",
      "Four floors of residences",
      "One and two-bedroom apartments",
      "A short stroll from Diani Beach",
      "Ocean-view rooftop experience",
      "Designed for coastal living and investment",
    ],
    lifestyleTitle: "A PRIVATE COASTAL RETREAT",
    lifestyleDescription:
      "Kai's rooftop brings together leisure, fitness and outdoor dining, with spaces to enjoy the coastal setting and sweeping ocean views.",
    amenities: [
      "Rooftop infinity pool",
      "Poolside lounge and bar",
      "Sunken pool lounge",
      "Fully fitted gym",
      "Alfresco dining",
      "Poolside cabanas",
      "Residents reception",
      "Planted atriums",
      "High-speed lifts",
      "Backup generator and access control",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "Kai is located in Diani on Kenya's south coast, a short stroll from the beach. Its location is accessible from Ukunda Airport and Moi International Airport.",
  },

  coco: {
    slug: "coco",
    name: "COCO",
    eyebrow: "WELCOME TO COCO",
    headline: "A VISIONARY MASTERPIECE",
    location: "Brookside, Westlands, Nairobi, Kenya",
    summary:
      "An expressive residential development offering one- and two-bedroom apartments in Brookside, with contemporary interiors and a lively rooftop experience.",
    price: "From KSh 8,900,000",
    completion: "Q1 2027",
    residenceType: "Apartments",
    bedrooms: "1 and 2 bedroom apartments",
    payment: "Payment over 5 months",
    overview:
      "Coco is an 18-floor residential development in Brookside, Westlands. Its one- and two-bedroom apartments combine bold architectural design, bespoke fittings, expansive windows and open-plan living spaces. The development is conceived around contemporary city living and a collection of shared rooftop amenities.",
    highlights: [
      "Brookside, Westlands location",
      "18-floor residential development",
      "One and two-bedroom apartments",
      "Distinctive architectural design",
      "Bespoke interior fittings",
      "Rooftop leisure and social spaces",
    ],
    lifestyleTitle: "EPIC HANGOUTS ABOVE THE CITY",
    lifestyleDescription:
      "Coco's rooftop terrace creates a setting for socialising, relaxation and fitness, complemented by shared indoor and outdoor resident spaces.",
    amenities: [
      "Heated infinity pool",
      "Outdoor forested lounge",
      "Outdoor fire pits",
      "Indoor residents lounge",
      "Fully fitted gym",
      "Residents reception",
      "High-speed lifts",
      "Backup generator",
      "Video intercom and access control",
      "CCTV and manned security",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "Coco is located in Brookside, Westlands, a well-connected neighbourhood close to the area's commercial, retail and lifestyle destinations.",
  },

  natura: {
    slug: "natura",
    name: "NATURA",
    eyebrow: "WELCOME TO NATURA",
    headline: "EXPERIENCE NATURE AT EVERY LEVEL",
    location: "Ndoto Road, Lavington, Nairobi, Kenya",
    summary:
      "An exclusive collection of nine five-bedroom villas where contemporary architecture, vertical gardens and generous terraces bring nature into everyday family living.",
    price: "From KSh 105,000,000",
    completion: "Q2 2027",
    residenceType: "Luxury tri-level villas",
    bedrooms: "5 bedroom villas",
    payment: "Payment over 10 months",
    overview:
      "Tucked away on Ndoto Road in Lavington, Natura comprises nine five-bedroom villas, each spanning approximately 5,961 square feet across three levels. The architecture integrates terraces and vertical gardens, while expansive glazing, a double-height foyer and flowing indoor-outdoor spaces create a distinctive family home.",
    highlights: [
      "Ndoto Road, Lavington location",
      "Nine exclusive villas",
      "Five-bedroom residences",
      "Approximately 5,961 sq. ft. per villa",
      "Three-level villa layouts",
      "Vertical gardens and outdoor terraces",
      "Construction already underway",
    ],
    lifestyleTitle: "NATURE INSPIRED FAMILY LIVING",
    lifestyleDescription:
      "Natura brings greenery into the home through planted spaces, garden-facing terraces and open interiors. Dedicated areas for cooking, entertaining, relaxation and family life create a considered residential experience.",
    amenities: [
      "Double-height foyer",
      "Green atrium-facing dining area",
      "Herbal garden",
      "Private gardens",
      "Garden-facing terrace",
      "Study nook",
      "Outdoor lounge terrace",
      "Outdoor dining terrace",
      "Chef's kitchen with pantry",
      "Staff quarters and laundry area",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "Natura is situated on Ndoto Road in Lavington, an established residential suburb of Nairobi with access to schools, shopping destinations and everyday services.",
  },

  enakiforestside: {
    slug: "enakiforestside",
    name: "ENAKI FORESTSIDE",
    eyebrow: "WELCOME TO ENAKI",
    headline: "AFRICA'S FIRST RESIDENTIAL RESORT",
    location: "Nyari, between Gigiri and Kitisuru, Nairobi, Kenya",
    summary:
      "The next chapter of Enaki's residential resort town, with Forestside residences set beside the 23,000 sq. ft. Anko Forest and a wider community shaped around nature, connection and wellbeing.",
    price: "From KSh 18,600,000",
    completion: "Q4 2028",
    residenceType: "Apartments and duplex residences",
    bedrooms: "1 to 4 bedroom residences",
    payment: "Payment over 27 months",
    overview:
      "Enaki is a 22-acre residential resort town anchored by a six-acre botanical garden. With Townside and Parkside established, Forestside introduces a new collection of apartments and duplex residences beside the 23,000 sq. ft. Anko Forest. The wider community brings together homes, landscaped spaces, cafés, social destinations and resident experiences.",
    highlights: [
      "22-acre residential resort town",
      "Six-acre botanical garden",
      "Forestside residences beside Anko Forest",
      "23,000 sq. ft. private forest setting",
      "One to four-bedroom apartments",
      "One and two-bedroom duplex collection",
      "Located within Nairobi's UN Blue Zone",
    ],
    lifestyleTitle: "LIVING WITH NATURE, EVERY DAY",
    lifestyleDescription:
      "Forestside brings residents closer to woodland views, shaded pathways, forest-edge dining and outdoor lounges. The wider Enaki community combines social spaces, wellness, recreation and everyday conveniences in a walkable residential setting.",
    amenities: [
      "Anko Forest",
      "Forest café",
      "Terrace lounge and alfresco dining",
      "The Secret Arbor",
      "Fitness and fun pools",
      "Zen pool and poolside cabanas",
      "Dance studio",
      "Home theatre",
      "Play Pod",
      "Co-working and forest-facing work spaces",
      "Pedestrian-friendly landscaped spaces",
      "Sustainable community features",
    ],
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    ],
    locationDescription:
      "Enaki is situated between Nyari, Gigiri and Kitisuru, within Nairobi's UN-approved Blue Zone. The location offers access to diplomatic and business hubs, with connections to Westlands via the Westlands–Redhill Road and Expressway.",
  },
  elysian: {
    slug: "elysian",
    name: "ELYSIAN",
    eyebrow: "WELCOME TO ELYSIAN",
    headline: "A LIMITED EDITION INVESTMENT",
    location: "General Mathenge Drive, Spring Valley, Nairobi",
    summary:
      "A limited-edition collection of fully furnished one- and two-bedroom hotel-style residences, supported by concierge services and integrated letting and management.",
    price: "From KSh 7,100,000",
    completion: "Q2 2029",
    residenceType: "Fully furnished hotel-style apartments",
    bedrooms: "1 and 2 bedroom residences",
    payment: "Payment over 29 months",
    overview:
      "Rising 27 floors on General Mathenge Drive in Spring Valley, Elysian offers fully furnished one- and two-bedroom residences with concierge services. The turnkey investment concept incorporates integrated letting and management for both long- and short-stay rentals, supported by STEMATIC Real Estate's Elevate resident experience platform.",
    highlights: [
      "27-floor residential development",
      "General Mathenge Drive, Spring Valley",
      "Fully furnished one and two-bedroom residences",
      "Hotel-style living and concierge services",
      "Integrated letting and management",
      "Designed for long- and short-stay rentals",
    ],
    lifestyleTitle: "HOTEL STYLE RESIDENCES",
    lifestyleDescription:
      "Elysian combines furnished residences with a curated resident experience spanning fitness, wellness, entertainment, workspaces, dining and community events. Shared facilities are designed to support everyday convenience and the needs of rental residents.",
    amenities: [
      "Serene wellness gardens",
      "Fully fitted gym and aerobics studio",
      "Home cinema",
      "Indoor residents' lounge",
      "Rooftop garden",
      "Courtyard spaces",
      "Resident events",
      "Café and dining experience",
      "Concierge services",
    ],
    gallery: [
      "https://static.wixstatic.com/media/4a7193_ecfc70535bc94f9ba969175371827b58~mv2.jpg/v1/fill/w_224%2Ch_384%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/250827_FINAL_Street%204_GENERAL%20MATHENGE-Op%2016T%20copy.jpg",
      "https://static.wixstatic.com/media/4a7193_6af4bae824b84214aa09e7d1bbb1aa5c~mv2.jpg/v1/fill/w_224%2Ch_384%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/ELYSIAN%20CREATIVES%20%284%29%20copy.jpg",
      "https://static.wixstatic.com/media/4a7193_b12ad677020a432aa5bd03b09152cd14~mv2.jpg/v1/fill/w_224%2Ch_384%2Cal_c%2Cq_80%2Cusm_0.66_1.00%2Cenc_avif%2Cquality_auto/GM%20INT%20%287%29%20copy.jpg",
    ],
    locationDescription:
      "Elysian is located on General Mathenge Drive in Spring Valley, with access to Westgate Mall, Sarit Centre, Carrefour Market Spring Valley, Nairobi Academy Kindergarten, Westlands, Peponi and Kitisuru.",
    resources: [
      {
        label: "VIEW FLOOR PLANS",
        href: "https://www.hassconsult.com/_files/ugd/4a7193_ff56db36458540c2826f723cb3e6650e.pdf",
      },
      {
        label: "TOUR THE RESIDENCES",
        href: "https://www.hassconsult.com/elysian-vr-tour",
      },
      {
        label: "DOWNLOAD BROCHURE",
        href: "https://www.hassconsult.com/_files/ugd/4a7193_c017d5596b9e40f29ae74e0466725510.pdf",
      },
      {
        label: "VIEW LOCATION",
        href: "https://maps.app.goo.gl/3h56XQYTJekfyUaeA",
      },
    ],
  },

  aurapeponi: {
    slug: "aurapeponi",
    name: "AURA PEPONI",
    eyebrow: "WELCOME TO AURA PEPONI",
    headline: "A SYMPHONY OF NATURE & LUXURY",
    location: "Peponi, Nairobi, Kenya",
    summary:
      "A collection of one- and two-bedroom duplex apartments in the Peponi neighbourhood, with a ground-floor retail hub and a rooftop terrace overlooking Karura Forest.",
    price: "From USD 91,900",
    completion: "Q4 2028",
    residenceType: "Duplex apartments",
    bedrooms: "1 and 2 bedroom duplexes",
    payment: "Payment over 24 months",
    overview:
      "Aura Peponi brings together carefully designed one- and two-bedroom duplex residences, a curated ground-floor retail hub and a rooftop terrace with views towards Karura Forest. The duplex layouts use double-volume living spaces and elevated bedroom areas to create a distinctive residential experience.",
    highlights: [
      "Peponi neighbourhood location",
      "One and two-bedroom duplex apartments",
      "Ground-floor retail hub",
      "Rooftop terrace overlooking Karura Forest",
      "Double-volume living spaces",
      "Located within Nairobi's UN Blue Zone",
    ],
    lifestyleTitle: "THE ELEVATED ESCAPE",
    lifestyleDescription:
      "The rooftop oasis combines leisure, fitness and resident spaces with views across the surrounding greenery. The development's retail offering adds everyday convenience within the residential setting.",
    amenities: [
      "Heated swimming pool",
      "Fully fitted gym",
      "Residents' lounge",
      "Media lounge",
      "Rooftop outdoor seating",
      "Water feature",
      "Mini-market and retail",
      "Cafés",
      "Health and beauty services",
      "Borehole water supply",
      "Backup generator",
      "High-speed lifts",
      "Access control and manned security",
    ],
    gallery: [
      "https://static.wixstatic.com/media/4a7193_e342a6bd93cd4140b98a375d008a64d8~mv2.jpg/v1/crop/x_0%2Cy_184%2Cw_2684%2Ch_2140/fill/w_1249%2Ch_996%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Peponi_edited.jpg",
      "https://static.wixstatic.com/media/4a7193_164537b6b96a468dad2d844a92f6824b~mv2.jpg/v1/fill/w_1251%2Ch_678%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/peponi%20%287%29_edited.jpg",
      "https://static.wixstatic.com/media/4a7193_5e2980e521db49d18ef267c72ff316e6~mv2.png/v1/fill/w_676%2Ch_364%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/peponi%20interior%20%286%29.png",
    ],
    locationDescription:
      "Aura Peponi is set in the upscale Peponi neighbourhood, adjacent to Westlands and within Nairobi's UN Blue Zone, with views towards Karura Forest.",
    resources: [
      {
        label: "VIEW FLOOR PLANS",
        href: "https://e43d3ea4-13bb-43f1-8518-b326c16bbfb1.filesusr.com/ugd/4a7193_e1bf27f5b95a4421a15c74dbd6a6898e.pdf",
      },
      {
        label: "VIEW LOCATION",
        href: "https://www.google.com/maps/place/1%C2%B014%2757.1%22S%2B36%C2%B047%2757.6%22E/%40-1.249204%2C36.7967681%2C17z/data%3D%213m1%214b1%214m4%213m3%218m2%213d-1.249204%214d36.799343?entry=ttu",
      },
    ],
  },

  enrogue: {
    slug: "enrogue",
    name: "ENROGUE",
    eyebrow: "WELCOME TO ENROGUE",
    headline: "KILELESHWA'S ICON",
    location: "Kileleshwa, along Kirichwa River, Nairobi",
    summary:
      "A contemporary residential development in Kileleshwa, combining one- and two-bedroom apartments with refined interiors and a location along the tranquil Kirichwa River.",
    price: "From KSh 6,900,000",
    completion: "Q4 2026",
    residenceType: "Luxury apartments",
    bedrooms: "1 and 2 bedroom apartments",
    payment: "Payment over 3 months",
    overview:
      "Nearing completion in Q4 2026, Enrogue is set along the Kirichwa River and fronts Kileleshwa's main road. Its location offers access to Yaya Centre, Valley Arcade, Westlands, Lavington and Kilimani. The one- and two-bedroom residences feature contemporary apartment design and refined interiors.",
    highlights: [
      "Kileleshwa location along Kirichwa River",
      "One and two-bedroom apartments",
      "Nearing completion in Q4 2026",
      "Contemporary architectural design",
      "Refined interior finishes",
      "Showhouse available to visit",
    ],
    lifestyleTitle: "MORE THAN A HOME",
    lifestyleDescription:
      "Enrogue is designed for modern city living, with resident amenities and shared spaces intended to support fitness, wellness, entertainment and community experiences through Elevate by STEMATIC.",
    amenities: [
      "Rooftop swimming pool",
      "Resident amenities",
      "Fitness and wellness experiences",
      "Entertainment and community experiences",
      "Contemporary apartment interiors",
    ],
    gallery: [
      "https://static.wixstatic.com/media/4a7193_bae0b6432f42442698df08385908c1a3~mv2.jpg/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/4a7193_bae0b6432f42442698df08385908c1a3~mv2.jpg",
      "https://static.wixstatic.com/media/4a7193_354253bb6c554153ad7a3e9ed400d451~mv2.jpg/v1/fill/w_911%2Ch_800%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/4a7193_354253bb6c554153ad7a3e9ed400d451~mv2.jpg",
      "https://static.wixstatic.com/media/4a7193_bae0b6432f42442698df08385908c1a3~mv2.jpg/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/4a7193_bae0b6432f42442698df08385908c1a3~mv2.jpg",
    ],
    locationDescription:
      "Enrogue is located along Kileleshwa's main road beside the Kirichwa River, with Yaya Centre and Valley Arcade nearby and access to Westlands, Lavington and Kilimani.",
    resources: [
      {
        label: "VIEW FLOOR PLANS",
        href: "https://www.hassconsult.com/_files/ugd/4a7193_8caaf8b1c66e4d15b0523d8e63aa4a07.pdf",
      },
      {
        label: "1 BEDROOM VIRTUAL TOUR",
        href: "https://my.matterport.com/show/?m=tVkJG7Dx8EW",
      },
      {
        label: "2 BEDROOM VIRTUAL TOUR",
        href: "https://my.matterport.com/show/?m=Ya44VXdz61V",
      },
      {
        label: "VIEW SHOWHOUSE",
        href: "https://www.hassconsult.com/enrogue-showhouse",
      },
      {
        label: "DOWNLOAD BROCHURE",
        href: "https://www.hassconsult.com/_files/ugd/4a7193_3f57db6e40f942339e04f9d0ae2010a8.pdf",
      },
    ],
  },

  aura: {
    slug: "aura",
    name: "AURA RIVERSIDE",
    eyebrow: "WELCOME TO AURA",
    headline: "UNRIVALLED DUPLEX LIVING",
    location: "Riverside Lane, off Riverside Drive, Nairobi",
    summary:
      "A 24-storey residential development offering one- and two-bedroom duplex apartments, with double-volume living spaces and an elevated rooftop experience.",
    price: "From USD 105,000",
    completion: "Q1 2027",
    residenceType: "Duplex apartments",
    bedrooms: "1 and 2 bedroom duplexes",
    payment: "Payment over 3 months",
    overview:
      "Set along Riverside Lane, off Riverside Drive, Aura is a 24-storey development of one- and two-bedroom duplex apartments. The two-level layouts use double-volume living spaces, elevated bedroom areas and large glazing to create light-filled interiors with a distinctive sense of volume.",
    highlights: [
      "Riverside Lane location",
      "24-storey residential development",
      "One and two-bedroom duplex apartments",
      "Two-level residential layouts",
      "Double-volume living spaces",
      "Rooftop amenities on level 21",
    ],
    lifestyleTitle: "A ROOFTOP OASIS",
    lifestyleDescription:
      "The rooftop experience brings together leisure, fitness and resident spaces above the surrounding suburban landscape. Double-volume interiors and elevated views distinguish the duplex residences.",
    amenities: [
      "Infinity heated swimming pool",
      "Residents' lounge",
      "Fully fitted gym",
      "Mini cinema",
      "Rooftop outdoor seating",
      "Backup generator",
      "High-speed lifts",
      "CCTV surveillance",
      "Access control",
      "Internet connectivity",
      "Video intercom",
      "SMATV",
    ],
    gallery: [
      "https://static.wixstatic.com/media/4a7193_b4d674da9dd8438197d5b0f101674db5~mv2.png/v1/crop/x_214%2Cy_0%2Cw_2573%2Ch_2037/fill/w_1249%2Ch_989%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/DUPLEX%2011.png",
      "https://static.wixstatic.com/media/4a7193_7732860fa43840aaacf1e200290ef1d5~mv2.png/v1/fill/w_1251%2Ch_678%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/DUPLEX%205.png",
      "https://static.wixstatic.com/media/4a7193_b4bbe6c7cf7e4745be9dfac7a86802b6~mv2.jpg/v1/fill/w_1324%2Ch_711%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/pool%204.jpg",
    ],
    locationDescription:
      "Aura is located along Riverside Lane, off Riverside Drive, in the Riverside neighbourhood of Nairobi.",
    resources: [
      {
        label: "VIEW FLOOR PLANS",
        href: "https://www.hassconsult.com/_files/ugd/2b71ec_2d037ac2b74544b9b6013a5ba0abb35d.pdf",
      },
      {
        label: "DOWNLOAD BROCHURE",
        href: "https://www.hassconsult.com/_files/ugd/4a7193_a8f8dfadd1f6462b957c4185d1fb1d28.pdf",
      },
      {
        label: "VIEW LOCATION",
        href: "https://goo.gl/maps/RFjszbcNuWvvYuv86",
      },
    ],
  },
};
