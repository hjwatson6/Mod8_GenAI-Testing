// kycData.js
// Synthetic KYC (Know Your Customer) data generated using faker.js
// This file simulates realistic customer profiles for testing purposes

const { faker } = require('@faker-js/faker');

// generateKYCCustomer creates a single fake customer profile
function generateKYCCustomer() {
    return {
        customerId: faker.string.uuid(),
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        dateOfBirth: faker.date.birthdate({ min: 18, max: 80, mode: 'age' }).toISOString().split('T')[0],
        email: faker.internet.email(),
        phone: faker.phone.number(),
        address: {
            street: faker.location.streetAddress(),
            city: faker.location.city(),
            state: faker.location.state(),
            zipCode: faker.location.zipCode(),
            country: faker.location.country(),
        },
        idType: faker.helpers.arrayElement(['Passport', 'Driver License', 'National ID']),
        idNumber: faker.string.alphanumeric(9).toUpperCase(),
        idExpiryDate: faker.date.future({ years: 10 }).toISOString().split('T')[0],
        riskLevel: faker.helpers.arrayElement(['Low', 'Medium', 'High']),
        accountType: faker.helpers.arrayElement(['Checking', 'Savings', 'Business']),
        createdAt: faker.date.recent().toISOString(),
    };
}

// generateKYCDataset creates an array of fake customers
function generateKYCDataset(count = 10) {
    return Array.from({ length: count }, generateKYCCustomer);
}

const kycDataset = generateKYCDataset(10);

console.log("Generated KYC Dataset:");
console.log(JSON.stringify(kycDataset, null, 2));

module.exports = { generateKYCCustomer, generateKYCDataset };