import Category from "../models/categoryModel.js";
import { Product } from "../models/productModel.js";

export const Addcategory = async (req, res) => {
  try {
    const { categoryName, categoryDescription } = req.body;

    const existCategory = await Category.findOne({ categoryName });
    if (existCategory) {
      return res.status(400).json({
        message: "Category already exists",
        success: false,
      });
    }

    await Category.create({
      categoryName,
      categoryDescription,
    });

    return res.status(201).json({
      message: "Category added successfully!",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      categories,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const EditCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { categoryName, categoryDescription } = req.body;

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { categoryName, categoryDescription },
      { new: true },
    );

    if (!updatedCategory) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      category: updatedCategory,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const DeleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Check category exists
    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({
        message: "Category not found",
        success: false,
      });
    }

    // 2️⃣ Count how many products are using this category
    const productCount = await Product.countDocuments({
      categoryId: id,
      isDeleted: false,
    });

    // 3️⃣ If products exist → block delete
    if (productCount > 0) {
      return res.status(400).json({
        message: `Cannot delete category It associated with ${productCount} products.`,
        success: false,
      });
    }

    // 4️⃣ Safe to delete
    await Category.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
