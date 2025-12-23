// Activities data for destinations

export const activitiesData = {
  1: [ // Maldives activities
    {
      id: 101,
      tourId: 1,
      name: "Scuba Diving Adventure",
      description: "Explore the vibrant underwater world of the Maldives with professional guides",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
      duration: "3-4 hours",
      price: "120",
      originalPrice: "150",
      discount: "20",
      rating: 4.8,
      reviews: 156,
      category: "Water Sports",
      highlights: [
        "Professional PADI certified instructors",
        "All equipment included",
        "Explore coral reefs",
        "Underwater photography",
        "Small group sizes"
      ],
      included: ["Equipment rental", "Instructor", "Boat transfer", "Refreshments"],
      excluded: ["Hotel pickup", "Lunch", "Photos/Videos", "Certification course"]
    },
    {
      id: 102,
      tourId: 1,
      name: "Sunset Dolphin Cruise",
      description: "Watch dolphins play in their natural habitat while enjoying a beautiful sunset",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
      duration: "2 hours",
      price: "85",
      originalPrice: "110",
      discount: "23",
      rating: 4.9,
      reviews: 203,
      category: "Cruise",
      highlights: [
        "Dolphin spotting guarantee",
        "Sunset viewing",
        "Complimentary drinks",
        "Photo opportunities",
        "Experienced crew"
      ],
      included: ["Boat cruise", "Drinks & snacks", "Life jackets", "Guide"],
      excluded: ["Hotel transfer", "Dinner", "Camera rental"]
    },
    {
      id: 103,
      tourId: 1,
      name: "Private Island Picnic",
      description: "Exclusive access to a private sandbank with gourmet picnic setup",
      image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
      duration: "4 hours",
      price: "200",
      originalPrice: "250",
      discount: "20",
      rating: 5.0,
      reviews: 89,
      category: "Leisure",
      highlights: [
        "Private sandbank access",
        "Luxury picnic setup",
        "Swimming & snorkeling",
        "Personal butler service",
        "Champagne included"
      ],
      included: ["Private boat", "Gourmet meal", "Drinks", "Snorkeling gear", "Butler"],
      excluded: ["Hotel pickup", "Extra beverages", "Photography service"]
    },
    {
      id: 104,
      tourId: 1,
      name: "Underwater Restaurant Dining",
      description: "Dine 5 meters below sea level surrounded by marine life",
      image: "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=800&q=80",
      duration: "2.5 hours",
      price: "350",
      originalPrice: "450",
      discount: "22",
      rating: 4.9,
      reviews: 167,
      category: "Dining",
      highlights: [
        "Unique underwater setting",
        "Multi-course tasting menu",
        "Wine pairing available",
        "360° ocean views",
        "Michelin-level cuisine"
      ],
      included: ["Tasting menu", "Welcome drink", "Table reservation", "Service"],
      excluded: ["Wine pairing", "Transfer", "Photos", "Extra courses"]
    }
  ],
  2: [ // Swiss Alps activities
    {
      id: 201,
      tourId: 2,
      name: "Paragliding over Interlaken",
      description: "Soar above the Swiss Alps with breathtaking aerial views",
      image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80",
      duration: "3 hours",
      price: "180",
      rating: 4.9,
      reviews: 312,
      category: "Adventure",
      highlights: [
        "Tandem flight with instructor",
        "Stunning mountain views",
        "GoPro video included",
        "All safety equipment",
        "Free hotel pickup"
      ],
      included: ["Tandem flight", "Instructor", "Equipment", "Video", "Transfer"],
      excluded: ["Photos USB", "Extra flights", "Insurance"]
    },
    {
      id: 202,
      tourId: 2,
      name: "Swiss Chocolate Making Class",
      description: "Learn to make authentic Swiss chocolate from master chocolatiers",
      image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=800&q=80",
      duration: "2.5 hours",
      price: "95",
      rating: 4.7,
      reviews: 145,
      category: "Cultural",
      highlights: [
        "Hands-on chocolate making",
        "Professional chocolatier",
        "Take home your creations",
        "Tasting session",
        "Recipe booklet"
      ],
      included: ["Class", "Materials", "Apron", "Samples", "Recipe book"],
      excluded: ["Hotel transfer", "Extra chocolates", "Shipping"]
    },
    {
      id: 203,
      tourId: 2,
      name: "Glacier Hiking Experience",
      description: "Trek across pristine glaciers with expert mountain guides",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      duration: "5 hours",
      price: "150",
      rating: 4.8,
      reviews: 198,
      category: "Adventure",
      highlights: [
        "Professional guide",
        "Ice cave exploration",
        "All equipment provided",
        "Small group",
        "Photo stops"
      ],
      included: ["Guide", "Equipment", "Crampons", "Ice axe", "Safety gear"],
      excluded: ["Lunch", "Personal gear", "Photos", "Insurance"]
    }
  ],
  3: [ // Bali activities
    {
      id: 301,
      tourId: 3,
      name: "Ubud ATV Quad Bike Adventure",
      description: "Ride through rice paddies, jungle, and traditional villages",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      duration: "2.5 hours",
      price: "75",
      rating: 4.6,
      reviews: 267,
      category: "Adventure",
      highlights: [
        "Single or tandem ATVs",
        "Scenic jungle trails",
        "Rice field routes",
        "Shower & towels",
        "Lunch included"
      ],
      included: ["ATV rental", "Guide", "Safety equipment", "Lunch", "Insurance"],
      excluded: ["Hotel transfer", "Photos", "Extra activities", "Tips"]
    },
    {
      id: 302,
      tourId: 3,
      name: "Traditional Balinese Cooking Class",
      description: "Learn authentic Balinese recipes in a traditional setting",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80",
      duration: "4 hours",
      price: "60",
      rating: 4.8,
      reviews: 189,
      category: "Cultural",
      highlights: [
        "Market tour included",
        "5 traditional dishes",
        "Professional chef",
        "Recipe booklet",
        "Eat what you make"
      ],
      included: ["Market visit", "Ingredients", "Chef instruction", "Meal", "Recipes"],
      excluded: ["Hotel pickup", "Extra ingredients", "Beverages"]
    },
    {
      id: 303,
      tourId: 3,
      name: "White Water Rafting",
      description: "Navigate the rapids of Ayung River through jungle scenery",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      duration: "3 hours",
      price: "55",
      rating: 4.7,
      reviews: 334,
      category: "Adventure",
      highlights: [
        "Class II-III rapids",
        "Experienced guides",
        "All equipment",
        "Lunch & shower",
        "Insurance covered"
      ],
      included: ["Rafting equipment", "Guide", "Lunch", "Shower", "Insurance"],
      excluded: ["Hotel transfer", "Photos", "Towels", "Tips"]
    },
    {
      id: 304,
      tourId: 3,
      name: "Bali Swing & Instagram Tour",
      description: "Experience famous Bali swings with stunning jungle backdrops",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      duration: "6 hours",
      price: "70",
      rating: 4.9,
      reviews: 412,
      category: "Leisure",
      highlights: [
        "Multiple swing spots",
        "Rice terrace views",
        "Professional photographer",
        "Lunch included",
        "Hotel pickup"
      ],
      included: ["All swings", "Photographer", "Photos", "Lunch", "Transfer"],
      excluded: ["Extra prints", "Video", "Tips"]
    }
  ],
  4: [ // Dubai activities
    {
      id: 401,
      tourId: 4,
      name: "Desert Safari with BBQ Dinner",
      description: "Thrilling dune bashing, camel rides, and traditional entertainment",
      image: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=800&q=80",
      duration: "6 hours",
      price: "90",
      rating: 4.7,
      reviews: 523,
      category: "Adventure",
      highlights: [
        "4x4 dune bashing",
        "Camel riding",
        "BBQ buffet dinner",
        "Belly dance show",
        "Henna painting"
      ],
      included: ["4x4 transport", "BBQ dinner", "Shows", "Activities", "Pickup/drop"],
      excluded: ["Quad biking", "Alcoholic drinks", "VIP seating", "Photos"]
    },
    {
      id: 402,
      tourId: 4,
      name: "Burj Khalifa At The Top Sky",
      description: "Visit the world's tallest building observation deck",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
      duration: "2 hours",
      price: "110",
      rating: 4.8,
      reviews: 678,
      category: "Sightseeing",
      highlights: [
        "148th floor access",
        "360° city views",
        "Refreshments included",
        "Fast track entry",
        "Multimedia exhibits"
      ],
      included: ["Skip-the-line ticket", "Levels 124, 125, 148", "Refreshments", "Guide"],
      excluded: ["Hotel transfer", "Photos", "Extra levels"]
    },
    {
      id: 403,
      tourId: 4,
      name: "Luxury Yacht Marina Cruise",
      description: "Sail along Dubai Marina on a private luxury yacht",
      image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=800&q=80",
      duration: "2 hours",
      price: "250",
      rating: 4.9,
      reviews: 156,
      category: "Cruise",
      highlights: [
        "Private yacht charter",
        "Dubai Marina views",
        "Complimentary drinks",
        "Swimming opportunity",
        "Professional crew"
      ],
      included: ["Yacht rental", "Crew", "Soft drinks", "Snacks", "Music"],
      excluded: ["Alcoholic drinks", "Meals", "Watersports", "Photographer"]
    }
  ],
  5: [ // Santorini activities
    {
      id: 501,
      tourId: 5,
      name: "Santorini Volcano & Hot Springs Tour",
      description: "Explore the volcanic islands and swim in therapeutic hot springs",
      image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80",
      duration: "5 hours",
      price: "95",
      rating: 4.6,
      reviews: 234,
      category: "Adventure",
      highlights: [
        "Volcanic crater hike",
        "Hot springs swim",
        "Thirassia island visit",
        "BBQ lunch",
        "Sunset viewing"
      ],
      included: ["Boat cruise", "Lunch", "Guide", "Entrance fees", "Swimming"],
      excluded: ["Hotel transfer", "Drinks", "Towels"]
    },
    {
      id: 502,
      tourId: 5,
      name: "Wine Tasting Vineyard Tour",
      description: "Visit traditional wineries and taste award-winning Santorini wines",
      image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80",
      duration: "4 hours",
      price: "80",
      rating: 4.8,
      reviews: 178,
      category: "Cultural",
      highlights: [
        "3 premium wineries",
        "12 wine tastings",
        "Local cheese pairing",
        "Vineyard tours",
        "Sommelier guide"
      ],
      included: ["Winery visits", "Wine tastings", "Cheese", "Guide", "Transport"],
      excluded: ["Hotel pickup", "Lunch", "Wine purchase"]
    }
  ],
  6: [ // Iceland activities
    {
      id: 601,
      tourId: 6,
      name: "Ice Cave Exploration",
      description: "Venture into mesmerizing natural ice caves",
      image: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?w=800&q=80",
      duration: "4 hours",
      price: "160",
      rating: 4.9,
      reviews: 201,
      category: "Adventure",
      highlights: [
        "Natural ice caves",
        "Expert guide",
        "All equipment",
        "Small groups",
        "Photo opportunities"
      ],
      included: ["Super jeep transport", "Guide", "Equipment", "Helmet", "Crampons"],
      excluded: ["Warm clothing", "Photos", "Lunch"]
    }
  ],
  7: [ // Tokyo activities
    {
      id: 701,
      tourId: 7,
      name: "Tokyo Food Walking Tour",
      description: "Explore Tokyo's best street food and hidden eateries",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
      duration: "3.5 hours",
      price: "85",
      rating: 4.8,
      reviews: 289,
      category: "Cultural",
      highlights: [
        "8+ food tastings",
        "Local guide",
        "Hidden gems",
        "Cultural insights",
        "Small group"
      ],
      included: ["Food samples", "Guide", "Drinks", "Walking tour"],
      excluded: ["Hotel pickup", "Extra food", "Shopping"]
    },
    {
      id: 702,
      tourId: 7,
      name: "Sumo Wrestling Experience",
      description: "Watch sumo training and learn about this ancient sport",
      image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80",
      duration: "3 hours",
      price: "120",
      rating: 4.7,
      reviews: 167,
      category: "Cultural",
      highlights: [
        "Morning practice viewing",
        "Sumo stable visit",
        "Chanko-nabe lunch",
        "Expert commentary",
        "Photo opportunities"
      ],
      included: ["Stable visit", "Lunch", "Guide", "Translation"],
      excluded: ["Hotel transfer", "Tips", "Extra food"]
    }
  ],
  8: [ // Patagonia activities
    {
      id: 801,
      tourId: 8,
      name: "Glacier Kayaking Adventure",
      description: "Paddle among icebergs in glacial waters",
      image: "https://images.unsplash.com/photo-1544550581-5f7d2c9e2242?w=800&q=80",
      duration: "4 hours",
      price: "140",
      rating: 4.8,
      reviews: 123,
      category: "Adventure",
      highlights: [
        "Glacier lake kayaking",
        "Iceberg encounters",
        "Wildlife viewing",
        "Professional guide",
        "All equipment"
      ],
      included: ["Kayak & gear", "Dry suit", "Guide", "Snacks", "Transfer"],
      excluded: ["Lunch", "Personal clothing", "Photos"]
    }
  ]
};

// Get activities for a specific tour
export const getActivitiesByTourId = (tourId) => {
  return activitiesData[tourId] || [];
};

// Get all activities
export const getAllActivities = () => {
  return Object.values(activitiesData).flat();
};

// Get single activity by ID
export const getActivityById = (activityId) => {
  const allActivities = getAllActivities();
  return allActivities.find(activity => activity.id === activityId);
};
