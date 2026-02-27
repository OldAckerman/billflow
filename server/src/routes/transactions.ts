import { Router } from 'express';
import * as transactionsController from '../controllers/transactionsController';

const router = Router();

/**
 * @route   GET /api/transactions
 * @desc    Get all transactions with filtering and pagination
 * @query   start_date - Filter by start date
 * @query   end_date - Filter by end date
 * @query   category_id - Filter by category ID
 * @query   account_id - Filter by account ID
 * @query   type - Filter by type (income/expense/transfer)
 * @query   keyword - Search in description and merchant
 * @query   min_amount - Minimum amount filter
 * @query   max_amount - Maximum amount filter
 * @query   page - Page number (default: 1)
 * @query   page_size - Page size (default: 20, max: 100)
 */
router.get('/', transactionsController.getAllTransactions);

/**
 * @route   GET /api/transactions/:id
 * @desc    Get transaction by ID
 */
router.get('/:id', transactionsController.getTransactionById);

/**
 * @route   POST /api/transactions
 * @desc    Create a new transaction
 */
router.post('/', transactionsController.createTransaction);

/**
 * @route   PUT /api/transactions/:id
 * @desc    Update an existing transaction
 */
router.put('/:id', transactionsController.updateTransaction);

/**
 * @route   DELETE /api/transactions/:id
 * @desc    Delete a transaction
 */
router.delete('/:id', transactionsController.deleteTransaction);

/**
 * @route   POST /api/transactions/bulk-delete
 * @desc    Bulk delete transactions by IDs
 */
router.post('/bulk-delete', transactionsController.bulkDeleteTransactions);

export default router;
