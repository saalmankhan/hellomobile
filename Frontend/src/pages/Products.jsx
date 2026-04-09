import axios from "axios";
import React from "react";
import { useState } from "react";
import { PRODUCT_API_END_POINT } from "../utils/constant";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { resetProducts, setAllProducts } from "../redux/productSlice";

const Products = () => {
  const dispatch = useDispatch();
  const { allProduct } = useSelector((store) => store.product);
  const [filteredProduct, setFilteredProduct] = useState(allProduct);

  const [openAddProduct, setOpenAddProduct] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    categoryId: "",
  });
  const [categories, setCategories] = useState([]);
  const [editProduct, setEditProduct] = useState("");

  const changeEventHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fetchedProducts = async () => {
    try {
      const res = await axios.get(`${PRODUCT_API_END_POINT}/get`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setAllProducts(res.data.products));
        setCategories(res.data.categories);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchedProducts();

    return () => {
      dispatch(resetProducts());
    };
  }, [dispatch]);

  useEffect(() => {
    setFilteredProduct(allProduct);
  }, [allProduct]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (editProduct) {
      try {
        const res = await axios.put(
          `${PRODUCT_API_END_POINT}/${editProduct}`,
          formData,
          { withCredentials: true },
        );
        if (res.data.success) {
          toast.success(res.data.message);
          fetchedProducts();
          setOpenAddProduct(false);
          setFormData({
            name: "",
            price: "",
            stock: "",
            categoryId: "",
          });
        }
      } catch (error) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
      }
    } else {
      try {
        const res = await axios.post(`${PRODUCT_API_END_POINT}/add`, formData, {
          withCredentials: true,
        });
        if (res.data.success) {
          console.log(res.data);
          fetchedProducts();
          toast.success(res.data.message);
          setOpenAddProduct(false);
          setFormData({
            name: "",
            price: "",
            stock: "",
            categoryId: "",
          });
        }
      } catch (error) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
      }
    }
  };

  const editHandler = (product) => {
    setEditProduct(product._id);
    setOpenAddProduct(true);
    setFormData({
      name: product?.name,
      price: product?.price,
      stock: product?.stock,
      categoryId: product?.categoryId?._id,
    });
  };

  const cancelHandler = () => {
    setOpenAddProduct(false);
    setEditProduct("");
    setFormData({
      name: "",
      price: "",
      stock: "",
      categoryId: "",
    });
  };

  const deleteHandler = async (id) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!isConfirm) {
      // ❌ Cancel clicked
      return;
    }

    // ✅ Yes clicked
    try {
      const res = await axios.delete(`${PRODUCT_API_END_POINT}/${id}`, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        fetchedProducts(); // refresh list
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const searchHandler = (e) => {
    setFilteredProduct(
      allProduct &&
        allProduct.filter((product) =>
          product?.name?.toLowerCase().includes(e.target.value.toLowerCase()),
        ),
    );
  };

const exportExcel = async () => {
  try {
    const res = await axios.get(
      `${PRODUCT_API_END_POINT}/export`,
      {
        withCredentials: true,
        responseType: "blob", // important for excel/pdf download
      }
    );

    const url = window.URL.createObjectURL(new Blob([res.data]));

    const a = document.createElement("a");
    a.href = url;
    a.download = "products-report.xlsx";
    document.body.appendChild(a);
    a.click();

    a.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Export failed:", error);
  }
};

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen font-sans">
      {/* Page Title */}
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
        Product Management
      </h1>

      {/* Search + Button */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-6 md:mb-3">
        <input
          onChange={searchHandler}
          type="text"
          placeholder="Search product by name"
          className="p-3 md:p-2 w-full md:w-[30vw] bg-white rounded-md border border-gray-300 outline-none"
        />

        <div className="flex justify-between md:justify-start gap-3">
          <button
            onClick={exportExcel}
            className="flex items-center gap-2 bg-white border border-green-600 text-green-700 hover:bg-green-600 hover:text-white active:scale-95 transition-all duration-200 font-semibold py-2 px-4 rounded-lg cursor-pointer"
          >
            Export Data
          </button>
          <button
            onClick={() => setOpenAddProduct(true)}
            className="bg-blue-500 py-2 px-4 font-semibold text-white rounded-md hover:bg-blue-600 transition cursor-pointer"
          >
            Add Product
          </button>
        </div>
      </div>

      <div className="overflow-auto max-h-60 md:max-h-85 md:mt-6">
        <table className="w-full text-left min-w-[210vw] md:min-w-[15vw]">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 md:py-2 font-bold text-gray-800">Name</th>
              <th className="p-3 md:py-2 font-bold text-gray-800">Category</th>
              <th className="p-3 md:py-2 font-bold text-gray-800">Price</th>
              <th className="p-3 md:py-2 font-bold text-gray-800">Stock</th>
              <th className="p-3 md:py-2 font-bold text-gray-800 text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {filteredProduct.length === 0 ? (
              <tr className="border border-gray-200">
                <td
                  colSpan={5}
                  className="p-3 text-center text-gray-500 text-md"
                >
                  No Product Added
                </td>
              </tr>
            ) : (
              Array.isArray(filteredProduct) &&
              filteredProduct.map((product, index) => (
                <tr key={index} className="border border-gray-200">
                  <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                    {product.name}
                  </td>

                  <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                    {product?.categoryId?.categoryName}
                  </td>
                  <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                    Rs-{product?.price}
                  </td>

                  <td className="p-3 md:py-1.5 text-sm md:text-base font-semibold">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center ml-2 text-xs font-bold ${product.stock === 0 ? "bg-red-100 text-red-700" : product.stock <= 5 ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`}
                    >
                      {product?.stock}
                    </div>
                  </td>

                  <td className="p-3 md:py-1.5 text-sm md:text-base">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => editHandler(product)}
                        className="cursor-pointer text-blue-600 hover:text-blue-500 font-semibold"
                        title="Edit"
                      >
                        Edit
                        {/* <FiEdit2 size={18} /> */}
                      </button>

                      <button
                        onClick={() => deleteHandler(product?._id)}
                        className="cursor-pointer text-red-600 hover:text-red-500 font-semibold"
                        title="Delete"
                      >
                        Delete
                        {/* <FiTrash2 size={18} /> */}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {openAddProduct && (
        <div className="fixed inset-0 z-50 bg-gray-900/50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-xl">
            <div className="p-5 border-b border-gray-300">
              <h2 className="text-xl md:text-2xl font-bold text-gray-600">
                {editProduct ? "Edit Product" : "Add New Product"}
              </h2>
            </div>

            <form
              onSubmit={submitHandler}
              className="p-5 space-y-2 max-h-[80vh]"
            >
              <div>
                <label className="block text-md font-semibold text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={changeEventHandler}
                  placeholder="Product name"
                  className="w-full p-2 rounded-lg border border-gray-300 outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-md font-semibold text-gray-700 mb-1">
                  Price
                </label>
                <input
                  type="number"
                  min={0}
                  name="price"
                  value={formData.price}
                  onChange={changeEventHandler}
                  placeholder="Product price"
                  className="w-full p-2 rounded-lg border border-gray-300 outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Stock */}
              <div>
                <label className="block text-md font-semibold text-gray-700 mb-1">
                  Stock
                </label>
                <input
                  type="number"
                  min={0}
                  name="stock"
                  value={formData.stock}
                  onChange={changeEventHandler}
                  placeholder="Product stock"
                  className="w-full p-2 rounded-lg border border-gray-300 outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-md font-semibold text-gray-700 mb-1">
                  Category
                </label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={changeEventHandler}
                  className="w-full p-2 rounded-lg border border-gray-300 outline-none"
                >
                  <option>Select Category</option>
                  {categories &&
                    categories.map((cat, index) => (
                      <option key={index} value={cat?._id}>
                        {cat?.categoryName}
                      </option>
                    ))}
                </select>
              </div>

              {/* Buttons */}
              <div className="flex flex-col md:flex-row gap-3 pt-4">
                <button
                  type="submit"
                  className="w-full py-2 cursor-pointer bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition"
                >
                  {editProduct ? "Update Product" : "Add Product"}
                </button>
                <button
                  onClick={cancelHandler}
                  type="button"
                  className="w-full py-2 cursor-pointer bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
