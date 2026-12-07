export type FoodMenuItem = {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  description: string;
  imageUrl: string;
  tag?: string;
  prepTime?: string;
  calories?: number;
  spicyLevel?: number;
  isVegetarian?: boolean;
  isNew?: boolean;
  isPromotion?: boolean;
};

export const FOOD_ITEMS: FoodMenuItem[] = [
  // Pizza (categoryId: "pizza")
  {
    id: "p1",
    name: "Truffle Burrata Margherita",
    category: "Pizza",
    categoryId: "pizza",
    price: 18.5,
    originalPrice: 22.0,
    rating: 4.9,
    reviews: 142,
    description:
      "San Marzano tomato coulis, creamy burrata pugliese, fragrant basil, and white truffle oil.",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    tag: "Popular",
    prepTime: "15-20 min",
    calories: 780,
    isVegetarian: true,
  },
  {
    id: "p2",
    name: "Pepperoni Diavola Crisp",
    category: "Pizza",
    categoryId: "pizza",
    price: 17.0,
    rating: 4.8,
    reviews: 98,
    description:
      "Spicy Calabrese artisan pepperoni, hot honey drizzle, fior di latte, and fresh oregano.",
    imageUrl:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    tag: "Chef's Pick",
    prepTime: "15 min",
    calories: 850,
  },
  {
    id: "p3",
    name: "Quattro Formaggi Riserva",
    category: "Pizza",
    categoryId: "pizza",
    price: 19.0,
    originalPrice: 21.5,
    rating: 4.7,
    reviews: 76,
    description:
      "Gorgonzola dolce, aged pecorino, smoked provolone, mozzarella, and toasted walnuts.",
    imageUrl:
      "https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=800&q=80",
    prepTime: "18 min",
    calories: 820,
    isVegetarian: true,
  },
  {
    id: "p4",
    name: "Smoky BBQ Wood-Fired Chicken",
    category: "Pizza",
    categoryId: "pizza",
    price: 18.0,
    rating: 4.8,
    reviews: 110,
    description:
      "Charred chicken breast, sweet chipotle BBQ glaze, red onions, cilantro, and smoked gouda.",
    imageUrl:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    tag: "Trending",
    prepTime: "20 min",
    calories: 890,
  },

  // Burgers (categoryId: "burgers")
  {
    id: "b1",
    name: "Double Wagyu Smash Burger",
    category: "Burgers",
    categoryId: "burgers",
    price: 16.5,
    originalPrice: 19.0,
    rating: 4.9,
    reviews: 165,
    description:
      "Dual prime Wagyu patties smashed crispy, aged Wisconsin cheddar, caramelized shallots, on brioche.",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    tag: "Best Seller",
    prepTime: "12 min",
    calories: 920,
  },
  {
    id: "b2",
    name: "Crispy Buttermilk Hot Chicken",
    category: "Burgers",
    categoryId: "burgers",
    price: 14.5,
    rating: 4.8,
    reviews: 120,
    description:
      "24-hr brined tender chicken breast, Nashville spice, creamy slaw, and house pickles.",
    imageUrl:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    tag: "Spicy",
    prepTime: "15 min",
    calories: 790,
  },
  {
    id: "b3",
    name: "Smoked Bacon & Cheddar Deluxe",
    category: "Burgers",
    categoryId: "burgers",
    price: 15.5,
    rating: 4.7,
    reviews: 84,
    description:
      "Applewood smoked thick-cut bacon, melted sharp cheddar, garlic aioli, and butterhead lettuce.",
    imageUrl:
      "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
    prepTime: "12 min",
    calories: 860,
  },
  {
    id: "b4",
    name: "Truffle Portobello Veggie Burger",
    category: "Burgers",
    categoryId: "burgers",
    price: 14.0,
    rating: 4.6,
    reviews: 62,
    description:
      "Balsamic grilled giant portobello cap, truffle mayo, baby arugula, and goat cheese spread.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuIfU2gZnlYpfHO4Jr8SUXFzwjt7VNUhEOlEzqKmjlKQ&s=10",
    prepTime: "14 min",
    calories: 640,
    isVegetarian: true,
  },

  // Sushi (categoryId: "sushi")
  {
    id: "s1",
    name: "Flame-Torched Salmon Aburi Roll",
    category: "Sushi",
    categoryId: "sushi",
    price: 16.0,
    rating: 4.9,
    reviews: 130,
    description:
      "Seared Atlantic salmon, ripe avocado, unagi glaze, spicy kewpie, and crispy tobiko.",
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    tag: "Signature",
    prepTime: "10 min",
    calories: 450,
  },
  {
    id: "s2",
    name: "Grand Sashimi Moriawase",
    category: "Sushi",
    categoryId: "sushi",
    price: 26.0,
    originalPrice: 30.0,
    rating: 4.9,
    reviews: 88,
    description:
      "Chef selection of prime Bluefin tuna, King salmon, yellowtail hamachi, and Hokkaido scallop.",
    imageUrl:
      "https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=800&q=80",
    tag: "Premium",
    prepTime: "15 min",
    calories: 380,
  },
  {
    id: "s3",
    name: "Dragon Eel & Avocado Crunch",
    category: "Sushi",
    categoryId: "sushi",
    price: 17.5,
    rating: 4.8,
    reviews: 74,
    description:
      "Crispy tempura prawn topped with glazed BBQ unagi eel, creamy avocado slices, and toasted sesame.",
    imageUrl:
      "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=800&q=80",
    prepTime: "12 min",
    calories: 520,
  },

  // Soups (categoryId: "soups")
  {
    id: "sp1",
    name: "Tonkotsu Chashu Ramen",
    category: "Soups",
    categoryId: "soups",
    price: 15.0,
    rating: 4.9,
    reviews: 195,
    description:
      "20-hour rich pork bone broth, tender slow-cooked pork belly chashu, ajitsuke tamago egg, and nori.",
    imageUrl:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    tag: "Popular",
    prepTime: "10 min",
    calories: 680,
  },
  {
    id: "sp2",
    name: "Velvety Tomato Basil Bisque",
    category: "Soups",
    categoryId: "soups",
    price: 9.5,
    rating: 4.7,
    reviews: 64,
    description:
      "Slow-simmered vine tomatoes, roasted garlic, sweet cream, sourdough garlic croutons.",
    imageUrl:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    prepTime: "8 min",
    calories: 340,
    isVegetarian: true,
  },
  {
    id: "sp3",
    name: "Coconut Lemongrass Tom Yum",
    category: "Soups",
    categoryId: "soups",
    price: 13.5,
    rating: 4.8,
    reviews: 82,
    description:
      "Jumbo prawns, galangal, kaffir lime leaves, straw mushrooms in an aromatic coconut broth.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP1WJZMirBAhkLn3BRC-cudzg2il5rSV3wlFm8pzODsA&s=10",
    tag: "Chef's Pick",
    prepTime: "12 min",
    calories: 420,
  },
  {
    id: "sp4",
    name: "Kuy Teav Soup",
    category: "Soups",
    categoryId: "soups",
    price: 5.0,
    rating: 4.8,
    reviews: 82,
    description:
      "Cambodian noodles soup with pork, prawn, vegetables and herbs.",
    imageUrl:
      "https://www.internationalcuisine.com/wp-content/uploads/2014/11/Cambodia-soup-1024x685.jpg",
    prepTime: "12 min",
    calories: 420,
  },
  {
    id: "sp5",
    name: "Nom Banh Chok Phnom Penh",
    category: "Soups",
    categoryId: "soups",
    price: 4.5,
    rating: 4.8,
    reviews: 82,
    description:
      "Fresh rice noodles topped with a light, savory fish-based green curry-like broth and a variety of fresh vegetables.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdVifZo7DcXAAIwqVdgL3-1tsykvqUsBnInsu5QSIyIw&s=10",
    prepTime: "12 min",
    calories: 420,
  },
  // Salads (categoryId: "salads")
  {
    id: "sl1",
    name: "Mediterranean Greek Quinoa Bowl",
    category: "Salads",
    categoryId: "salads",
    price: 12.5,
    rating: 4.8,
    reviews: 89,
    description:
      "Organic tri-color quinoa, Kalamata olives, cucumbers, cherry tomatoes, creamy feta, and lemon oregano vinaigrette.",
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    prepTime: "8 min",
    calories: 410,
    isVegetarian: true,
  },
  {
    id: "sl2",
    name: "Grilled Salmon Caesar Harvest",
    category: "Salads",
    categoryId: "salads",
    price: 16.5,
    rating: 4.9,
    reviews: 114,
    description:
      "Crisp romaine hearts, herb-crusted grilled salmon, shaved 24-month parmesan, and house Caesar dressing.",
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    tag: "Healthy",
    prepTime: "10 min",
    calories: 520,
  },
  {
    id: "sl3",
    name: "Caprese Salad",
    category: "Salads",
    categoryId: "salads",
    price: 16.5,
    rating: 4.9,
    reviews: 114,
    description:
      "Fresh mozzarella, ripe tomatoes, and basil with balsamic glaze.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN92adBUfPff-f4xIQLaMQ17Z0mPttoArcxPYpHE8RnA&s=10",
    tag: "Healthy",
    prepTime: "10 min",
    calories: 520,
    isVegetarian: true,
  },
  {
    id: "sl4",
    name: "Spinach and Strawberry Salad",
    category: "Salads",
    categoryId: "salads",
    price: 16.5,
    rating: 4.9,
    reviews: 114,
    description:
      "Spinach, fresh strawberries, feta cheese, and balsamic vinaigrette.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLtb37g_btRHlusaiH14a17rmg65Hz8MoC78kBwZUrEA&s=10",
    tag: "Healthy",
    prepTime: "10 min",
    calories: 520,
    isVegetarian: true,
  },

  // Vegan (categoryId: "vegan")
  {
    id: "v1",
    name: "Rainbow Tofu Poke Bowl",
    category: "Vegan",
    categoryId: "vegan",
    price: 13.5,
    rating: 4.8,
    reviews: 73,
    description:
      "Organic sesame-crusted tofu, edamame, sliced avocado, pickled ginger, sea salad, and tamari drizzle.",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    tag: "Vegan",
    prepTime: "8 min",
    calories: 460,
    isVegetarian: true,
  },
  {
    id: "v2",
    name: "Green Goddess Harvest Bowl",
    category: "Vegan",
    categoryId: "vegan",
    price: 12.0,
    rating: 4.7,
    reviews: 55,
    description:
      "Kale, roasted sweet potatoes, spiced chickpeas, creamy tahini green goddess dressing, pumpkin seeds.",
    imageUrl:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    prepTime: "10 min",
    calories: 390,
    isVegetarian: true,
  },
  {
    id: "v3",
    name: "Rice Paper Rolls",
    category: "Vegan",
    categoryId: "vegan",
    price: 12.0,
    rating: 4.7,
    reviews: 55,
    description:
      "Rice paper rolls filled with fresh vegetables, herbs, and vermicelli noodles.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiLluXJWCmoraze7V_hEdQ2lPloyuNJ9hJm3QONZHhuQ&s=10",
    prepTime: "10 min",
    calories: 390,
    isVegetarian: true,
  },
  {
    id: "v4",
    name: "Spicy Peanut Noodles",
    category: "Vegan",
    categoryId: "vegan",
    price: 12.0,
    rating: 4.7,
    reviews: 55,
    description:
      "Warm noodles tossed in a rich peanut sauce with shredded carrots, bell peppers, and green onions.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhW1LedcZJT6ylvp33swmLerYMefvvFTu5N7i7aDjbIQ&s=10",
    prepTime: "10 min",
    calories: 390,
    isVegetarian: true,
  },
  {
    id: "v5",
    name: "Sweet Potato Fries",
    category: "Vegan",
    categoryId: "vegan",
    price: 12.0,
    rating: 4.7,
    reviews: 55,
    description:
      "Crispy sweet potato fries seasoned with sea salt and served with a side of vegan aioli.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQShueKMDZRbOQcpkOrHJi1H2qdAh3JtNJ3iJBc51PIkw&s=10",
    prepTime: "10 min",
    calories: 390,
    isVegetarian: true,
  },

  // Drinks (categoryId: "drinks")
  {
    id: "d1",
    name: "Ceremonial Iced Matcha Latte",
    category: "Drinks",
    categoryId: "drinks",
    price: 5.5,
    rating: 4.9,
    reviews: 145,
    description:
      "Single-origin Uji matcha whisked fresh over oat milk and light organic agave nectar.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpIbOoZTyeLBITAN-pBJ3Dqp0Z2WF_sv56XOo9GywAnw&s=10",
    tag: "Trending",
    prepTime: "3 min",
    calories: 140,
    isVegetarian: true,
  },
  {
    id: "d2",
    name: "Fresh Strawberry Mint Mojito Mocktail",
    category: "Drinks",
    categoryId: "drinks",
    price: 6.0,
    rating: 4.8,
    reviews: 87,
    description:
      "Muddled wild strawberries, crushed spearmint, fresh lime juice, and sparkling soda.",
    imageUrl:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    prepTime: "3 min",
    calories: 110,
    isVegetarian: true,
  },
  {
    id: "d3",
    name: "Cold Brew Nitro Supreme",
    category: "Drinks",
    categoryId: "drinks",
    price: 5.0,
    rating: 4.7,
    reviews: 92,
    description:
      "Slow-steeped Arabica blend infused with nitrogen for a velvety, creamy cascade.",
    imageUrl:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
    prepTime: "2 min",
    calories: 15,
    isVegetarian: true,
  },
  {
    id: "d4",
    name: "Orange Juice",
    category: "Drinks",
    categoryId: "drinks",
    price: 2.5,
    rating: 4.5,
    reviews: 52,
    description: "Fresh Orange Juice squeezed from sweet seasonal oranges.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzDkbWO3mXEDWHhMeQYD9wDrFpHhL6Z60w5afWUVoIlQ&s=10",
    prepTime: "2 min",
    calories: 15,
    isVegetarian: true,
  },
  {
    id: "d5",
    name: "Ice Latte",
    category: "Drinks",
    categoryId: "drinks",
    price: 3.5,
    rating: 4.5,
    reviews: 52,
    description: "Espresso shot poured over cold fresh milk and ice.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoukS6flmACeI7s87ROZuOkQ77Iu0BCXhVN-35AinGYA&s=10",
    prepTime: "2 min",
    calories: 15,
    isVegetarian: true,
  },
  {
    id: "d6",
    name: "Lemon Tea",
    category: "Drinks",
    categoryId: "drinks",
    price: 2.5,
    rating: 4.5,
    reviews: 52,
    description: "Aromatic black Ceylon tea brewed with fresh lemon slices and honey.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUb4dFFOROSoBH4JueAEGZBEf7AiqHhzkahV_ZX_GSMA&s=10",
    prepTime: "2 min",
    calories: 15,
    isVegetarian: true,
  },

  // Desserts (categoryId: "desserts")
  {
    id: "ds1",
    name: "Classic Tiramisu Della Casa",
    category: "Desserts",
    categoryId: "desserts",
    price: 8.5,
    rating: 4.9,
    reviews: 180,
    description:
      "Espresso-soaked Savoiardi ladyfingers, rich mascarpone zabaglione, and dark cocoa dust.",
    imageUrl:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    tag: "Chef's Special",
    prepTime: "5 min",
    calories: 420,
    isVegetarian: true,
  },
  {
    id: "ds2",
    name: "Belgian Molten Chocolate Lava Cake",
    category: "Desserts",
    categoryId: "desserts",
    price: 9.0,
    rating: 4.9,
    reviews: 154,
    description:
      "Warm Callebaut 70% dark chocolate cake with a molten center, paired with vanilla bean gelato.",
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    prepTime: "8 min",
    calories: 560,
    isVegetarian: true,
  },
  {
    id: "ds3",
    name: "San Sebastián Basque Cheesecake",
    category: "Desserts",
    categoryId: "desserts",
    price: 8.0,
    rating: 4.8,
    reviews: 96,
    description:
      "Caramelized baked crust with an ultra-creamy, custard-like center and berry compote.",
    imageUrl:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
    prepTime: "5 min",
    calories: 480,
    isVegetarian: true,
  },
  {
    id: "ds4",
    name: "Oreo Chocolate",
    category: "Desserts",
    categoryId: "desserts",
    price: 2.5,
    rating: 4.6,
    reviews: 300,
    description:
      "Oreo Dessert is a delicious dessert made with Oreo cookies, cream, and chocolate.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4lXQbCvKaFmDWNXGDkmRFO8wkrOYD05u1-p1fyNpwgnFBidCHbR1rymlB&s=10",
    prepTime: "5 min",
    calories: 480,
    isVegetarian: true,
  },
  {
    id: "ds5",
    name: "Caramel Pudding",
    category: "Desserts",
    categoryId: "desserts",
    price: 1.5,
    rating: 4.9,
    reviews: 250,
    description:
      "Smooth steamed egg custard layered with sweet aromatic amber caramel glaze.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuKM46uonWsNFQB19Nj4pt2Li4PQgeA78WHgjFqZxqIQ&s=10",
    prepTime: "5 min",
    calories: 480,
    isVegetarian: true,
  },
  {
    id: "ds6",
    name: "Tiramisu Special",
    category: "Desserts",
    categoryId: "desserts",
    price: 4.0,
    rating: 4.8,
    reviews: 96,
    description:
      "Tiramisu is a delicious dessert made with coffee, ladyfingers, and mascarpone cheese.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJoD6b3imF2bhRbve3ewHE1HYz284JtY1DDNZs0sek0w&s=10",
    prepTime: "5 min",
    calories: 480,
    isVegetarian: true,
  },

  // Trending & Specials
  {
    id: "trend-1",
    name: "Truffle Burrata Margherita",
    category: "Pizza",
    categoryId: "pizza",
    price: 18.5,
    description:
      "San Marzano tomato sauce, fresh creamy buffalo burrata, aromatic basil, and a delicate white truffle oil drizzle.",
    rating: 4.9,
    reviews: 128,
    tag: "Popular",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    prepTime: "15-20 min",
    calories: 780,
    isVegetarian: true,
  },
  {
    id: "trend-2",
    name: "Double Wagyu Smash Burger",
    category: "Burgers",
    categoryId: "burgers",
    price: 15.2,
    description:
      "Two prime Wagyu beef patties smashed crispy, melted aged cheddar, caramelized shallots, and house relish on a toasted brioche bun.",
    rating: 4.8,
    reviews: 95,
    tag: "Chef's Pick",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    prepTime: "12 min",
    calories: 920,
  },
  {
    id: "trend-3",
    name: "Flame-Torched Salmon Roll",
    category: "Sushi",
    categoryId: "sushi",
    price: 16.5,
    description:
      "Fresh Atlantic salmon lightly torched, creamy avocado, spicy unagi glaze, crispy tobiko, and spring scallions.",
    rating: 4.9,
    reviews: 84,
    tag: "Trending",
    imageUrl:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80",
    prepTime: "10 min",
    calories: 450,
  },
  {
    id: "trend-4",
    name: "Creamy Truffle Wild Mushroom Pasta",
    category: "Pizza",
    categoryId: "pizza",
    price: 14.8,
    description:
      "Handcrafted fettuccine tossed with pan-seared chanterelles, rich porcini cream, and 24-month aged Parmigiano-Reggiano.",
    rating: 4.7,
    reviews: 73,
    tag: "Best Seller",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaHGQ-2M-fY2S3n7hrBOOXEGbZ6hHYz_1P_3XOc3cENg&s=10",
    prepTime: "15 min",
    calories: 620,
    isVegetarian: true,
  },

  // Flash Sale Items
  {
    id: "fs-1",
    name: "Truffle Ribeye Steak Deluxe",
    category: "Burgers",
    categoryId: "burgers",
    price: 26.99,
    originalPrice: 42.0,
    rating: 4.9,
    reviews: 142,
    description:
      "USDA Prime 300g ribeye seared with black truffle butter, grilled asparagus, and red wine demi-glace.",
    imageUrl:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80",
    prepTime: "20 min",
    calories: 850,
    tag: "Hot Deal",
  },
  {
    id: "fs-2",
    name: "Crispy Korean Fried Chicken Platter",
    category: "Burgers",
    categoryId: "burgers",
    price: 15.5,
    originalPrice: 26.0,
    rating: 4.9,
    reviews: 189,
    description:
      "Ultra-crispy double-fried chicken coated in sweet & spicy gochujang glaze with toasted sesame and pickled radish.",
    imageUrl:
      "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80",
    prepTime: "15 min",
    calories: 780,
    tag: "Selling Fast",
  },
  {
    id: "fs-3",
    name: "Smoked Salmon & Caviar Bagel Set",
    category: "Sushi",
    categoryId: "sushi",
    price: 13.9,
    originalPrice: 22.0,
    rating: 4.8,
    reviews: 97,
    description:
      "Toasted everything bagel topped with cream cheese, wild Alaskan smoked salmon, lumpfish caviar, and capers.",
    imageUrl:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    prepTime: "10 min",
    calories: 420,
    tag: "Flash Deal",
  },
  {
    id: "fs-4",
    name: "Molten Lava Chocolate Soufflé",
    category: "Desserts",
    categoryId: "desserts",
    price: 7.99,
    originalPrice: 14.5,
    rating: 4.9,
    reviews: 215,
    description:
      "Rich 70% Valrhona dark chocolate lava center, Madagascan vanilla bean gelato, and raspberry coulis.",
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    prepTime: "12 min",
    calories: 540,
    tag: "50% OFF",
    isVegetarian: true,
  },

  // Latest Foods
  {
    id: "lf-1",
    name: "Smoked Salmon Brioche Benedict",
    category: "Salads",
    categoryId: "salads",
    price: 14.5,
    originalPrice: 17.0,
    rating: 4.9,
    reviews: 64,
    description:
      "Poached organic eggs, smoked Norwegian salmon, velvety hollandaise, and micro-herbs on golden toasted brioche.",
    imageUrl:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    tag: "New Arrival",
    prepTime: "15 min",
    calories: 480,
    isNew: true,
  },
  {
    id: "lf-2",
    name: "Artisan Wood-Fired Prosciutto & Fig",
    category: "Pizza",
    categoryId: "pizza",
    price: 18.99,
    originalPrice: 22.0,
    rating: 4.8,
    reviews: 82,
    description:
      "Crispy hand-stretched sourdough, Parma prosciutto, black mission figs, gorgonzola crumble, and balsamic reduction.",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    tag: "Chef's Choice",
    prepTime: "20 min",
    calories: 620,
  },
  {
    id: "lf-3",
    name: "Avocado & Grilled Halloumi Nourish Bowl",
    category: "Salads",
    categoryId: "salads",
    price: 13.75,
    rating: 4.9,
    reviews: 51,
    description:
      "Pan-seared Cypriot halloumi, Hass avocado slices, tri-color quinoa, roasted chickpeas, and tahini herb dressing.",
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    tag: "Organic",
    prepTime: "12 min",
    calories: 390,
    isVegetarian: true,
    isNew: true,
  },
  {
    id: "lf-4",
    name: "Black Angus Smash Cheeseburger",
    category: "Burgers",
    categoryId: "burgers",
    price: 15.2,
    originalPrice: 18.5,
    rating: 4.9,
    reviews: 110,
    description:
      "Two 100% Black Angus smashed beef patties, melted sharp cheddar, caramelized onions, and signature secret relish.",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    tag: "Fresh Today",
    prepTime: "15 min",
    calories: 710,
  },
  {
    id: "lf-5",
    name: "Pan-Seared Sea Bass with Asparagus",
    category: "Sushi",
    categoryId: "sushi",
    price: 24.0,
    originalPrice: 28.0,
    rating: 4.9,
    reviews: 43,
    description:
      "Crispy skin Mediterranean sea bass fillet, garlic butter asparagus, saffron potato puree, and lemon dill emulsion.",
    imageUrl:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
    tag: "Premium",
    prepTime: "25 min",
    calories: 450,
  },
  {
    id: "lf-6",
    name: "Handcrafted Matcha Pistachio Tart",
    category: "Desserts",
    categoryId: "desserts",
    price: 8.5,
    rating: 4.8,
    reviews: 38,
    description:
      "Kyoto ceremonial grade matcha ganache, roasted pistachio praline crunch, nestled in a flaky French sable crust.",
    imageUrl:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80",
    tag: "New Dessert",
    prepTime: "10 min",
    calories: 320,
    isVegetarian: true,
    isNew: true,
  },
  {
    id: "lf-7",
    name: "Slow-Cooked Beef Short Rib Tacos",
    category: "Burgers",
    categoryId: "burgers",
    price: 16.0,
    originalPrice: 19.5,
    rating: 4.8,
    reviews: 76,
    description:
      "Tender 12-hour braised beef short rib, pickled red onions, cotija cheese, salsa verde, and fresh cilantro on warm corn tortillas.",
    imageUrl:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
    tag: "Popular",
    prepTime: "18 min",
    calories: 540,
  },
  {
    id: "lf-16",
    name: "Crispy Baja Fish Tacos with Mango Slaw",
    category: "Mexican Gourmet",
    categoryId: "tacos",
    price: 15.0,
    rating: 4.8,
    reviews: 61,
    description:
      "Beer-battered catch of the day, fresh mango pico de gallo, shredded red cabbage, and chipotle crema.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW6mkPZZtf0rUYf6XJ4jdCA5r_yU3nLtY7TItJ0fS5Bw&s=10",
    tag: "New Arrival",
    prepTime: "12 min",
    calories: 470,
    isNew: true,
  },
  {
    id: "lf-8",
    name: "Dragonfruit Yuzu Chia Refresher",
    category: "Drinks",
    categoryId: "drinks",
    price: 6.5,
    rating: 4.7,
    reviews: 29,
    description:
      "Cold-pressed pink pitaya dragonfruit, sparkling Japanese yuzu, organic chia pearls, and fresh mint leaves.",
    imageUrl:
      "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80",
    tag: "Refreshing",
    prepTime: "5 min",
    calories: 140,
    isVegetarian: true,
    isNew: true,
  },

  // Exclusive Discount Promotion Items
  {
    id: "disc-1",
    name: "16-Hr Smoked Texas BBQ Brisket Platter",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 14.99,
    originalPrice: 28.0,
    rating: 4.9,
    reviews: 184,
    tag: "46% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    description:
      "Tender 16-hour hickory smoked prime beef brisket, tangy Texas BBQ glaze, grilled sweet corn, and house pickled jalapeños.",
    prepTime: "20 min",
    calories: 890,
    isPromotion: true,
  },
  {
    id: "disc-2",
    name: "Maine Lobster & Blue Crab Truffle Mac",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 15.5,
    originalPrice: 29.5,
    rating: 4.9,
    reviews: 142,
    tag: "47% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80",
    description:
      "Succulent butter-poached Maine lobster chunks, lump blue crab, four-cheese béchamel, and crispy golden herb breadcrumbs.",
    prepTime: "18 min",
    calories: 760,
    isPromotion: true,
  },
  {
    id: "disc-3",
    name: "Charcoal Greek Lamb Souvlaki Skewers",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 11.99,
    originalPrice: 22.0,
    rating: 4.8,
    reviews: 96,
    tag: "45% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    description:
      "Marinated grilled lamb tenderloin skewers, creamy cucumber dill tzatziki, warm garlic flatbread, and seasoned oregano fries.",
    prepTime: "15 min",
    calories: 620,
    isPromotion: true,
  },
  {
    id: "disc-4",
    name: "Crispy Golden Calamari Fritti Basket",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 9.99,
    originalPrice: 18.5,
    rating: 4.8,
    reviews: 128,
    tag: "46% OFF",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB4Bu6-_G61wpIuO8IDsWkiEiv5CdWfSMJhniFgmqLlw&s=10",
    description:
      "Flash-fried wild tender squid rings, charred Amalfi lemon wedges, fresh parsley, and smoked paprika garlic aioli dip.",
    prepTime: "10 min",
    calories: 440,
    isPromotion: true,
  },
  {
    id: "disc-5",
    name: "Slow-Roasted Pork Belly Lotus Bao Buns",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 8.99,
    originalPrice: 17.5,
    rating: 4.9,
    reviews: 165,
    tag: "48% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
    description:
      "Three steamed fluffy bao buns filled with crispy crackling pork belly, sweet hoisin glaze, crushed peanuts, and scallions.",
    prepTime: "12 min",
    calories: 590,
    isPromotion: true,
  },
  {
    id: "disc-6",
    name: "Makhani Butter Chicken & Tandoori Naan",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 10.99,
    originalPrice: 20.0,
    rating: 4.9,
    reviews: 198,
    tag: "45% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80",
    description:
      "Tender grilled chicken thigh in silky spiced tomato-fenugreek butter sauce, aromatic saffron basmati rice, and hot garlic naan.",
    prepTime: "15 min",
    calories: 740,
    isPromotion: true,
  },
  {
    id: "disc-7",
    name: "Artisanal Burrata Stuffed Truffle Gnocchi",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 10.5,
    originalPrice: 19.5,
    rating: 4.8,
    reviews: 112,
    tag: "46% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
    description:
      "Handcrafted Italian potato gnocchi stuffed with creamy pugliese burrata, brown butter sage emulsion, and toasted hazelnuts.",
    prepTime: "14 min",
    calories: 580,
    isVegetarian: true,
    isPromotion: true,
  },
  {
    id: "disc-8",
    name: "Pan-Seared Duck Breast & Black Cherry Glaze",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 14.5,
    originalPrice: 27.0,
    rating: 4.9,
    reviews: 84,
    tag: "46% OFF",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-iKRW6f9j7ijbk4PrYrE-bOp2sm_2zvwOcrSKur9mbA&s=10",
    description:
      "Crispy skin French duck breast, tart wild cherry port reduction, velvety parsnip puree, and butter-braised baby carrots.",
    prepTime: "22 min",
    calories: 610,
    isPromotion: true,
  },
  {
    id: "disc-9",
    name: "Cinnamon Sugar Churros & Dark Chocolate Fondue",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 5.99,
    originalPrice: 12.0,
    rating: 4.9,
    reviews: 245,
    tag: "50% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1624300629298-e9de39c13be5?auto=format&fit=crop&w=800&q=80",
    description:
      "Golden crispy Spanish churros dusted in Saigon cinnamon and sugar, served with warm 70% Callebaut dark chocolate pot.",
    prepTime: "8 min",
    calories: 420,
    isVegetarian: true,
    isPromotion: true,
  },
  {
    id: "disc-10",
    name: "Salted Caramel Biscoff Belgian Waffle Tower",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 6.75,
    originalPrice: 13.5,
    rating: 4.8,
    reviews: 160,
    tag: "50% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80",
    description:
      "Thick Belgian sugar-pearl waffle stacked high with Lotus Biscoff butter spread, sea-salt caramel drizzle, and clotted cream.",
    prepTime: "10 min",
    calories: 640,
    isVegetarian: true,
    isPromotion: true,
  },
  {
    id: "disc-11",
    name: "Iced Blue Lagoon Coconut Cloud Mocktail",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 4.5,
    originalPrice: 9.0,
    rating: 4.8,
    reviews: 89,
    tag: "50% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    description:
      "Sparkling blue spirulina citrus soda layered with frothy organic coconut cream cloud, fresh pineapple essence, and lime.",
    prepTime: "4 min",
    calories: 130,
    isVegetarian: true,
    isPromotion: true,
  },
  {
    id: "disc-12",
    name: "Velvety Maine Lobster Bisque & Herb Croutons",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 8.5,
    originalPrice: 16.5,
    rating: 4.9,
    reviews: 118,
    tag: "48% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
    description:
      "Silky slow-simmered Maine lobster and cognac broth, sweet cream swirl, fresh tarragon oil, and sourdough garlic crostini.",
    prepTime: "8 min",
    calories: 360,
    isPromotion: true,
  },
  {
    id: "disc-13",
    name: "Smoked Bacon & Sharp Cheddar Smash Burger",
    category: "Special Promotion",
    categoryId: "promotion",
    price: 9.99,
    originalPrice: 18.0,
    rating: 4.9,
    reviews: 156,
    tag: "44% OFF",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    description:
      "Crispy applewood smoked bacon, dual melted cheddar, caramelized onions, and house burger relish on brioche.",
    prepTime: "12 min",
    calories: 780,
    isPromotion: true,
  },
];

/**
 * Find food item by ID across all food items
 */
export function getFoodById(id: string): FoodMenuItem | undefined {
  if (!id) return undefined;
  const targetId = String(id).toLowerCase().trim();
  return FOOD_ITEMS.find((item) => String(item.id).toLowerCase() === targetId);
}

/**
 * Get related food items based on category or categoryId, excluding current item
 */
export function getRelatedFoods(
  food: FoodMenuItem,
  limit: number = 4
): FoodMenuItem[] {
  if (!food) return [];

  const currentId = String(food.id).toLowerCase();
  const currentCatId = String(food.categoryId || "").toLowerCase();
  const currentCat = String(food.category || "").toLowerCase();

  // First, find exact same category items
  const sameCategory = FOOD_ITEMS.filter((item) => {
    if (String(item.id).toLowerCase() === currentId) return false;
    const catId = String(item.categoryId || "").toLowerCase();
    const cat = String(item.category || "").toLowerCase();
    return (currentCatId && catId === currentCatId) || (currentCat && cat === currentCat);
  });

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  // If not enough items in exact category, backfill with high-rated items
  const remaining = FOOD_ITEMS.filter((item) => {
    const id = String(item.id).toLowerCase();
    return id !== currentId && !sameCategory.some((sc) => String(sc.id).toLowerCase() === id);
  }).sort((a, b) => (b.rating || 0) - (a.rating || 0));

  return [...sameCategory, ...remaining].slice(0, limit);
}
