import express from 'express'

import {addProduct, listProducts, removeProduct, singleProduct, updateAvailability} from '../controllers/productControllers.js'

import upload from '../middleware/multer.js'

import adminAuth from '../middleware/adminAuth.js'


const productRouter = express.Router()


productRouter.post('/add', upload.single('image'), adminAuth, addProduct);

productRouter.get('/list', listProducts);

productRouter.post('/remove', adminAuth, removeProduct);

productRouter.get('/single/:id', singleProduct) ;

productRouter.patch('/availability/:id', adminAuth, updateAvailability);

export default productRouter