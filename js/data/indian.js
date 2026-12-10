/*
  Indian recipes. Same structure as the Pakistani file.
*/
window.RECIPE_LIBRARY = window.RECIPE_LIBRARY || [];

window.RECIPE_LIBRARY.push(
  {
    id: "butter-chicken",
    name: "Butter Chicken",
    cuisine: "Indian",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "25 minutes",
    cookTime: "35 minutes",
    totalTime: "1 hour",
    difficulty: "Beginner-friendly",
    intro: "Tender chicken in a silky, mildly sweet tomato and butter sauce. A restaurant favorite.",
    ingredients: [
      { item: "Chicken breast, cubed", qty: 1, unit: "kg" },
      { item: "Yogurt", qty: 0.5, unit: "cup" },
      { item: "Garam masala", qty: 1, unit: "tsp" },
      { item: "Butter", qty: 4, unit: "tbsp" },
      { item: "Onion, chopped", qty: 1, unit: "pcs" },
      { item: "Ginger-garlic paste", qty: 1.5, unit: "tbsp" },
      { item: "Tomato puree", qty: 2, unit: "cup" },
      { item: "Heavy cream", qty: 0.5, unit: "cup" },
      { item: "Kasuri methi", qty: 1, unit: "tsp" },
      { item: "Salt", qty: 1.5, unit: "tsp" }
    ],
    steps: [
      { title: "Marinate", text: "Marinate chicken in yogurt, garam masala and salt for 30 minutes." },
      { title: "Cook chicken", text: "Grill or pan-fry chicken until lightly charred; set aside." },
      { title: "Make sauce", text: "Melt butter, cook onion and ginger-garlic paste until golden." },
      { title: "Simmer", text: "Add tomato puree, simmer 10 minutes, then stir in cream and chicken." },
      { title: "Finish", text: "Sprinkle kasuri methi and serve with naan." }
    ]
  },
  {
    id: "dal-tadka",
    name: "Dal Tadka",
    cuisine: "Indian",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "10 minutes",
    cookTime: "35 minutes",
    totalTime: "45 minutes",
    difficulty: "Beginner-friendly",
    intro: "Creamy yellow lentils finished with a sizzling spiced tadka of garlic, cumin and chili.",
    ingredients: [
      { item: "Toor dal, washed", qty: 1.5, unit: "cups" },
      { item: "Turmeric", qty: 0.5, unit: "tsp" },
      { item: "Tomato, chopped", qty: 1, unit: "pcs" },
      { item: "Ghee", qty: 3, unit: "tbsp" },
      { item: "Cumin seeds", qty: 1, unit: "tsp" },
      { item: "Garlic, sliced", qty: 4, unit: "pcs" },
      { item: "Dried red chilies", qty: 2, unit: "pcs" },
      { item: "Salt", qty: 1.5, unit: "tsp" }
    ],
    steps: [
      { title: "Boil dal", text: "Cook dal with turmeric, tomato and water until soft and creamy." },
      { title: "Make tadka", text: "Heat ghee, fry cumin, garlic and red chilies until golden." },
      { title: "Combine", text: "Pour the tadka over the dal and stir well. Serve hot with rice." }
    ]
  },
  {
    id: "paneer-tikka-masala",
    name: "Paneer Tikka Masala",
    cuisine: "Indian",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "20 minutes",
    cookTime: "25 minutes",
    totalTime: "45 minutes",
    difficulty: "Beginner-friendly",
    intro: "Smoky paneer cubes in a rich, creamy tomato-onion gravy with aromatic spices.",
    ingredients: [
      { item: "Paneer, cubed", qty: 400, unit: "g" },
      { item: "Yogurt", qty: 0.5, unit: "cup" },
      { item: "Tikka masala", qty: 2, unit: "tsp" },
      { item: "Onion, chopped", qty: 2, unit: "pcs" },
      { item: "Bell pepper, cubed", qty: 1, unit: "pcs" },
      { item: "Tomato puree", qty: 1.5, unit: "cup" },
      { item: "Cream", qty: 0.25, unit: "cup" },
      { item: "Butter", qty: 2, unit: "tbsp" },
      { item: "Salt", qty: 1, unit: "tsp" }
    ],
    steps: [
      { title: "Marinate", text: "Coat paneer and pepper in yogurt and tikka masala for 20 minutes." },
      { title: "Grill", text: "Pan-fry or grill paneer and pepper until lightly charred." },
      { title: "Make gravy", text: "Cook onion in butter, add puree and simmer 10 minutes." },
      { title: "Combine", text: "Stir in cream, paneer and pepper; simmer 5 minutes and serve." }
    ]
  }
);