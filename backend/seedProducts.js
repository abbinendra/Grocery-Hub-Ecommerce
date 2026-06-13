

const dotenv = require('dotenv');
const Product = require('./models/Product');
const connectDB = require('./config/db');

dotenv.config();

const categories = {
  Fruits: ['Apple','Banana','Mango','Orange','Pineapple','Grapes','Papaya','Guava','Watermelon','Kiwi'],
  Vegetables: ['Potato','Tomato','Onion','Carrot','Cabbage','Spinach','Broccoli','Cauliflower','Peas','Capsicum'],
  Dairy: ['Milk','Cheese','Butter','Paneer','Curd','Cream','Yogurt','Ghee','Lassi','Milkshake'],
  Beverages: ['Tea','Coffee','Juice','Cola','Energy Drink','Lemonade','Green Tea','Smoothie','Soda','Cold Coffee'],
  Snacks: ['Chips','Cookies','Nachos','Popcorn','Crackers','Chocolate','Muffin','Cupcake','Candy','Biscuits']
};

const descriptions = {
  Apple:'Crisp and naturally sweet apples packed with fiber.', Banana:'Fresh bananas rich in potassium and energy.', Mango:'Juicy seasonal mangoes with tropical sweetness.', Orange:'Vitamin C rich oranges with refreshing flavor.', Pineapple:'Tangy pineapples perfect for juices and desserts.', Grapes:'Seedless grapes ideal for healthy snacking.', Papaya:'Fresh papaya known for digestive benefits.', Guava:'Aromatic guavas loaded with vitamins and minerals.', Watermelon:'Hydrating watermelon perfect for summer days.', Kiwi:'Premium kiwi fruit with a sweet-tart taste.',
  Potato:'Farm fresh potatoes suitable for every meal.', Tomato:'Juicy tomatoes for curries, salads and sauces.', Onion:'Flavorful onions essential for everyday cooking.', Carrot:'Crunchy carrots rich in vitamin A.', Cabbage:'Fresh cabbage ideal for salads and stir-fries.', Spinach:'Leafy spinach packed with nutrients and iron.', Broccoli:'Healthy broccoli florets rich in antioxidants.', Cauliflower:'Fresh cauliflower perfect for versatile dishes.', Peas:'Sweet green peas harvested for freshness.', Capsicum:'Colorful capsicum great for salads and cooking.',
  Milk:'Pure dairy milk sourced from trusted suppliers.', Cheese:'Rich and creamy cheese for snacks and recipes.', Butter:'Smooth butter with a rich creamy taste.', Paneer:'Soft paneer ideal for Indian dishes.', Curd:'Fresh curd prepared for daily nutrition.', Cream:'Thick dairy cream for desserts and cooking.', Yogurt:'Healthy yogurt with a smooth texture.', Ghee:'Traditional ghee with authentic flavor.', Lassi:'Refreshing lassi made from quality dairy.', Milkshake:'Delicious milkshake loved by all ages.',
  Tea:'Premium tea leaves for a refreshing brew.', Coffee:'Aromatic coffee to kickstart your day.', Juice:'Fruit juice packed with natural goodness.', Cola:'Classic fizzy cola for instant refreshment.', 'Energy Drink':'Energy drink designed for active lifestyles.', Lemonade:'Cool lemonade with citrus freshness.', 'Green Tea':'Healthy green tea with natural antioxidants.', Smoothie:'Nutritious smoothie blended with fresh ingredients.', Soda:'Sparkling soda for a refreshing experience.', 'Cold Coffee':'Chilled coffee beverage with rich flavor.',
  Chips:'Crispy chips perfect for quick snacking.', Cookies:'Fresh baked cookies with delightful taste.', Nachos:'Crunchy nachos great with dips and sauces.', Popcorn:'Light and crunchy popcorn for movie nights.', Crackers:'Savory crackers perfect for tea-time snacks.', Chocolate:'Premium chocolate with rich cocoa flavor.', Muffin:'Soft muffins baked to perfection.', Cupcake:'Sweet cupcakes topped with delicious flavor.', Candy:'Colorful candies loved by kids and adults.', Biscuits:'Crispy biscuits perfect with tea or coffee.'
};

const units = {
  Apple:'per kg', Banana:'per dozen', Mango:'per kg', Orange:'per kg', Pineapple:'each', Grapes:'per kg', Papaya:'each', Guava:'per kg', Watermelon:'each', Kiwi:'per box',
  Potato:'per kg', Tomato:'per kg', Onion:'per kg', Carrot:'per kg', Cabbage:'each', Spinach:'per bunch', Broccoli:'each', Cauliflower:'each', Peas:'per kg', Capsicum:'per kg',
  Milk:'per litre', Cheese:'per pack', Butter:'per pack', Paneer:'per 250g', Curd:'per cup', Cream:'per pack', Yogurt:'per cup', Ghee:'per litre', Lassi:'per bottle', Milkshake:'per bottle',
  Tea:'per pack', Coffee:'per pack', Juice:'per litre', Cola:'per bottle', 'Energy Drink':'per can', Lemonade:'per bottle', 'Green Tea':'per pack', Smoothie:'per bottle', Soda:'per bottle', 'Cold Coffee':'per bottle',
  Chips:'per pack', Cookies:'per box', Nachos:'per pack', Popcorn:'per box', Crackers:'per box', Chocolate:'per bar', Muffin:'each', Cupcake:'each', Candy:'per pack', Biscuits:'per pack'
};

const images = {
  Apple:'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce',
  Banana:'https://images.unsplash.com/photo-1603833665858-e61d17a86224',
  Mango:'https://images.unsplash.com/photo-1553279768-865429fa0078',
  Orange:'https://images.unsplash.com/photo-1580052614034-c55d20bfee3b',
  Pineapple:'https://images.unsplash.com/photo-1550258987-190a2d41a8ba',
  Grapes:'https://images.unsplash.com/photo-1537640538966-79f369143f8f',
  Papaya:'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe',
  Guava:'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716',
  Watermelon:'https://images.unsplash.com/photo-1563114773-84221bd62daa',
  Kiwi:'https://images.unsplash.com/photo-1618897996318-5a901fa6ca71',
  Potato:'https://images.unsplash.com/photo-1518977676601-b53f82aba655',
  Tomato:'https://images.unsplash.com/photo-1592924357228-91a4daadcfea',
  Onion:'https://images.unsplash.com/photo-1508747703725-719777637510',
  Carrot:'https://images.unsplash.com/photo-1447175008436-054170c2e979',
  Cabbage:'https://images.unsplash.com/photo-1611105637889-3afd7295bdbf',
  Spinach:'https://images.unsplash.com/photo-1576045057995-568f588f82fb',
  Broccoli:'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc',
  Cauliflower:'https://images.unsplash.com/photo-1510627498534-cf7e9002facc',
  Peas:'https://images.unsplash.com/photo-1587735243615-c03f25aaff15',
  Capsicum:'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83',
  Milk:'https://images.unsplash.com/photo-1550583724-b2692b85b150',
  Cheese:'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d',
  Butter:'https://kitchenaid.co.nz/cdn/shop/articles/Blog_Images.png?v=1764633169',
  Paneer:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7',
  Curd:'https://images.unsplash.com/photo-1488477181946-6428a0291777',
  Cream:'https://images.unsplash.com/photo-1628088062854-d1870b4553da',
  Yogurt:'https://images.unsplash.com/photo-1488477181946-6428a0291777',
  Ghee:'https://keralaayurveda.com/cdn/shop/articles/unnamed_bf4e5c33-7e11-42d7-86d8-d5f88a4913c9.jpg?v=1762855603&width=2048',
  Lassi:'https://images.unsplash.com/photo-1579954115545-a95591f28bfc',
  Milkshake:'https://images.unsplash.com/photo-1572490122747-3968b75cc699',
  Tea:'https://images.unsplash.com/photo-1544787219-7f47ccb76574',
  Coffee:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085',
  Juice:'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b',
  Cola:'https://images.unsplash.com/photo-1629203851122-3726ecdf080e',
  'Energy Drink':'https://images.unsplash.com/photo-1610889556528-9a770e32642f',
  Lemonade:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735',
  'Green Tea':'https://images.unsplash.com/photo-1556679343-c7306c1976bc',
  Smoothie:'https://images.unsplash.com/photo-1502741338009-cac2772e18bc',
  Soda:'https://images.unsplash.com/photo-1581006852262-e4307cf6283a',
  'Cold Coffee':'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
  Chips:'https://images.unsplash.com/photo-1566478989037-eec170784d0b',
  Cookies:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e',
  Nachos:'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d',
  Popcorn:'https://images.unsplash.com/photo-1578849278619-e73505e9610f',
  Crackers:'https://images.unsplash.com/photo-1509440159596-0249088772ff',
  Chocolate:'https://images.unsplash.com/photo-1549007994-cb92caebd54b',
  Muffin:'https://images.unsplash.com/photo-1607958996333-41aef7caefaa',
  Cupcake:'https://images.unsplash.com/photo-1486427944299-d1955d23e34d',
  Candy:'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f',
  Biscuits:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35'
};

const products = [];

Object.entries(categories).forEach(([category, items]) => {
  items.forEach((name, index) => {
    products.push({
      name,
      category,
      description: descriptions[name],
      image: images[name],
      price: (index + 1) * 25,
      unit: units[name],
      stock: 100,
      status: 'In Stock'
    });
  });
});

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log(`${products.length} products seeded successfully`);
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();