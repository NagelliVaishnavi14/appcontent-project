export function initializeSampleData() {
  // Generate Goals
  const existingGoals = JSON.parse(localStorage.getItem("goals") || "[]");
  
  if (existingGoals.length === 0) {
    const now = new Date();
    
    const goals = [
      {
        id: crypto.randomUUID(),
        userId: "current-user",
        goalType: "education",
        targetAmount: 150000,
        targetDate: new Date(now.getFullYear() + 15, now.getMonth(), now.getDate()).toISOString().split("T")[0],
        monthlyContribution: 500,
        status: "active",
        createdAt: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        userId: "current-user",
        goalType: "home",
        targetAmount: 80000,
        targetDate: new Date(now.getFullYear() + 5, now.getMonth(), now.getDate()).toISOString().split("T")[0],
        monthlyContribution: 1200,
        status: "active",
        createdAt: new Date().toISOString()
      }
    ];
    
    localStorage.setItem("goals", JSON.stringify(goals));
  }

  // Generate Investments
  const existingInvestments = JSON.parse(localStorage.getItem("investments") || "[]");
  
  if (existingInvestments.length === 0) {
    const investments = [
      {
        id: crypto.randomUUID(),
        userId: "current-user",
        assetType: "stock",
        symbol: "AAPL",
        units: 50,
        avgBuyPrice: 150.00,
        costBasis: 7500.00,
        currentValue: 8750.00,
        lastPrice: 175.00,
        lastPriceAt: new Date().toISOString()
      },
      {
        id: crypto.randomUUID(),
        userId: "current-user",
        assetType: "etf",
        symbol: "VOO",
        units: 25,
        avgBuyPrice: 380.00,
        costBasis: 9500.00,
        currentValue: 10250.00,
        lastPrice: 410.00,
        lastPriceAt: new Date().toISOString()
      }
    ];
    
    localStorage.setItem("investments", JSON.stringify(investments));
  }

  // Generate Transactions
  const existingTransactions = JSON.parse(localStorage.getItem("transactions") || "[]");
  
  if (existingTransactions.length === 0) {
    const transactions = [
      {
        id: crypto.randomUUID(),
        userId: "current-user",
        symbol: "AAPL",
        type: "buy",
        quantity: 50,
        price: 150.00,
        fees: 0,
        executedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: crypto.randomUUID(),
        userId: "current-user",
        symbol: "VOO",
        type: "buy",
        quantity: 25,
        price: 380.00,
        fees: 0,
        executedAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
    
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }
}