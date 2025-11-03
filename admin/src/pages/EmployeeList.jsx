import React, { useEffect, useState } from "react";
import axios from "axios";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [editEmployee, setEditEmployee] = useState(null);
  const [formData, setFormData] = useState({
    empName: "",
    empEmail: "",
    role: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/employees");
      setEmployees(response.data);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };

  // Handle delete
  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/employees/${id}`);
      setEmployees(employees.filter((employee) => employee._id !== id));
    } catch (error) {
      console.error("Error deleting employee:", error);
    }
  };

  // Handle edit button click
  const handleEditClick = (employee) => {
    setEditEmployee(employee._id);
    setFormData({
      empName: employee.empName,
      empEmail: employee.empEmail,
      role: employee.role,
      phone: employee.phone,
      address: employee.address,
    });
  };

  // Handle form input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/employees/${editEmployee}`, formData);
      fetchEmployees();
      setEditEmployee(null);
    } catch (error) {
      console.error("Error updating employee:", error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Employee List</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 p-2">Name</th>
            <th className="border border-gray-300 p-2">Email</th>
            <th className="border border-gray-300 p-2">Role</th>
            <th className="border border-gray-300 p-2">Phone</th>
            <th className="border border-gray-300 p-2">Address</th>
            <th className="border border-gray-300 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length > 0 ? (
            employees.map((employee) => (
              <tr key={employee._id} className="border border-gray-300">
                <td className="border border-gray-300 p-2">{employee.empName}</td>
                <td className="border border-gray-300 p-2">{employee.empEmail}</td>
                <td className="border border-gray-300 p-2">{employee.role}</td>
                <td className="border border-gray-300 p-2">{employee.phone}</td>
                <td className="border border-gray-300 p-2">{employee.address}</td>
                <td className="border border-gray-300 p-2">
                  <button
                    className="bg-blue-500 text-white px-2 py-1 rounded mr-2"
                    onClick={() => handleEditClick(employee)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded"
                    onClick={() => deleteEmployee(employee._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center p-4">
                No employees found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Update Form */}
      {editEmployee && (
        <div className="mt-6 p-4 border rounded-lg shadow-md bg-gray-100">
          <h2 className="text-xl font-bold mb-2">Edit Employee</h2>
          <form onSubmit={handleUpdate}>
            <input
              type="text"
              name="empName"
              value={formData.empName}
              onChange={handleChange}
              placeholder="Name"
              className="border p-2 rounded w-full mb-2"
              required
            />
            <input
              type="email"
              name="empEmail"
              value={formData.empEmail}
              onChange={handleChange}
              placeholder="Email"
              className="border p-2 rounded w-full mb-2"
              required
            />
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              placeholder="Role"
              className="border p-2 rounded w-full mb-2"
              required
            />
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="border p-2 rounded w-full mb-2"
            />
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
              className="border p-2 rounded w-full mb-2"
            />
            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded mr-2">
              Update
            </button>
            <button
              type="button"
              className="bg-gray-500 text-white px-4 py-2 rounded"
              onClick={() => setEditEmployee(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
