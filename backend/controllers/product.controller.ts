import { Request, Response } from 'express';
import { ProductModel } from "../models/product.model";

export const getProducts = async (req: Request, res: Response) => {
  try {
      const products = await ProductModel.find();
      res.json(products);
  } catch (error){
      res.status(500).json({
          message: 'Error obtaining products: ', error
      });
  }
};