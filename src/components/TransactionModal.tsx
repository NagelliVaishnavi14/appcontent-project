import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "/components/ui/Dialog";
import { Button } from "/components/ui/button";
import { Input } from "/components/ui/input";
import { Label } from "/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "/components/ui/select";

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TransactionModal({ isOpen, onClose }: TransactionModalProps) {
  const [formData, setFormData] = useState({
    assetType: "stock",
    symbol: "",
    type: "buy",
    quantity: "",
    price: "",
    fees: "0"
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        assetType: "stock",
        symbol: "",
        type: "buy",
        quantity: "",
        price: "",
        fees: "0"
      });
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const quantity = parseFloat(formData.quantity);
    const price = parseFloat(formData.price);
    const fees = parseFloat(formData.fees);
    const totalCost = (quantity * price) + fees;

    // 1. Add Transaction
    const transactions = JSON.parse(localStorage.getItem("transactions") || "[]");
    const newTransaction = {
      id: crypto.randomUUID(),
      userId: "current-user",
      symbol: formData.symbol.toUpperCase(),
      type: formData.type,
      quantity,
      price,
      fees,
      executedAt: new Date().toISOString()
    };
    transactions.unshift(newTransaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    // 2. Update Investment
    const investments = JSON.parse(localStorage.getItem("investments") || "[]");
    const existingIndex = investments.findIndex((inv: any) => inv.symbol === formData.symbol.toUpperCase());

    // Mock current price logic (5% higher than buy price for demo)
    const mockCurrentPrice = price * 1.05;

    if (formData.type === "buy") {
      if (existingIndex !== -1) {
        // Update existing
        const inv = investments[existingIndex];
        const oldTotalCost = inv.costBasis;
        const oldUnits = inv.units;
        
        const newTotalCost = oldTotalCost + totalCost;
        const newUnits = oldUnits + quantity;
        
        investments[existingIndex] = {
          ...inv,
          units: newUnits,
          avgBuyPrice: newTotalCost / newUnits,
          costBasis: newTotalCost,
          currentValue: newUnits * mockCurrentPrice,
          lastPrice: mockCurrentPrice,
          lastPriceAt: new Date().toISOString()
        };
      } else {
        // Create new
        investments.push({
          id: crypto.randomUUID(),
          userId: "current-user",
          assetType: formData.assetType,
          symbol: formData.symbol.toUpperCase(),
          units: quantity,
          avgBuyPrice: totalCost / quantity,
          costBasis: totalCost,
          currentValue: quantity * mockCurrentPrice,
          lastPrice: mockCurrentPrice,
          lastPriceAt: new Date().toISOString()
        });
      }
    } else if (formData.type === "sell" && existingIndex !== -1) {
      // Sell logic
      const inv = investments[existingIndex];
      const newUnits = inv.units - quantity;
      
      if (newUnits <= 0) {
        investments.splice(existingIndex, 1);
      } else {
        // Reduce cost basis proportionally (FIFO simplified)
        const costPerUnit = inv.costBasis / inv.units;
        const newCostBasis = inv.costBasis - (costPerUnit * quantity);
        
        investments[existingIndex] = {
          ...inv,
          units: newUnits,
          costBasis: newCostBasis,
          currentValue: newUnits * mockCurrentPrice,
          lastPrice: mockCurrentPrice
        };
      }
    }

    localStorage.setItem("investments", JSON.stringify(investments));
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent onClose={onClose} className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add Transaction</DialogTitle>
          <DialogDescription>Record a buy or sell transaction.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="buy">Buy</SelectItem>
                  <SelectItem value="sell">Sell</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="assetType">Asset Type</Label>
              <Select value={formData.assetType} onValueChange={(value) => setFormData({ ...formData, assetType: value })}>
                <SelectTrigger id="assetType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stock">Stock</SelectItem>
                  <SelectItem value="etf">ETF</SelectItem>
                  <SelectItem value="mutual_fund">Mutual Fund</SelectItem>
                  <SelectItem value="crypto">Crypto</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="symbol">Symbol</Label>
            <Input
              id="symbol"
              placeholder="AAPL"
              value={formData.symbol}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value.toUpperCase() })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                step="any"
                placeholder="10"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price per Unit ($)</Label>
              <Input
                id="price"
                type="number"
                step="any"
                placeholder="150.00"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="fees">Fees ($)</Label>
            <Input
              id="fees"
              type="number"
              step="any"
              placeholder="0"
              value={formData.fees}
              onChange={(e) => setFormData({ ...formData, fees: e.target.value })}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Save Transaction</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}