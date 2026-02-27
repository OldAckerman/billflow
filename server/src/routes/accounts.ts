import { Router } from 'express';
import * as accountsController from '../controllers/accountsController';

const router = Router();

/**
 * @route   GET /api/accounts
 * @desc    Get all accounts
 */
router.get('/', accountsController.getAllAccounts);

/**
 * @route   GET /api/accounts/:id
 * @desc    Get account by ID
 */
router.get('/:id', accountsController.getAccountById);

/**
 * @route   POST /api/accounts
 * @desc    Create a new account
 */
router.post('/', accountsController.createAccount);

/**
 * @route   PUT /api/accounts/:id
 * @desc    Update an existing account
 */
router.put('/:id', accountsController.updateAccount);

/**
 * @route   DELETE /api/accounts/:id
 * @desc    Delete an account
 */
router.delete('/:id', accountsController.deleteAccount);

export default router;
