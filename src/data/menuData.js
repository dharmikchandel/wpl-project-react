const appetizers = [
  {
    id: 1,
    category: "Appetizers",
    name: "Truffle Arancini",
    chefPick: false,
    special: false,
    description:
      "Crispy wild mushroom risotto balls infused with black truffle, served with a saffron aioli and microgreens.",
    tags: ["Vegetarian"],
    price: 18,
    imageURL: "src/assets/truffle-arancini.jpg"
  },
  {
    id: 2,
    category: "Appetizers",
    name: "Avocado Toast",
    chefPick: true,
    special: false,
    description:
      "Toasted sourdough topped with creamy smashed avocado, a splash of lemon, cracked pepper, sea salt, and a drizzle of olive oil. Finished with fresh microgreens.",
    tags: ["Gluten-Free"],
    price: 22,
    imageURL: "src/assets/avocado-toast.png"
  },
  {
    id: 3,
    category: "Appetizers",
    name: "Heirloom Beet Tartare",
    chefPick: false,
    special: false,
    description:
      "Vibrant beets diced and seasoned, topped with avocado mousse, toasted pine nuts, and aged balsamic reduction, served with house lavash.",
    tags: ["Vegan", "Gluten-Free"],
    price: 16,
    imageURL: "src/assets/heirloom-beet-tartare.jpg"
  }
];

const mains = [
  {
    id: 4,
    category: "Main Courses",
    name: "Eggplant Parmesan",
    chefPick: false,
    special: true,
    description:
      "Breaded eggplant slices, marinara sauce, and melted cheese, served with garlic bread.",
    tags: ["Gluten-Free"],
    price: 42,
    imageURL: "src/assets/eggplant-parmesan.jpg"
  },
  {
    id: 5,
    category: "Main Courses",
    name: "Truffled Mac & Cheese",
    chefPick: false,
    special: false,
    description: "Classic comfort food with a gourmet twist.",
    tags: ["Gluten-Free"],
    price: 38,
    imageURL: "src/assets/Truffled-mac-cheese.webp"
  },
  {
    id: 6,
    category: "Main Courses",
    name: "Wild Mushroom Pappardelle",
    chefPick: false,
    special: false,
    description:
      "House-made pasta tossed with a medley of foraged mushrooms, thyme, garlic, and truffle cream, finished with aged Parmesan and fresh herbs.",
    tags: ["Vegetarian"],
    price: 28,
    imageURL: "src/assets/mushroom-pappardelle.jpg"
  }
];

const desserts = [
  {
    id: 7,
    category: "Desserts",
    name: "Meyer Lemon Tart",
    chefPick: false,
    special: false,
    description:
      "Buttery shortbread crust filled with tangy Meyer lemon curd, torched meringue, candied citrus, and fresh berries.",
    tags: ["Vegetarian"],
    price: 14,
    imageURL: "src/assets/meyer-lemon-tart.jpg"
  },
  {
    id: 8,
    category: "Desserts",
    name: "Dark Chocolate Soufflé",
    chefPick: false,
    special: true,
    description:
      "Airy chocolate soufflé made with 72% single-origin chocolate, served with vanilla bean crème anglaise and salted caramel ice cream.",
    tags: ["Vegetarian", "20 min prep time"],
    price: 16,
    imageURL: "src/assets/dark-chocolate-souffle.jpeg"
  },
  {
    id: 9,
    category: "Desserts",
    name: "Seasonal Fruit Pavlova",
    chefPick: false,
    special: false,
    description:
      "Crisp meringue nest topped with vanilla-infused whipped cream and a selection of seasonal fruits, finished with a passion fruit coulis.",
    tags: ["Vegetarian", "Gluten-Free"],
    price: 15,
    imageURL: "src/assets/fruit-pavlova.avif"
  }
];

const signatures = [
  {
    id: 10,
    category: "Signature",
    name: "Iced Coffee",
    chefPick: false,
    special: false,
    description:
      "Cool, bold, and unapologetically caffeinated. Freshly brewed coffee, chilled to perfection and poured over ice—because hot coffee is so last season. Add your choice of milk or sweetener and sip your way to productivity (or pretend you're working).",
    tags: ["Caffeine-Full"],
    price: 42,
    imageURL: "src/assets/iced-coffee.webp"
  },
  {
    id: 11,
    category: "Signature",
    name: "Aglio e Olio",
    chefPick: false, 
    special: true,
    description:
      "A timeless Italian classic. Al dente spaghetti tossed with fragrant garlic, extra virgin olive oil, a hint of red chili flakes, and fresh parsley. Simple, elegant, and packed with flavor in every twirl.",
    tags: ["Vegetarian", "15 min prep time"],
    price: 16,
    imageURL: "src/assets/aglio-e-olio.jpg"
  }
]

// main export with everything combined
const menuData = [...appetizers, ...mains, ...desserts, ...signatures];

export { appetizers, mains, desserts, signatures, menuData };
