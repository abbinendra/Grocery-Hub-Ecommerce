import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

import axios from 'axios';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products', error);
      }
    };

    fetchProducts();
  }, []);
  const categories = {
    Fruits: [
      { name: 'Apple', image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce' },
      { name: 'Banana', image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224' },
      { name: 'Mango', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078' },
      { name: 'Orange', image: 'https://images.unsplash.com/photo-1580052614034-c55d20bfee3b' },
      { name: 'Pineapple', image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba' },
      { name: 'Grapes', image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f' },
      { name: 'Papaya', image: 'https://images.unsplash.com/photo-1517282009859-f000ec3b26fe' },
      { name: 'Guava', image: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716' },
      { name: 'Watermelon', image: 'https://images.unsplash.com/photo-1563114773-84221bd62daa' },
      { name: 'Kiwi', image: 'https://images.unsplash.com/photo-1618897996318-5a901fa6ca71' }
    ],
    Vegetables: [
      {name:'Potato',image:'https://images.unsplash.com/photo-1518977676601-b53f82aba655'},
      {name:'Tomato',image:'https://images.unsplash.com/photo-1592924357228-91a4daadcfea'},
      {name:'Onion',image:'https://images.unsplash.com/photo-1508747703725-719777637510'},
      {name:'Carrot',image:'https://images.unsplash.com/photo-1447175008436-054170c2e979'},
      {name:'Cabbage',image:'https://images.unsplash.com/photo-1611105637889-3afd7295bdbf'},
      {name:'Spinach',image:'https://images.unsplash.com/photo-1576045057995-568f588f82fb'},
      {name:'Broccoli',image:'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc'},
      {name:'Cauliflower',image:'https://images.unsplash.com/photo-1510627498534-cf7e9002facc'},
      {name:'Peas',image:'https://images.unsplash.com/photo-1587735243615-c03f25aaff15'},
      {name:'Capsicum',image:'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83'}
    ],
    Dairy: [
      {name:'Milk',image:'https://images.unsplash.com/photo-1550583724-b2692b85b150'},
      {name:'Cheese',image:'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d'},
      {name:'Butter',image:'https://kitchenaid.co.nz/cdn/shop/articles/Blog_Images.png?v=1764633169'},
      {name:'Paneer',image:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7'},
      {name:'Curd',image:'https://images.unsplash.com/photo-1488477181946-6428a0291777'},
      {name:'Cream',image:'https://images.unsplash.com/photo-1628088062854-d1870b4553da'},
      {name:'Yogurt',image:'https://images.unsplash.com/photo-1488477181946-6428a0291777'},
      {name:'Ghee',image:'https://keralaayurveda.com/cdn/shop/articles/unnamed_bf4e5c33-7e11-42d7-86d8-d5f88a4913c9.jpg?v=1762855603&width=2048'},
      {name:'Lassi',image:'https://images.unsplash.com/photo-1579954115545-a95591f28bfc'},
      {name:'Milkshake',image:'https://images.unsplash.com/photo-1572490122747-3968b75cc699'}
    ],
    Beverages: [
      {name:'Tea',image:'https://images.unsplash.com/photo-1544787219-7f47ccb76574'},
      {name:'Coffee',image:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085'},
      {name:'Juice',image:'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b'},
      {name:'Cola',image:'https://images.unsplash.com/photo-1629203851122-3726ecdf080e'},
      {name:'Energy Drink',image:'https://images.unsplash.com/photo-1610889556528-9a770e32642f'},
      {name:'Lemonade',image:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735'},
      {name:'Green Tea',image:'https://images.unsplash.com/photo-1556679343-c7306c1976bc'},
      {name:'Smoothie',image:'https://images.unsplash.com/photo-1502741338009-cac2772e18bc'},
      {name:'Soda',image:'https://images.unsplash.com/photo-1581006852262-e4307cf6283a'},
      {name:'Cold Coffee',image:'https://images.unsplash.com/photo-1517701604599-bb29b565090c'}
    ],
    Snacks: [
      {name:'Chips',image:'https://images.unsplash.com/photo-1566478989037-eec170784d0b'},
      {name:'Cookies',image:'https://images.unsplash.com/photo-1499636136210-6f4ee915583e'},
      {name:'Nachos',image:'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d'},
      {name:'Popcorn',image:'https://images.unsplash.com/photo-1578849278619-e73505e9610f'},
      {name:'Crackers',image:'https://images.unsplash.com/photo-1509440159596-0249088772ff'},
      {name:'Chocolate',image:'https://images.unsplash.com/photo-1549007994-cb92caebd54b'},
      {name:'Muffin',image:'https://images.unsplash.com/photo-1607958996333-41aef7caefaa'},
      {name:'Cupcake',image:'https://images.unsplash.com/photo-1486427944299-d1955d23e34d'},
      {name:'Candy',image:'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f'},
      {name:'Biscuits',image:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35'}
    ]
  };

  const dbCategories = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }

    acc[product.category].push(product);
    return acc;
  }, {});

  const activeCategories = Object.keys(dbCategories).length > 0 ? dbCategories : categories;

  const [selectedCategory, setSelectedCategory] = useState('Fruits');

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('cart');

    if (!savedCart) return {};

    const items = JSON.parse(savedCart);
    const cartObject = {};

    items.forEach((item) => {
      cartObject[item.name] = item.quantity;
    });

    return cartObject;
  });

  const updateQuantity = (productName, change, productImage, productPrice) => {
    setCart((prev) => {
      const current = prev[productName] || 0;
      const next = Math.max(0, Math.min(5, current + change));

      const updatedCart = { ...prev, [productName]: next };

      const cartItems = Object.entries(updatedCart)
        .filter(([, qty]) => qty > 0)
        .map(([name, quantity]) => ({
          name,
          quantity,
          image:
            Object.values(categories)
              .flat()
              .find((p) => p.name === name)?.image || productImage,
          price:
            Object.values(categories)
              .flat()
              .findIndex((p) => p.name === name) >= 0
              ? ((Object.values(categories)
                  .flat()
                  .findIndex((p) => p.name === name) % 10) + 1) * 25
              : productPrice,
        }));

      localStorage.setItem('cart', JSON.stringify(cartItems));

      return updatedCart;
    });
  };

  const descriptions = {
    Apple: 'Crisp and naturally sweet apples packed with fiber.',
    Banana: 'Fresh bananas rich in potassium and energy.',
    Mango: 'Juicy seasonal mangoes with tropical sweetness.',
    Orange: 'Vitamin C rich oranges with refreshing flavor.',
    Pineapple: 'Tangy pineapples perfect for juices and desserts.',
    Grapes: 'Seedless grapes ideal for healthy snacking.',
    Papaya: 'Fresh papaya known for digestive benefits.',
    Guava: 'Aromatic guavas loaded with vitamins and minerals.',
    Watermelon: 'Hydrating watermelon perfect for summer days.',
    Kiwi: 'Premium kiwi fruit with a sweet-tart taste.',
    Potato: 'Farm fresh potatoes suitable for every meal.',
    Tomato: 'Juicy tomatoes for curries, salads and sauces.',
    Onion: 'Flavorful onions essential for everyday cooking.',
    Carrot: 'Crunchy carrots rich in vitamin A.',
    Cabbage: 'Fresh cabbage ideal for salads and stir-fries.',
    Spinach: 'Leafy spinach packed with nutrients and iron.',
    Broccoli: 'Healthy broccoli florets rich in antioxidants.',
    Cauliflower: 'Fresh cauliflower perfect for versatile dishes.',
    Peas: 'Sweet green peas harvested for freshness.',
    Capsicum: 'Colorful capsicum great for salads and cooking.',
    Milk: 'Pure dairy milk sourced from trusted suppliers.',
    Cheese: 'Rich and creamy cheese for snacks and recipes.',
    Butter: 'Smooth butter with a rich creamy taste.',
    Paneer: 'Soft paneer ideal for Indian dishes.',
    Curd: 'Fresh curd prepared for daily nutrition.',
    Cream: 'Thick dairy cream for desserts and cooking.',
    Yogurt: 'Healthy yogurt with a smooth texture.',
    Ghee: 'Traditional ghee with authentic flavor.',
    Lassi: 'Refreshing lassi made from quality dairy.',
    Milkshake: 'Delicious milkshake loved by all ages.',
    Tea: 'Premium tea leaves for a refreshing brew.',
    Coffee: 'Aromatic coffee to kickstart your day.',
    Juice: 'Fruit juice packed with natural goodness.',
    Cola: 'Classic fizzy cola for instant refreshment.',
    'Energy Drink': 'Energy drink designed for active lifestyles.',
    Lemonade: 'Cool lemonade with citrus freshness.',
    'Green Tea': 'Healthy green tea with natural antioxidants.',
    Smoothie: 'Nutritious smoothie blended with fresh ingredients.',
    Soda: 'Sparkling soda for a refreshing experience.',
    'Cold Coffee': 'Chilled coffee beverage with rich flavor.',
    Chips: 'Crispy chips perfect for quick snacking.',
    Cookies: 'Fresh baked cookies with delightful taste.',
    Nachos: 'Crunchy nachos great with dips and sauces.',
    Popcorn: 'Light and crunchy popcorn for movie nights.',
    Crackers: 'Savory crackers perfect for tea-time snacks.',
    Chocolate: 'Premium chocolate with rich cocoa flavor.',
    Muffin: 'Soft muffins baked to perfection.',
    Cupcake: 'Sweet cupcakes topped with delicious flavor.',
    Candy: 'Colorful candies loved by kids and adults.',
    Biscuits: 'Crispy biscuits perfect with tea or coffee.'
  };

  const units = {
    Apple: 'per kg',
    Banana: 'per dozen',
    Mango: 'per kg',
    Orange: 'per kg',
    Pineapple: 'each',
    Grapes: 'per kg',
    Papaya: 'each',
    Guava: 'per kg',
    Watermelon: 'each',
    Kiwi: 'per box',

    Potato: 'per kg',
    Tomato: 'per kg',
    Onion: 'per kg',
    Carrot: 'per kg',
    Cabbage: 'each',
    Spinach: 'per bunch',
    Broccoli: 'each',
    Cauliflower: 'each',
    Peas: 'per kg',
    Capsicum: 'per kg',

    Milk: 'per litre',
    Cheese: 'per pack',
    Butter: 'per pack',
    Paneer: 'per 250g',
    Curd: 'per cup',
    Cream: 'per pack',
    Yogurt: 'per cup',
    Ghee: 'per litre',
    Lassi: 'per bottle',
    Milkshake: 'per bottle',

    Tea: 'per pack',
    Coffee: 'per pack',
    Juice: 'per litre',
    Cola: 'per bottle',
    'Energy Drink': 'per can',
    Lemonade: 'per bottle',
    'Green Tea': 'per pack',
    Smoothie: 'per bottle',
    Soda: 'per bottle',
    'Cold Coffee': 'per bottle',

    Chips: 'per pack',
    Cookies: 'per box',
    Nachos: 'per pack',
    Popcorn: 'per box',
    Crackers: 'per box',
    Chocolate: 'per bar',
    Muffin: 'each',
    Cupcake: 'each',
    Candy: 'per pack',
    Biscuits: 'per pack'
  };

  return (
    <>
      <Navbar />

      <section
        style={{
          padding: '50px 8%',
          minHeight: '100vh',
          background: '#f8fff8'
        }}
      >
        <div
          style={{
            textAlign: 'center',
            background: 'linear-gradient(135deg,#f8fff8,#eaf8ea)',
            borderRadius: '30px',
            padding: '50px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.12)',
            marginBottom: '50px'
          }}
        >
          <span style={{ color: '#4caf50', fontWeight: 'bold', letterSpacing: '2px' }}>
            PRODUCT COLLECTION
          </span>

          <h1 style={{
            color: '#17174f',
            fontSize: '56px',
            marginTop: '10px',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: '800'
          }}>
            Browse Categories
          </h1>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5,1fr)',
            gap: '20px',
            marginBottom: '60px'
          }}
        >
          {Object.keys(activeCategories).map((category) => (
            <div
              key={category}
              onClick={() => setSelectedCategory(category)}
              style={{
                cursor: 'pointer',
                padding: '30px',
                borderRadius: '24px',
                textAlign: 'center',
                background:
                  selectedCategory === category
                    ? 'linear-gradient(135deg,#4caf50,#2e7d32)'
                    : 'white',
                color: selectedCategory === category ? 'white' : '#17174f',
                boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                fontWeight: '700',
                fontSize: '20px',
                fontFamily: 'Poppins, sans-serif'
              }}
            >
              {category}
            </div>
          ))}
        </div>

        <div>
          <h2
            style={{
              color: '#17174f',
              fontSize: '42px',
              marginBottom: '30px'
            }}
          >
            {selectedCategory}
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))',
              gap: '25px'
            }}
          >
            {(activeCategories[selectedCategory] || []).map((product, index) => (
              <div
                key={product.name}
                style={{
                  background: 'white',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.08)'
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: '100%', height: '220px', objectFit: 'cover' }}
                />

                <div style={{ padding: '20px' }}>
                  <h3 style={{ color: '#17174f', fontFamily: 'Poppins, sans-serif', fontWeight: '700' }}>
                    {product.name}
                  </h3>

                  <p style={{ color: '#666', margin: '10px 0' }}>
                    {product.description || descriptions[product.name]}
                  </p>

                  <h4 style={{ color: '#4caf50', fontSize:'20px', fontWeight:'700' }}>
                    ₹{product.price || ((index + 1) * 25)}
                    <span style={{ color:'#666', fontSize:'14px', marginLeft:'6px' }}>
                      / {product.unit || units[product.name]}
                    </span>
                  </h4>

                  <div style={{ marginTop: '15px' }}>
                    {(cart[product.name] || 0) === 0 ? (
                      <button
                        onClick={() => updateQuantity(product.name, 1, product.image, product.price || ((index + 1) * 25))}
                        style={{
                          width: '100%',
                          border: 'none',
                          padding: '12px',
                          borderRadius: '50px',
                          background: 'linear-gradient(90deg,#4caf50,#2e7d32)',
                          color: 'white',
                          fontWeight: 'bold',
                          cursor: 'pointer'
                        }}
                      >
                        Add To Cart
                      </button>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          background: '#f3fff3',
                          borderRadius: '50px',
                          padding: '8px 15px'
                        }}
                      >
                        <button onClick={() => updateQuantity(product.name, -1, product.image, product.price || ((index + 1) * 25))} style={{ border:'none', background:'#4caf50', color:'white', width:'35px', height:'35px', borderRadius:'50%', cursor:'pointer' }}>-</button>
                        <span style={{ fontWeight:'bold', color:'#17174f' }}>{cart[product.name]}</span>
                        <button onClick={() => updateQuantity(product.name, 1, product.image, product.price || ((index + 1) * 25))} style={{ border:'none', background:'#4caf50', color:'white', width:'35px', height:'35px', borderRadius:'50%', cursor:'pointer' }}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Products;