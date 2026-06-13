import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Orders() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/login');
    }
  }, [token, navigate]);

  if (!token) {
    return null;
  }

  const [openOrder, setOpenOrder] = useState(null);
  const [sortOrder, setSortOrder] = useState('latest');

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          'http://localhost:5000/api/orders/my-orders',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const formattedOrders = res.data.map((order) => ({
          id: order._id.slice(-6).toUpperCase(),
          date: new Date(order.createdAt).toLocaleDateString(),
          time: new Date(order.createdAt).toLocaleTimeString(),
          amount: `₹${order.totalAmount}`,
          status: order.status || 'Processing',
          paymentMode: order.paymentMethod,
          items: order.products.map(
            (item) => `${item.name} (${item.quantity})`
          ),
        }));

        setOrders(formattedOrders);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ minHeight:'70vh', display:'flex', justifyContent:'center', alignItems:'center', fontSize:'24px', fontWeight:'700', color:'#17174f' }}>
          Loading Orders...
        </div>
        <Footer />
      </>
    );
  }

  const sortedOrders = [...orders].sort((a, b) => {
    return sortOrder === 'latest'
      ? b.id.localeCompare(a.id)
      : a.id.localeCompare(b.id);
  });

  return (
    <>
      <Navbar />

      <section style={{ padding:'50px 8%', background:'#f8fff8', minHeight:'100vh' }}>
        <div
          style={{
            background:'linear-gradient(135deg,#f8fff8,#eaf8ea)',
            borderRadius:'35px',
            padding:'50px',
            textAlign:'center',
            boxShadow:'0 20px 50px rgba(0,0,0,0.12)',
            marginBottom:'40px'
          }}
        >
          <span style={{ color:'', fontWeight:'700', letterSpacing:'2px' }}>
            ORDER HISTORY
          </span>

          <h1 style={{ color:'#17174f', fontSize:'56px', fontFamily:'Poppins,sans-serif', fontWeight:'800' }}>
            Your Previous Orders
          </h1>
        </div>

        <div
          style={{
            display:'flex',
            justifyContent:'flex-end',
            marginBottom:'25px'
          }}
        >
          <button
            onClick={() => setSortOrder(sortOrder === 'latest' ? 'oldest' : 'latest')}
            style={{
              border:'none',
              background:'#17174f',
              color:'white',
              padding:'14px 22px',
              borderRadius:'50px',
              fontWeight:'700',
              cursor:'pointer',
              boxShadow:'0 10px 25px rgba(23,23,79,0.15)'
            }}
          >
            Sort: {sortOrder === 'latest' ? 'Latest First' : 'Oldest First'}
          </button>
        </div>

        {sortedOrders.length === 0 && (
          <div
            style={{
              background:'white',
              padding:'60px',
              borderRadius:'30px',
              textAlign:'center',
              boxShadow:'0 15px 35px rgba(0,0,0,0.08)',
              marginBottom:'30px'
            }}
          >
            <h2 style={{ color:'#17174f' }}>No Orders Yet</h2>
            <p style={{ color:'#666' }}>Place your first order to see it here.</p>
          </div>
        )}

        {sortedOrders.map((order) => (
          <div
            key={order.id}
            style={{
              background:'linear-gradient(135deg,#ffffff,#fcfffc)',
              borderRadius:'32px',
              padding:'32px',
              marginBottom:'30px',
              boxShadow:'0 20px 45px rgba(0,0,0,0.08)',
              border:'1px solid #e8f0e8',
              position:'relative',
              overflow:'hidden'
            }}
          >

            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'25px' }}>

              <div style={{ display:'flex', alignItems:'center', gap:'20px' }}>
                <div
                  style={{
                    width:'70px',
                    height:'70px',
                    borderRadius:'20px',
                    color:'white',
                    display:'flex',
                    justifyContent:'center',
                    alignItems:'center',
                    fontSize:'28px',
                    fontWeight:'800'
                  }}
                >
                  📦
                </div>

                <div>
                  <h2 style={{ color:'#17174f', margin:'0 0 8px 0' }}>
                    Order #{order.id}
                  </h2>

                  <p style={{ color:'#666', margin:0 }}>
                    {order.date} • {order.time}
                  </p>
                </div>
              </div>

              <div style={{ display:'flex', gap:'15px', flexWrap:'wrap' }}>
                <div style={{ background:'#f4fff4', padding:'12px 18px', borderRadius:'30px' }}>
                  <strong style={{ color:'#2e7d32' }}>{order.status}</strong>
                </div>

                <div style={{ background:'#f5f6ff', padding:'12px 18px', borderRadius:'30px' }}>
                  <strong style={{ color:'#17174f' }}>{order.paymentMode}</strong>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop:'25px',
                display:'grid',
                gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',
                gap:'15px'
              }}
            >
              <div style={{ background:'white', boxShadow:'0 8px 20px rgba(0,0,0,0.05)', padding:'18px', borderRadius:'18px' }}>
                <p style={{ color:'#666', margin:'0 0 8px 0' }}>Amount Paid</p>
                <h3 style={{ color:'#4caf50', margin:0 }}>{order.amount}</h3>
              </div>

              <div style={{ background:'white', boxShadow:'0 8px 20px rgba(0,0,0,0.05)', padding:'18px', borderRadius:'18px' }}>
                <p style={{ color:'#666', margin:'0 0 8px 0' }}>Items</p>
                <h3 style={{ color:'#17174f', margin:0 }}>{order.items.length}</h3>
              </div>

              <div style={{ background:'white', boxShadow:'0 8px 20px rgba(0,0,0,0.05)', padding:'18px', borderRadius:'18px' }}>
                <p style={{ color:'#666', margin:'0 0 8px 0' }}>Delivery Status</p>
                <h3 style={{ color:'#2e7d32', margin:0 }}>Completed</h3>
              </div>
            </div>

            <div style={{ display:'flex', gap:'15px', marginTop:'25px', flexWrap:'wrap' }}>
              <button
                onClick={() => setOpenOrder(openOrder === order.id ? null : order.id)}
                style={{
                  border:'none',
                  background:'#17174f',
                  color:'white',
                  padding:'14px 24px',
                  borderRadius:'50px',
                  cursor:'pointer',
                  fontWeight:'700'
                }}
              >
                {openOrder === order.id ? 'Hide Items' : 'View Item List'}
              </button>

              <button
                style={{
                  border:'none',
                  background:'linear-gradient(90deg,#4caf50,#2e7d32)',
                  color:'white',
                  padding:'14px 24px',
                  borderRadius:'50px',
                  cursor:'pointer',
                  fontWeight:'700'
                }}
              >
                Download Receipt
              </button>
            </div>

            {openOrder === order.id && (
              <div
                style={{
                  marginTop:'25px',
                  background:'white',
                  boxShadow:'inset 0 0 0 1px #eef5ee',
                  borderRadius:'22px',
                  padding:'22px'
                }}
              >
                <h3 style={{ color:'#17174f', marginBottom:'15px' }}>
                  Ordered Items
                </h3>

                {order.items.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display:'flex',
                      justifyContent:'space-between',
                      padding:'14px 0',
                      borderBottom:'1px solid #e5e5e5'
                    }}
                  >
                    <span>{item}</span>
                    <span style={{ color:'#4caf50', fontWeight:'700' }}>Delivered</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      <Footer />
    </>
  );
}

export default Orders;