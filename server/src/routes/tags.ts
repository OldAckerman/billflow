import { Router } from 'express';
import * as tagsController from '../controllers/tagsController';

const router = Router();

/**
 * @route   GET /api/tags
 * @desc    Get all tags
 */
router.get('/', tagsController.getAllTags);

/**
 * @route   GET /api/tags/:id
 * @desc    Get tag by ID
 */
router.get('/:id', tagsController.getTagById);

/**
 * @route   POST /api/tags
 * @desc    Create a new tag
 */
router.post('/', tagsController.createTag);

/**
 * @route   PUT /api/tags/:id
 * @desc    Update an existing tag
 */
router.put('/:id', tagsController.updateTag);

/**
 * @route   DELETE /api/tags/:id
 * @desc    Delete a tag
 */
router.delete('/:id', tagsController.deleteTag);

export default router;
