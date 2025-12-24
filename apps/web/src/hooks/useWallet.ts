'use client';

import { useState, useEffect, useCallback } from 'react';

export interface Transaction {
  id: string;
  type: 'earn' | 'spend';
  amount: number;
  reason: string;
  reasonAr: string;
  timestamp: Date;
  balance: number;
}

interface WalletData {
  coins: number;
  transactions: Transaction[];
  lastDailyBonus: string | null;
}

const STORAGE_KEY = 'smartclass_wallet';
const INITIAL_COINS = 500; // Starting bonus

export function useWallet() {
  const [coins, setCoins] = useState<number>(INITIAL_COINS);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [lastDailyBonus, setLastDailyBonus] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Load wallet from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data: WalletData = JSON.parse(stored);
        setCoins(data.coins);
        setTransactions(data.transactions.map(t => ({
          ...t,
          timestamp: new Date(t.timestamp)
        })));
        setLastDailyBonus(data.lastDailyBonus);
      } catch (error) {
        console.error('Failed to load wallet:', error);
      }
    }
    setLoading(false);
  }, []);

  // Save wallet to localStorage
  const saveWallet = useCallback((newCoins: number, newTransactions: Transaction[], newLastDaily: string | null) => {
    const data: WalletData = {
      coins: newCoins,
      transactions: newTransactions,
      lastDailyBonus: newLastDaily,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, []);

  // Add coins
  const addCoins = useCallback((amount: number, reason: string, reasonAr: string) => {
    const transaction: Transaction = {
      id: `txn_${Date.now()}_${Math.random()}`,
      type: 'earn',
      amount,
      reason,
      reasonAr,
      timestamp: new Date(),
      balance: coins + amount,
    };

    const newCoins = coins + amount;
    const newTransactions = [transaction, ...transactions].slice(0, 100); // Keep last 100
    
    setCoins(newCoins);
    setTransactions(newTransactions);
    saveWallet(newCoins, newTransactions, lastDailyBonus);

    return transaction;
  }, [coins, transactions, lastDailyBonus, saveWallet]);

  // Spend coins
  const spendCoins = useCallback((amount: number, reason: string, reasonAr: string): boolean => {
    if (coins < amount) {
      return false; // Insufficient funds
    }

    const transaction: Transaction = {
      id: `txn_${Date.now()}_${Math.random()}`,
      type: 'spend',
      amount,
      reason,
      reasonAr,
      timestamp: new Date(),
      balance: coins - amount,
    };

    const newCoins = coins - amount;
    const newTransactions = [transaction, ...transactions].slice(0, 100);
    
    setCoins(newCoins);
    setTransactions(newTransactions);
    saveWallet(newCoins, newTransactions, lastDailyBonus);

    return true;
  }, [coins, transactions, lastDailyBonus, saveWallet]);

  // Claim daily bonus
  const claimDailyBonus = useCallback((): { success: boolean; coins?: number } => {
    const today = new Date().toDateString();
    
    if (lastDailyBonus === today) {
      return { success: false }; // Already claimed today
    }

    const bonusAmount = 50;
    addCoins(bonusAmount, 'Daily Login Bonus', 'مكافأة تسجيل الدخول اليومي');
    
    const newLastDaily = today;
    setLastDailyBonus(newLastDaily);
    saveWallet(coins + bonusAmount, [
      {
        id: `txn_${Date.now()}_${Math.random()}`,
        type: 'earn',
        amount: bonusAmount,
        reason: 'Daily Login Bonus',
        reasonAr: 'مكافأة تسجيل الدخول اليومي',
        timestamp: new Date(),
        balance: coins + bonusAmount,
      },
      ...transactions
    ].slice(0, 100), newLastDaily);

    return { success: true, coins: bonusAmount };
  }, [lastDailyBonus, coins, transactions, addCoins, saveWallet]);

  // Check if daily bonus is available
  const canClaimDailyBonus = useCallback((): boolean => {
    const today = new Date().toDateString();
    return lastDailyBonus !== today;
  }, [lastDailyBonus]);

  // Get recent transactions
  const getRecentTransactions = useCallback((limit: number = 10): Transaction[] => {
    return transactions.slice(0, limit);
  }, [transactions]);

  return {
    coins,
    transactions,
    loading,
    addCoins,
    spendCoins,
    claimDailyBonus,
    canClaimDailyBonus,
    getRecentTransactions,
  };
}
