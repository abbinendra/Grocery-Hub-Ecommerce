import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import axios from 'axios';
import {
  buildPriceBST,
  mergeSortByPrice,
  productsInPriceRange,
  toValidPrice
} from '../utils/commerceAlgorithms';

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };

    fetchProducts();
  }, []);

  // Group products coming from MongoDB by category
  const dbCategories = products.reduce((acc, product) => {
    const category = product.category || 'Uncategorized';

    if (!acc[category]) {
      acc[category] = [];
    }

    acc[category].push(product);

    return acc;
  }, {});

  const categoryNames = Object.keys(dbCategories);

  const [selectedCategory, setSelectedCategory] = useState('');
  const [minimumPrice, setMinimumPrice] = useState('');
  const [maximumPrice, setMaximumPrice] = useState('');
  const [sortLowToHigh, setSortLowToHigh] = useState(false);

  const activeCategory = categoryNames.includes(selectedCategory)
    ? selectedCategory
    : (categoryNames[0] || '');
  const selectedProducts = dbCategories[activeCategory] || [];
  const hasPriceRange = minimumPrice !== '' || maximumPrice !== '';
  const parsedMinimum = minimumPrice === '' ? 0 : Number(minimumPrice);
  const parsedMaximum = maximumPrice === '' ? Infinity : Number(maximumPrice);
  const priceRangeIsValid = Number.isFinite(parsedMinimum)
    && (maximumPrice === '' || Number.isFinite(parsedMaximum))
    && parsedMinimum >= 0
    && parsedMaximum >= 0
    && parsedMinimum <= parsedMaximum;

  const priceTree = buildPriceBST(selectedProducts);

  const priceFilteredProducts = hasPriceRange
    ? (priceRangeIsValid
      ? productsInPriceRange(priceTree, parsedMinimum, parsedMaximum)
      : [])
    : selectedProducts;

  const displayedProducts = sortLowToHigh
    ? mergeSortByPrice(priceFilteredProducts.filter((product) => toValidPrice(product.price) !== null))
      .concat(priceFilteredProducts.filter((product) => toValidPrice(product.price) === null))
    : priceFilteredProducts;

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('cart');

      if (!savedCart) {
        return {};
      }

      const items = JSON.parse(savedCart);
      const cartObject = {};

      if (Array.isArray(items)) {
        items.forEach((item) => {
          if (item.name) {
            cartObject[item.name] = item.quantity || 0;
          }
        });
      }

      return cartObject;
    } catch (error) {
      console.error('Failed to load cart:', error);
      return {};
    }
  });

  const updateQuantity = (product, change) => {
    setCart((prev) => {
      const currentQuantity = prev[product.name] || 0;

      const nextQuantity = Math.max(
        0,
        Math.min(5, currentQuantity + change)
      );

      const updatedCart = { ...prev };

      if (nextQuantity === 0) {
        delete updatedCart[product.name];
      } else {
        updatedCart[product.name] = nextQuantity;
      }

      // Build cart using the actual MongoDB product data
      const cartItems = Object.entries(updatedCart).map(
        ([name, quantity]) => {
          const dbProduct = products.find(
            (item) => item.name === name
          );

          return {
            name,
            quantity,
            image: dbProduct?.image || '',
            price: dbProduct?.price || 0,
            unit: dbProduct?.unit || '',
            category: dbProduct?.category || ''
          };
        }
      );

      localStorage.setItem('cart', JSON.stringify(cartItems));

      return updatedCart;
    });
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
        {/* Header */}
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
          <span
            style={{
              color: '#4caf50',
              fontWeight: 'bold',
              letterSpacing: '2px'
            }}
          >
            PRODUCT COLLECTION
          </span>

          <h1
            style={{
              color: '#17174f',
              fontSize: '56px',
              marginTop: '10px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: '800'
            }}
          >
            Browse Categories
          </h1>
        </div>

        {/* Categories */}
        {categoryNames.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5,1fr)',
              gap: '20px',
              marginBottom: '60px'
            }}
          >
            {categoryNames.map((category) => (
              <div
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  cursor: 'pointer',
                  padding: '30px',
                  borderRadius: '24px',
                  textAlign: 'center',
                  background:
                    activeCategory === category
                      ? 'linear-gradient(135deg,#4caf50,#2e7d32)'
                      : 'white',
                  color:
                    activeCategory === category
                      ? 'white'
                      : '#17174f',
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
        )}

        {products.length > 0 && (
          <div className='Phases'
            style={{
              background: 'white',
              borderRadius: '20px',
              padding: '20px',
              marginBottom: '35px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              alignItems: 'center'
            }}
          >
            <strong style={{ color: '#17174f' }}>Price range</strong>
            <input
              aria-label='Minimum price'
              type='number'
              min='0'
              step='any'
              value={minimumPrice}
              onChange={(event) => setMinimumPrice(event.target.value)}
              placeholder='Min ₹'
              style={{ padding: '10px', borderRadius: '10px', border: '1px solid #c8dfc8', width: '110px' }}
            />
            <span>to</span>
            <input
              aria-label='Maximum price'
              type='number'
              min='0'
              step='any'
              value={maximumPrice}
              onChange={(event) => setMaximumPrice(event.target.value)}
              placeholder='Max ₹'
              style={{ padding: '10px', borderRadius: '10px', border: '1px solid #c8dfc8', width: '110px' }}
            />
            <button
              type='button'
              onClick={() => {
                setMinimumPrice('');
                setMaximumPrice('');
              }}
              style={{ marginLeft:'44vw',border: 'none', background: '#eef5ee', color: '#17174f', padding: '10px 14px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700' }}
            >
              Clear range
            </button>
            <button
              type='button'
              onClick={() => setSortLowToHigh((current) => !current)}
              style={{ border: 'none', background: sortLowToHigh ? '#2e7d32' : '#17174f', color: 'white', padding: '10px 14px', borderRadius: '20px', cursor: 'pointer', fontWeight: '700' }}
            >
              {sortLowToHigh ? 'Sorted: low to high' : 'Sort: low to high'}
            </button>
            {hasPriceRange && !priceRangeIsValid && (
              <span role='alert' style={{ color: '#c62828', fontWeight: '700' }}>
                Enter a valid non-negative range (minimum cannot exceed maximum).
              </span>
            )}
          </div>
        )}

        {/* Products */}
        <div>
          <h2
            style={{
              color: '#17174f',
              fontSize: '42px',
              marginBottom: '30px'
            }}
          >
            {activeCategory || 'Products'}
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit,minmax(250px,1fr))',
              gap: '25px'
            }}
          >
            {displayedProducts.map(
              (product) => (
                <div
                  key={
                    product._id ||
                    product.id ||
                    product.name
                  }
                  style={{
                    background: 'white',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    boxShadow:
                      '0 10px 25px rgba(0,0,0,0.08)'
                  }}
                >
                  {/* Product Image */}
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: '100%',
                      height: '220px',
                      objectFit: 'cover'
                    }}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src =
                        'https://via.placeholder.com/400x300?text=No+Image';
                    }}
                  />

                  <div style={{ padding: '20px' }}>
                    {/* Product Name */}
                    <h3
                      style={{
                        color: '#17174f',
                        fontFamily:
                          'Poppins, sans-serif',
                        fontWeight: '700'
                      }}
                    >
                      {product.name}
                    </h3>

                    {/* Product Description */}
                    <p
                      style={{
                        color: '#666',
                        margin: '10px 0'
                      }}
                    >
                      {product.description ||
                        'No description available.'}
                    </p>

                    {/* Product Price */}
                    <h4
                      style={{
                        color: '#4caf50',
                        fontSize: '20px',
                        fontWeight: '700'
                      }}
                    >
                      ₹{product.price}

                      {product.unit && (
                        <span
                          style={{
                            color: '#666',
                            fontSize: '14px',
                            marginLeft: '6px'
                          }}
                        >
                          / {product.unit}
                        </span>
                      )}
                    </h4>

                    {/* Cart Controls */}
                    <div style={{ marginTop: '15px' }}>
                      {(cart[product.name] || 0) === 0 ? (
                        <button
                          onClick={() =>
                            updateQuantity(product, 1)
                          }
                          style={{
                            width: '100%',
                            border: 'none',
                            padding: '12px',
                            borderRadius: '50px',
                            background:
                              'linear-gradient(90deg,#4caf50,#2e7d32)',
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
                            justifyContent:
                              'space-between',
                            alignItems: 'center',
                            background: '#f3fff3',
                            borderRadius: '50px',
                            padding: '8px 15px'
                          }}
                        >
                          <button
                            onClick={() =>
                              updateQuantity(product, -1)
                            }
                            style={{
                              border: 'none',
                              background: '#4caf50',
                              color: 'white',
                              width: '35px',
                              height: '35px',
                              borderRadius: '50%',
                              cursor: 'pointer'
                            }}
                          >
                            -
                          </button>

                          <span
                            style={{
                              fontWeight: 'bold',
                              color: '#17174f'
                            }}
                          >
                            {cart[product.name]}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(product, 1)
                            }
                            style={{
                              border: 'none',
                              background: '#4caf50',
                              color: 'white',
                              width: '35px',
                              height: '35px',
                              borderRadius: '50%',
                              cursor: 'pointer'
                            }}
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          {/* No Products */}
          {products.length === 0 && (
            <p
              style={{
                textAlign: 'center',
                color: '#666',
                marginTop: '40px',
                fontSize: '18px'
              }}
            >
              No products found in the database.
            </p>
          )}

          {products.length > 0 && displayedProducts.length === 0 && (
            <p style={{ textAlign: 'center', color: '#666', marginTop: '40px', fontSize: '18px' }}>
              {priceRangeIsValid
                ? 'No products match this price range.'
                : 'Enter a valid price range to see matching products.'}
            </p>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Products;
