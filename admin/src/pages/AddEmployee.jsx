import React, { useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";

const AddEmployee = () => {
  const [image, setImage] = useState(null);
  const [formData, setFormData] = useState({
    empName: "",
    empEmail: "",
    empPassword: "",
    role: "",
    phone: "",
    address: ""
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/employees/add", formData);
      alert(response.data.message);
    } catch (error) {
      console.error(error.response?.data?.message || "Error adding employee");
    }
  };

  return (
    <form className="grid grid-cols-2 gap-20 w-3/4 max-w-3xl" onSubmit={handleSubmit}>
      {/* Left Column */}
      <div className="flex flex-col gap-3">
        <div>
          <p className="mb-2">Upload Image</p>
          <label htmlFor="image" className="cursor-pointer flex flex-col">
            <img
              src={image || assets.upload_area}
              alt="Employee"
              className="w-32 h-32 object-cover rounded-md border"
            />
            <input
              id="image"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>
        </div>

        <div>
          <p className="mb-2">Employee Name</p>
          <input
            className="w-full px-3 py-2 border rounded-md"
            type="text"
            name="empName"
            value={formData.empName}
            onChange={handleChange}
            placeholder="Enter employee name"
            required
          />
        </div>

        <div>
          <p className="mb-2">Employee Email</p>
          <input
            className="w-full px-3 py-2 border rounded-md"
            type="email"
            name="empEmail"
            value={formData.empEmail}
            onChange={handleChange}
            placeholder="Enter employee email"
            required
          />
        </div>

        <div>
          <p className="mb-2">Employee Password</p>
          <input
            className="w-full px-3 py-2 border rounded-md"
            type="password"
            name="empPassword"
            value={formData.empPassword}
            onChange={handleChange}
            placeholder="Enter employee password"
            required
          />
        </div>
      </div>

      {/* Right Column */}
      <div className="flex flex-col gap-3">
        <div>
          <p className="mb-2">Employee Role</p>
          <select
            className="w-full px-3 py-2 border rounded-md"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select role</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Staff">Staff</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Employee Phone Number</p>
          <input
            className="w-full px-3 py-2 border rounded-md"
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter phone number"
            required
          />
        </div>

        <div>
          <p className="mb-2">Employee Address</p>
          <textarea
            className="w-full px-3 py-2 border rounded-md"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter address"
            required
          />
        </div>

        <div className="ml-20">
          <button type="submit" className="w-40 py-3 mt-10 bg-black text-white rounded-md hover:bg-gray-800 transition duration-200">
            Add Employee
          </button>
        </div>
      </div>
    </form>
  );
};

export default AddEmployee;
