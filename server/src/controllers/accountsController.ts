import { Request, Response } from 'express';
import * as accountsService from '../services/accountsService';

/**
 * GET /api/accounts
 * Get all accounts
 */
export function getAllAccounts(req: Request, res: Response) {
  try {
    const accounts = accountsService.getAllAccounts();
    res.json({ success: true, data: accounts });
  } catch (error) {
    console.error('Error getting accounts:', error);
    res.status(500).json({ success: false, error: 'Failed to get accounts' });
  }
}

/**
 * GET /api/accounts/:id
 * Get account by ID
 */
export function getAccountById(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid account ID' });
    }

    const account = accountsService.getAccountById(id);
    if (!account) {
      return res.status(404).json({ success: false, error: 'Account not found' });
    }

    res.json({ success: true, data: account });
  } catch (error) {
    console.error('Error getting account:', error);
    res.status(500).json({ success: false, error: 'Failed to get account' });
  }
}

/**
 * POST /api/accounts
 * Create a new account
 */
export function createAccount(req: Request, res: Response) {
  try {
    const { name, type, balance, currency, is_active } = req.body;

    // Validate required fields
    if (!name || typeof name !== 'string' || name.trim() === '') {
      return res.status(400).json({ success: false, error: 'Account name is required' });
    }

    if (!type || typeof type !== 'string' || type.trim() === '') {
      return res.status(400).json({ success: false, error: 'Account type is required' });
    }

    // Check for uniqueness
    if (accountsService.accountExists(name.trim())) {
      return res.status(409).json({ success: false, error: 'Account name already exists' });
    }

    const account = accountsService.createAccount({
      name: name.trim(),
      type: type.trim(),
      balance: balance || 0,
      currency: currency || undefined,
      is_active: is_active !== undefined ? is_active : true
    });

    res.status(201).json({ success: true, data: account });
  } catch (error) {
    console.error('Error creating account:', error);
    res.status(500).json({ success: false, error: 'Failed to create account' });
  }
}

/**
 * PUT /api/accounts/:id
 * Update an existing account
 */
export function updateAccount(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid account ID' });
    }

    // Check if account exists
    const existingAccount = accountsService.getAccountById(id);
    if (!existingAccount) {
      return res.status(404).json({ success: false, error: 'Account not found' });
    }

    const { name, type, balance, currency, is_active } = req.body;
    const updateInput: accountsService.UpdateAccountInput = {};

    // Validate and prepare name update
    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ success: false, error: 'Account name cannot be empty' });
      }
      
      // Check for uniqueness (excluding current account)
      if (accountsService.accountExists(name.trim(), id)) {
        return res.status(409).json({ success: false, error: 'Account name already exists' });
      }
      
      updateInput.name = name.trim();
    }

    if (type !== undefined) {
      if (typeof type !== 'string' || type.trim() === '') {
        return res.status(400).json({ success: false, error: 'Account type cannot be empty' });
      }
      updateInput.type = type.trim();
    }

    if (balance !== undefined) {
      if (typeof balance !== 'number') {
        return res.status(400).json({ success: false, error: 'Balance must be a number' });
      }
      updateInput.balance = balance;
    }

    if (currency !== undefined) {
      updateInput.currency = currency;
    }

    if (is_active !== undefined) {
      updateInput.is_active = is_active;
    }

    const updatedAccount = accountsService.updateAccount(id, updateInput);
    if (!updatedAccount) {
      return res.status(404).json({ success: false, error: 'Account not found' });
    }

    res.json({ success: true, data: updatedAccount });
  } catch (error) {
    console.error('Error updating account:', error);
    res.status(500).json({ success: false, error: 'Failed to update account' });
  }
}

/**
 * DELETE /api/accounts/:id
 * Delete an account
 */
export function deleteAccount(req: Request, res: Response) {
  try {
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: 'Invalid account ID' });
    }

    // Check if account exists
    const account = accountsService.getAccountById(id);
    if (!account) {
      return res.status(404).json({ success: false, error: 'Account not found' });
    }

    const deleted = accountsService.deleteAccount(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Account not found' });
    }

    res.json({ success: true, message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Error deleting account:', error);
    res.status(500).json({ success: false, error: 'Failed to delete account' });
  }
}
