
const ALL_CUISINES = [
  "Indian", "North Indian", "South Indian", "Chinese", "Thai", "Japanese", "Mexican",
  "Italian", "Continental", "American", "Seafood", "Keto", "Desserts", "Beverages", "Healthy Food", "Mughlai", "Biryani",
  "Tandoor", "Lebanese", "Mediterranean",
];

const generateCuisines = (id) => {
  const startIndex = (id - 100) % (ALL_CUISINES.length - 15);
  return ALL_CUISINES.slice(startIndex, startIndex + 3);
};

const generateRestaurant = (id) => {
  const nameMap = [
    "Spice Fusion Kitchen", "The Global Grub", "Enzo's Pasta Palace", "Wok Master Asian",
    "Taco Town Grill", "Royal Tandoori House", "Green Leaf Cafe", "Burger Empire",
    "The Seafood Shack", "Keto Cravers Club", "Dessert Dreams Bakery", "Beverage Bar Express",
    "Gourmet Pizza Joint", "Mughlai Mahal", "Biryani Bliss Point", "Continental Cuisine Co.",
    "American Diner Deluxe", "Lebanese Lamp", "Mediterranean Magic", "Vietnamese Pho Spot"
  ];
  const baseNameIndex = id % nameMap.length;
  const name = nameMap[baseNameIndex] + (Math.floor(id / nameMap.length) > 0 ? ` (${id})` : '');
  const avgRating = (4.0 + (id % 10) / 10).toFixed(1);
  const deliveryTime = 20 + (id % 30);

  const imageIndex = (id - 101) % 15;

  return {
    info: {
      id: `R${id}`,
      name: name,
      cloudinaryImageId: `res-img-${id}`,
      mockImageIndex: imageIndex,
      avgRating: parseFloat(avgRating),
      cuisines: generateCuisines(id),
      costForTwo: `₹${(300 + (id % 20) * 50)} for two`,
      locality: `Locality ${id % 10 + 1}`,
      totalRatingsString: `${(10 + id % 20)}K+ ratings`,
      deliveryTime: deliveryTime,
    }
  };
};

const restaurantArray = [];
for (let i = 101; i <= 150; i++) {
  restaurantArray.push(generateRestaurant(i));
}

export const MOCK_RESTAURANT_LIST = {
  data: {
    cards: [
      {
        card: {
          card: {
            gridElements: {
              infoWithStyle: {
                restaurants: restaurantArray,
              }
            }
          }
        }
      }
    ]
  }
};