import Order from '../models/Order2.js';

// ✅ Place an order
const placeOrder = async (req, res) => {
  try {
    const { firstname, lastname, orderemail, orderaddress, orderphone, totalPrice, paymenttype } = req.body;

    const newOrder = new Order({
      firstname,
      lastname,
      orderemail,
      orderaddress,
      orderphone,
      totalPrice,
      paymenttype: paymenttype || "Cash",
    });

    await newOrder.save();
    res.status(201).json({ success: true, message: "Order placed successfully!", order: newOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};

// ✅ Get all orders (for admin panel)
const allOrder = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};

// ✅ Get orders for a specific user
const userOrder = async (req, res) => {
  try {
    const { email } = req.user; // Assuming user authentication middleware is used
    const orders = await Order.find({ orderemail: email }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};

// ✅ Update order status (Admin feature)
const updateOrder = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    const updatedOrder = await Order.findByIdAndUpdate(orderId, { status }, { new: true });

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.status(200).json({ success: true, message: "Order status updated!", order: updatedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error });
  }
};

// ✅ Export the functions
export { placeOrder, allOrder, userOrder, updateOrder };
