<div align="center">

<!-- Animated SVG Typing Header -->
<a href="https://github.com/abbinendra/Grocery-Hub-Ecommerce">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=30&duration=3000&pause=1000&color=10B981&center=true&vCenter=true&width=820&lines=GROCERYHUB+--+QUICK-COMMERCE+ENGINE;10-MINUTE+DELIVERY+AT+THE+SPEED+OF+A+CLICK;FARM-FRESH+PRODUCE.+ZERO+CHECKOUT+FRICTION." alt="GroceryHub Typing Header" />
</a>

<p align="center">
  <b>Freshness delivered at the speed of a click.</b><br>
  A high-velocity, full-stack quick-commerce storefront and dark-store warehouse engine built with <b>React 18</b>, <b>Node.js</b>, and <b>MongoDB</b>.
</p>

<!-- Tech Stack & Status Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/React-18.2-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Node.js-20_LTS-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Checkout-Razorpay_UPI_%26_COD-02042B?style=for-the-badge&logo=razorpay&logoColor=3395FF" alt="Razorpay" />
</p>

<p align="center">
  <a href="#the-groceryhub-experience">Experience</a> &bull;
  <a href="#interactive-system-architecture">System Architecture</a> &bull;
  <a href="#feature-showcase">Features</a> &bull;
  <a href="#tech-stack">Tech Stack</a> &bull;
  <a href="#get-started-locally">Local Setup</a>
</p>

</div>

---

## The GroceryHub Experience

**GroceryHub** reimagines everyday grocery shopping for modern urban households. Built around a rapid dark-store fulfillment model, shoppers bypass crowded supermarket aisles and long checkout queues—gaining direct access to live warehouse shelves, instant budget filtering, persistent shopping baskets, and seamless doorstep settlements.

<table>
  <tr>
    <td width="50%">
      <h3>Frictionless Storefront</h3>
      <ul>
        <li><b>Curated Aisles:</b> Browse seamlessly across <i>Fresh Fruits, Farm Vegetables, Dairy Essentials, Beverages,</i> and <i>Quick Snacks</i>.</li>
        <li><b>Zero-Latency Filtering & Sorting:</b> Narrow down items by price ceiling or reorder the catalog grid instantaneously without page reloads.</li>
        <li><b>Persistent Smart Basket:</b> Your cart syncs automatically with browser <code>localStorage</code>—refresh or close the tab, and your groceries stay intact.</li>
      </ul>
    </td>
    <td width="50%">
      <h3>Dual-Mode Checkout & Ops</h3>
      <ul>
        <li><b>Razorpay UPI Simulation:</b> Complete digital checkouts through a dynamic QR code modal built for rapid mobile scanning.</li>
        <li><b>Smart Cash on Delivery (COD):</b> Automatically calculates exact currency note and coin change breakdowns so riders never stall at your doorstep.</li>
        <li><b>Warehouse Command Center:</b> Built-in Admin Dashboard tracking live SKU inventory, low-stock alerts, order splits, and gross revenue.</li>
      </ul>
    </td>
  </tr>
</table>

## Feature Showcase

* **Live Stock Awareness:** Every product card displays real-time unit pricing and availability directly from the warehouse catalog.
* **Dual-View Order Ledger:** Toggle your past order history between **Latest First** (to track active deliveries) and **Oldest First** (to review account history) in a single click.
* **Dynamic Cart Math:** Automatically computes subtotals, promotional discounts, and delivery fees in real time.
* **Real-Time Telemetry:** Monitors active product categories, total SKU stock counts, gross revenue, and payment mode splits (`COD` vs `Online UPI`).
* **Automated Low-Stock Alerts:** Flags SKUs dropping below threshold limits so dark-store operators can restock before items run out.

---

## Tech Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend Client** | React 18, Vite, Vanilla CSS Modules, Lucide Icons, Web Storage (`localStorage`) |
| **Backend API** | Node.js, Express.js REST Architecture (`Port 5000`) |
| **Database & ODM** | MongoDB, Mongoose Schema Modeling |
| **Checkout & Payments** | Razorpay UPI QR Simulator, Automated Cash-on-Delivery Change Engine |

---

## Repository Structure

```text
groceryhub/
├── backend/
│   ├── models/          # Mongoose schemas (Product, Order, User)
│   ├── routes/          # Express REST API endpoints
│   ├── seedProducts.js  # Initial catalog seeding script
│   └── server.js        # Backend entry point (Port 5000)
├── src/
│   ├── components/      # Reusable UI cards, modals, and navbar
│   ├── pages/           # Products, Cart, Orders, and Admin Dashboard
│   ├── services/        # Routing and API client utilities
│   └── App.jsx          # Main React SPA router
└── package.json
```

## Get Started Locally

Spin up the full-stack warehouse and storefront on your machine in under two minutes:

### 1. Clone the Repository
```bash
git clone [https://github.com/abbinendra/Grocery-Hub-Ecommerce.git](https://github.com/abbinendra/Grocery-Hub-Ecommerce.git)
cd groceryhub
```

### 2. Launch the Backend & Seed Inventory (Port 5000)
```bash
cd backend
npm install
node seedProducts.js
node server.js
```

### 3. Launch the React Storefront (Port 5173)
```bash
cd ..
npm install
npm run dev
```

---

## Contributing

Contributions, feature ideas, and UI enhancements are always welcome:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/OrganicBakeryAisle`)
3. Commit your changes (`git commit -m 'Add organic bakery aisle'`)
4. Push to the branch (`git push origin feature/OrganicBakeryAisle`)
5. Open a Pull Request
