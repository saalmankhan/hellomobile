import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { IoHome } from "react-icons/io5";
import { FaBox, FaShoppingCart, FaTruck, FaUsers } from "react-icons/fa";
import { BiSolidCategory } from "react-icons/bi";
import { RiSettings5Fill, RiLogoutCircleLine } from "react-icons/ri";
import { HiOutlineMenu, HiX } from "react-icons/hi";

import { setUser } from "../redux/authSlice";
import axios from "axios";
import { AUTH_API_END_POINT } from "../utils/constant";

const adminMenu = [
  {
    path: "/admin-dashboard",
    name: "Dashboard",
    icon: <IoHome size={20} />,
    end: true,
  },
  {
    path: "/admin-dashboard/products",
    name: "Products",
    icon: <FaBox size={18} />,
  },
  {
    path: "/admin-dashboard/categories",
    name: "Categories",
    icon: <BiSolidCategory size={20} />,
  },
  {
    path: "/admin-dashboard/orders",
    name: "Orders",
    icon: <FaShoppingCart size={20} />,
  },
  {
    path: "/admin-dashboard/users",
    name: "Users",
    icon: <FaUsers size={20} />,
  },
];

const customerMenu = [
  {
    path: "/customer-dashboard/products",
    name: "Products",
    icon: <FaBox size={17} />,
  },
  {
    path: "/customer-dashboard/orders",
    name: "Orders",
    icon: <FaShoppingCart size={20} />,
  },
  {
    path: "/customer-dashboard/profile",
    name: "Profile",
    icon: <RiSettings5Fill size={20} />,
  },
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const menu = user?.role === "admin" ? adminMenu : customerMenu;

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${AUTH_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="md:hidden fixed top-0 left-0 z-50 bg-slate-50 w-full border-b border-gray-300">
        <button onClick={() => setIsOpen(true)} className="p-4 w-full">
          <HiOutlineMenu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-gray-800 text-white w-64 z-50 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static flex flex-col`}
      >
        {/* Mobile close */}
        <div className="flex justify-between items-center p-4 border-b md:hidden">
          <h2 className="font-bold">Inventory MS</h2>
          <button onClick={() => setIsOpen(false)}>
            <HiX size={24} />
          </button>
        </div>

        {/* Desktop header */}
        <div className="hidden md:flex p-4 border-b border-gray-700">
          <h2 className="font-bold">Inventory MS</h2>
        </div>

        {/* Menu */}
        <div className="flex flex-col p-2">
          {menu.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              end={item.end}
              className={({ isActive }) =>
                `mb-2 p-3 rounded flex items-center gap-4
                ${isActive ? "bg-gray-700" : "hover:bg-gray-600"}`
              }
              onClick={() => setIsOpen(false)}
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
          <button
            onClick={logoutHandler}
            className="p-3 flex items-center gap-4 hover:bg-gray-700 cursor-pointer"
          >
            <RiLogoutCircleLine size={20} />
            Logout
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
