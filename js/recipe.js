/*
  Recipe data for Chicken Karahi.
  Quantities are written for 4 servings (baseServings).
  The app scales ingredient quantities when the serving count changes.
*/
const RECIPE = {
  name: "Chicken Karahi",
  cuisine: "Pakistani",
  image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80",
  baseServings: 4,
  prepTime: "20 minutes",
  cookTime: "35 minutes",
  totalTime: "55 minutes",
  difficulty: "Beginner-friendly",

  intro:
    "Karahi is named after the wok-like pan it is cooked in. This version is bold, glossy and aromatic: chicken simmered in a tomato and ginger base, finished with green chilies, garam masala and a generous handful of fresh coriander. Serve it hot with naan or roti.",

  ingredients: [
    // [name, quantity for 4 servings, unit, scalable]
    { item: "Chicken (bone-in, cut into 8–10 pieces)", qty: 1, unit: "kg", note: "thighs and drumsticks work best" },
    { item: "Cooking oil", qty: 6, unit: "tbsp" },
    { item: "Ghee (optional, for richness)", qty: 2, unit: "tbsp" },
    { item: "Onions (medium), finely sliced", qty: 2, unit: "pcs" },
    { item: "Fresh ginger, julienned", qty: 2, unit: "inch piece" },
    { item: "Garlic cloves, crushed", qty: 8, unit: "pcs" },
    { item: "Tomatoes (ripe), chopped", qty: 4, unit: "pcs" },
    { item: "Green chilies, slit", qty: 4, unit: "pcs", note: "adjust to taste" },
    { item: "Red chili powder", qty: 1.5, unit: "tsp" },
    { item: "Ground turmeric", qty: 0.5, unit: "tsp" },
    { item: "Ground coriander", qty: 1.5, unit: "tsp" },
    { item: "Yogurt (plain, whisked)", qty: 0.5, unit: "cup" },
    { item: "Salt", qty: 1.5, unit: "tsp", note: "adjust to taste" },
    { item: "Garam masala", qty: 1, unit: "tsp" },
    { item: "Kasuri methi (dried fenugreek leaves)", qty: 1, unit: "tsp" },
    { item: "Fresh coriander, chopped", qty: 1, unit: "cup", note: "for garnish" },
    { item: "Lemon juice", qty: 1, unit: "tbsp" }
  ],

  steps: [
    {
      title: "Prepare the chicken",
      text: "Wash the chicken and pat it dry with paper towels. Rub it with half the salt, half the lemon juice and a little turmeric. Rest for 15 minutes while you prepare everything else."
    },
    {
      title: "Fry the onions",
      text: "Heat the oil and ghee in a deep, heavy karahi or wide pan over medium heat. Add the sliced onions and fry for 8–10 minutes, stirring often, until golden brown. Do not rush this step; the onions build the base flavor."
    },
    {
      title: "Sear the chicken",
      text: "Remove about half the onions and set aside for garnish. Increase the heat to medium-high, add the chicken and cook for 6–8 minutes, turning, until the pieces are sealed and lightly browned on all sides."
    },
    {
      title: "Build the masala",
      text: "Add the crushed garlic and ginger and stir for 1 minute until the raw smell disappears. Add the chili powder, ground coriander and remaining turmeric with a splash of water so the spices do not burn."
    },
    {
      title: "Add tomatoes and simmer",
      text: "Add the chopped tomatoes and green chilies. Cover and cook on medium heat for 12–15 minutes, stirring occasionally, until the tomatoes break down and the oil starts to separate at the edges. This is the sign of a well-cooked karahi."
    },
    {
      title: "Add the yogurt",
      text: "Lower the heat slightly. Add the whisked yogurt a spoonful at a time, stirring constantly so it does not split. Cook for 3–4 minutes."
    },
    {
      title: "Simmer the chicken",
      text: "Pour in 1/2 cup of warm water, cover and cook on low-medium heat for 20–25 minutes until the chicken is tender and cooked through. Check that the juices run clear at the thickest part."
    },
    {
      title: "Finish with spices and herbs",
      text: "Uncover and increase the heat for 3–4 minutes to thicken the gravy. Sprinkle in garam masala and crushed kasuri methi, rubbing the leaves between your palms as you add them. Stir in the remaining lemon juice."
    },
    {
      title: "Garnish and rest",
      text: "Turn off the heat. Scatter the fried onions, fresh coriander and a few extra green chili slices over the top. Cover for 2 minutes so the aromas settle, then serve."
    }
  ],

  tips: [
    "Use bone-in chicken. The bones release gelatin and deep flavor into the gravy.",
    "Frying the onions to a true golden brown is the foundation of restaurant-style karahi.",
    "Add a splash of water whenever spices start to stick. This keeps them from tasting bitter.",
    "Cook the tomatoes until the oil separates. That visible oil is the flavor you are looking for.",
    "Always add garam masala and kasuri methi at the end. Heat destroys their aroma if added too early.",
    "Let the karahi rest, covered, for two minutes before serving to let the flavors settle.",
    "Make it the day before: karahi tastes even better the next day after the spices have melded."
  ],

  presentation: [
    "Serve straight from the karahi on a wooden board, which is how it is traditionally presented in Pakistani restaurants.",
    "Garnish generously with fried onion rings, julienned ginger and fresh coriander for color and texture.",
    "Place a few whole green chilies and lemon wedges around the edge of the pan.",
    "Serve on a warm white platter with a drizzle of melted ghee for a glossy finish.",
    "Pair with individual steel plates and fresh naan for a family-style dinner."
  ],

  mistakes: [
    "Not browning the onions enough, which leaves the gravy pale and flat.",
    "Adding the yogurt too fast or on high heat, causing it to curdle.",
    "Adding garam masala at the start, where its aroma is lost.",
    "Overcrowding the pan when searing the chicken, so it steams instead of browning.",
    "Using too much water; karahi should be thick, not soupy.",
    "Cutting the chicken too small, which makes it dry out during the long simmer.",
    "Skipping the rest time before serving, which makes the flavors taste less balanced."
  ],

  pairing: {
    side: {
      name: "Garlic Butter Naan",
      description: "Soft, pillowy naan brushed with garlic butter and chopped coriander. Perfect for scooping up the rich gravy."
    },
    salad: {
      name: "Kachumber Salad",
      description: "A fresh mix of diced cucumber, tomato, onion, green chili and lemon juice. Its crispness balances the spice."
    },
    drink: {
      name: "Masala Lassi",
      description: "A chilled yogurt drink lightly flavored with cumin and a pinch of black salt. It cools the palate between bites."
    }
  }
};