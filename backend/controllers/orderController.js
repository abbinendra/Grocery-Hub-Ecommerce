const Order = require("../models/Order");
const Product = require("../models/Product");

const createOrder = async (req, res) => {
  try {
    const { products, totalAmount, paymentMethod } = req.body;

    const order = await Order.create({
      user: req.user._id,
      products,
      totalAmount,
      paymentMethod,
    });

    // Update product stock and status after order creation
    for (const item of products) {
      const product = await Product.findOne({ name: item.name });

      if (!product) continue;

      product.stock = Math.max(
        0,
        Number(product.stock) - Number(item.quantity)
      );

      product.status =
        product.stock === 0 ? 'Out Of Stock' : 'In Stock';

      await product.save();
    }

    res.status(201).json({
      message: "Order Created",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAdminStats = async (req, res) => {
  try {
    const orders = await Order.find();

    const totalOrders = orders.length;

    const totalRevenue = orders.reduce(
      (sum, order) => sum + Number(order.totalAmount || 0),
      0
    );

    const pendingOrders = orders.filter(
      (order) => order.status === 'Processing'
    ).length;

    const deliveredOrders = orders.filter(
      (order) => order.status === 'Delivered'
    ).length;

    const codOrders = orders.filter(
      (order) => order.paymentMethod === 'Cash On Delivery'
    ).length;

    const onlineOrders = totalOrders - codOrders;

    res.status(200).json({
      totalOrders,
      totalRevenue,
      pendingOrders,
      deliveredOrders,
      codOrders,
      onlineOrders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate('user', 'name email');

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: 'Order not found',
      });
    }

    order.status = req.body.status;

    await order.save();

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAdminStats,
  getAllOrders,
  updateOrderStatus,
};