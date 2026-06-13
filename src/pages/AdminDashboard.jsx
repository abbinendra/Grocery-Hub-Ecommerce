import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    codOrders: 0,
    onlineOrders: 0,
  });
  const [orders, setOrders] = useState([]);
  const [showOrders, setShowOrders] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editedStocks, setEditedStocks] = useState({});
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: '',
    description: '',
    image: '',
    unit: '',
    price: '',
    stock: 100,
  });

  useEffect(() => {
    fetchProducts();
    fetchStats();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/products');
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchStats = async () => {
    try {
      const { data } = await axios.get(
        'http://localhost:5000/api/orders/admin/stats'
      );

      setStats(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/orders');
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}/status`, {
        status,
      });

      fetchOrders();
      fetchStats();
    } catch (error) {
      console.error(error);
    }
  };

  const updateStock = async (id) => {
    try {
      const value = editedStocks[id];

      const { data } = await axios.put(
        `http://localhost:5000/api/products/${id}`,
        { stock: Number(value) }
      );

      setProducts((prev) =>
        prev.map((product) =>
          product._id === id ? data : product
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const addProduct = async () => {
    try {
      await axios.post('http://localhost:5000/api/products', {
        name: newProduct.name,
        category: newProduct.category,
        description: newProduct.description,
        image: newProduct.image,
        price: Number(newProduct.price),
        unit: newProduct.unit,
        stock: Number(newProduct.stock),
        status: Number(newProduct.stock) === 0 ? 'Out Of Stock' : 'In Stock',
      });

      setShowAddProduct(false);
      setNewProduct({
        name: '',
        category: '',
        description: '',
        image: '',
        unit: '',
        price: '',
        stock: 100,
      });
      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, item) => sum + Number(item.stock), 0);

  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {});

  const deleteProduct = async (id, productName) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${productName}?`
    );
  
    if (!confirmed) return;
  
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{ minHeight:'100vh', background:'#f5f8f6', padding:'40px' }}>
      <div style={{ maxWidth:'1400px', margin:'auto' }}>

        <div style={{ marginBottom:'35px' }}>
          <p style={{ color:'#4caf50', fontWeight:'700', letterSpacing:'2px' }}>
            ADMIN PANEL
          </p>
          <h1 style={{ color:'#17174f', fontSize:'48px', margin:'10px 0' }}>
            Warehouse Management Dashboard
          </h1>
          <p style={{ color:'#666' }}>
            Manage inventory, stock levels and product availability.
          </p>

          <div style={{ display:'flex', gap:'12px', flexWrap:'wrap', marginTop:'20px' }}>
            <button
              onClick={() => setShowAddProduct(true)}
              style={{ border:'none', background:'#17174f', color:'white', padding:'12px 20px', borderRadius:'12px', cursor:'pointer', fontWeight:'700' }}
            >
              Add Product
            </button>
          </div>
          {showAddProduct && (
            <div style={{ marginTop:'20px', background:'white', padding:'20px', borderRadius:'20px', boxShadow:'0 10px 25px rgba(0,0,0,0.08)' }}>
              <h3 style={{ color:'#17174f', marginBottom:'15px' }}>Add New Product</h3>

              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'12px' }}>
                <input
                  placeholder='Product Name'
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct,name:e.target.value})}
                  style={{ padding:'12px', border:'1px solid #ddd', borderRadius:'10px' }}
                />

                <input
                  placeholder='Description'
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct,description:e.target.value})}
                  style={{ padding:'12px', border:'1px solid #ddd', borderRadius:'10px' }}
                />

                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct,category:e.target.value})}
                  style={{ padding:'12px', border:'1px solid #ddd', borderRadius:'10px' }}
                >
                  <option value=''>Select Category</option>
                  {Object.keys(groupedProducts).map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>

                <input
                  placeholder='Image URL'
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({...newProduct,image:e.target.value})}
                  style={{ padding:'12px', border:'1px solid #ddd', borderRadius:'10px' }}
                />

                <input
                  placeholder='Unit'
                  value={newProduct.unit}
                  onChange={(e) => setNewProduct({...newProduct,unit:e.target.value})}
                  style={{ padding:'12px', border:'1px solid #ddd', borderRadius:'10px' }}
                />

                <input
                  type='number'
                  placeholder='Price'
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct,price:e.target.value})}
                  style={{ padding:'12px', border:'1px solid #ddd', borderRadius:'10px' }}
                />

                <input
                  type='number'
                  placeholder='Stock'
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({...newProduct,stock:e.target.value})}
                  style={{ padding:'12px', border:'1px solid #ddd', borderRadius:'10px' }}
                />
              </div>

              <div style={{ display:'flex', gap:'10px', marginTop:'15px' }}>
                <button onClick={addProduct} style={{ border:'none', background:'#4caf50', color:'white', padding:'12px 20px', borderRadius:'10px', cursor:'pointer' }}>
                  Save Product
                </button>

                <button onClick={() => setShowAddProduct(false)} style={{ border:'1px solid #ddd', background:'white', padding:'12px 20px', borderRadius:'10px', cursor:'pointer' }}>
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            display:'grid',
            gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',
            gap:'20px',
            marginBottom:'35px'
          }}
        >
          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>Categories</h3>
            <h1 style={{ color:'#17174f' }}>{Object.keys(groupedProducts).length}</h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>Products</h3>
            <h1 style={{ color:'#17174f' }}>{totalProducts}</h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>Total Stock</h3>
            <h1 style={{ color:'#4caf50' }}>{totalStock}</h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>Warehouse Status</h3>
            <h1 style={{ color:'#2e7d32' }}>Active</h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>Low Stock Alerts</h3>
            <h1 style={{ color:'#e67e22' }}>
              {products.filter(item => Number(item.stock) > 0 && Number(item.stock) < 50).length}
            </h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>Total Orders</h3>
            <h1 style={{ color:'#17174f' }}>{stats.totalOrders}</h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>New Order Alerts</h3>
            <h1 style={{ color:'#4caf50' }}>{stats.pendingOrders}</h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>Revenue</h3>
            <h1 style={{ color:'#2e7d32' }}>₹{stats.totalRevenue}</h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>COD Orders</h3>
            <h1 style={{ color:'#17174f' }}>{stats.codOrders}</h1>
          </div>

          <div style={{ background:'white', padding:'25px', borderRadius:'24px', boxShadow:'0 10px 25px rgba(0,0,0,0.05)' }}>
            <h3 style={{ color:'#666' }}>Online Orders</h3>
            <h1 style={{ color:'#17174f' }}>{stats.onlineOrders}</h1>
          </div>
        </div>

        <div style={{ marginBottom:'25px' }}>
  <button
    onClick={() => setShowOrders(!showOrders)}
    style={{
      border:'none',
      background:'#17174f',
      color:'white',
      padding:'14px 24px',
      borderRadius:'14px',
      cursor:'pointer',
      fontWeight:'700',
      fontSize:'16px'
    }}
  >
    {showOrders ? 'Hide Recent Orders' : 'View Recent Orders'}
  </button>
</div>

        {showOrders && (
  <div
    style={{
      background:'white',
      borderRadius:'28px',
      padding:'30px',
      marginBottom:'25px',
      boxShadow:'0 10px 25px rgba(0,0,0,0.05)'
    }}
  >
    <h2 style={{ color:'#17174f', marginBottom:'25px' }}>
      Recent Orders
    </h2>

    <div style={{ overflowX:'auto' }}>
      <table style={{ width:'100%', borderCollapse:'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Customer</th>
            <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Amount</th>
            <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Payment</th>
            <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Status</th>
            <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                {order.user?.name || 'Customer'}
              </td>

              <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                ₹{order.totalAmount}
              </td>

              <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                {order.paymentMethod}
              </td>

              <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                <strong>{order.status}</strong>
              </td>

              <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                <div style={{ display:'flex', gap:'8px', flexWrap:'wrap' }}>
                  <button onClick={() => updateOrderStatus(order._id,'Packed')} style={{ border:'none', padding:'8px 12px', borderRadius:'8px', background:'#17174f', color:'white', cursor:'pointer' }}>Packed</button>
                  <button onClick={() => updateOrderStatus(order._id,'Out For Delivery')} style={{ border:'none', padding:'8px 12px', borderRadius:'8px', background:'#e67e22', color:'white', cursor:'pointer' }}>Out For Delivery</button>
                  <button onClick={() => updateOrderStatus(order._id,'Delivered')} style={{ border:'none', padding:'8px 12px', borderRadius:'8px', background:'#4caf50', color:'white', cursor:'pointer' }}>Delivered</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)}

        {/* Inventory Management Section */}
        {Object.entries(groupedProducts).map(([category, items]) => (
          <div
            key={category}
            style={{
              background:'white',
              borderRadius:'28px',
              padding:'30px',
              marginBottom:'25px',
              boxShadow:'0 10px 25px rgba(0,0,0,0.05)'
            }}
          >
            <h2 style={{ color:'#17174f', marginBottom:'25px' }}>
              {category}
            </h2>

            <div style={{ overflowX:'auto' }}>
              <table style={{ width:'100%', borderCollapse:'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Product</th>
                    <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Stock Quantity</th>
                    <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Status</th>
                    <th style={{ textAlign:'left', padding:'15px', color:'#666' }}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((item) => (
                    <tr key={item._id}>
                      <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                        {item.name}
                      </td>

                      <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                        <input
                          type='number'
                          value={editedStocks[item._id] ?? item.stock}
                          onChange={(e) =>
                            setEditedStocks((prev) => ({
                              ...prev,
                              [item._id]: e.target.value,
                            }))
                          }
                          style={{
                            width:'120px',
                            padding:'10px',
                            borderRadius:'10px',
                            border:'1px solid #ddd'
                          }}
                        />
                      </td>

                      <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                        <span
                          style={{
                            background:
                              Number(item.stock) === 0
                                ? '#ffe5e5'
                                : Number(item.stock) < 50
                                ? '#fff4e5'
                                : '#e8f8ea',
                            color:
                              Number(item.stock) === 0
                                ? '#d32f2f'
                                : Number(item.stock) < 50
                                ? '#e67e22'
                                : '#2e7d32',
                            padding:'8px 15px',
                            borderRadius:'20px',
                            fontWeight:'700'
                          }}
                        >
                          {Number(item.stock) === 0
                            ? 'Out Of Stock'
                            : Number(item.stock) < 50
                            ? 'Low Stock'
                            : 'In Stock'}
                        </span>
                      </td>

                      <td style={{ padding:'15px', borderTop:'1px solid #eee' }}>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', minWidth:'170px' }}>
                          <button
                            onClick={() => updateStock(item._id)}
                            style={{
                              border:'none',
                              padding:'8px 14px',
                              borderRadius:'10px',
                              background:'#17174f',
                              color:'white',
                              cursor:'pointer'
                            }}
                          >
                            Save
                          </button>

                          <button
                            onClick={() => deleteProduct(item._id, item.name)}
                            style={{
                              border:'none',
                              background:'transparent',
                              marginLeft:'20px',
                              color:'#d32f2f',
                              cursor:'pointer',
                              fontSize:'20px',
                              fontWeight:'bold'
                            }}
                            title='Delete Product'
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default AdminDashboard;