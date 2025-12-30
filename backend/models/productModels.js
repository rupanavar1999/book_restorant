// import mongoose from "mongoose";

// const productSchema = new mongoose.Schema({
//     name:{type:String, required:true},
//     price: {type:Number, required:true},
//     description: {type:String, required:true},
//     image: {type:String, required:true},
//     category : {type:String, required:true},
//     date: { type: Date, default: Date.now }
// })

// const productModel = mongoose.model.product || mongoose.model('product', productSchema)

// export default productModel


import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    category: { type: String, required: true },
    availability: { type: Boolean, default: true },
    date: { type: Date, default: Date.now }   // FIXED
});

const productModel = mongoose.model.product || mongoose.model('product', productSchema)

export default productModel;
