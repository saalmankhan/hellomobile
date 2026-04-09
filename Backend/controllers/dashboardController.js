import Order from "../models/orderModel.js";
import { Product } from "../models/productModel.js";

export const getData = async (req, res) => {
  try {
    // ✅ Total product Available (ONLY active)
    const totalProducts = await Product.countDocuments({
      isDeleted: false,
    });

    // ✅ Total stock Availability
    const stock = await Product.aggregate([
      {
        $match: { isDeleted: false }, // 🔥 IMPORTANT
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$stock" },
        },
      },
    ]);
    const totalStock = stock[0]?.total || 0;

    // ✅ Orders Today
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const ordersToday = await Order.countDocuments({
      createdAt: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
    });

    // ✅ Total Revenue
    const totalAmount = await Order.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: "$totalPrice" },
        },
      },
    ]);

    const revenue = totalAmount[0]?.total || 0;

    // ✅ Out of Stock (ONLY active)
    const outOfStock = await Product.find({
      stock: 0,
      isDeleted: false,
    }).populate({
      path: "categoryId",
      select: "categoryName",
    });

    // ✅ Top Performer (ONLY active products)
    const topPerformer = await Order.aggregate([
      {
        $group: {
          _id: "$productId",
          totalQuantity: { $sum: "$quantity" },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 1 },

      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },

      // 🔥 FILTER DELETED PRODUCTS
      {
        $match: {
          "product.isDeleted": false,
        },
      },

      {
        $lookup: {
          from: "categories",
          localField: "product.categoryId",
          foreignField: "_id",
          as: "category",
        },
      },
      { $unwind: "$category" },

      {
        $project: {
          name: "$product.name",
          category: "$category.categoryName",
          totalQuantity: 1,
        },
      },
    ]);

    const highestSaleProduct = topPerformer[0] || {
      message: "No sale data available",
    };

    // ✅ Low Stock (ONLY active)
    const lowStock = await Product.find({
      stock: { $gt: 0, $lt: 5 },
      isDeleted: false,
    }).populate({
      path: "categoryId",
      select: "categoryName",
    });

    const dashboardData = {
      totalProducts,
      totalStock,
      ordersToday,
      revenue,
      outOfStock,
      highestSaleProduct,
      lowStock,
    };

    return res.status(200).json({
      success: true,
      dashboardData,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};