import { registerAs } from '@nestjs/config';

export default registerAs('plaid', () => ({
  // `simulated` is test mode: the bank is stood in for (Plaid/SimulatedPlaid.ts).
  env: process.env.PLAID_ENV || 'sandbox',
  simulatedDir: process.env.SIMULATED_BANK_DIR,
  clientId: process.env.PLAID_CLIENT_ID,
  secret: process.env.PLAID_SECRET,
  linkWebhook: process.env.PLAID_LINK_WEBHOOK,
  // Shown to users in Plaid Link; Link shows "This Application" past 30 characters.
  clientName: process.env.PLAID_CLIENT_NAME || 'Bigcapital',
}));
