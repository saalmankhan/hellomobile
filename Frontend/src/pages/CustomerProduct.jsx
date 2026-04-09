import axios from "axios";
import React, { useEffect, useState } from "react";
import { ORDER_API_END_POINT, PRODUCT_API_END_POINT } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { resetProducts, setAllProducts } from "../redux/productSlice";
import { toast } from "react-hot-toast";

const CustomerProduct = () => {
  const [categories, setCategories] = useState([]);

  const dispatch = useDispatch();
  const { allProduct } = useSelector((store) => store.product);
  const [filteredProduct, setFilteredProduct] = useState(allProduct);
  const [openModel, setOpenModel] = useState(false);
  const [orderData, setOrderData] = useState({
    productId: "",
    quantity: 1,
    totalPrice: 0,
    stock: 0,
    price: 0,
  });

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

  const handleSelect = (e) => {
    const value = e.target.value;

    if (value === "") {
      setFilteredProduct(allProduct);
    } else {
      // filter by category ID
      setFilteredProduct(
        allProduct.filter((product) => product?.categoryId?._id === value),
      );
    }
  };

  const handleSearch = (e) => {
    setFilteredProduct(
      allProduct &&
        allProduct.filter((product) =>
          product?.name?.toLowerCase().includes(e.target.value.toLowerCase()),
        ),
    );
  };
  const handleOrder = (product) => {
    setOrderData({
      productId: product._id,
      quantity: 1,
      totalPrice: product.price,
      stock: product.stock,
      price: product.price,
    });
    setOpenModel(true);
  };

  const increaseQuantity = (e) => {
    let qty = Number(e.target.value);

    if (qty > orderData.stock) {
      alert("Out of Stock");
    } else {
      setOrderData((prev) => ({
        ...prev,
        quantity: qty,
        totalPrice: qty * orderData.price,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { productId, quantity } = orderData;

      const res = await axios.post(
        `${ORDER_API_END_POINT}/add`,
        { productId, quantity },
        {
          withCredentials: true,
        },
      );
      if (res.data.success) {
        toast.success(res.data.message);
        fetchedProducts();
        setOpenModel(false);
        setOrderData({
          productId: "",
          quantity: 1,
          totalPrice: 0,
          stock: 0,
          price: 0,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
        Product
      </h1>
      <div className="flex md:flex-row flex-col md:items-center justify-between gap-1 md:gap-0">
        <div>
          <select
            name="category"
            onChange={handleSelect}
            className="p-2 w-full md:w-[25vw] bg-white rounded-md border border-gray-300 outline-none"
          >
            <option value="">Select Category</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat?._id}>
                {cat?.categoryName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <input
            type="text"
            onChange={handleSearch}
            placeholder="Search product by name"
            className="p-2 w-full md:w-[25vw] bg-white rounded-md border border-gray-300 outline-none"
          />
        </div>
      </div>
      <div className="overflow-auto max-h-60 md:max-h-85 md:mt-1 mt-2">
        <table className="w-full text-left min-w-[210vw] md:min-w-[15vw]">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 md:py-2 font-bold text-gray-700">ID</th>
              <th className="p-3 md:py-2 font-bold text-gray-700">Name</th>
              <th className="p-3 md:py-2 font-bold text-gray-700">Category</th>
              <th className="p-3 md:py-2 font-bold text-gray-700">Price</th>
              <th className="p-3 md:py-2 font-bold text-gray-700">Stock</th>
              <th className="p-3 md:py-2 font-bold text-gray-700 text-center">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {filteredProduct.length === 0 ? (
              <tr className="border border-gray-200">
                <td
                  colSpan={6}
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
                    {index + 1}
                  </td>

                  <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                    {product?.name}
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
                        onClick={() => handleOrder(product)}
                        disabled={product.stock === 0}
                        className={`px-2 py-0.5 rounded text-white font-semibold ${
                          product.stock === 0
                            ? "bg-blue-300 cursor-not-allowed"
                            : "bg-blue-500 hover:bg-blue-700 cursor-pointer"
                        }`}
                      >
                        Order
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {openModel && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-900/50 z-50">
          <div className="bg-white w-full max-w-xs p-4 rounded-xl space-y-3">
            <h2 className="font-bold text-gray-700">Place Order</h2>
            <div>
              <span className="text-sm text-gray-500">Quantity</span>
              <input
                min="1"
                type="number"
                value={orderData.quantity}
                onChange={increaseQuantity}
                className="w-full py-1 px-2 border border-gray-400 outline-none rounded"
              />
            </div>
            <span className="font-bold text-sm">
              Total: {orderData.totalPrice}
            </span>
            <div className="w-full flex gap-2 mt-3">
              <button
                onClick={handleSubmit}
                className="bg-blue-500 text-white w-1/2 p-1 rounded-md cursor-pointer"
              >
                Place Order
              </button>
              <button
                onClick={() => setOpenModel(false)}
                className="bg-gray-600 text-white w-1/2 p-1 rounded-md cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerProduct;
