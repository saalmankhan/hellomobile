import axios from "axios";
import React, { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { CATEGORY_API_END_POINT } from "../utils/constant";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { resetCategories, setAllCategories } from "../redux/categorySlice";
import { setLoading } from "../redux/authSlice";

const Categories = () => {
  const dispatch = useDispatch();
  const { allCategories } = useSelector((store) => store.category);
  const { loading } = useSelector((store) => store.auth);

  const [categoryName, setCategoryName] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [filteredCategory, setFilteredCategory] = useState(allCategories);

  const fetchedCategories = async () => {
    try {
      dispatch(setLoading(true));

      const res = await axios.get(`${CATEGORY_API_END_POINT}/get`, {
        withCredentials: true,
      });

      if (res.data.success) {
        dispatch(setAllCategories(res.data.categories));
      }
    } catch (error) {
      console.log(error);

      toast.error(
        error?.response?.data?.message || "Failed to fetch categories",
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    fetchedCategories();
    return () => {
      dispatch(resetCategories());
    };
  }, [dispatch]);

  useEffect(() => {
    setFilteredCategory(allCategories);
  }, [allCategories]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (editCategory) {
      try {
        dispatch(setLoading(true));

        const res = await axios.put(
          `${CATEGORY_API_END_POINT}/${editCategory}`,
          { categoryName, categoryDescription },
          { withCredentials: true },
        );
        if (res.data.success) {
          toast.success(res.data.message);
          setCategoryName("");
          setCategoryDescription("");
          fetchedCategories();
        }
      } catch (error) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        dispatch(setLoading(false));
      }
    } else {
      try {
        dispatch(setLoading(true));

        const res = await axios.post(
          `${CATEGORY_API_END_POINT}/add`,
          { categoryName, categoryDescription },
          { withCredentials: true },
        );
        if (res.data.success) {
          toast.success(res.data.message);
          setCategoryName("");
          setCategoryDescription("");
          fetchedCategories();
        }
      } catch (error) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
      } finally {
        dispatch(setLoading(false));
      }
    }
  };

  const editHandler = async (category) => {
    try {
      setEditCategory(category._id);
      setCategoryName(category.categoryName);
      setCategoryDescription(category.categoryDescription);
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const cancelHandler = () => {
    setEditCategory(null);
    setCategoryName("");
    setCategoryDescription("");
  };

  const deleteHandler = async (id) => {
    const isConfirm = window.confirm(
      "Are you sure you want to delete this Category?",
    );

    if (!isConfirm) {
      // ❌ Cancel clicked
      return;
    }
    try {
      const res = await axios.delete(`${CATEGORY_API_END_POINT}/${id}`, {
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        fetchedCategories();
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  const searchHandler = async (e) => {
    setFilteredCategory(
      allCategories?.filter((cat) =>
        cat?.categoryName?.toLowerCase().includes(e.target.value.toLowerCase()),
      ),
    );
  };

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen font-sans">
      {/* Page Title */}
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">
        Category Management
      </h1>

      <div className="flex flex-col lg:flex-row md:gap-6 gap-3">
        {/* Left Side: Add New Category Form */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white p-4 md:p-6 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-lg md:text-xl font-semibold mb-4">
              {editCategory ? "Edit Category" : "Add New Category"}
            </h2>
            <form onSubmit={submitHandler} className="space-y-4">
              <div>
                <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  placeholder="Enter category name"
                  required
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full p-2.5 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors"
                />
              </div>
              <div>
                <label className="block text-md md:text-base font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  placeholder="Category description (optional)"
                  rows="4"
                  value={categoryDescription}
                  onChange={(e) => setCategoryDescription(e.target.value)}
                  className="w-full p-2.5 md:p-2 rounded border border-gray-200 focus:border-blue-500 outline-none text-md md:text-base transition-colors resize-none"
                ></textarea>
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
                  {editCategory ? "Update" : "Add Category"}
                </button>
                {editCategory && (
                  <button
                    type="button"
                    onClick={cancelHandler}
                    className="flex w-full justify-center items-center gap-2 py-2 rounded-lg mt-2 
                   bg-gray-500 hover:bg-gray-600 text-white
                   transition cursor-pointer"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Side: Search and Table Area */}
        <div className="w-full lg:w-2/3 flex flex-col md:gap-3 gap-2">
          {/* Search Category */}
          <div className="relative">
            <input
              onChange={searchHandler}
              type="text"
              placeholder="Search categories..."
              className="w-full p-4 md:p-3 rounded-lg border border-gray-300 bg-white focus:border-blue-400 outline-none text-md md:text-base"
            />
          </div>

          {/* Table */}
          <div className="overflow-auto max-h-60 md:max-h-85">
            <table className="w-full text-left border-collapse min-w-[90vw] md:min-w-[15vw]">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 md:py-2 font-bold text-gray-800">ID</th>
                  <th className="p-3 md:py-2 font-bold text-gray-800">Name</th>
                  <th className="p-3 md:py-2 font-bold text-gray-800 text-center">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {filteredCategory?.length === 0 ? (
                  <tr className="border border-gray-200">
                    <td
                      colSpan={3}
                      className="p-3 text-center text-gray-500 text-md"
                    >
                      No Category Added
                    </td>
                  </tr>
                ) : (
                  Array.isArray(filteredCategory) &&
                  filteredCategory?.map((category, index) => (
                    <tr key={category._id} className="border border-gray-200">
                      <td className="p-3 md:py-1 text-sm md:text-base text-gray-600">
                        {index + 1}
                      </td>

                      <td className="p-3 md:py-1 text-sm md:text-base text-gray-600">
                        {category.categoryName}
                      </td>

                      <td className="p-3 md:py-1 text-sm md:text-base text-gray-600">
                        <div className="flex justify-center gap-2 flex-wrap">
                          <button
                            onClick={() => editHandler(category)}
                            className="p-2 cursor-pointer text-amber-500 hover:bg-amber-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <FiEdit2 size={18} />
                          </button>

                          <button
                            onClick={() => deleteHandler(category._id)}
                            className="p-2 cursor-pointer text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
