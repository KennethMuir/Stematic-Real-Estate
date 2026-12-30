export type PortfolioItem = {
  name: string;
  location: string;
  descriptor: string;
  image: string;
  facts: string[];
  status?: string;
  href?: string;
};

export type PortfolioSection = {
  title: string;
  description?: string;
  items: PortfolioItem[];
};

export type PortfolioPageData = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  sections: PortfolioSection[];
};

const images = {
  apartment:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  villa:
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
  interior:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  office:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
  land:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
  coast:
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
};

export const portfolioPages: Record<string, PortfolioPageData> = {
  developments: {
    eyebrow: "PROPERTY PORTFOLIO",
    title: "DEVELOPMENTS",
    description:
      "Explore STEMATIC Real Estate's property portfolio, bringing together distinctive residential developments shaped by design, research and a considered approach to real estate.",
    image: images.apartment,
    sections: [
      {
        title: "LIVING COLLECTION",
        description:
          "Explore residential developments created around considered design, quality homes and distinctive ways of living.",
        items: [
          {
            name: "Living Collection",
            location: "RESIDENTIAL PORTFOLIO",
            descriptor: "Discover the collection of STEMATIC Real Estate homes and developments.",
            image: images.villa,
            facts: ["Recently launched", "Under construction", "Completed projects"],
            status: "EXPLORE COLLECTION",
          },
        ],
      },
      {
        title: "INVESTMENT COLLECTION",
        description:
          "Explore property opportunities presented through the STEMATIC Real Estate development portfolio.",
        items: [
          {
            name: "Investment Collection",
            location: "INVESTMENT PORTFOLIO",
            descriptor: "A dedicated collection for property investment opportunities.",
            image: images.interior,
            facts: ["Property portfolio", "Investment opportunities"],
            status: "COLLECTION",
          },
        ],
      },
    ],
  },

  "living-collection": {
    eyebrow: "PROPERTY PORTFOLIO",
    title: "LIVING COLLECTION",
    description:
      "Discover a collection of residential developments, from recently launched homes to developments under construction and completed projects.",
    image: images.villa,
    sections: [
      {
        title: "RECENTLY LAUNCHED",
        items: [
          {
            name: "Greenwood Drive | Beachfront Residences",
            location: "GREENWOOD DRIVE",
            descriptor: "Beachfront residences overlooking the Indian Ocean.",
            image: images.coast,
            facts: ["1, 2, 3 & 4 bedrooms", "From KSh 24,000,000"],
            href: "/sensei",
          },
          {
            name: "Kiambu Road | Countryside Calm",
            location: "KIAMBU ROAD",
            descriptor: "Countryside calm and family living.",
            image: images.villa,
            facts: ["4 bedrooms", "From KSh 44,000,000"],
          },
          {
            name: "Grevillea Grove | An Invitation to Inspired Living",
            location: "GREVILLEA GROVE",
            descriptor: "An invitation to inspired living.",
            image: images.interior,
            facts: ["4 bedrooms", "From USD 698,500"],
            href: "/enchantingoaks",
          },
          {
            name: "Karen | Presidential Homes",
            location: "KAREN",
            descriptor: "Expansive presidential family homes.",
            image: images.villa,
            facts: ["6 bedrooms", "From KSh 150,000,000"],
          },
        ],
      },
      {
        title: "UNDER CONSTRUCTION",
        items: [
          {
            name: "Nyari | Residential Resort Town",
            location: "NYARI",
            descriptor: "A residential resort town with a distinctive approach to living.",
            image: images.apartment,
            facts: ["1, 2, 3 & 4 bedrooms", "From KSh 18,600,000"],
            href: "/enakiforestside",
          },
          {
            name: "Lavington | Experience Nature at Every Level",
            location: "LAVINGTON",
            descriptor: "Villas designed around nature and contemporary living.",
            image: images.villa,
            facts: ["5 bedrooms", "From KSh 105,000,000"],
            href: "/natura",
          },
          {
            name: "Brookside | Live the High Life",
            location: "BROOKSIDE",
            descriptor: "Contemporary residences with elevated lifestyle amenities.",
            image: images.interior,
            facts: ["1, 2 & 3 bedrooms", "From USD 132,900"],
          },
          {
            name: "Lavington | Experience Nature at Every Level",
            location: "LAVINGTON",
            descriptor: "A completed residential offering in Lavington.",
            image: images.apartment,
            facts: ["4 bedrooms", "Sold out"],
          },
        ],
      },
      {
        title: "COMPLETED PROJECTS",
        items: [
          {
            name: "Runda | Forest Edge Villas",
            location: "RUNDA",
            descriptor: "Residential villas in a leafy Runda setting.",
            image: images.villa,
            facts: ["4 bedrooms", "Sold out"],
          },
          {
            name: "Lavington | Bespoke Luxury Living",
            location: "LAVINGTON",
            descriptor: "Bespoke residential living in Lavington.",
            image: images.interior,
            facts: ["5 bedrooms", "Sold out"],
          },
          {
            name: "Lavington | Architectural Marvel",
            location: "LAVINGTON",
            descriptor: "Distinctive residential architecture in Lavington.",
            image: images.apartment,
            facts: ["5 bedrooms", "Sold out"],
          },
          {
            name: "Kiambu Road | Boutique Homes",
            location: "KIAMBU ROAD",
            descriptor: "Boutique family homes.",
            image: images.villa,
            facts: ["3 & 4 bedrooms", "Sold out"],
          },
        ],
      },
    ],
  },

  "investment-collection": {
    eyebrow: "PROPERTY PORTFOLIO",
    title: "INVESTMENT COLLECTION",
    description:
      "Explore residential property opportunities from STEMATIC Real Estate, including recently launched developments, homes under construction and completed projects.",
    image: images.apartment,
    sections: [
      {
        title: "RECENTLY LAUNCHED",
        items: [
          {
            name: "Greenwood Drive | Beachfront Residences",
            location: "GREENWOOD DRIVE",
            descriptor: "Beachfront residences in a coastal setting.",
            image: images.coast,
            facts: ["1, 2, 3 & 4 bedrooms", "From KSh 24,000,000"],
            href: "/sensei",
          },
          {
            name: "Westlands | Art of Urban Resort Living",
            location: "WESTLANDS",
            descriptor: "Urban resort-style residential living.",
            image: images.apartment,
            facts: ["1, 2 & 3 bedrooms", "From KSh 6,500,000"],
            href: "/ankori",
          },
          {
            name: "Spring Valley | Limited Edition Investment",
            location: "SPRING VALLEY",
            descriptor: "A limited-edition residential investment opportunity.",
            image: images.interior,
            facts: ["1 & 2 bedrooms", "From KSh 7,100,000"],
            href: "/elysian",
          },
        ],
      },
      {
        title: "UNDER CONSTRUCTION",
        items: [
          {
            name: "Nyari | Residential Resort Town",
            location: "NYARI",
            descriptor: "Residential resort town living.",
            image: images.villa,
            facts: ["1, 2, 3 & 4 bedrooms", "From KSh 18,600,000"],
            href: "/enakiforestside",
          },
          {
            name: "Diani | The Ultimate Seaside Escape",
            location: "DIANI",
            descriptor: "Seaside residences in Diani.",
            image: images.coast,
            facts: ["1 & 2 bedrooms", "From KSh 10,500,000"],
            href: "/kai",
          },
          {
            name: "Lenana Road | Future of City Living",
            location: "LENANA ROAD",
            descriptor: "Contemporary city living.",
            image: images.apartment,
            facts: ["1 & 2 bedrooms", "From KSh 6,500,000"],
            href: "/nouveau",
          },
          {
            name: "Brookside | Bold Vision",
            location: "BROOKSIDE",
            descriptor: "Contemporary residential development.",
            image: images.interior,
            facts: ["1 & 2 bedrooms", "From KSh 8,900,000"],
            href: "/coco",
          },
          {
            name: "Peponi | Symphony of Nature & Luxury",
            location: "PEPONI",
            descriptor: "A residential setting inspired by nature and luxury.",
            image: images.villa,
            facts: ["1 & 2 bedrooms", "From USD 91,900"],
            href: "/aurapeponi",
          },
          {
            name: "Kileleshwa | City Showpiece",
            location: "KILELESHWA",
            descriptor: "A contemporary residential development.",
            image: images.apartment,
            facts: ["1 & 2 bedrooms", "From KSh 6,900,000"],
            href: "/enrogue",
          },
          {
            name: "Riverside | Unrivalled Duplex Living",
            location: "RIVERSIDE",
            descriptor: "Residential development offering duplex living.",
            image: images.interior,
            facts: ["1 & 2 bedrooms", "From USD 93,100"],
            href: "/aura",
          },
          {
            name: "Westlands | The Crown Jewel",
            location: "WESTLANDS",
            descriptor: "A residential development in Westlands.",
            image: images.apartment,
            facts: ["1, 2 & 3 bedrooms", "Sold out"],
            href: "/1870west",
          },
        ],
      },
      {
        title: "COMPLETED PROJECTS",
        items: [
          {
            name: "Upperhill | Opulent Residences",
            location: "UPPERHILL",
            descriptor: "Completed residential development.",
            image: images.apartment,
            facts: ["Studio, 1 & 2 bedrooms", "From USD 61,000"],
          },
          {
            name: "Nyari | Living Parkside & Townside",
            location: "NYARI",
            descriptor: "Completed residential phases in Nyari.",
            image: images.villa,
            facts: ["1, 2, 3 & 4 bedrooms", "Sold out"],
          },
          {
            name: "Nyali | Seaside Luxury",
            location: "NYALI",
            descriptor: "Completed coastal residential development.",
            image: images.coast,
            facts: ["1, 2 & 3 bedrooms", "Sold out"],
          },
          {
            name: "Westlands | An Urban Masterpiece",
            location: "WESTLANDS",
            descriptor: "Completed urban residential development.",
            image: images.apartment,
            facts: ["1, 2 & 3 bedrooms", "Sold out"],
          },
          {
            name: "Riverside | Mixed Use Development",
            location: "RIVERSIDE",
            descriptor: "Completed mixed-use residential development.",
            image: images.interior,
            facts: ["1 & 2 bedrooms", "Sold out"],
          },
          {
            name: "Riara | Urban Living",
            location: "RIARA",
            descriptor: "Completed urban residential development.",
            image: images.apartment,
            facts: ["1 & 2 bedrooms", "Sold out"],
          },
          {
            name: "Lantana Road | Precipice of Greatness",
            location: "LANTANA ROAD",
            descriptor: "Completed residential development.",
            image: images.interior,
            facts: ["1 & 2 bedrooms", "Sold out"],
          },
          {
            name: "Lavington | Urban Living",
            location: "LAVINGTON",
            descriptor: "Completed residential development.",
            image: images.apartment,
            facts: ["1 & 2 bedrooms", "Sold out"],
          },
        ],
      },
    ],
  },
  buycommercial: {
    eyebrow: "PROPERTY PORTFOLIO",
    title: "BUY COMMERCIAL",
    description:
      "Explore commercial property opportunities across Nairobi, including office and commercial spaces in established business locations.",
    image: images.office,
    sections: [
      {
        title: "COMMERCIAL PROPERTY",
        items: [
          {
            name: "The Watermark | Cove Court",
            location: "KAREN",
            descriptor: "Award-winning office block within a signature 10.8-acre development, fully let to a blue-chip tenant.",
            image: images.office,
            facts: ["31,736 sq. ft", "Price on application"],
          },
          {
            name: "The Watermark | Spring Court",
            location: "KAREN",
            descriptor: "Office block within the Watermark development, fully let to a blue-chip tenant.",
            image: images.office,
            facts: ["4,100 sq. ft", "Price on application"],
          },
          {
            name: "The Watermark Cafeteria",
            location: "KAREN",
            descriptor: "Cafeteria space within the Watermark development.",
            image: images.interior,
            facts: ["5,325 sq. ft", "Price on application"],
          },
          {
            name: "The Watermark | Riverina Court",
            location: "KAREN",
            descriptor: "Commercial office property within the Watermark development.",
            image: images.office,
            facts: ["4,550 sq. ft", "Price on application"],
          },
          {
            name: "The Watermark | Annex A",
            location: "KAREN",
            descriptor: "Commercial office space within the Watermark development.",
            image: images.office,
            facts: ["4,550 sq. ft", "Price on application"],
          },
          {
            name: "UN Avenue",
            location: "GIGIRI",
            descriptor: "Strategically located office block with 59 parking bays and a backup generator.",
            image: images.office,
            facts: ["From 2,650 sq. ft", "Price on application"],
          },
        ],
      },
    ],
  },

  buyland: {
    eyebrow: "PROPERTY PORTFOLIO",
    title: "BUY LAND",
    description:
      "Explore land opportunities across Kenya, from coastal plots to agricultural and residential development parcels.",
    image: images.land,
    sections: [
      {
        title: "LAND FOR SALE",
        items: [
          {
            name: "Vipingo | 16 Acre Beach Plot",
            location: "NORTH COAST · VIPINGO",
            descriptor: "Pristine coastal plot approximately 30km north of Mombasa, with a 480-metre shoreline frontage.",
            image: images.coast,
            facts: ["16 acres", "Price on application"],
          },
          {
            name: "Old Lamu Harbour | 2 Acre Beach Plot",
            location: "OLD LAMU HARBOUR",
            descriptor: "Beachfront property in Lamu Town, with views of the harbour, Manda Island and the channel.",
            image: images.coast,
            facts: ["2 acres", "Price on application"],
          },
          {
            name: "Kiwaiyu | Mkokoni",
            location: "LAMU",
            descriptor: "Coastal plots among mainland dunes in an unspoiled part of the coast.",
            image: images.coast,
            facts: ["7 acres", "Price on application"],
          },
          {
            name: "Kiserian | Pipeline Road · MC/1970",
            location: "ESAAYA",
            descriptor: "Serviced farmland in a gated setting, approximately 24km from Kiserian town.",
            image: images.land,
            facts: ["2 acres", "KSh 5,500,000"],
          },
          {
            name: "Kiserian | Pipeline Road · 1585/A",
            location: "KISERIAN",
            descriptor: "Large parcel with 400 metres of frontage on the main tarmac road and views of Ngong Hills and Nairobi.",
            image: images.land,
            facts: ["40 acres", "KSh 480,000,000"],
          },
          {
            name: "Isinya | Isinya River",
            location: "ISINYA",
            descriptor: "Farm plot with frontage to Isinya River and services available nearby.",
            image: images.land,
            facts: ["42 acres", "KSh 126,000,000"],
          },
          {
            name: "New Kitisuru",
            location: "KITISURU",
            descriptor: "Prepared residential plot with an existing foundation, ready to build on.",
            image: images.land,
            facts: ["0.5 acre", "KSh 45,000,000"],
          },
          {
            name: "Off Langata Road",
            location: "RUNDA",
            descriptor: "Level red-soil plot with good access and residential-use approval.",
            image: images.land,
            facts: ["1.24 acres", "KSh 60,000,000"],
          },
        ],
      },
    ],
  },

  rentresidential: {
    eyebrow: "PROPERTY PORTFOLIO",
    title: "RESIDENTIAL",
    description:
      "Peruse a curated selection of residential properties to let, including furnished and unfurnished homes in sought-after Nairobi neighbourhoods.",
    image: images.apartment,
    sections: [
      {
        title: "RESIDENTIAL TO LET",
        items: [
          {
            name: "Enaki | 1, 2, 3 & 4 Bedroom Apartments",
            location: "NYARI · GIGIRI",
            descriptor: "Resort-style living with hospitality, amenities and furnished or unfurnished residences.",
            image: images.apartment,
            facts: ["1, 2, 3 & 4 bedrooms", "From KSh 100,000", "Furnished & unfurnished"],
            status: "NOW LETTING",
          },
          {
            name: "Riverside Drive | 1, 2 & 3 Bedroom Apartments",
            location: "RIVERSIDE DRIVE",
            descriptor: "A mixed-use development bringing together shopping, working, living and leisure.",
            image: images.interior,
            facts: ["1, 2 & 3 bedrooms", "From KSh 110,000", "Furnished & unfurnished"],
            status: "NOW LETTING",
          },
          {
            name: "Matundu Lane | 2 & 3 Bedroom Apartments",
            location: "BROOKSIDE",
            descriptor: "Residences on a tranquil, tree-lined street off Brookside Grove, with a resident's lounge, heated pool and gym.",
            image: images.apartment,
            facts: ["2 & 3 bedrooms", "From KSh 160,000", "Furnished"],
            status: "WAITLISTING",
          },
          {
            name: "Lantana Road | Studio & 2 Bedroom Apartments",
            location: "WESTLANDS",
            descriptor: "Studio and two-bedroom apartments in a secluded setting off Lantana Road.",
            image: images.interior,
            facts: ["Studio & 2 bedrooms", "From KSh 80,000", "Furnished & unfurnished"],
            status: "WAITLISTING",
          },
          {
            name: "Muthangari Drive | 2 & 3 Bedroom Apartments",
            location: "WESTLANDS",
            descriptor: "Architectural residences with outdoor spaces, accessed through Muthangari Drive.",
            image: images.apartment,
            facts: ["2 & 3 bedrooms", "From KSh 110,000", "Unfurnished"],
            status: "NOW LETTING",
          },
        ],
      },
    ],
  },

  rentcommercial: {
    eyebrow: "PROPERTY PORTFOLIO",
    title: "COMMERCIAL",
    description:
      "Find commercial spaces for rent in established business locations, with a range of office and commercial premises.",
    image: images.office,
    sections: [
      {
        title: "COMMERCIAL TO LET",
        items: [
          {
            name: "Riverina Court",
            location: "KAREN · THE WATERMARK",
            descriptor: "Commercial space within the signature Watermark development.",
            image: images.office,
            facts: ["1,011–6,263 sq. ft", "From KSh 130 per sq. ft per month"],
          },
          {
            name: "UN Avenue",
            location: "GIGIRI",
            descriptor: "Exclusive office development with private facilities and backup generator.",
            image: images.office,
            facts: ["From 2,650 sq. ft", "KSh 230 per sq. ft per month"],
          },
          {
            name: "Muthangari Drive",
            location: "LAVINGTON",
            descriptor: "Commercial premises just off Waiyaki Way.",
            image: images.interior,
            facts: ["Price: KSh 800,000", "Enquire for size details"],
          },
        ],
      },
    ],
  },
};
