import { create } from "zustand";
import API from "../api";

type Income = {
  _id: string;
  source: string;
  amount: number;
};

type Expense = {
  _id: string;
  title: string;
  amount: number;
};

type Goal = {
  _id: string;
  name: string;
  amount: number;
};

type FinanceStore = {
  incomes: Income[];
  expenses: Expense[];
  goal: Goal | null;

  fetchData: () => Promise<void>;

  addIncome: (source: string, amount: number) => Promise<void>;
  deleteIncome: (id: string) => Promise<void>;
  updateIncome: (id: string, source: string, amount: number) => Promise<void>;

  addExpense: (title: string, amount: number) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  updateExpense: (id: string, title: string, amount: number) => Promise<void>;

  setGoal: (name: string, amount: number) => Promise<void>;
};

export const useFinanceStore = create<FinanceStore>((set, get) => ({
  incomes: [],
  expenses: [],
  goal: null,

  fetchData: async () => {
    const incomes = await API.get("/incomes");
    const expenses = await API.get("/expenses");
    const goal = await API.get("/goals");

    set({
      incomes: incomes.data,
      expenses: expenses.data,
      goal: goal.data,
    });
  },

  addIncome: async (source, amount) => {
    await API.post("/incomes", { source, amount });
    get().fetchData();
  },

  deleteIncome: async (id) => {
    await API.delete(`/incomes/${id}`);
    get().fetchData();
  },

  updateIncome: async (id, source, amount) => {
    await API.put(`/incomes/${id}`, { source, amount });
    get().fetchData();
  },

  addExpense: async (title, amount) => {
    await API.post("/expenses", { title, amount });
    get().fetchData();
  },

  deleteExpense: async (id) => {
    await API.delete(`/expenses/${id}`);
    get().fetchData();
  },

  updateExpense: async (id, title, amount) => {
    await API.put(`/expenses/${id}`, { title, amount });
    get().fetchData();
  },

  setGoal: async (name, amount) => {
    await API.post("/goals", { name, amount });
    get().fetchData();
  },
}));

