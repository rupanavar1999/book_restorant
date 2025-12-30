import productModel from "../models/productModels.js"
import { v2 as cloudinary } from "cloudinary";



// const addProduct = async (req, res) => {
//   try {
//     const { name, price, description, category } = req.body;
//     const image = req.file;

//     let imageUrl = "";

//     if (image) {
//       const result = await cloudinary.uploader.upload(image.path, {
//         resource_type: "image",
//       });
//       imageUrl = result.secure_url;
//     } else {
//       imageUrl = "https://via.placeholder.com/150";
//     }

//     const productData = {
//       name,
//       description,
//       category,
//       price: Number(price),
//       image: imageUrl,
//       date: Date.now(),
//     };

//     console.log(productData);

//     const product = new productModel(productData);
//     await product.save();

//     res.json({ success: true, message: "Product added successfully" });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: "Cannot add Product" });
//   }
// };

 const addProduct = async (req, res) => {
  try {
    const { name, description, price, category, availability } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    if (!name || !price || !description || !category) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Upload to Cloudinary
    const uploadedImage = await cloudinary.uploader.upload(req.file.path, {
      folder: "restaurant_menu"
    });

    const product = new productModel({
      name,
      description,
      price: Number(price),
      category,
      availability: availability === "true" || availability === true,
      image: uploadedImage.secure_url,
      date: Date.now(),
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });

  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


const listProducts = async (_req, res) => {
  try {
    const products = await productModel.find({}).sort({ date: -1 });
    res.json({ success: true, products });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to fetch products" });
  }
};

const removeProduct = async (req, res) => {
  try {
    const deleted = await productModel.findByIdAndDelete(req.body._id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "Product removed successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};


const singleProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await productModel.findById(id);

        if (!product) {
            return res.json({ success: false, message: "Product not found" });
        }

        res.json({ success: true, product });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Toggle availability for menu item
const updateAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { availability } = req.body;

    if (availability === undefined) {
      return res.status(400).json({ success: false, message: "Availability is required" });
    }

    const updated = await productModel.findByIdAndUpdate(
      id,
      { availability: Boolean(availability) },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, product: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export {addProduct, listProducts, removeProduct, singleProduct, updateAvailability}