import { Request, Response } from 'express';
import * as categoriesService from '../services/categoriesService';

/**
 * GET /api/categories
 * Get all categories with optional type filter
 */
export function getAllCategories(req: Request, res: Response) {
  try {
    const { type } = req.query;
    const categories = categoriesService.getAllCategories(type as string | undefined);
    res.json({ success: true, data: categories });
  } catch (error) {
    console.error('Error getting categories:', error);
    res.status(500).json({ success: false, error: 'Failed to get categories' });
  }
}

/**
 * GET /api/categories/:id
 * Get category by ID
 */
export function getCategoryById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid category ID' });
    }

    const category = categoriesService.getCategoryById(id);
    if (!category) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    res.json({ success: true, data: category });
  } catch (error) {
    console.error('Error getting category:', error);
    res.status(500).json({ success: false, error: 'Failed to get category' });
  }
}

/**
 * POST /api/categories
 * Create a new category
 */
export function createCategory(req: Request, res: Response) {
  try {
    const { name, type, parent_id, icon, color, sort_order, is_active } = req.body;

    // Validate required fields
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ success: false, error: 'Category name is required' });
    }

    if (!type || typeof type !== 'string' || type.trim() === '') {
      return res.status(400).json({ success: false, error: 'Category type is required' });
    }

    // Validate type value
    if (!['income', 'expense'].includes(type.trim())) {
      return res.status(400).json({ success: false, error: 'Category type must be income or expense' });
    }

    // Check for uniqueness
    if (categoriesService.categoryExists(name.trim(), type.trim())) {
      return res.status(409).json({ success: false, error: 'Category name already exists for this type' });
    }

    const category = categoriesService.createCategory({
      name: name.trim(),
      type: type.trim(),
      parent_id: parent_id || undefined,
      icon: icon || undefined,
      color: color || undefined,
      sort_order: sort_order || 0,
      is_active: is_active !== undefined ? is_active : true
    });

    res.status(201).json({ success: true, data: category });
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ success: false, error: 'Failed to create category' });
  }
}

/**
 * PUT /api/categories/:id
 * Update an existing category
 */
export function updateCategory(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid category ID' });
    }

    // Check if category exists
    const existingCategory = categoriesService.getCategoryById(id);
    if (!existingCategory) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    const { name, type, parent_id, icon, color, sort_order, is_active } = req.body;
    const updateInput: categoriesService.UpdateCategoryInput = {};

    // Validate and prepare name update
    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ success: false, error: 'Category name cannot be empty' });
      }
      
      // Determine type for uniqueness check (use existing type if not being updated)
      const typeForCheck = type || existingCategory.type;
      
      // Check for uniqueness (excluding current category)
      if (categoriesService.categoryExists(name.trim(), typeForCheck, id)) {
        return res.status(409).json({ success: false, error: 'Category name already exists for this type' });
      }
      
      updateInput.name = name.trim();
    }

    if (type !== undefined) {
      if (typeof type !== 'string' || type.trim() === '') {
        return res.status(400).json({ success: false, error: 'Category type cannot be empty' });
      }
      if (!['income', 'expense'].includes(type.trim())) {
        return res.status(400).json({ success: false, error: 'Category type must be income or expense' });
      }
      updateInput.type = type.trim();
    }

    if (parent_id !== undefined) {
      updateInput.parent_id = parent_id;
    }

    if (icon !== undefined) {
      updateInput.icon = icon;
    }

    if (color !== undefined) {
      updateInput.color = color;
    }

    if (sort_order !== undefined) {
      if (typeof sort_order !== 'number') {
        return res.status(400).json({ success: false, error: 'Sort order must be a number' });
      }
      updateInput.sort_order = sort_order;
    }

    if (is_active !== undefined) {
      updateInput.is_active = is_active;
    }

    const updatedCategory = categoriesService.updateCategory(id, updateInput);
    if (!updatedCategory) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    res.json({ success: true, data: updatedCategory });
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ success: false, error: 'Failed to update category' });
  }
}

/**
 * DELETE /api/categories/:id
 * Delete a category
 */
export function deleteCategory(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid category ID' });
    }

    // Check if category exists
    const category = categoriesService.getCategoryById(id);
    if (!category) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    const deleted = categoriesService.deleteCategory(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Category not found' });
    }

    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ success: false, error: 'Failed to delete category' });
  }
}
