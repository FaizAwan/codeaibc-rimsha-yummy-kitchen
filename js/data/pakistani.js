/*
  Pakistani recipes. Each entry uses the same structure as RECIPE in js/recipe.js.
  Add more objects to RECIPE_LIBRARY to grow the collection.
*/
window.RECIPE_LIBRARY = window.RECIPE_LIBRARY || [];

window.RECIPE_LIBRARY.push(
  {
    id: "chicken-karahi",
    name: "Chicken Karahi",
    cuisine: "Pakistani",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "20 minutes",
    cookTime: "35 minutes",
    totalTime: "55 minutes",
    difficulty: "Beginner-friendly",
    intro: "A bold, glossy wok-cooked chicken curry with tomatoes, ginger and fresh coriander.",
    ingredients: [
      { item: "Chicken (bone-in pieces)", qty: 1, unit: "kg" },
      { item: "Cooking oil", qty: 6, unit: "tbsp" },
      { item: "Onions, finely sliced", qty: 2, unit: "pcs" },
      { item: "Ginger, julienned", qty: 2, unit: "inch" },
      { item: "Garlic cloves, crushed", qty: 8, unit: "pcs" },
      { item: "Tomatoes, chopped", qty: 4, unit: "pcs" },
      { item: "Green chilies, slit", qty: 4, unit: "pcs" },
      { item: "Red chili powder", qty: 1.5, unit: "tsp" },
      { item: "Turmeric", qty: 0.5, unit: "tsp" },
      { item: "Yogurt, whisked", qty: 0.5, unit: "cup" },
      { item: "Salt", qty: 1.5, unit: "tsp" },
      { item: "Garam masala", qty: 1, unit: "tsp" },
      { item: "Fresh coriander", qty: 1, unit: "cup" }
    ],
    steps: [
      { title: "Fry the onions", text: "Fry sliced onions in oil until deep golden." },
      { title: "Sear the chicken", text: "Add chicken and brown on all sides." },
      { title: "Build the masala", text: "Add garlic, ginger and spices with a splash of water." },
      { title: "Add tomatoes", text: "Add tomatoes and chilies; cook until the oil separates." },
      { title: "Add yogurt and simmer", text: "Stir in yogurt, add a little water and simmer 25 minutes until tender." },
      { title: "Finish", text: "Add garam masala and coriander, rest 2 minutes and serve." }
    ]
  },
  {
    id: "beef-nihari",
    name: "Beef Nihari",
    cuisine: "Pakistani",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "20 minutes",
    cookTime: "4 hours",
    totalTime: "4 hours 20 minutes",
    difficulty: "Intermediate",
    intro: "A slow-cooked, melt-in-the-mouth beef stew thickened with flour and flavored with ginger and spices.",
    ingredients: [
      { item: "Beef shank with bone", qty: 1, unit: "kg" },
      { item: "Ghee", qty: 4, unit: "tbsp" },
      { item: "Onions, sliced", qty: 2, unit: "pcs" },
      { item: "Ginger-garlic paste", qty: 2, unit: "tbsp" },
      { item: "Nihari masala", qty: 2, unit: "tbsp" },
      { item: "Wheat flour", qty: 3, unit: "tbsp" },
      { item: "Salt", qty: 1.5, unit: "tsp" },
      { item: "Water", qty: 2, unit: "cup" },
      { item: "Fresh ginger, julienned", qty: 1, unit: "inch" },
      { item: "Green chilies", qty: 3, unit: "pcs" }
    ],
    steps: [
      { title: "Brown the onions", text: "Fry sliced onions in ghee until golden." },
      { title: "Cook the meat", text: "Add beef, ginger-garlic paste and nihari masala; cook 10 minutes." },
      { title: "Slow simmer", text: "Add water, cover and simmer on low for 3.5 to 4 hours until tender." },
      { title: "Thicken", text: "Mix flour with water, stir into the pot and simmer 10 minutes." },
      { title: "Serve", text: "Garnish with ginger, chilies and serve with naan." }
    ]
  },
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    cuisine: "Pakistani",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "30 minutes",
    cookTime: "50 minutes",
    totalTime: "1 hour 20 minutes",
    difficulty: "Intermediate",
    intro: "Fragrant layered rice with spiced chicken, saffron and fried onions, dum-cooked to perfection.",
    ingredients: [
      { item: "Basmati rice, soaked", qty: 3, unit: "cups" },
      { item: "Chicken pieces", qty: 1, unit: "kg" },
      { item: "Yogurt", qty: 1, unit: "cup" },
      { item: "Onions, fried", qty: 2, unit: "pcs" },
      { item: "Biryani masala", qty: 2, unit: "tbsp" },
      { item: "Ginger-garlic paste", qty: 2, unit: "tbsp" },
      { item: "Saffron, soaked in milk", qty: 0.25, unit: "tsp" },
      { item: "Mint leaves", qty: 0.5, unit: "cup" },
      { item: "Salt", qty: 2, unit: "tsp" }
    ],
    steps: [
      { title: "Marinate", text: "Mix chicken with yogurt, masala, ginger-garlic paste and salt; rest 30 minutes." },
      { title: "Par-boil rice", text: "Boil rice with whole spices until 70 percent cooked; drain." },
      { title: "Layer", text: "Layer chicken, rice, fried onions, mint and saffron in a heavy pot." },
      { title: "Dum", text: "Cover tightly and cook on low heat 25 minutes." },
      { title: "Serve", text: "Gently fluff and serve with raita." }
    ]
  },
  {
    id: "chana-masala",
    name: "Chana Masala",
    cuisine: "Pakistani",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "10 minutes",
    cookTime: "40 minutes",
    totalTime: "50 minutes",
    difficulty: "Beginner-friendly",
    intro: "Hearty chickpeas simmered in a tangy, spiced tomato gravy. Vegetarian and filling.",
    ingredients: [
      { item: "Chickpeas, cooked", qty: 3, unit: "cups" },
      { item: "Onion, chopped", qty: 1, unit: "pcs" },
      { item: "Tomatoes, chopped", qty: 3, unit: "pcs" },
      { item: "Ginger-garlic paste", qty: 1, unit: "tbsp" },
      { item: "Cumin seeds", qty: 1, unit: "tsp" },
      { item: "Chana masala powder", qty: 2, unit: "tsp" },
      { item: "Cooking oil", qty: 3, unit: "tbsp" },
      { item: "Salt", qty: 1, unit: "tsp" },
      { item: "Fresh coriander", qty: 0.5, unit: "cup" }
    ],
    steps: [
      { title: "Temper", text: "Heat oil and fry cumin seeds until they sizzle." },
      { title: "Cook base", text: "Add onion and cook until golden; add ginger-garlic paste." },
      { title: "Add tomatoes", text: "Add tomatoes and spices; cook until soft." },
      { title: "Simmer", text: "Add chickpeas and water; simmer 20 minutes." },
      { title: "Finish", text: "Garnish with coriander and serve with roti." }
    ]
  }
);