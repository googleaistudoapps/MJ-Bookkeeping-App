-- Migration to add Plaid support to MJ Bookkeeping App
-- Run this in your Supabase SQL Editor

-- Add Plaid columns to bank_accounts table
ALTER TABLE bank_accounts 
ADD COLUMN IF NOT EXISTS plaid_account_id TEXT,
ADD COLUMN IF NOT EXISTS plaid_access_token TEXT,
ADD COLUMN IF NOT EXISTS plaid_item_id TEXT;

-- Add Plaid transaction ID to transactions table
ALTER TABLE transactions
ADD COLUMN IF NOT EXISTS plaid_transaction_id TEXT,
ADD COLUMN IF NOT EXISTS bank_account_id UUID REFERENCES bank_accounts(id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_bank_accounts_plaid_item_id ON bank_accounts(plaid_item_id);
CREATE INDEX IF NOT EXISTS idx_transactions_plaid_transaction_id ON transactions(plaid_transaction_id);
CREATE INDEX IF NOT EXISTS idx_transactions_bank_account_id ON transactions(bank_account_id);

-- Success message
SELECT 'Plaid migration completed successfully!' as message;
