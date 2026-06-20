import express from "express";
import {
  addProduct,
  listProducts,
  removeProduct,
  singleProduct,
} from "../controllers/productControlles.js";

import upload from "../middleware/multer.js";
import adminAuth from "../middleware/adminAuth.js";

const productRouter = express.Router();


// ADD PRODUCT
productRouter.post(
  "/add",adminAuth,
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  addProduct
);


// LIST PRODUCTS
productRouter.get("/list", listProducts);


// SINGLE PRODUCT (✔ FIXED)
productRouter.get("/single/:id", singleProduct);


// REMOVE PRODUCT
productRouter.post("/remove", removeProduct);

export default productRouter;