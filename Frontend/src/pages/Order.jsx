import axios from "axios";
import React, { useEffect } from "react";
import { ORDER_API_END_POINT } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { resetOrders, setAllOrders } from "../redux/orderSlice";

const Order = () => {
  const { allOrders } = useSelector((store) => store.order);
  const dispatch = useDispatch();

  console.log(allOrders);

  const fetchedOrders = async () => {
    try {
      const res = await axios.get(`${ORDER_API_END_POINT}/get`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setAllOrders(res.data.order));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchedOrders();

    return () => {
      dispatch(resetOrders());
    };
  }, [dispatch]);

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
        My Orders
      </h1>
      <table className="w-full text-left min-w-[210vw] md:min-w-[15vw]">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3 md:py-2 font-bold text-gray-700">S No.</th>
            <th className="p-3 md:py-2 font-bold text-gray-700">
              Product Name
            </th>
            <th className="p-3 md:py-2 font-bold text-gray-700">Category</th>
            <th className="p-3 md:py-2 font-bold text-gray-700">Quantity</th>
            <th className="p-3 md:py-2 font-bold text-gray-700">Total Price</th>
            <th className="p-3 md:py-2 font-bold text-gray-700 text-center">
              Order Date
            </th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {allOrders.length === 0 ? (
            <tr className="border border-gray-200">
              <td colSpan={6} className="p-3 text-center text-gray-500 text-md">
                No Order Yet
              </td>
            </tr>
          ) : (
            Array.isArray(allOrders) &&
            allOrders.map((order, index) => (
              <tr key={index} className="border border-gray-200">
                <td className="p-3 text-sm">{index + 1}</td>

                <td className="p-3 text-sm">{order?.productName}</td>

                <td className="p-3 text-sm">{order?.categoryName}</td>

                <td className="p-3 text-sm px-8">{order?.quantity}</td>

                <td className="p-3 text-sm">Rs-{order?.totalPrice}</td>

                <td className="p-3 text-sm text-center">
                  {order?.createdAt?.split("T")[0]}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Order;
