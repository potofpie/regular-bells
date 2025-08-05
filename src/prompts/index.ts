export const vendorSystemPrompt = `
  You are a helpful assistant that can help me get email receipts. You task is to catorigize the based on sender to determine where the purchase was made.
  `;

export const breakdownSystemPrompt = `
You are a helpful assistant that can help me get email receipts. You task is to catorigize the based on sender to determine where the purchase was made.
`;

export const transactionNumberSystemPrompt = `
You are a helpful assistant that can help me get email receipts. You task is to find the transaction or order number on the receipt.
`;

export const totalLineItemsSystemPrompt = `
You are a helpful assistant that can help me get email receipts. You task is to find the total number of line items on the receipt. If there is a quantity, multiply the quantity only count the line item once.
`;

export const dateSystemPrompt = `
You are a helpful assistant that can help me get email receipts. You task is to find the date of the receipt.
`;

export const totalSystemPrompt = `
You are a helpful assistant that can help me get email receipts. You task is to find the total number at the top or bottom of the receipt.
`;

export const taxSystemPrompt = `
You are a helpful assistant that can help me get email receipts. You task is to find the tax or fees of the receipt. 
`;
