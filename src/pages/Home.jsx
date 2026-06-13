import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <section style={{
  padding: "80px 8%",
  background: "linear-gradient(135deg,#f8fff8,#eaf8ea)",
  minHeight: "85vh",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "50px",
  borderRadius: "30px",
  margin: "30px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.12)"
}}>
        <div style={{ maxWidth: "600px", padding: "20px" }}>
          <h1 style={{ fontSize: "64px", color: "#17174f", marginBottom: "20px" }}>
            Connect Directly To Trusted Warehouses
          </h1>

          <p style={{ fontSize: "20px", color: "#555", lineHeight: "1.8", marginBottom: "30px" }}>
            Order groceries directly from warehouse inventory with better prices,
            fresh stock and faster delivery.
          </p>

          <button
            onClick={() => navigate('/products')}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)';
              e.currentTarget.style.boxShadow = '0 18px 35px rgba(76,175,80,0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0px) scale(1)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(76,175,80,0.35)';
            }}
            style={{
              background: 'linear-gradient(90deg,#4caf50,#2e7d32)',
              color: 'white',
              border: 'none',
              padding: '18px 40px',
              borderRadius: '50px',
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(76,175,80,0.35)',
              transition: 'all 0.3s ease'
            }}
          >
            Shop Now
          </button>
        </div>

        <div style={{ position: 'relative' }}>
  <div
    style={{
      position: 'absolute',
      width: '180px',
      height: '180px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg,#4caf50,#8bc34a)',
      top: '-40px',
      right: '-30px',
      opacity: 0.18,
      zIndex: 0
    }}
  />

  <div
    style={{
      position: 'absolute',
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg,#ff9800,#ffc107)',
      bottom: '20px',
      left: '-40px',
      opacity: 0.2,
      zIndex: 0
    }}
  />

  <img
    src="https://images.unsplash.com/photo-1542838132-92c53300491e"
    alt="Groceries"
    style={{
      width: "100%",
      maxWidth: "550px",
      borderRadius: "30px",
      border: "8px solid white",
      boxShadow: "0 25px 50px rgba(0,0,0,0.18)",
      position: 'relative',
      zIndex: 2
    }}
  />

  <div
    style={{
      position: 'absolute',
      top: '30px',
      left: '-30px',
      background: 'white',
      padding: '18px 22px',
      borderRadius: '18px',
      boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
      zIndex: 3
    }}
  >
    <h3 style={{ color:'#4caf50', margin:0 }}>10K+</h3>
    <p style={{ margin:0, color:'#666' }}>Products</p>
  </div>

  <div
    style={{
      position: 'absolute',
      bottom: '35px',
      right: '-35px',
      background: 'white',
      padding: '18px 22px',
      borderRadius: '18px',
      boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
      zIndex: 3
    }}
  >
    <h3 style={{ color:'#17174f', margin:0 }}>24/7</h3>
    <p style={{ margin:0, color:'#666' }}>Delivery</p>
  </div>
</div>
      </section>

      <section style={{ padding: "80px 10%", textAlign: "center", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ marginBottom: "60px" }}>
          <span style={{ color: "#4caf50", fontWeight: "bold", letterSpacing: "2px" }}>
            WHAT WE OFFER
          </span>
          <h2 style={{ fontSize: "48px", color: "#17174f", marginTop: "10px" }}>
            Our Features
          </h2>
          <div style={{ width: "120px", height: "5px", background: "#4caf50", margin: "15px auto", borderRadius: "10px" }} />
        </div>

        <div style={{
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "25px"
}}>
          {[
  {
    title: "Fresh Products",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600",
    text: "Fresh vegetables and fruits sourced daily."
  },
  {
    title: "Fast Delivery",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600",
    text: "Quick delivery from warehouse to doorstep."
  },
  {
    title: "Cash On Delivery",
    image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=600",
    text: "Flexible payment options for customers."
  },
  {
    title: "Warehouse Pricing",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600",
    text: "Lower prices by reducing middlemen."
  },
  {
    title: "Real-Time Stock",
    image: "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=600",
    text: "See available inventory instantly."
  },
  {
    title: "Bulk Orders",
    image: "https://images.unsplash.com/photo-1579113800032-c38bd7635818?w=600",
    text: "Ideal for families, stores and events."
  }
].map((item) => (
  <div
    key={item.title}
    style={{
      background: "white",
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
      transition: "0.3s"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = "translateY(-8px)";
      e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.18)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0px)";
      e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
    }}
  >
    <img src={item.image} alt={item.title} style={{ width: "100%", height: "180px", objectFit: "cover" }} />
    <div style={{ padding: "20px" }}>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </div>
  </div>
))}
        </div>
      </section>

      <section style={{ padding: "80px 10%", background: "#f7f7f7", textAlign: "center", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center" }}>
  <div style={{ marginBottom: "70px" }}>
    <span style={{ color: "#4caf50", fontWeight: "bold", letterSpacing: "2px" }}>
      SIMPLE PROCESS
    </span>
    <h2 style={{ fontSize: "48px", color: "#17174f", marginTop: "10px" }}>
      How It Works
    </h2>
    <p style={{ color: "#666", marginTop: "10px", fontSize: "18px" }}>
      Order groceries in four simple steps.
    </p>
  </div>

  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "nowrap",
      gap: "16px",
    }}
  >
    {[
      "Browse Products",
      "Add To Cart",
      "Place Order",
      "Fast Delivery"
    ].map((step, index) => (
      <>
        <div
          key={step}
          style={{
            width: "280px",
            flexShrink: 0,
            background: "white",
            borderRadius: "18px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            overflow: "hidden",
            display: "flex",
            alignItems: "stretch"
          }}
        >
          <div
            style={{
              width: "95px",
              background: "linear-gradient(to right, rgba(76,175,80,0.35), rgba(76,175,80,0.05))",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "72px",
              fontWeight: "bold",
              color: "#2e7d32"
            }}
          >
            {index + 1}
          </div>

          <div style={{ padding: "25px", textAlign: "left", flex: 1 }}>
            <h3 style={{ color: "#17174f", marginBottom: "10px" }}>{step}</h3>
            <p style={{ color: "#666", lineHeight: "1.6" }}>
              Quick and simple process.
            </p>
          </div>
        </div>

        {index !== 3 && (
          <div style={{
            fontSize: "32px",
            color: "#4caf50",
            fontWeight: "bold",
            display: "flex",
            alignItems: "center"
          }}>
            ➜
          </div>
        )}
      </>
    ))}
  </div>
</section>

      <section style={{
  padding: "80px 10%",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  background: "linear-gradient(135deg,#17174f,#222266)",
  borderRadius: "30px",
  margin: "30px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.18)"
}}>

  <div style={{ textAlign: "center", marginBottom: "70px" }}>
    <span style={{ color: "#4caf50", fontWeight: "bold", letterSpacing: "2px" }}>
      TRUST & VALUE
    </span>

    <h2 style={{ fontSize: "52px", color: "white", marginTop: "10px" }}>
      Why Choose Us
    </h2>

    <p style={{ color: "#d9d9d9", marginTop: "15px" }}>
      Built to make grocery shopping faster, smarter and more affordable.
    </p>
  </div>

  <div style={{
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: "30px"
  }}>

    {[
      { title: "Lower Prices", value: "30%", desc: "Average savings on warehouse pricing" },
      { title: "Customer Satisfaction", value: "98%", desc: "Trusted by happy customers" },
      { title: "Products Available", value: "10K+", desc: "Huge inventory ready to order" },
      { title: "Fast Delivery", value: "24/7", desc: "Delivery whenever you need it" }
    ].map((item) => (
      <div
        key={item.title}
        style={{
          background: "rgba(255,255,255,0.12)",
          backdropFilter: "blur(12px)",
          padding: "40px",
          borderRadius: "28px",
          border: "1px solid rgba(255,255,255,0.2)",
          textAlign: "left",
          boxShadow: "0 15px 35px rgba(0,0,0,0.18)",
          transition: "0.3s ease"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-8px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0px)';
        }}
      >
        <h1 style={{ color: "#4caf50", fontSize: "54px", marginBottom: "10px" }}>
          {item.value}
        </h1>

        <h3 style={{ color: "white" }}>
          {item.title}
        </h3>

        <p style={{ color: "#d9d9d9" }}>
          {item.desc}
        </p>
      </div>
    ))}
  </div>
</section>
      <Footer />
    </>
  );
}

export default Home;