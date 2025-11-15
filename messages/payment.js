const PaymentMessages = {
  INVALID_INSTRUCTION_FORMAT: 'Invalid instruction format.',
  ACCOUNT_NOT_FOUND: 'Account not found.',
  INVALID_ACCOUNT_ID: 'Invalid account ID format',
  CURRENCY_MISMATCH: 'Account currency mismatch.',
  INSUFFICIENT_FUNDS: 'Insuffiecient funds in debit account.',
  SAME_ACCOUNT_ERROR: 'Debit and credit account cannot be the same.',
  INVALID_AMOUNT: 'Amount must be a positive integer',
  TRANSACTION_SUCCESSFUL: 'Transaction executed successfully',
  PARSE_FAILURE: 'Failed to parse information.',
};

module.exports = PaymentMessages;
