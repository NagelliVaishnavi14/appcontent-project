import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "/components/ui/Dialog";
import { Button } from "/components/ui/button";
import { Input } from "/components/ui/input";
import { Label } from "/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "/components/ui/select";

interface GoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  goal?: any;
}

export function GoalModal({ isOpen, onClose, goal }: GoalModalProps) {
  const [formData, setFormData] = useState({
    goalType: "retirement",
    targetAmount: "",
    targetDate: "",
    monthlyContribution: "500",
    status: "active"
  });

  useEffect(() => {
    if (goal) {
      setFormData({
        goalType: goal.goalType,
        targetAmount: goal.targetAmount.toString(),
        targetDate: goal.targetDate,
        monthlyContribution: goal.monthlyContribution.toString(),
        status: goal.status
      });
    } else {
      const defaultDate = new Date();
      defaultDate.setFullYear(defaultDate.getFullYear() + 5);
      setFormData({
        goalType: "retirement",
        targetAmount: "",
        targetDate: defaultDate.toISOString().split("T")[0],
        monthlyContribution: "500",
        status: "active"
      });
    }
  }, [goal, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const goalData = {
      id: goal?.id || crypto.randomUUID(),
      userId: "current-user",
      goalType: formData.goalType,
      targetAmount: parseFloat(formData.targetAmount),
      targetDate: formData.targetDate,
      monthlyContribution: parseFloat(formData.monthlyContribution),
      status: formData.status,
      createdAt: goal?.createdAt || new Date().toISOString()
    };

    const goals = JSON.parse(localStorage.getItem("goals") || "[]");
    
    if (goal) {
      const index = goals.findIndex((g: any) => g.id === goal.id);
      if (index !== -1) {
        goals[index] = goalData;
      }
    } else {
      goals.push(goalData);
    }

    localStorage.setItem("goals", JSON.stringify(goals));
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent onClose={onClose} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{goal ? "Edit Goal" : "Create New Goal"}</DialogTitle>
          <DialogDescription>
            {goal ? "Update your financial goal details" : "Set up a new savings goal"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="goalType">Goal Type</Label>
            <Select
              value={formData.goalType}
              onValueChange={(value) => setFormData({ ...formData, goalType: value })}
            >
              <SelectTrigger id="goalType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="retirement">Retirement</SelectItem>
                <SelectItem value="home">New Home</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetAmount">Target Amount ($)</Label>
            <Input
              id="targetAmount"
              type="number"
              placeholder="100000"
              value={formData.targetAmount}
              onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetDate">Target Date</Label>
            <Input
              id="targetDate"
              type="date"
              value={formData.targetDate}
              onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="monthlyContribution">Monthly Contribution ($)</Label>
            <Input
              id="monthlyContribution"
              type="number"
              placeholder="500"
              value={formData.monthlyContribution}
              onChange={(e) => setFormData({ ...formData, monthlyContribution: e.target.value })}
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">{goal ? "Update Goal" : "Create Goal"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}