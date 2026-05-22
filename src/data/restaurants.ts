export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
};

export type Restaurant = {
  id: string;
  name: string;
  address: string;
  rating: number;
  description: string;
  cuisine: string;
  deliveryTime: string;
  image: string;
  menu: MenuItem[];
};

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "The Spice Route",
    address: "12 MG Road, Bengaluru",
    rating: 4.5,
    description: "North Indian curries, biryanis, and tandoor specials.",
    cuisine: "North Indian",
    deliveryTime: "25-30 min",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    menu: [
      {
        id: "1-1",
        name: "Butter Chicken",
        price: 320,
        description: "Creamy tomato gravy with tender chicken.",
      },
      {
        id: "1-2",
        name: "Paneer Tikka",
        price: 260,
        description: "Char-grilled cottage cheese with spices.",
      },
    ],
  },
  {
    id: "2",
    name: "Coastal Catch",
    address: "8 Beach Road, Chennai",
    rating: 4.3,
    description: "Fresh seafood and coastal South Indian plates.",
    cuisine: "Seafood",
    deliveryTime: "30-35 min",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
    menu: [
      {
        id: "2-1",
        name: "Grilled Pomfret",
        price: 450,
        description: "Whole fish grilled with lemon and pepper.",
      },
      {
        id: "2-2",
        name: "Prawn Masala",
        price: 380,
        description: "Juicy prawns in a spicy coconut curry.",
      },
    ],
  },
  {
    id: "3",
    name: "Green Bowl Kitchen",
    address: "22 Park Street, Kolkata",
    rating: 4.7,
    description: "Salads, grain bowls, and wholesome vegetarian meals.",
    cuisine: "Healthy",
    deliveryTime: "20-25 min",
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
    menu: [
      {
        id: "3-1",
        name: "Buddha Bowl",
        price: 290,
        description: "Quinoa, roasted veggies, and tahini dressing.",
      },
      {
        id: "3-2",
        name: "Avocado Toast",
        price: 220,
        description: "Sourdough topped with smashed avocado.",
      },
    ],
  },
  {
    id: "4",
    name: "Fire & Slice",
    address: "5 Linking Road, Mumbai",
    rating: 4.2,
    description: "Wood-fired pizzas, pastas, and garlic breads.",
    cuisine: "Italian",
    deliveryTime: "35-40 min",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    menu: [
      {
        id: "4-1",
        name: "Margherita Pizza",
        price: 350,
        description: "Classic tomato, mozzarella, and basil.",
      },
      {
        id: "4-2",
        name: "Alfredo Pasta",
        price: 310,
        description: "Creamy white sauce with parmesan.",
      },
    ],
  },
  {
    id: "5",
    name: "Dragon Wok",
    address: "3 Connaught Place, Delhi",
    rating: 4.4,
    description: "Stir-fries, dim sum, and Indo-Chinese favorites.",
    cuisine: "Chinese",
    deliveryTime: "28-32 min",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
    menu: [
      {
        id: "5-1",
        name: "Hakka Noodles",
        price: 240,
        description: "Wok-tossed noodles with vegetables.",
      },
      {
        id: "5-2",
        name: "Manchurian Bowl",
        price: 270,
        description: "Crispy veg balls in tangy sauce.",
      },
    ],
  },
  {
    id: "6",
    name: "Burger Boulevard",
    address: "17 HSR Layout, Bengaluru",
    rating: 4.1,
    description: "Gourmet burgers, fries, and milkshakes.",
    cuisine: "Fast Food",
    deliveryTime: "18-22 min",
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457edd?w=800&q=80",
    menu: [
      {
        id: "6-1",
        name: "Classic Cheeseburger",
        price: 199,
        description: "Beef patty, cheddar, and secret sauce.",
      },
      {
        id: "6-2",
        name: "Crispy Fries",
        price: 99,
        description: "Golden fries with peri-peri seasoning.",
      },
    ],
  },
];

export function getRestaurantById(id: string) {
  return restaurants.find((restaurant) => restaurant.id === id);
}

export function getMinMenuPrice(restaurant: Restaurant) {
  return Math.min(...restaurant.menu.map((item) => item.price));
}
