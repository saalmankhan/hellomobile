import Category from "../models/categoryModel.js";
import { Product } from "../models/productModel.js";
import ExcelJS from "exceljs";

export const AddProduct = async (req, res) => {
  try {
    const { name, price, stock, categoryId } = req.body;
    if (!name || !price || !stock || !categoryId ) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    await Product.create({
      name,
      price,
      stock,
      categoryId,
    });

    return res.status(201).json({
      message: "Product added successfully!",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({isDeleted: false})
      .populate("categoryId")
    const categories = await Category.find();

    return res.status(200).json({
      success: true,
      products,
      categories,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const EditProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, stock, categoryId } = req.body;

    if (!name || !price || !stock || !categoryId ) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    const updateProduct = await Product.findByIdAndUpdate(
      id,
      { name, price, stock, categoryId },
      { new: true },
    );

    if (!updateProduct) {
      return res.status(400).json({
        message: "Product not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Product updated successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const DeleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true }
    );

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Product deleted successfully",
      success: true,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const exportProducts = async (req, res) => {
  try {
    const products = await Product.find({ isDeleted: false }).populate(
      "categoryId"
    );

    const formatted = products.map((p) => ({
      name: p.name,
      price: p.price,
      stock: p.stock,
      category: p.categoryId?.categoryName,
    }));

    const outOfStock = formatted.filter((p) => p.stock === 0);

    const lowStock = formatted.filter(
      (p) => p.stock > 0 && p.stock <= 5
    );

    // ---------------- WORKBOOK ----------------
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Products Report");

    // 🎨 Common Styles
    const titleStyle = {
      font: { bold: true, size: 14, color: { argb: "FFFFFFFF" } },
      fill: {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF1F2937" }, // dark gray
      },
      alignment: { horizontal: "center" },
    };

    const headerStyle = {
      font: { bold: true, color: { argb: "FFFFFFFF" } },
      fill: {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF16A34A" }, // green
      },
      alignment: { horizontal: "center" },
      border: {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      },
    };

    const borderStyle = {
      top: { style: "thin" },
      left: { style: "thin" },
      bottom: { style: "thin" },
      right: { style: "thin" },
    };

    // ---------------- TABLE FUNCTION ----------------
    const addTable = (title, data, startRow, color) => {
      // Title
      sheet.mergeCells(`A${startRow}:D${startRow}`);
      const titleCell = sheet.getCell(`A${startRow}`);
      Object.assign(titleCell, { value: title });
      Object.assign(titleCell, titleStyle);
      titleCell.fill.fgColor = { argb: color };

      // Header
      const headerRow = sheet.getRow(startRow + 1);
      headerRow.values = ["Name", "Price", "Stock", "Category"];

      headerRow.eachCell((cell) => {
        Object.assign(cell, headerStyle);
      });

      // Data rows
      data.forEach((item, index) => {
        const row = sheet.getRow(startRow + 2 + index);

        row.values = [
          item.name,
          item.price,
          item.stock,
          item.category,
        ];

        row.eachCell((cell, colNumber) => {
          cell.border = borderStyle;
          cell.alignment = { horizontal: "left" };

          // 💡 Zebra effect (alternate row color)
          if (index % 2 === 0) {
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: { argb: "FFF9FAFB" }, // light gray
            };
          }
        });
      });

      return startRow + data.length + 4;
    };

    // ---------------- ADD TABLES ----------------
    let row = 1;

    row = addTable("ALL PRODUCTS", formatted, row, "FF111827"); // dark
    row = addTable("OUT OF STOCK PRODUCTS", outOfStock, row, "FFDC2626"); // red
    row = addTable("LOW STOCK PRODUCTS", lowStock, row, "FFF59E0B"); // orange

    // Column width
    sheet.columns = [
      { width: 25 },
      { width: 15 },
      { width: 10 },
      { width: 25 },
    ];

    // ---------------- EXPORT ----------------
    const buffer = await workbook.xlsx.writeBuffer();

    res.setHeader(
      "Content-Disposition",
      "attachment; filename=products-report.xlsx"
    );

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    return res.send(buffer);
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};