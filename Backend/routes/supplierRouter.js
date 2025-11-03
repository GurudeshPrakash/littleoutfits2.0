import express from "express";
import multer from "multer";

import { addSupplier, getAllSuppliers, getSupplier, updateSupplier, deleteSupplier } from "../controllers/supplierController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/add", upload.single("image"), addSupplier);
router.get("/all", getAllSuppliers);
router.get("/:id", getSupplier);
router.put("/:id", updateSupplier);
router.delete("/:id", deleteSupplier);



export default router;