// components/SupplierList.js

import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../App";  // Make sure this URL is correct

const SupplierList = () => {
  const [suppliers, setSuppliers] = useState([]);

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/suppliers/all`);
      setSuppliers(response.data);
    } catch (error) {
      toast.error("Error fetching suppliers: " + error.message);
    }
  };

  // Function to handle deleting a supplier
  const handleDelete = async (id) => {
    try {
      const confirmDelete = window.confirm("Are you sure you want to delete this supplier?");
      if (!confirmDelete) return;

      await axios.delete(`${backendUrl}/api/suppliers/${id}`);
      toast.success("Supplier deleted successfully");
      
      // Remove the deleted supplier from the list
      setSuppliers(suppliers.filter(supplier => supplier._id !== id));
    } catch (error) {
      toast.error("Error deleting supplier: " + error.message);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p>All Suppliers List</p>
      </div>
      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm">
          <b>Image</b>
          <b>Name</b>
          <b>Email</b>
          <b>Type</b>
          <b className="text-center">Action</b>
        </div>

        {suppliers.map((supplier) => (
          <div
            className="grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border text-sm"
            key={supplier._id}  // Ensure you're using a unique key like _id
          >
            <img className="w-12 h-12 object-cover rounded-md" src={supplier.image} alt={supplier.supplierName} />
            <p>{supplier.supplierName}</p>
            <p>{supplier.supplierEmail}</p>
            <p>{supplier.supplierType}</p>
            <div className="flex justify-end gap-2">
              {/* Delete button */}
              <button
                onClick={() => handleDelete(supplier._id)}
                className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SupplierList;