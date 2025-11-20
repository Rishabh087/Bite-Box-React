

const generateMenuStructure = (id, restaurantInfo) => {
  const { name, cuisines, costForTwo } = restaurantInfo.info;
  const itemCuisine = cuisines[0];

  return {
    data: {
      cards: [
        { card: { card: { title: "Top Header Info" } } },
        { card: { card: { title: "Offer Card" } } },
        {
          card: {
            card: {
              info: {
                id: `R${id}`,
                name: name,
                cuisines: cuisines,
                costForTwoMessage: costForTwo,
              }
            }
          }
        },

        { card: { card: { title: "Placeholder" } } },
        {
          card: {
            card: {
              title: `Recommended ${itemCuisine} Dishes`,
              "@type": "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
              itemCards: [
                { card: { info: { id: `M${id}-1`, name: `${itemCuisine} Special Platter`, price: 49900, description: `The best of ${itemCuisine} cuisine.`, isVeg: true, } } },
                { card: { info: { id: `M${id}-2`, name: `Chef's ${itemCuisine} Signature`, price: 65000, description: `Must-try ${itemCuisine} dish.`, isVeg: false, } } }
              ]
            }
          }
        },
        {
          card: {
            card: {
              title: "Desserts & Shakes",
              "@type": "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory",
              itemCards: [
                { card: { info: { id: `M${id}-3`, name: "Chocolate Lava Cake", price: 19900, description: "Warm chocolate lava goodness.", isVeg: true } } }
              ]
            }
          }
        },
      ]
    }
  };
};

const ALL_CUISINES = [
  "Indian", "North Indian", "South Indian", "Chinese", "Thai", "Japanese", "Mexican",
  "Italian", "Continental", "American", "Seafood", "Keto", "Desserts", "Beverages",
  "Fast Food", "Pizzas", "Burgers", "Salads", "Healthy Food", "Mughlai", "Biryani",
  "Tandoor", "Lebanese", "Mediterranean", "Vietnamese"
];
const generateCuisines = (id) => {
  const startIndex = (id - 100) % (ALL_CUISINES.length - 15);
  return ALL_CUISINES.slice(startIndex, startIndex + 15);
};
const generateRestaurantInfo = (id) => {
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
  const costForTwo = `₹${(300 + (id % 20) * 50)} for two`;

  return {
    info: {
      id: `R${id}`, name: name, avgRating: parseFloat(avgRating), cuisines: generateCuisines(id),
      costForTwoMessage: costForTwo, locality: `Locality ${id % 10 + 1}`,
    }
  };
};

const menuObject = {};
for (let i = 101; i <= 150; i++) {
  const restaurantInfo = generateRestaurantInfo(i);
  menuObject[`R${i}`] = generateMenuStructure(i, restaurantInfo);
}

export default menuObject;