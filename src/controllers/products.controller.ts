import { Response, Request } from 'express';
import Products from '../models/products.models';

export const getProducts = async (req: Request, res: Response): Promise<any> => {
    try {
        const products = await Products.findAll();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ msg: 'Hable con el administrador' });
    }
};

export const newProducts = async (req: Request, res: Response): Promise<any> => {
    const { produt, description, stock, price } = req.body;
    try {
        const newProduct = await Products.create({ produt, description, stock, price });
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ msg: 'Hable con el administrador' });
    }
};

export const deleteProducts = async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    try {
        const product = await Products.findByPk(id);
        if (!product) {
            return res.status(404).json({ msg: 'Producto no encontrado' });
        }
        await product.destroy();
        res.status(200).json({ msg: 'Producto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ msg: 'Hable con el administrador' });
    }
};

export const updateProducts = async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params;
    const { produt, description, stock, price } = req.body;
    try {
        const product = await Products.findByPk(id);
        if (!product) {
            return res.status(404).json({ msg: 'Producto no encontrado' });
        }
        await product.update({ produt, description, stock, price });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ msg: 'Hable con el administrador' });
    }
};