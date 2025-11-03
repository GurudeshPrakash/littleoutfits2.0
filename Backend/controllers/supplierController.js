import Supplier from "../models/Supplier.js";
import cloudinary from "../config/cloudinary.js";

// Add Supplier
export const addSupplier = async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    console.log("Received File:", req.file);

    const { supplierName, supplierEmail, supplierNumber, supplierAddress, supplierType } = req.body;
    let imageUrl = "";

    if (req.file) {
      try {
        const result = await cloudinary.v2.uploader.upload(req.file.path);
        imageUrl = result.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary Upload Error:", uploadError);
        return res.status(500).json({ error: "Failed to upload image" });
      }
    }

    const newSupplier = new Supplier({
      supplierName,
      supplierEmail,
      supplierNumber,
      supplierAddress,
      supplierType,
      image: imageUrl,
    });

    await newSupplier.save();
    console.log("Supplier saved successfully:", newSupplier);
    res.status(201).json(newSupplier);
  } catch (error) {
    console.error("Error adding supplier:", error);
    res.status(500).json({ error: error.message });
  }
};

// Get All Suppliers
export const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.status(200).json(suppliers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Single Supplier
export const getSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findById(req.params.id);
    if (!supplier) return res.status(404).json({ error: "Supplier not found" });
    res.status(200).json(supplier);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Supplier
export const updateSupplier = async (req, res) => {
  try {
    const updatedSupplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedSupplier) return res.status(404).json({ error: "Supplier not found" });
    res.status(200).json(updatedSupplier);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Supplier
export const deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    if (!supplier) return res.status(404).json({ error: "Supplier not found" });
    res.status(200).json({ message: "Supplier deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
