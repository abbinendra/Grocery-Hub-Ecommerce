import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { calculateIndianChange } from '../utils/commerceAlgorithms';

function Cart() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [coupon, setCoupon] = useState('');

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showRazorpay, setShowRazorpay] = useState(false);
  const [showCOD, setShowCOD] = useState(false);
  const [cashTendered, setCashTendered] = useState('');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const discount = coupon.toUpperCase() === 'SAVE10' ? 10 : 0;
  const totalAmount = subtotal + 40 - discount;
  const tenderedAmount = cashTendered.trim() === '' ? NaN : Number(cashTendered);
  const totalSupportsCashChange = Number.isSafeInteger(totalAmount) && totalAmount >= 0;
  const cashIsValid = Number.isSafeInteger(tenderedAmount) && tenderedAmount >= 0;
  const changeAmount = cashIsValid && totalSupportsCashChange
    ? tenderedAmount - totalAmount
    : null;
  const changeBreakdown = changeAmount !== null && changeAmount >= 0
    ? calculateIndianChange(changeAmount)
    : null;

  const createOrder = async (paymentMethod) => {
    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login first');
      return false;
    }

    await axios.post(
      'http://localhost:5000/api/orders',
      {
        products: cartItems.map((item) => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
        totalAmount,
        paymentMethod,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return true;
  };

  const handleCOD = async () => {
    if (!totalSupportsCashChange || !cashIsValid || changeAmount < 0 || !changeBreakdown) {
      return;
    }

    try {
      const orderCreated = await createOrder('Cash On Delivery');
      if (!orderCreated) return;
      setCartItems([]);
      localStorage.removeItem('cart');
      setShowCOD(false);
      setShowSuccess(true);
    } catch (error) {
      console.error('Failed to place COD order:', error);
      alert('Failed to place order');
    }
  };

  const handleFakePayment = async () => {
    try {
      await createOrder('Razorpay UPI');
      setCartItems([]);
      localStorage.removeItem('cart');
      setShowRazorpay(false);
      setShowSuccess(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed');
    }
  };

  const descriptions = {
    Apple: 'Crisp and naturally sweet apples packed with fiber.',
    Potato: 'Farm fresh potatoes suitable for every meal.',
    Milk: 'Pure dairy milk sourced from trusted suppliers.',
    Coffee: 'Aromatic coffee to kickstart your day.',
    Chips: 'Crispy chips perfect for quick snacking.'
  };

  const units = {
    Apple: 'per kg',
    Potato: 'per kg',
    Milk: 'per litre',
    Coffee: 'per pack',
    Chips: 'per pack'
  };

  const updateQuantity = (name, change) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.name === name
          ? {
              ...item,
              quantity: Math.min(5, Math.max(1, item.quantity + change))
            }
          : item
      )
    );
  };

  const removeItem = (name) => {
    setCartItems((prev) => prev.filter((item) => item.name !== name));
  };

  return (
    <>
      <Navbar />

      <section
        style={{
          padding: '50px 8%',
          background: '#f8fff8',
          minHeight: '100vh'
        }}
      >
        <div
          style={{
            background: 'linear-gradient(135deg,#f8fff8,#eaf8ea)',
            borderRadius: '30px',
            padding: '50px',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0,0,0,0.12)',
            marginBottom: '40px'
          }}
        >
          <span style={{ color: '#4caf50', fontWeight: '700', letterSpacing: '2px' }}>
            YOUR CART
          </span>

          <h1
            style={{
              color: '#17174f',
              fontSize: '56px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: '800'
            }}
          >
            Shopping Cart
          </h1>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: cartItems.length === 0 ? '1fr' : '1.8fr 1fr',
            gap: '30px'
          }}
        >
          <div>
            {cartItems.length === 0 ? (
              <div
                style={{
                  minHeight: '420px',
                  background: 'linear-gradient(135deg,#ffffff,#f5fff5)',
                  borderRadius: '35px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textAlign: 'center',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
                  border: '1px solid #e8f5e9',
                  padding: '40px'
                }}
              >
                <div
                  style={{
                    width: '110px',
                    height: '110px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg,#4caf50,#2e7d32)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '48px',
                    boxShadow: '0 20px 40px rgba(76,175,80,0.3)',
                    marginBottom: '20px'
                  }}
                >
                  🛒
                </div>

                <span
                  style={{
                    color: '#4caf50',
                    fontWeight: '800',
                    letterSpacing: '3px',
                    marginBottom: '15px'
                  }}
                >
                  CART EMPTY
                </span>

                <h2
                  style={{
                    color: '#17174f',
                    fontSize: '34px',
                    marginBottom: '15px',
                    fontFamily: 'Poppins, sans-serif'
                  }}
                >
                  Your Basket Awaits
                </h2>

                <p
                  style={{
                    color: '#666',
                    maxWidth: '550px',
                    lineHeight: '1.8',
                    fontSize: '17px',
                    marginBottom: '20px'
                  }}
                >
                  Fresh fruits, vegetables, dairy products and everyday essentials are waiting for you. Add products from our collection and build your perfect grocery basket.
                </p>

                <a
                  href='/products'
                  style={{
                    textDecoration: 'none',
                    background: 'linear-gradient(90deg,#4caf50,#2e7d32)',
                    color: 'white',
                    padding: '16px 36px',
                    borderRadius: '50px',
                    fontWeight: '700',
                    boxShadow: '0 15px 30px rgba(76,175,80,0.25)'
                  }}
                >
                  Explore Products
                </a>
              </div>
            ) : (
              cartItems.map((item) => (
              <div
                key={item.name}
                style={{
                  background: 'white',
                  borderRadius: '30px',
                  padding: '25px',
                  marginBottom: '25px',
                  boxShadow: '0 15px 35px rgba(0,0,0,0.08)',
                  border: '1px solid #eef5ee'
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '140px 1fr auto',
                    gap: '25px',
                    alignItems: 'center'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '140px',
                      height: '140px',
                      objectFit: 'cover',
                      borderRadius: '24px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }}
                  />

                  <div>
                    <span
                      style={{
                        background: '#f0fff0',
                        color: '#4caf50',
                        padding: '8px 14px',
                        borderRadius: '30px',
                        fontSize: '12px',
                        fontWeight: '700'
                      }}
                    >
                      WAREHOUSE FRESH
                    </span>

                    <h2
                      style={{
                        color: '#17174f',
                        marginTop: '15px',
                        marginBottom: '10px',
                        fontSize: '28px'
                      }}
                    >
                      {item.name}
                    </h2>

                    <p style={{ color: '#666', marginBottom: '15px' }}>
                      {descriptions[item.name]}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}
                    >
                      <button
                        disabled={item.quantity <= 1}
                        onClick={() => updateQuantity(item.name,-1)}
                        style={{ width:'40px', height:'40px', border:'none', borderRadius:'50%', background:'#4caf50', color:'white', opacity: item.quantity <= 1 ? 0.5 : 1, cursor:'pointer', fontSize:'18px' }}
                      >-</button>

                      <span style={{ fontWeight:'800', fontSize:'18px', minWidth:'30px', textAlign:'center' }}>
                        {item.quantity}
                      </span>

                      <button
                        disabled={item.quantity >= 5}
                        onClick={() => updateQuantity(item.name,1)}
                        style={{ width:'40px', height:'40px', border:'none', borderRadius:'50%', background:'#4caf50', color:'white', opacity: item.quantity >= 5 ? 0.5 : 1, cursor:'pointer', fontSize:'18px' }}
                      >+</button>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <h2 style={{ color:'#4caf50', marginBottom:'8px' }}>
                      ₹{item.price * item.quantity}
                    </h2>

                    <p style={{ color:'#666', fontSize:'14px', marginBottom:'15px' }}>
                      ₹{item.price} / {units[item.name]}
                    </p>

                    <button
                      onClick={() => removeItem(item.name)}
                      style={{
                        border:'none',
                        background:'#dc3545',
                        color:'white',
                        padding:'12px 20px',
                        borderRadius:'50px',
                        cursor:'pointer',
                        fontWeight:'700'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
          <div
            style={{
              background: 'linear-gradient(135deg,#17174f,#222266)',
              color: 'white',
              padding: '30px',
              borderRadius: '30px',
              height: 'fit-content',
              boxShadow: '0 20px 40px rgba(0,0,0,0.15)'
            }}
          >
            <h2 style={{ marginBottom: '25px', fontSize:'32px' }}>Order Summary</h2>

            <div style={{ marginBottom:'20px' }}>
              <input
                type='text'
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder='Enter Coupon Code'
                style={{
                  width:'100%',
                  padding:'12px',
                  borderRadius:'12px',
                  border:'none'
                }}
              />
            </div>

            <div style={{ marginBottom:'20px' }}>
              {cartItems.map((item) => (
                <div
                  key={item.name}
                  style={{
                    display:'flex',
                    justifyContent:'space-between',
                    marginBottom:'10px',
                    fontSize:'15px'
                  }}
                >
                  <span>
                    {item.name} ({units[item.name]}) × {item.quantity}
                  </span>
                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}

              <hr style={{ margin:'15px 0' }} />
            </div>

            <div style={{ marginBottom: '15px' }}>
              Subtotal: ₹{subtotal}
            </div>

            <div style={{ marginBottom:'15px', color:'#4caf50' }}>
              Coupon Discount: ₹{discount}
            </div>

            <div style={{ marginBottom: '15px' }}>
              Delivery: ₹40
            </div>

            <hr />

            <h2 style={{ marginTop: '20px', color: '#4caf50' }}>
              Total: ₹{totalAmount}
            </h2>

            <button
              disabled={cartItems.length === 0}
              onClick={() => setShowPaymentModal(true)}
              style={{
                width: '100%',
                marginTop: '25px',
                padding: '15px',
                border: 'none',
                borderRadius: '50px',
                background: cartItems.length === 0 ? '#bdbdbd' : 'linear-gradient(90deg,#4caf50,#2e7d32)',
                color: 'white',
                fontSize: '18px',
                fontWeight: '700',
                cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer',
                boxShadow: '0 10px 25px rgba(76,175,80,0.3)',
                transition:'0.3s ease'
              }}
            >
              Proceed To Payment
            </button>

            <p style={{ marginTop: '15px', opacity: 0.8 }}>
              Choose Cash On Delivery or Online Payment.
            </p>
          </div>
          )}
        </div>
      {/* Payment Modal */}
      {showPaymentModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:9999 }}>
          <div style={{ background:'white', padding:'40px', borderRadius:'30px', width:'420px', textAlign:'center' }}>
            <h2 style={{ color:'#17174f', marginBottom:'25px' }}>Choose Payment Method</h2>

            <button
              onClick={() => {
                setShowPaymentModal(false);
                setCashTendered('');
                setShowCOD(true);
              }}
              style={{ width:'100%', padding:'15px', marginBottom:'15px', border:'none', borderRadius:'50px', background:'linear-gradient(90deg,#4caf50,#2e7d32)', color:'white', fontWeight:'700', cursor:'pointer' }}
            >
              Cash On Delivery
            </button>

            <button
              onClick={() => {
                setShowPaymentModal(false);
                setShowRazorpay(true);
              }}
              style={{ width:'100%', padding:'15px', border:'none', borderRadius:'50px', background:'#17174f', color:'white', fontWeight:'700', cursor:'pointer' }}
            >
              Online Payment
            </button>
          </div>
        </div>
      )}

      {/* COD cash and greedy change calculation */}
      {showCOD && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:9999 }}>
          <div style={{ background:'white', padding:'40px', borderRadius:'30px', width:'440px', textAlign:'center' }}>
            <h2 style={{ color:'#17174f', marginBottom:'10px' }}>Cash On Delivery</h2>
            <p style={{ color:'#666', marginTop:0 }}>Order total: <strong>₹{totalAmount}</strong></p>
            <label htmlFor='cash-tendered' style={{ display:'block', textAlign:'left', color:'#17174f', fontWeight:'700', marginBottom:'8px' }}>
              Cash provided to the delivery partner
            </label>
            <input
              id='cash-tendered'
              aria-label='Cash provided'
              type='number'
              min='0'
              step='1'
              value={cashTendered}
              onChange={(event) => setCashTendered(event.target.value)}
              placeholder='Enter whole rupees'
              style={{ width:'100%', boxSizing:'border-box', padding:'13px', borderRadius:'12px', border:'1px solid #c8dfc8', marginBottom:'15px' }}
            />
            {!totalSupportsCashChange && (
              <p role='alert' style={{ color:'#c62828', fontWeight:'700' }}>COD change is available only for whole-rupee order totals.</p>
            )}
            {cashTendered !== '' && !cashIsValid && (
              <p role='alert' style={{ color:'#c62828', fontWeight:'700' }}>Enter a valid whole-rupee cash amount.</p>
            )}
            {cashIsValid && totalSupportsCashChange && changeAmount < 0 && (
              <p role='alert' style={{ color:'#c62828', fontWeight:'700' }}>Insufficient cash. Please provide at least ₹{totalAmount}.</p>
            )}
            {changeBreakdown && (
              <div style={{ textAlign:'left', background:'#f4fff4', borderRadius:'15px', padding:'16px', marginBottom:'18px' }}>
                {changeAmount === 0 ? (
                  <strong style={{ color:'#2e7d32' }}>Exact payment — no change required.</strong>
                ) : (
                  <>
                    <strong style={{ color:'#2e7d32' }}>Change to return: ₹{changeAmount}</strong>
                    <div style={{ marginTop:'10px', color:'#333' }}>
                      {changeBreakdown.map(({ denomination, count }) => (
                        <div key={denomination}>₹{denomination} × {count}</div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
            <div style={{ display:'flex', gap:'12px' }}>
              <button onClick={() => setShowCOD(false)} style={{ flex:1, padding:'14px', border:'none', borderRadius:'50px', background:'#eef5ee', color:'#17174f', fontWeight:'700', cursor:'pointer' }}>Cancel</button>
              <button
                disabled={!changeBreakdown}
                onClick={handleCOD}
                style={{ flex:1, padding:'14px', border:'none', borderRadius:'50px', background: changeBreakdown ? 'linear-gradient(90deg,#4caf50,#2e7d32)' : '#bdbdbd', color:'white', fontWeight:'700', cursor: changeBreakdown ? 'pointer' : 'not-allowed' }}
              >
                Confirm COD Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Razorpay Modal */}
      {showRazorpay && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.65)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:9999 }}>
          <div style={{ width:'1100px', height:'650px', background:'white', borderRadius:'20px', overflow:'hidden', display:'grid', gridTemplateColumns:'320px 260px 1fr' }}>

            <div style={{ background:'linear-gradient(135deg,#184d2d,#2d6a3f)', color:'white', padding:'25px', display:'flex', flexDirection:'column' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'10px' }}>
                <div style={{ width:'48px', height:'48px', borderRadius:'12px', background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:'800', fontSize:'22px' }}>
                  R
                </div>
                <div>
                  <h2 style={{ margin:0, fontFamily:'Poppins,sans-serif', fontWeight:'700' }}>Razorpay</h2>
                  <p style={{ opacity:0.8, margin:0 }}>Razorpay Trusted Business</p>
                </div>
              </div>

              <div style={{ background:'white', color:'#17174f', borderRadius:'15px', padding:'20px', marginTop:'25px' }}>
                <p>Price Summary</p>
                <h1>₹{totalAmount}</h1>
              </div>

              <div style={{ background:'rgba(255,255,255,0.15)', padding:'16px', borderRadius:'15px', marginTop:'15px' }}>
                Using as +91 99999 99999
              </div>

              <div style={{ background:'rgba(255,255,255,0.15)', padding:'16px', borderRadius:'15px', marginTop:'15px' }}>
                Offers on UPI
              </div>

              <div style={{ marginTop:'auto', textAlign:'center', fontSize:'120px' }}>
                🛍️
              </div>
            </div>

            <div style={{ borderRight:'1px solid #eee', padding:'25px' }}>
            <h3 style={{ marginBottom:'25px', fontFamily:'Poppins,sans-serif', color:'#17174f' }}>
              Payment Options
            </h3>

              <div style={{ background:'#eef8ee', padding:'16px', borderRadius:'12px', marginBottom:'15px', fontWeight:'700', color:'#2e7d32' }}>
                UPI
              </div>

              <div style={{ padding:'16px', borderRadius:'12px', marginBottom:'15px', cursor:'pointer' }}>
                Cards
              </div>

              <div style={{ padding:'16px', borderRadius:'12px', marginBottom:'15px', cursor:'pointer' }}>
                Net Banking
              </div>

              <div style={{ padding:'16px', borderRadius:'12px', marginBottom:'15px', cursor:'pointer' }}>
                Wallets
              </div>

              <div style={{ padding:'16px', borderRadius:'12px', cursor:'pointer' }}>
                Pay Later
              </div>
            </div>

            <div style={{ padding:'25px', display:'flex', flexDirection:'column' }}>
              <div style={{ background:'#f4faf4', padding:'15px', borderRadius:'12px', marginBottom:'25px', fontWeight:'700' }}>
                UPTO ₹200 Cashback
              </div>

              <h3 style={{ fontFamily:'Poppins,sans-serif', color:'#17174f', fontSize:'24px' }}>
                UPI QR Payment
              </h3>

              <div style={{ display:'flex', gap:'30px', alignItems:'center', marginTop:'25px' }}>
                <img
                  src='https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=GroceryHubDemoPayment'
                  alt='QR Code'
                  style={{
                    width:'220px',
                    height:'220px',
                    borderRadius:'10px',
                    background:'white',
                    padding:'8px',
                    boxShadow:'0 10px 20px rgba(0,0,0,0.1)'
                  }}
                />

                <div>
                  <p style={{ marginBottom:'20px', fontWeight:'700' }}>SCAN WITH ANY APP</p>
                  <div style={{ display:'flex', gap:'10px', fontSize:'30px', marginBottom:'20px' }}>
                    <span>🟢</span>
                    <span>🟣</span>
                    <span>⚫</span>
                    <span>🔵</span>
                  </div>
                  <div style={{ background:'#eef8ee', color:'#2e7d32', padding:'10px 15px', borderRadius:'30px', display:'inline-block' }}>
                    Upto ₹200 Cashback
                  </div>
                </div>
              </div>

              <button
                onClick={handleFakePayment}
                style={{ marginTop:'auto', width:'100%', padding:'18px', border:'none', borderRadius:'50px', background:'#3395ff', color:'white', fontWeight:'800', fontSize:'18px', cursor:'pointer' }}
              >
                Pay ₹{totalAmount}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.55)', display:'flex', justifyContent:'center', alignItems:'center', zIndex:9999 }}>
          <div style={{ background:'white', padding:'50px', borderRadius:'30px', width:'450px', textAlign:'center' }}>
            <div style={{ fontSize:'90px', color:'#4caf50', animation:'successPop 0.6s ease' }}>
              ✓
            </div>
            <h1 style={{ color:'#4caf50' }}>Order Successful</h1>
            <p style={{ color:'#666' }}>Your order has been placed successfully.</p>
            <button
              onClick={() => setShowSuccess(false)}
              style={{ marginTop:'20px', padding:'14px 30px', border:'none', borderRadius:'50px', background:'#4caf50', color:'white', cursor:'pointer' }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      </section>

      <Footer />
    </>
  );
}

export default Cart;
