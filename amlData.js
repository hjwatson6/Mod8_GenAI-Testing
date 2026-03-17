// amlData.js
// Synthetic AML (Anti-Money Laundering) data generated using faker.js
// This file simulates suspicious financial transactions for testing purposes

const { faker } = require('@faker-js/faker');

// generateAMLTransaction creates a single fake transaction record
function generateAMLTransaction() {
    const amount = faker.number.float({ min: 1000, max: 500000, fractionDigits: 2 });
    const isSuspicious = amount > 10000 || faker.datatype.boolean();

    return {
        transactionId: faker.string.uuid(),
        accountNumber: faker.finance.accountNumber(10),
        senderName: faker.person.fullName(),
        receiverName: faker.person.fullName(),
        amount: amount,
        currency: faker.finance.currencyCode(),
        transactionType: faker.helpers.arrayElement(['Wire Transfer', 'ACH', 'Cash Deposit', 'Cash Withdrawal', 'International Transfer']),
        transactionDate: faker.date.recent({ days: 30 }).toISOString(),
        country: faker.location.country(),
        isSuspicious: isSuspicious,
        suspicionReason: isSuspicious
            ? faker.helpers.arrayElement([
                'Transaction exceeds $10,000 threshold',
                'Unusual transaction frequency',
                'High risk country transfer',
                'Structuring pattern detected',
                'Sanctioned entity match'
            ])
            : null,
        riskScore: faker.number.int({ min: 1, max: 100 }),
        flaggedForReview: isSuspicious,
    };
}

// generateAMLDataset creates an array of fake transactions
function generateAMLDataset(count = 10) {
    return Array.from({ length: count }, generateAMLTransaction);
}

const amlDataset = generateAMLDataset(10);

console.log("Generated AML Dataset:");
console.log(JSON.stringify(amlDataset, null, 2));

module.exports = { generateAMLTransaction, generateAMLDataset };