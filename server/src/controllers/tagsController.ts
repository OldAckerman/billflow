import { Request, Response } from 'express';
import * as tagsService from '../services/tagsService';

/**
 * GET /api/tags
 * Get all tags
 */
export function getAllTags(req: Request, res: Response) {
  try {
    const tags = tagsService.getAllTags();
    res.json({ success: true, data: tags });
  } catch (error) {
    console.error('Error getting tags:', error);
    res.status(500).json({ success: false, error: 'Failed to get tags' });
  }
}

/**
 * GET /api/tags/:id
 * Get tag by ID
 */
export function getTagById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid tag ID' });
    }

    const tag = tagsService.getTagById(id);
    if (!tag) {
      return res.status(404).json({ success: false, error: 'Tag not found' });
    }

    res.json({ success: true, data: tag });
  } catch (error) {
    console.error('Error getting tag:', error);
    res.status(500).json({ success: false, error: 'Failed to get tag' });
  }
}

/**
 * POST /api/tags
 * Create a new tag
 */
export function createTag(req: Request, res: Response) {
  try {
    const { name, color } = req.body;

    // Validate required fields
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ success: false, error: 'Tag name is required' });
    }

    // Check for uniqueness
    if (tagsService.tagExists(name.trim())) {
      return res.status(409).json({ success: false, error: 'Tag name already exists' });
    }

    const tag = tagsService.createTag({
      name: name.trim(),
      color: color || undefined
    });

    res.status(201).json({ success: true, data: tag });
  } catch (error) {
    console.error('Error creating tag:', error);
    res.status(500).json({ success: false, error: 'Failed to create tag' });
  }
}

/**
 * PUT /api/tags/:id
 * Update an existing tag
 */
export function updateTag(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid tag ID' });
    }

    // Check if tag exists
    const existingTag = tagsService.getTagById(id);
    if (!existingTag) {
      return res.status(404).json({ success: false, error: 'Tag not found' });
    }

    const { name, color } = req.body;
    const updateInput: tagsService.UpdateTagInput = {};

    // Validate and prepare name update
    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ success: false, error: 'Tag name cannot be empty' });
      }
      
      // Check for uniqueness (excluding current tag)
      if (tagsService.tagExists(name.trim(), id)) {
        return res.status(409).json({ success: false, error: 'Tag name already exists' });
      }
      
      updateInput.name = name.trim();
    }

    if (color !== undefined) {
      updateInput.color = color;
    }

    const updatedTag = tagsService.updateTag(id, updateInput);
    if (!updatedTag) {
      return res.status(404).json({ success: false, error: 'Tag not found' });
    }

    res.json({ success: true, data: updatedTag });
  } catch (error) {
    console.error('Error updating tag:', error);
    res.status(500).json({ success: false, error: 'Failed to update tag' });
  }
}

/**
 * DELETE /api/tags/:id
 * Delete a tag (cascade will clean up transaction_tags)
 */
export function deleteTag(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid tag ID' });
    }

    // Check if tag exists
    const tag = tagsService.getTagById(id);
    if (!tag) {
      return res.status(404).json({ success: false, error: 'Tag not found' });
    }

    const deleted = tagsService.deleteTag(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Tag not found' });
    }

    res.json({ success: true, message: 'Tag deleted successfully' });
  } catch (error) {
    console.error('Error deleting tag:', error);
    res.status(500).json({ success: false, error: 'Failed to delete tag' });
  }
}
