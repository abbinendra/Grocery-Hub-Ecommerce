const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createOrder,
  getMyOrders,
  getAdminStats,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");

router.post("/", authMiddleware, createOrder);

router.get("/my-orders", authMiddleware, getMyOrders);

router.get("/admin/stats", getAdminStats);

router.get("/", getAllOrders);
router.put("/:id/status", updateOrderStatus);

module.exports = router;