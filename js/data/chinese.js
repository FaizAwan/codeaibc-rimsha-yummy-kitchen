/*
  Chinese recipes. Same structure as the other cuisine files.
*/
window.RECIPE_LIBRARY = window.RECIPE_LIBRARY || [];

window.RECIPE_LIBRARY.push(
  {
    id: "kung-pao-chicken",
    name: "Kung Pao Chicken",
    cuisine: "Chinese",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "20 minutes",
    cookTime: "15 minutes",
    totalTime: "35 minutes",
    difficulty: "Beginner-friendly",
    intro: "Stir-fried chicken with peanuts, dried chilies and a sweet-tangy sauce. Quick and addictive.",
    ingredients: [
      { item: "Chicken thigh, diced", qty: 500, unit: "g" },
      { item: "Soy sauce", qty: 2, unit: "tbsp" },
      { item: "Cornstarch", qty: 1, unit: "tbsp" },
      { item: "Vegetable oil", qty: 3, unit: "tbsp" },
      { item: "Dried red chilies", qty: 6, unit: "pcs" },
      { item: "Garlic, minced", qty: 3, unit: "cloves" },
      { item: "Ginger, minced", qty: 1, unit: "tsp" },
      { item: "Roasted peanuts", qty: 0.5, unit: "cup" },
      { item: "Rice vinegar", qty: 1, unit: "tbsp" },
      { item: "Sugar", qty: 1, unit: "tbsp" }
    ],
    steps: [
      { title: "Marinate", text: "Toss chicken with soy sauce and cornstarch." },
      { title: "Stir-fry chicken", text: "Sear chicken in hot oil until golden; remove." },
      { title: "Build sauce", text: "Fry chilies, garlic and ginger, return chicken, add vinegar and sugar." },
      { title: "Finish", text: "Toss in peanuts and serve with steamed rice." }
    ]
  },
  {
    id: "egg-fried-rice",
    name: "Egg Fried Rice",
    cuisine: "Chinese",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "10 minutes",
    cookTime: "10 minutes",
    totalTime: "20 minutes",
    difficulty: "Beginner-friendly",
    intro: "Day-old rice tossed with eggs, scallions and soy sauce for a quick, satisfying dish.",
    ingredients: [
      { item: "Cooked rice, cold", qty: 4, unit: "cups" },
      { item: "Eggs", qty: 3, unit: "pcs" },
      { item: "Vegetable oil", qty: 2, unit: "tbsp" },
      { item: "Spring onions, sliced", qty: 3, unit: "pcs" },
      { item: "Soy sauce", qty: 2, unit: "tbsp" },
      { item: "Salt", qty: 0.5, unit: "tsp" },
      { item: "Frozen peas", qty: 0.5, unit: "cup" }
    ],
    steps: [
      { title: "Scramble eggs", text: "Scramble eggs in oil; set aside." },
      { title: "Fry rice", text: "Fry cold rice on high heat until separated and hot." },
      { title: "Combine", text: "Add peas, eggs, soy sauce and spring onions; toss and serve." }
    ]
  },
  {
    id: "sweet-and-sour-pork",
    name: "Sweet and Sour Pork",
    cuisine: "Chinese",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80",
    baseServings: 4,
    prepTime: "20 minutes",
    cookTime: "20 minutes",
    totalTime: "40 minutes",
    difficulty: "Intermediate",
    intro: "Crispy pork bites coated in a glossy sweet-and-sour sauce with pineapple and peppers.",
    ingredients: [
      { item: "Pork loin, cubed", qty: 500, unit: "g" },
      { item: "Cornstarch", qty: 0.5, unit: "cup" },
      { item: "Egg", qty: 1, unit: "pcs" },
      { item: "Vegetable oil, for frying", qty: 3, unit: "cups" },
      { item: "Pineapple chunks", qty: 1, unit: "cup" },
      { item: "Bell pepper, cubed", qty: 1, unit: "pcs" },
      { item: "Ketchup", qty: 3, unit: "tbsp" },
      { item: "Rice vinegar", qty: 2, unit: "tbsp" },
      { item: "Sugar", qty: 3, unit: "tbsp" },
      { item: "Soy sauce", qty: 1, unit: "tbsp" }
    ],
    steps: [
      { title: "Coat pork", text: "Dip pork in egg then cornstarch." },
      { title: "Fry", text: "Deep-fry pork until crisp and golden; drain." },
      { title: "Sauce", text: "Simmer ketchup, vinegar, sugar and soy with pineapple and pepper until glossy." },
      { title: "Toss", text: "Toss pork in the sauce and serve immediately." }
    ]
  }
);