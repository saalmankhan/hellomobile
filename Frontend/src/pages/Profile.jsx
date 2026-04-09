import axios from "axios";
import React, { useEffect, useState } from "react";
import { AUTH_API_END_POINT } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { setUser } from "../redux/authSlice";

const Profile = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  const [editUser, setEditUser] = useState({
    name: user?.name,
    email: user?.email,
    password: "",
  });
  const [edit, setEdit] = useState(false);

  const changeEventHandler = (e) => {
    setEditUser({ ...editUser, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`${AUTH_API_END_POINT}/profile`, editUser, {
        withCredentials: true,
      });
      if (res.data.success) {
        toast(res.data.message);
        dispatch(setUser(res.data.user));
        console.log(res.data.user);
        setEdit(!edit);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen font-sans">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
        User Profile
      </h1>

      <form className="space-y-1 md:w-[28vw] h-full border border-gray-200 p-4 rounded-xl bg-white shadow">
        <div>
          <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={editUser?.name}
            onChange={changeEventHandler}
            disabled={!edit}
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
            name="email"
            value={editUser?.email}
            onChange={changeEventHandler}
            disabled={!edit}
            placeholder="Enter user Email"
            required
            className="w-full p-2.5 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors"
          />
        </div>
        
        {edit && (
          <div>
            <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              onChange={changeEventHandler}
              placeholder="Enter user Password (optional)"
              className="w-full p-2.5 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors"
            />
          </div>
        )}

        <div className="flex md:flex-row flex-col md:gap-2">
          {!edit ? (
            <button
              type="submit"
              onClick={() => setEdit(!edit)}
              className="md:w-[10vw] cursor-pointer justify-center items-center gap-2 p-2 rounded-lg transition mt-2 text-white bg-blue-500 hover:bg-blue-600 disabled:cursor-not-allowed"
            >
              Edit Profile
            </button>
          ) : (
            <div className="w-full flex md:flex-row flex-col md:gap-2 ">
              <button
                type="submit"
                onClick={handleSubmit}
                className="w-full cursor-pointer justify-center items-center gap-2 p-2 rounded-lg transition mt-2 text-white bg-blue-500 hover:bg-blue-600"
              >
                Save Changes
              </button>
              <button
                type="submit"
                onClick={()=> {setEdit(!edit)}}
                className="w-full cursor-pointer justify-center items-center gap-2 p-2 rounded-lg transition mt-2 text-white bg-gray-500 hover:bg-gray-600"
              >
                cancel
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

export default Profile;
