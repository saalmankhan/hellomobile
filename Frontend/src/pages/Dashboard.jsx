import React, { useState } from "react";
import axios from "axios";
import { FiBox, FiAlertTriangle, FiTrendingUp, FiLayers } from "react-icons/fi";
import { DASHBOARD_API_END_POINT } from "../utils/constant";
import { useEffect } from "react";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    totalProducts: 0,
    totalStock: 0,
    ordersToday: 0,
    revenue: 0,
    outOfStock: [],
    highestSaleProduct: null,
    lowStock: [],
  });

  const fetchedDashboard = async () => {
    try {
      const res = await axios.get(`${DASHBOARD_API_END_POINT}/get`, {
        withCredentials: true,
      });
      if (res.data.success) {
        setDashboardData(res.data.dashboardData);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchedDashboard();
  }, []);

  return (
    <div className="p-4 md:p-8 bg-gray-100 min-h-screen font-sans">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 md:mb-6 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-700">Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Welcome back, here is what's happening today.
          </p>
        </div>
      </div>

      {/* Top Stats Grid - Now with better spacing and icons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:gap-6 gap-4 mb-10">
        <div className="bg-blue-600 p-6 rounded-2xl shadow-lg shadow-blue-200 text-white flex justify-between items-center">
          <div>
            <p className="text-blue-100 text-sm font-bold uppercase mb-1">
              Total Products
            </p>
            <p className="text-3xl font-bold">{dashboardData?.totalProducts}</p>
          </div>
          <FiLayers size={40} className="opacity-30" />
        </div>

        <div className="bg-emerald-500 p-6 rounded-2xl shadow-lg shadow-emerald-100 text-white flex justify-between items-center">
          <div>
            <p className="text-blue-100 text-sm font-bold uppercase mb-1">
              Total Stock
            </p>
            <p className="text-3xl font-bold">{dashboardData?.totalStock}</p>
          </div>
          <FiBox size={40} className="opacity-30" />
        </div>

        <div className="bg-amber-400 p-6 rounded-2xl shadow-lg shadow-amber-100 text-white flex justify-between items-center">
          <div>
            <p className="text-amber-100 text-sm font-bold uppercase mb-1">
              Orders Today
            </p>
            <p className="text-3xl font-bold">{dashboardData?.ordersToday}</p>
          </div>
          <FiTrendingUp size={40} className="opacity-30" />
        </div>

        <div className="bg-indigo-600 p-6 rounded-2xl shadow-lg shadow-indigo-200 text-white flex justify-between items-center">
          <div>
            <p className="text-indigo-100 text-sm font-bold uppercase mb-1">
              Revenue
            </p>
            <p className="text-3xl font-bold">
              Rs-
              {Intl.NumberFormat("en", {
                notation: "compact",
              }).format(dashboardData?.revenue || 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 md:gap-6 gap-3">
        {/* Out of Stock Product */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 max-h-[40vh] flex flex-col">
          <div className="flex items-center gap-2 mb-6 text-red-600">
            <FiAlertTriangle size={20} />
            <h3 className="text-lg font-bold text-slate-800">Out of Stock</h3>
          </div>
          <div className="space-y-3 overflow-y-auto hide-scrollbar">
            {dashboardData?.outOfStock.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-2 text-center">
                <FiBox size={40} className="text-green-400 mb-2" />
                <p className="text-sm font-semibold text-gray-700">
                  All Products Are In Stock 🎉
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Great job! No items are currently out of stock.
                </p>
              </div>
            ) : (
              dashboardData?.outOfStock.map((product, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100"
                >
                  <div>
                    <p className="font-bold text-slate-900">{product?.name}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      {product?.categoryId?.categoryName}
                    </p>
                  </div>

                  <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                    Out of Stock
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Performer Product */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 max-h-[40vh]">
          <div className="flex items-center gap-2 mb-6 text-blue-600">
            <FiTrendingUp size={20} />
            <h3 className="text-lg font-bold text-slate-800">
              Highest Sale Product
            </h3>
          </div>

          <div className="space-y-3">
            {!dashboardData?.highestSaleProduct?.name ? (
              <div className="flex flex-col items-center justify-center py-4 text-center">
                <FiTrendingUp size={40} className="text-blue-400 mb-2" />

                <p className="text-sm font-semibold text-gray-700">
                  No Sales Data Available 📉
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Looks like no products have been sold yet. Start selling to
                  see insights here!
                </p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-end">
                  <span className="text-slate-500 text-sm">Product Name</span>
                  <span className="font-bold text-slate-900 text-lg text-right">
                    {dashboardData?.highestSaleProduct?.name}
                  </span>
                </div>

                <div className="h-px bg-slate-100 w-full" />

                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Category</span>
                  <span className="font-medium px-2 py-0.5 bg-slate-100 rounded text-slate-700">
                    {dashboardData?.highestSaleProduct?.category}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Units Sold</span>
                  <span className="font-bold text-emerald-600">
                    {dashboardData?.highestSaleProduct?.totalQuantity} Units
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Low Stock Card */}
        <div className="bg-white rounded-xl p-6 shadow border border-gray-200 max-h-[40vh] flex flex-col">
          <div className="flex items-center gap-2 mb-4 text-amber-500">
            <FiBox size={20} />
            <h3 className="text-lg font-bold text-gray-800">Low Stock Alert</h3>
          </div>

          {dashboardData?.lowStock.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-2 text-center">
              <FiTrendingUp size={40} className="text-green-400 mb-2" />
              <p className="text-sm font-semibold text-gray-700">
                Inventory Looks Healthy 💪
              </p>
              <p className="text-xs text-gray-400 mt-1">
                No products are running low on stock.
              </p>
            </div>
          ) : (
            <div className="space-y-3 h-33 overflow-y-auto hide-scrollbar">
              {dashboardData?.lowStock.map((product, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-700">
                      {product?.name}
                    </p>
                    <p className="text-xs text-gray-400 uppercase">
                      {product?.categoryId?.categoryName}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-amber-600">
                    {product?.stock} left
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
