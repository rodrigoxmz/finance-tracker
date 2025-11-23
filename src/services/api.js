import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'finance_tracker_data';

// Helper to simulate network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
    async getTransactions() {
        await delay(300);
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    async addTransaction(transaction) {
        await delay(300);
        const transactions = await this.getTransactions();
        const newTransaction = {
            id: uuidv4(),
            createdAt: new Date().toISOString(),
            ...transaction,
        };

        transactions.push(newTransaction);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
        return newTransaction;
    },

    async updateTransaction(id, updates) {
        await delay(300);
        const transactions = await this.getTransactions();
        const index = transactions.findIndex((t) => t.id === id);

        if (index !== -1) {
            transactions[index] = { ...transactions[index], ...updates };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
            return transactions[index];
        }
        throw new Error('Transaction not found');
    },

    async deleteTransaction(id) {
        await delay(300);
        const transactions = await this.getTransactions();
        const filtered = transactions.filter((t) => t.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
        return true;
    }
};
