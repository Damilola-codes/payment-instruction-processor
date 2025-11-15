const validator = require('@app-core/validator');
const { appLogger, throwAppError, ERROR_CODE } = require('@app-core/errors');

const Messages = require('@app/messages/payment');

const spec = `root {
  accounts[] {
    id string
    balance number<min:0>
    currency string<uppercase|length:3>
  }
  instruction string<trim>
}`;

const parsedSpec = validator.parse(spec);

async function parseInstruction(serviceData, options = {}) {
  let response;
  const data = validator.validate(serviceData, parsedSpec);

  try {
    const { accounts } = data;
    const instruction = data.instruction.trim();

    const parts = instruction.split(' ');
    const type = parts[0];
    // const amount = Number(parts[1]);
    const currency = parts[2].toUpperCase();
    const debitAccountId = instruction.split('FROM ACCOUNT ')[1]?.split(' ')[0];
    const creditAccountId = instruction.split('TO ACCOUNT ')[1]?.split(' ')[0];

    const debitAccount = accounts.find((acc) => acc.id === debitAccountId);
    const creditAccount = accounts.find((acc) => acc.id === creditAccountId);
    const amount = parseFloat(parts[1]);
    const instr = data.instruction.trim().toUpperCase();
    const keywords = ['DEBIT', 'FROM ACCOUNT', 'FOR CREDIT TO ACCOUNT'];

    let lastIndex = -1;
    for (const kw of keywords) {
      const idx = instr.indexOf(kw);
      if (idx === -1 || idx < lastIndex) {
        throwAppError(Messages.INVALID_INSTRUCTION_FORMAT, ERROR_CODE.INVLDDATA);
      }
      lastIndex = idx;
    }

    if (isNaN(amount) || amount <= 0) {
      throwAppError(Messages.INVALID_AMOUNT, ERROR_CODE.INVLDDATA);
    }

    if (!debitAccount || !creditAccount) {
      throwAppError(Messages.ACCOUNT_NOT_FOUND, ERROR_CODE.NOTFOUND);
    }
    if (debitAccount.currency !== currency || creditAccount.currency !== currency) {
      throwAppError(Messages.CURRENCY_MISMATCH, ERROR_CODE.INVLDDATA);
    }
    if (debitAccount.id === creditAccount.id) {
      throwAppError(Messages.SAME_ACCOUNT_ERROR, ERROR_CODE.INVLDDATA);
    }
    if (debitAccount.balance < amount) {
      throwAppError(Messages.INSUFFICIENT_FUNDS, ERROR_CODE.INVLDDATA);
    }

    response = {
      type,
      amount,
      currency,
      debit_account: debitAccount.id,
      credit_account: creditAccount.id,
      execute_by: null,
      status: 'successful',
      status_reason: Messages.TRANSACTION_SUCCESSFUL,
      status_code: 'AP00',
      accounts: accounts.map((acc) => ({
        ...acc,
        balance:
          acc.id === debitAccount.id
            ? acc.balance - amount
            : acc.id === creditAccount.id
              ? acc.balance + amount
              : acc.balance,
      })),
    };
  } catch (error) {
    throw error;
  }

  return response;
}

module.exports = parseInstruction;
