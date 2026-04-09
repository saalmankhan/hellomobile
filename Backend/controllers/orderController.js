import { Product } from "../models/productModel.js";
import Order from "../models/orderModel.js";

export const addOrder = async (req, res) => {
  try {
    const { quantity, productId } = req.body;
    const userId = req.user.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: `Invalid quantity`,
      });
    }

    // ✅ populate category also
    const product = await Product.findById(productId).populate("categoryId");

    if (!product) {
      return res.status(400).json({
        success: false,
        message: "Product not found",
      });
    }

    if (quantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: "Out of stock",
      });
    }

    // ✅ reduce stock
    product.stock -= quantity;
    await product.save();

    const totalPrice = product.price * quantity;

    // ✅ CREATE ORDER WITH SNAPSHOT
    await Order.create({
      customerId: userId,
      productId,
      quantity,
      totalPrice,

      // 🔥 SNAPSHOT DATA (IMPORTANT)
      productName: product.name,
      categoryName: product.categoryId?.categoryName,
      price: product.price,
    });

    return res.status(200).json({
      success: true,
      message: "Order Placed successfully!",
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getOrder = async (req, res) => {
  try {
    const userId = req.user.userId;

    let query = {};
    if (req.user.role === "customer") {
      query = { customerId: userId };
    }

    const order = await Order.find(query)
      .populate({ path: "customerId", select: "name email" });

    return res.status(200).json({
      success: true,
      order,
    });

  } catch (error) {
    console.log(error);
  }
};
