import { Router } from 'express';
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  patchProduct,
  renderEdit,
  renderIndex,
  renderNew,
  replaceProduct,
} from '../controllers/productController.js';

const router = Router();

router.get('/', renderIndex);
router.get('/new', renderNew);
router.get('/:id/edit', renderEdit);
router.post('/', createProduct);
router.put('/:id', replaceProduct);
router.delete('/:id', deleteProduct);

export const apiRouter = Router();

/**
 * @openapi
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           example: 64b1f2c3d4e5f6a7b8c9d0e1
 *         name:
 *           type: string
 *           example: Mechanical Keyboard
 *         description:
 *           type: string
 *           example: Full-size mechanical keyboard with RGB lighting
 *         price:
 *           type: number
 *           example: 89.99
 *         stock:
 *           type: integer
 *           example: 25
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     ProductInput:
 *       type: object
 *       required:
 *         - name
 *         - price
 *       properties:
 *         name:
 *           type: string
 *           maxLength: 120
 *           example: Mechanical Keyboard
 *         description:
 *           type: string
 *           example: Full-size mechanical keyboard with RGB lighting
 *         price:
 *           type: number
 *           minimum: 0
 *           example: 89.99
 *         stock:
 *           type: integer
 *           minimum: 0
 *           example: 25
 */

/**
 * @openapi
 * /api/products:
 *   get:
 *     summary: Get all products
 *     tags:
 *       - Products
 *     responses:
 *       200:
 *         description: A list of all products sorted newest first
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
apiRouter.get('/', listProducts);

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     summary: Get one product by ID
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The MongoDB product ID
 *     responses:
 *       200:
 *         description: The product
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Product not found
 */
apiRouter.get('/:id', getProduct);

/**
 * @openapi
 * /api/products:
 *   post:
 *     summary: Create a new product
 *     tags:
 *       - Products
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Product validation failed
 */
apiRouter.post('/', createProduct);

/**
 * @openapi
 * /api/products/{id}:
 *   put:
 *     summary: Replace a product (all fields)
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Product updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Product not found
 */
apiRouter.put('/:id', replaceProduct);

/**
 * @openapi
 * /api/products/{id}:
 *   patch:
 *     summary: Partially update a product (only sent fields change)
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Product partially updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Product not found
 */
apiRouter.patch('/:id', patchProduct);

/**
 * @openapi
 * /api/products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Product deleted successfully (no content)
 *       404:
 *         description: Product not found
 */
apiRouter.delete('/:id', deleteProduct);

export default router;
