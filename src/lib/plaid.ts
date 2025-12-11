import { Configuration, PlaidApi, PlaidEnvironments, Products, CountryCode } from 'plaid';

const PLAID_CLIENT_ID = process.env.PLAID_CLIENT_ID || '';
const PLAID_SECRET = process.env.PLAID_SECRET || '';
const PLAID_ENV = process.env.PLAID_ENV || 'sandbox';

// Check if Plaid is configured
export const isPlaidConfigured = () => {
    return PLAID_CLIENT_ID && PLAID_SECRET && PLAID_CLIENT_ID.length > 10;
};

// Create Plaid client
const configuration = new Configuration({
    basePath: PlaidEnvironments[PLAID_ENV as keyof typeof PlaidEnvironments] || PlaidEnvironments.sandbox,
    baseOptions: {
        headers: {
            'PLAID-CLIENT-ID': PLAID_CLIENT_ID,
            'PLAID-SECRET': PLAID_SECRET,
        },
    },
});

export const plaidClient = new PlaidApi(configuration);

// Default products to request
export const PLAID_PRODUCTS: Products[] = [Products.Transactions];

// Default country codes
export const PLAID_COUNTRY_CODES: CountryCode[] = [CountryCode.Us];
