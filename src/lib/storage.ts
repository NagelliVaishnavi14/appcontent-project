export const goalsStorage = {
  getAll: () => {
    return JSON.parse(localStorage.getItem("goals") || "[]");
  },
  save: (goals: any[]) => {
    localStorage.setItem("goals", JSON.stringify(goals));
  },
  add: (goal: any) => {
    const goals = goalsStorage.getAll();
    goals.push(goal);
    goalsStorage.save(goals);
  },
  update: (id: string, updates: any) => {
    const goals = goalsStorage.getAll();
    const index = goals.findIndex((g: any) => g.id === id);
    if (index !== -1) {
      goals[index] = { ...goals[index], ...updates };
      goalsStorage.save(goals);
    }
  },
  delete: (id: string) => {
    const goals = goalsStorage.getAll().filter((g: any) => g.id !== id);
    goalsStorage.save(goals);
  }
};

export const investmentsStorage = {
  getAll: () => {
    return JSON.parse(localStorage.getItem("investments") || "[]");
  },
  save: (investments: any[]) => {
    localStorage.setItem("investments", JSON.stringify(investments));
  }
};

export const transactionsStorage = {
  getAll: () => {
    return JSON.parse(localStorage.getItem("transactions") || "[]");
  },
  save: (transactions: any[]) => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }
};