// tests/kyc.test.js
// Jest unit tests for KYC synthetic data validation

const { generateKYCCustomer, generateKYCDataset } = require('../kycData');

describe('KYC Data Validation', () => {

    // Test 1: Customer object is generated
    test('CF-01: should generate a valid KYC customer object', () => {
        const customer = generateKYCCustomer();
        expect(customer).toBeDefined();
        expect(typeof customer).toBe('object');
    });

    // Test 2: Required fields are present
    test('CF-02: should contain all required KYC fields', () => {
        const customer = generateKYCCustomer();
        expect(customer).toHaveProperty('customerId');
        expect(customer).toHaveProperty('firstName');
        expect(customer).toHaveProperty('lastName');
        expect(customer).toHaveProperty('dateOfBirth');
        expect(customer).toHaveProperty('email');
        expect(customer).toHaveProperty('phone');
        expect(customer).toHaveProperty('address');
        expect(customer).toHaveProperty('idType');
        expect(customer).toHaveProperty('idNumber');
        expect(customer).toHaveProperty('riskLevel');
        expect(customer).toHaveProperty('accountType');
    });

    // Test 3: Email format is valid
    test('NLP-03: should have a valid email format', () => {
        const customer = generateKYCCustomer();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        expect(emailRegex.test(customer.email)).toBe(true);
    });

    // Test 4: Risk level is one of the allowed values
    test('NLP-05: should have a valid risk level', () => {
        const customer = generateKYCCustomer();
        expect(['Low', 'Medium', 'High']).toContain(customer.riskLevel);
    });

    // Test 5: ID type is one of the allowed values
    test('CF-03: should have a valid ID type', () => {
        const customer = generateKYCCustomer();
        expect(['Passport', 'Driver License', 'National ID']).toContain(customer.idType);
    });

    // Test 6: Account type is valid
    test('CF-03: should have a valid account type', () => {
        const customer = generateKYCCustomer();
        expect(['Checking', 'Savings', 'Business']).toContain(customer.accountType);
    });

    // Test 7: Dataset generates correct number of records
    test('SC-01: should generate a dataset with the correct number of customers', () => {
        const dataset = generateKYCDataset(10);
        expect(dataset).toHaveLength(10);
    });

    // Test 8: All customers in dataset have unique IDs
    test('SEC-04: should generate customers with unique IDs', () => {
        const dataset = generateKYCDataset(10);
        const ids = dataset.map(c => c.customerId);
        const uniqueIds = new Set(ids);
        expect(uniqueIds.size).toBe(10);
    });

    // Test 9: Address contains required fields
    test('NLP-03: should have a complete address object', () => {
        const customer = generateKYCCustomer();
        expect(customer.address).toHaveProperty('street');
        expect(customer.address).toHaveProperty('city');
        expect(customer.address).toHaveProperty('state');
        expect(customer.address).toHaveProperty('zipCode');
        expect(customer.address).toHaveProperty('country');
    });

    // Test 10: Customer ID is a valid UUID format
    test('SEC-01: should generate a valid UUID for customerId', () => {
        const customer = generateKYCCustomer();
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        expect(uuidRegex.test(customer.customerId)).toBe(true);
    });
});