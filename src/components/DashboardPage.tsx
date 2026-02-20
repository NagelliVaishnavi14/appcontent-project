import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "/components/ui/card";
import { Target, Wallet, TrendingUp, ArrowUpRight, ArrowDownRight, PieChart } from "lucide-react";
import { formatCurrency } from "../utils/format";
import { motion } from "framer-motion";

export function DashboardPage() {
  const [goals, setGoals] = useState<any[]>([]);
  const [investments, setInvestments] = useState<any[]>([]);

  useEffect(() => {
    const storedGoals = JSON.parse(localStorage.getItem("goals") || "[]");
    const storedInvestments = JSON.parse(localStorage.getItem("investments") || "[]");
    setGoals(storedGoals);
    setInvestments(storedInvestments);
  }, []);

  const totalPortfolioValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalPortfolioCost = investments.reduce((sum, inv) => sum + inv.costBasis, 0);
  const totalGain = totalPortfolioValue - totalPortfolioCost;
  const gainPercentage = totalPortfolioCost > 0 ? ((totalGain / totalPortfolioCost) * 100).toFixed(2) : "0.00";

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Welcome Section */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 tracking-tight">Good Morning, Vaishnavi</h1>
          <p className="text-stone-500 mt-1">Here's your financial overview for today.</p>
        </div>
        <div className="hidden md:block">
          <span className="text-sm text-stone-400 font-medium">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
      </div>

      {/* Main Hero Card */}
      <motion.div variants={itemVariants}>
        <Card className="bg-gradient-to-br from-emerald-600 to-emerald-800 border-0 text-white shadow-xl shadow-emerald-900/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-emerald-400/20 rounded-full blur-2xl" />
          
          <CardHeader className="relative z-10 pb-4">
            <CardTitle className="text-emerald-100 font-medium flex items-center gap-2">
              <Wallet className="h-4 w-4" />
              Total Net Worth
            </CardTitle>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="flex items-baseline gap-4">
              <h2 className="text-5xl font-bold tracking-tight">{formatCurrency(totalPortfolioValue)}</h2>
              <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-semibold bg-white/20 backdrop-blur-sm ${totalGain >= 0 ? 'text-emerald-100' : 'text-red-100'}`}>
                {totalGain >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                {Math.abs(parseFloat(gainPercentage))}%
              </div>
            </div>
            <p className="text-emerald-100/70 mt-2 text-sm">
              {totalGain >= 0 ? `+$${totalGain.toFixed(2)} all time` : `-$${Math.abs(totalGain).toFixed(2)} all time`}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        <motion.div variants={itemVariants}>
          <Card className="bg-white border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium text-stone-500">Active Goals</CardTitle>
              <div className="p-2 bg-amber-50 rounded-lg">
                <Target className="h-4 w-4 text-amber-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-stone-900">{goals.length}</div>
              <p className="text-xs text-stone-500 mt-1">Targets in progress</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-white border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium text-stone-500">Investments</CardTitle>
              <div className="p-2 bg-blue-50 rounded-lg">
                <PieChart className="h-4 w-4 text-blue-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-stone-900">{investments.length}</div>
              <p className="text-xs text-stone-500 mt-1">Unique assets held</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-white border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-sm font-medium text-stone-500">Monthly Savings</CardTitle>
              <div className="p-2 bg-emerald-50 rounded-lg">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-stone-900">
                {formatCurrency(goals.reduce((sum, g) => sum + g.monthlyContribution, 0))}
              </div>
              <p className="text-xs text-stone-500 mt-1">Automated contributions</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Recent Activity / Goals Preview */}
      <div className="grid gap-6 md:grid-cols-2">
        <motion.div variants={itemVariants} className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-stone-900 mb-4">Top Goals</h3>
          {goals.length === 0 ? (
            <div className="text-center py-8 text-stone-400">
              <Target className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm">No goals set yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {goals.slice(0, 3).map((goal, idx) => {
                const progress = Math.min(100, (goal.monthlyContribution * 3) / goal.targetAmount * 100); // Mock progress
                return (
                  <div key={goal.id} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-stone-700 capitalize">{goal.goalType.replace('_', ' ')}</span>
                      <span className="text-stone-500">{formatCurrency(goal.targetAmount)}</span>
                    </div>
                    <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>

        <motion.div variants={itemVariants} className="bg-white rounded-xl border border-stone-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-stone-900 mb-4">Portfolio Allocation</h3>
          {investments.length === 0 ? (
            <div className="text-center py-8 text-stone-400">
              <Wallet className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm">Portfolio is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {investments.slice(0, 4).map((inv) => {
                const gain = inv.currentValue - inv.costBasis;
                const isPositive = gain >= 0;
                return (
                  <div key={inv.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-stone-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center font-bold text-stone-600 text-xs">
                        {inv.symbol.substring(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-stone-900">{inv.symbol}</p>
                        <p className="text-xs text-stone-500 capitalize">{inv.assetType}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-stone-900">{formatCurrency(inv.currentValue)}</p>
                      <p className={`text-xs font-medium ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                        {isPositive ? '+' : ''}{formatCurrency(gain)}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}