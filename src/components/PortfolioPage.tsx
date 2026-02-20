import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "/components/ui/card";
import { Button } from "/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "/components/ui/table";
import { Plus, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { TransactionModal } from "./TransactionModal";
import { formatCurrency } from "../utils/format";

export function PortfolioPage() {
  const [investments, setInvestments] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setInvestments(JSON.parse(localStorage.getItem("investments") || "[]"));
    setTransactions(JSON.parse(localStorage.getItem("transactions") || "[]"));
  };

  const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalCost = investments.reduce((sum, inv) => sum + inv.costBasis, 0);
  const totalGain = totalValue - totalCost;
  const gainPercent = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Portfolio</h1>
          <p className="text-slate-500">Track your investments and performance.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Transaction
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-white border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Value</CardTitle>
            <Wallet className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(totalValue)}</div>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Total Return</CardTitle>
            {totalGain >= 0 ? <TrendingUp className="h-4 w-4 text-emerald-500" /> : <TrendingDown className="h-4 w-4 text-red-500" />}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalGain >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {totalGain >= 0 ? "+" : ""}{formatCurrency(totalGain)}
            </div>
            <p className={`text-xs ${totalGain >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {gainPercent.toFixed(2)}%
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Cost Basis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{formatCurrency(totalCost)}</div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white border-slate-200">
        <CardHeader>
          <CardTitle>Holdings</CardTitle>
        </CardHeader>
        <CardContent>
          {investments.length === 0 ? (
            <div className="text-center py-8 text-slate-500">No investments yet. Add a transaction to start.</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Asset</TableHead>
                  <TableHead className="text-right">Units</TableHead>
                  <TableHead className="text-right">Avg Price</TableHead>
                  <TableHead className="text-right">Current Value</TableHead>
                  <TableHead className="text-right">Gain/Loss</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {investments.map((inv) => {
                  const gain = inv.currentValue - inv.costBasis;
                  const gainPercent = inv.costBasis > 0 ? (gain / inv.costBasis) * 100 : 0;
                  
                  return (
                    <TableRow key={inv.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center font-bold text-slate-600 text-xs">
                            {inv.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <div className="font-medium text-slate-900">{inv.symbol}</div>
                            <div className="text-xs text-slate-500 capitalize">{inv.assetType}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">{inv.units.toFixed(4)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(inv.avgBuyPrice)}</TableCell>
                      <TableCell className="text-right font-medium">{formatCurrency(inv.currentValue)}</TableCell>
                      <TableCell className={`text-right font-medium ${gain >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                        {gain >= 0 ? "+" : ""}{formatCurrency(gain)} ({gainPercent.toFixed(1)}%)
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <TransactionModal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); loadData(); }} />
    </div>
  );
}