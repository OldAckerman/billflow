import { Request, Response } from 'express';
import * as transactionsService from '../services/transactionsService';

/**
 * GET /api/transactions
 * Get all transactions with filtering and pagination
 */
export function getAllTransactions(req: Request, res: Response) {
  try {
    const {
      start_date,
      end_date,
      category_id,
      account_id,
      type,
      keyword,
      min_amount,
      max_amount,
      page,
      page_size
    } = req.query;

    const filter: transactionsService.GetTransactionsFilter = {
      start_date: start_date as string | undefined,
      end_date: end_date as string | undefined,
      category_id: category_id ? parseInt(category_id as string, 10) : undefined,
      account_id: account_id ? parseInt(account_id as string, 10) : undefined,
      type: type as 'income' | 'expense' | 'transfer' | undefined,
      keyword: keyword as string | undefined,
      min_amount: min_amount ? parseFloat(min_amount as string) : undefined,
      max_amount: max_amount ? parseFloat(max_amount as string) : undefined,
      page: page ? parseInt(page as string, 10) : undefined,
      page_size: page_size ? parseInt(page_size as string, 10) : undefined
    };

    // Validate type parameter
    if (filter.type && !['income', 'expense', 'transfer'].includes(filter.type)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Type must be income, expense, or transfer' 
      });
    }

    // Validate page and page_size
    if (filter.page !== undefined && filter.page < 1) {
      return res.status(400).json({ 
        success: false, 
        error: 'Page must be greater than 0' 
      });
    }
    if (filter.page_size !== undefined && (filter.page_size < 1 || filter.page_size > 100)) {
      return res.status(400).json({ 
        success: false, 
        error: 'Page size must be between 1 and 100' 
      });
    }

    const result = transactionsService.getTransactions(filter);
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('Error getting transactions:', error);
    res.status(500).json({ success: false, error: 'Failed to get transactions' });
  }
}

/**
 * GET /api/transactions/:id
 * Get transaction by ID
 */
export function getTransactionById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid transaction ID' });
    }

    const transaction = transactionsService.getTransactionById(id);
    if (!transaction) {
      return res.status(404).json({ success: false, error: 'Transaction not found' });
    }

    res.json({ success: true, data: transaction });
  } catch (error) {
    console.error('Error getting transaction:', error);
    res.status(500).json({ success: false, error: 'Failed to get transaction' });
  }
}

/**
 * POST /api/transactions
 * Create a new transaction
 */
export function createTransaction(req: Request, res: Response) {
  try {
    const {
      account_id,
      category_id,
      type,
      amount,
      description,
      merchant,
      trans_date,
      platform,
      raw_data,
      unique_hash
    } = req.body;

    // Validate required fields
    if (!account_id || typeof account_id !== 'number') {
      return res.status(400).json({ success: false, error: 'Account ID is required' });
    }

    if (!type || typeof type !== 'string') {
      return res.status(400).json({ success: false, error: 'Type is required' });
    }

    if (!['income', 'expense', 'transfer'].includes(type)) {
      return res.status(400).json({ success: false, error: 'Type must be income, expense, or transfer' });
    }

    if (amount === undefined || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({ success: false, error: 'Amount must be a positive number' });
    }

    if (!trans_date || typeof trans_date !== 'string') {
      return res.status(400).json({ success: false, error: 'Transaction date is required' });
    }

    // Check for unique_hash uniqueness if provided
    if (unique_hash && transactionsService.transactionExistsByHash(unique_hash)) {
      return res.status(409).json({ success: false, error: 'Transaction with this hash already exists' });
    }

    const transaction = transactionsService.createTransaction({
      account_id,
      category_id: category_id || undefined,
      type: type as 'income' | 'expense' | 'transfer',
      amount,
      description: description || undefined,
      merchant: merchant || undefined,
      trans_date,
      platform: platform as 'wechat' | 'alipay' | 'manual' | undefined,
      raw_data: raw_data || undefined,
      unique_hash: unique_hash || undefined
    });

    res.status(201).json({ success: true, data: transaction });
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ success: false, error: 'Failed to create transaction' });
  }
}

/**
 * PUT /api/transactions/:id
 * Update an existing transaction
 */
export function updateTransaction(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid transaction ID' });
    }

    // Check if transaction exists
    const existingTransaction = transactionsService.getTransactionById(id);
    if (!existingTransaction) {
      return res.status(404).json({ success: false, error: 'Transaction not found' });
    }

    const {
      account_id,
      category_id,
      type,
      amount,
      description,
      merchant,
      trans_date,
      platform,
      raw_data,
      unique_hash
    } = req.body;

    const updateInput: transactionsService.UpdateTransactionInput = {};

    // Validate and prepare updates
    if (account_id !== undefined) {
      if (typeof account_id !== 'number') {
        return res.status(400).json({ success: false, error: 'Account ID must be a number' });
      }
      updateInput.account_id = account_id;
    }

    if (category_id !== undefined) {
      updateInput.category_id = category_id;
    }

    if (type !== undefined) {
      if (!['income', 'expense', 'transfer'].includes(type)) {
        return res.status(400).json({ success: false, error: 'Type must be income, expense, or transfer' });
      }
      updateInput.type = type as 'income' | 'expense' | 'transfer';
    }

    if (amount !== undefined) {
      if (typeof amount !== 'number' || amount <= 0) {
        return res.status(400).json({ success: false, error: 'Amount must be a positive number' });
      }
      updateInput.amount = amount;
    }

    if (description !== undefined) {
      updateInput.description = description;
    }

    if (merchant !== undefined) {
      updateInput.merchant = merchant;
    }

    if (trans_date !== undefined) {
      updateInput.trans_date = trans_date;
    }

    if (platform !== undefined) {
      updateInput.platform = platform;
    }

    if (raw_data !== undefined) {
      updateInput.raw_data = raw_data;
    }

    if (unique_hash !== undefined) {
      // Check for uniqueness (excluding current transaction)
      if (transactionsService.transactionExistsByHash(unique_hash, id)) {
        return res.status(409).json({ success: false, error: 'Transaction with this hash already exists' });
      }
      updateInput.unique_hash = unique_hash;
    }

    const updatedTransaction = transactionsService.updateTransaction(id, updateInput);
    if (!updatedTransaction) {
      return res.status(404).json({ success: false, error: 'Transaction not found' });
    }

    res.json({ success: true, data: updatedTransaction });
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ success: false, error: 'Failed to update transaction' });
  }
}

/**
 * DELETE /api/transactions/:id
 * Delete a transaction
 */
export function deleteTransaction(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid transaction ID' });
    }

    // Check if transaction exists
    const transaction = transactionsService.getTransactionById(id);
    if (!transaction) {
      return res.status(404).json({ success: false, error: 'Transaction not found' });
    }

    const deleted = transactionsService.deleteTransaction(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Transaction not found' });
    }

    res.json({ success: true, message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ success: false, error: 'Failed to delete transaction' });
  }
}

/**
 * POST /api/transactions/bulk-delete
 * Bulk delete transactions by IDs
 */
export function bulkDeleteTransactions(req: Request, res: Response) {
  try {
    const { ids } = req.body;

    if (!Array.isArray(ids)) {
      return res.status(400).json({ 
        success: false, 
        error: 'IDs must be an array of numbers' 
      });
    }

    if (ids.length === 0) {
      return res.status(400).json({ 
        success: false, 
        error: 'IDs array cannot be empty' 
      });
    }

    // Validate all IDs are numbers
    for (const id of ids) {
      if (typeof id !== 'number' || id <= 0) {
        return res.status(400).json({ 
          success: false, 
          error: 'All IDs must be positive numbers' 
        });
      }
    }

    const deletedCount = transactionsService.bulkDeleteTransactions(ids);

    res.json({ 
      success: true, 
      message: `Successfully deleted ${deletedCount} transaction(s)`,
      deleted_count: deletedCount
    });
  } catch (error) {
    console.error('Error bulk deleting transactions:', error);
    res.status(500).json({ success: false, error: 'Failed to delete transactions' });
  }
}
