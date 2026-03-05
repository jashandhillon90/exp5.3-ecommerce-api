import ProductService from '../services/ProductService.js';
import Product from '../models/Product.js';

export default class ProductController {

  static async getLowStockReport(req, res, next) {
    try {
      const report = await Product.aggregate([
        { $unwind: "$variants" },
        { $match: { "variants.stock": { $lt: 5 } } },
        {
          $group: {
            _id: "$_id",
            name: { $first: "$name" },
            lowStockVariants: { $push: "$variants" }
          }
        }
      ]);
      res.json({ lowStockProducts: report });
    } catch (err) {
      next(err);
    }
  }

  static async create(req, res, next) {
    try {
      const product = await ProductService.createProduct(req.body);
      res.status(201).json(product);
    } catch (err) {
      next(err);
    }
  }

  static async get(req, res, next) {
    try {
      const product = await ProductService.getProduct(req.params.id);
      if (!product) return res.status(404).send('Not found');
      res.json(product);
    } catch (err) {
      next(err);
    }
  }

  static async update(req, res, next) {
    try {
      const updated = await ProductService.updateProduct(req.params.id, req.body);
      res.json(updated);
    } catch (err) {
      next(err);
    }
  }

  static async delete(req, res, next) {
    try {
      await ProductService.deleteProduct(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }

  static async list(req, res, next) {
    try {
      const products = await ProductService.listProducts(req.query);
      res.json(products);
    } catch (err) {
      next(err);
    }
  }

}