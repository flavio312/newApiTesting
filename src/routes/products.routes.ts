import express from 'express';
import { newProducts, getProducts, updateProducts, deleteProducts } from '../controllers/products.controller';

const router = express.Router();

router.get('/view',getProducts);
router.post('/create',newProducts);
router.put('/update/:id',updateProducts);
router.delete('/delete:id',deleteProducts);

export default router;