import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AUTH_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import { resetAllUser, setAlluser } from "../redux/authSlice";

const User = () => {
  const dispatch = useDispatch();
  const { allUser } = useSelector((store) => store.auth);
  const [filteredUser, setFilteredUser] = useState(allUser);
  const { loading } = useSelector((store) => store.auth);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "",
  });

  const fetchedUser = async () => {
    try {
      const res = await axios.get(`${AUTH_API_END_POINT}/get`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setAlluser(res.data.user));
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchedUser();

    return () => {
      dispatch(resetAllUser());
    };
  }, [dispatch]);

  useEffect(() => {
    setFilteredUser(allUser);
  }, [allUser]);

  const changeEventHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${AUTH_API_END_POINT}/register`, formData, {
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        fetchedUser();
        setFormData({
          name: "",
          email: "",
          password: "",
          address: "",
          role: "",
        });
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const deleteHandler = async (id) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this user",
    );

    if (isConfirm) {
      try {
        const res = await axios.delete(`${AUTH_API_END_POINT}/${id}`, {
          withCredentials: true,
        });
        if (res.data.success) {
          toast.success(res.data.message);
          fetchedUser();
        }
      } catch (error) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
      }
    }
  };

  const searchHandler = async (e) => {
    setFilteredUser(
      allUser &&
        allUser.filter((user) =>
          user?.name?.toLowerCase().includes(e.target.value.toLowerCase()),
        ),
    );
  };

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen font-sans">
      {/* Page Title */}
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
        User Management
      </h1>

      <div className="flex flex-col lg:flex-row md:gap-6 gap-3">
        {/* Left Side: Add New Category Form */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-lg md:text-xl font-semibold mb-4">
              Add New User
            </h2>
            <form onSubmit={submitHandler} className="space-y-1">
              <div>
                <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={changeEventHandler}
                  name="name"
                  placeholder="Enter user name"
                  required
                  className="w-full p-2.5 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors"
                />
              </div>
              <div>
                <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={changeEventHandler}
                  name="email"
                  placeholder="Enter user Email"
                  required
                  className="w-full p-2.5 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors"
                />
              </div>
              <div>
                <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={changeEventHandler}
                  name="password"
                  placeholder="Enter user Password"
                  required
                  className="w-full p-2.5 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors"
                />
              </div>
              <div>
                <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={changeEventHandler}
                  placeholder="Enter user address (optional)"
                  className="w-full p-2.5 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors"
                />
              </div>
              <div>
                <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
                  Role
                </label>
                <select
                  value={formData.role}
                  onChange={changeEventHandler}
                  name="role"
                  required
                  className="w-full p-2 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors"
                >
                  <option value="">Select Role</option>
                  <option value="admin">Admin</option>
                  <option value="customer">Customer</option>
                </select>
              </div>

              <div className="flex md:flex-row flex-col md:gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full cursor-pointer justify-center items-center gap-2 p-2 rounded-lg transition mt-2 text-white bg-blue-500 hover:bg-blue-600 disabled:cursor-not-allowed"
                >
                  {loading && (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  )}
                  Add User
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="w-full lg:w-2/3 flex flex-col md:gap-3 gap-2">
          {/* Search Category */}
          <div className="relative">
            <input
              onChange={searchHandler}
              type="text"
              placeholder="Search categories..."
              className="w-full p-3 md:p-2.5 rounded-lg border border-gray-300 bg-white focus:border-blue-400 outline-none text-md md:text-base"
            />
          </div>

          {/* Table */}
          <div className="overflow-auto max-h-60 md:max-h-85">
            <table className="w-full text-left border-collapse min-w-[150vw] md:min-w-[15vw]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 md:py-2 font-bold text-gray-800">ID</th>
                  <th className="p-3 md:py-2 font-bold text-gray-800">Name</th>
                  <th className="p-3 md:py-2 font-bold text-gray-800">Email</th>
                  <th className="p-3 md:py-2 font-bold text-gray-800">Role</th>
                  <th className="p-3 md:py-2 font-bold text-gray-800 text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {Array.isArray(filteredUser) &&
                  filteredUser?.map((user, index) => (
                    <tr key={index} className="border border-gray-200">
                      <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                        {index + 1}
                      </td>

                      <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                        {user.name}
                      </td>
                      <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                        {user.email}
                      </td>
                      <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                        {user.role}
                      </td>

                      <td className="p-3 md:py-1.5 text-sm md:text-base text-gray-600">
                        <div className="flex justify-center gap-2 flex-wrap">
                          <button
                            onClick={() => deleteHandler(user?._id)}
                            className={`font-semibold ${
                              user.role === "admin"
                                ? "text-gray-400 cursor-not-allowed"
                                : "text-red-600 cursor-pointer"
                            }`}
                            title={
                              user.role === "admin"
                                ? "Cannot delete admin"
                                : "Delete"
                            }
                            disabled={user.role === "admin"}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
