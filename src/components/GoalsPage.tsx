import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "/components/ui/card";
import { Button } from "/components/ui/button";
import { Plus, Target, Calendar, TrendingUp, Trash2, Edit } from "lucide-react";
import { GoalModal } from "./GoalModal";
import { formatCurrency } from "../utils/format";
import { motion } from "framer-motion";

export function GoalsPage() {
  const [goals, setGoals] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<any>(null);

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = () => {
    const storedGoals = JSON.parse(localStorage.getItem("goals") || "[]");
    setGoals(storedGoals);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this goal?")) {
      const updatedGoals = goals.filter(g => g.id !== id);
      localStorage.setItem("goals", JSON.stringify(updatedGoals));
      loadGoals();
    }
  };

  const handleEdit = (goal: any) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const getIconForType = (type: string) => {
    switch(type) {
      case 'retirement': return <Target className="h-5 w-5 text-purple-500" />;
      case 'home': return <Calendar className="h-5 w-5 text-blue-500" />;
      case 'education': return <TrendingUp className="h-5 w-5 text-amber-500" />;
      default: return <Target className="h-5 w-5 text-emerald-500" />;
    }
  };

  const getProgress = (goal: any) => {
    // Mock calculation: assume 3 months of contributions
    const current = goal.monthlyContribution * 3; 
    return Math.min(100, (current / goal.targetAmount) * 100);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 tracking-tight">Financial Goals</h1>
          <p className="text-stone-500 mt-1">Track your progress towards financial freedom.</p>
        </div>
        <Button 
          onClick={() => { setEditingGoal(null); setIsModalOpen(true); }}
          className="bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/20"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Goal
        </Button>
      </div>

      {goals.length === 0 ? (
        <Card className="border-dashed border-2 border-stone-300 bg-stone-50/50">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4">
              <Target className="h-8 w-8 text-stone-400" />
            </div>
            <h3 className="text-lg font-semibold text-stone-900">No goals yet</h3>
            <p className="text-stone-500 mt-1 max-w-sm mb-6">Create your first financial goal to start tracking your progress and visualize your future.</p>
            <Button 
              onClick={() => setIsModalOpen(true)}
              variant="outline"
              className="border-stone-300 text-stone-700 hover:bg-stone-100"
            >
              Create Goal
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal, index) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full bg-white border-stone-200 hover:shadow-lg transition-all duration-300 group overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="p-3 bg-stone-50 rounded-xl group-hover:bg-emerald-50 transition-colors">
                      {getIconForType(goal.goalType)}
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-stone-400 hover:text-stone-900" onClick={() => handleEdit(goal)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-stone-400 hover:text-red-600" onClick={() => handleDelete(goal.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="mt-4 capitalize text-stone-900">{goal.goalType.replace('_', ' ')}</CardTitle>
                  <CardDescription className="text-stone-500">
                    Target: {formatCurrency(goal.targetAmount)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-stone-600">Progress</span>
                      <span className="font-semibold text-stone-900">{getProgress(goal).toFixed(0)}%</span>
                    </div>
                    <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-1000"
                        style={{ width: `${getProgress(goal)}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-stone-50 p-3 rounded-lg">
                      <p className="text-xs text-stone-500 mb-1">Monthly</p>
                      <p className="font-semibold text-stone-900">{formatCurrency(goal.monthlyContribution)}</p>
                    </div>
                    <div className="bg-stone-50 p-3 rounded-lg">
                      <p className="text-xs text-stone-500 mb-1">Target Date</p>
                      <p className="font-semibold text-stone-900 text-xs">
                        {new Date(goal.targetDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <GoalModal 
        isOpen={isModalOpen} 
        onClose={() => { setIsModalOpen(false); setEditingGoal(null); loadGoals(); }}
        goal={editingGoal}
      />
    </div>
  );
}