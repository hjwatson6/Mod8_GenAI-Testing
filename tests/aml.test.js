// tests/aml.test.js
// Jest unit tests for AML synthetic data validation

const { generateAMLTransaction, generateAMLDataset } = require('../amlData');

describe('AML Data Validation', () => {

    // Test 1: Transaction object is generated
    test('PR-02: should generate a valid AML transaction object', () => {
        const transaction = generateAMLTransaction();
        expect(transaction).toBeDefined();
        expect(typeof transaction).toBe('object');
    });

    // Test 2: Required fields are present
    test('CF-01: should contain all required AML fields', () => {
        const transaction = generateAMLTransaction();
        expect(transaction).toHaveProperty('transactionId');
        expect(transaction).toHaveProperty('accountNumber');
        expect(transaction).toHaveProperty('senderName');
        expect(transaction).toHaveProperty('receiverName');
        expect(transaction).toHaveProperty('amount');
        expect(transaction).toHaveProperty('currency');
        expect(transaction).toHaveProperty('transactionType');
        expect(transaction).toHaveProperty('isSuspicious');
        expect(transaction).toHaveProperty('riskScore');
        expect(transaction).toHaveProperty('flaggedForReview');
    });

    // Test 3: Amount is a positive number
    test('PR-02: should have a positive transaction amount', () => {
        const transaction = generateAMLTransaction();
        expect(transaction.amount).toBeGreaterThan(0);
    });

    // Test 4: Risk score is between 1 and 100
    test('NLP-05: should have a risk score between 1 and 100', () => {
        const transaction = generateAMLTransaction();
        expect(transaction.riskScore).toBeGreaterThanOrEqual(1);
        expect(transaction.riskScore).toBeLessThanOrEqual(100);
    });

    // Test 5: Transaction type is valid
    test('INT-01: should have a valid transaction type', () => {
        const transaction = generateAMLTransaction();
        const validTypes = ['Wire Transfer', 'ACH', 'Cash Deposit', 'Cash Withdrawal', 'International Transfer'];
        expect(validTypes).toContain(transaction.transactionType);
    });

    // Test 6: Suspicious transactions have a reason
    test('NLP-06: suspicious transactions should have a suspicion reason', () => {
        // Generate multiple transactions to ensure we get a suspicious one
        const dataset = generateAMLDataset(20);
        const suspicious = dataset.filter(t => t.isSuspicious);
        suspicious.forEach(t => {
            expect(t.suspicionReason).not.toBeNull();
            expect(typeof t.suspicionReason).toBe('string');
        });
    });

    // Test 7: Non-suspicious transactions have null reason
    test('NLP-06: non-suspicious transactions should have null suspicion reason', () => {
        const dataset = generateAMLDataset(20);
        const clean = dataset.filter(t => !t.isSuspicious);
        clean.forEach(t => {
            expect(t.suspicionReason).toBeNull();
        });
    });

    // Test 8: Dataset generates correct number of records
    test('SC-01: should generate a dataset with the correct number of transactions', () => {
        const dataset = generateAMLDataset(10);
        expect(dataset).toHaveLength(10);
    });

    // Test 9: All transactions have unique IDs
    test('SEC-04: should generate transactions with unique IDs', () => {
        const dataset = generateAMLDataset(10);
        const ids = dataset.map(t => t.transactionId);
        const uniqueIds = new Set(ids);
        expect(uniqueIds.size).toBe(10);
    });

    // Test 10: flaggedForReview matches isSuspicious
    test('INT-04: flaggedForReview should match isSuspicious status', () => {
        const dataset = generateAMLDataset(20);
        dataset.forEach(t => {
            expect(t.flaggedForReview).toBe(t.isSuspicious);
        });
    });
});