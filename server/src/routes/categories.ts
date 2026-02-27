import { Router } from 'express';
import * as categoriesController from '../controllers/categoriesController';

const router = Router();

/**
 * @route   GET /api/categories
 * @desc    Get all categories (supports ?type=income|expense filter)
 */
router.get('/', categoriesController.getAllCategories);

/**
 * @route   GET /api/categories/:id
 * @desc    Get category by ID
 */
router.get('/:id', categoriesController.getCategoryById);

/**
 * @route   POST /api/categories
 * @desc    Create a new category
 */
router.post('/', categoriesController.createCategory);

/**
 * @route   PUT /api/categories/:id
 * @desc    Update an existing category
 */
router.put('/:id', categoriesController.updateCategory);

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete a category
 */
router.delete('/:id', categoriesController.deleteCategory);

export default router;
