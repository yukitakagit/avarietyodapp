"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function CostCalculator() {
  const [usdAmount, setUsdAmount] = useState("")
  const [exchangeRate, setExchangeRate] = useState("150")
  const [jpyResult, setJpyResult] = useState<number | null>(null)

  const calculateCost = () => {
    const usd = Number.parseFloat(usdAmount)
    const rate = Number.parseFloat(exchangeRate)

    if (!isNaN(usd) && !isNaN(rate) && usd >= 0 && rate > 0) {
      const result = usd * rate
      setJpyResult(result)
    }
  }

  const reset = () => {
    setUsdAmount("")
    setExchangeRate("150")
    setJpyResult(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>ドル→円 原価計算</CardTitle>
        <CardDescription>アメリカドルから日本円への変換計算を行います</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="usd">金額 (USD)</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                id="usd"
                type="number"
                min="0"
                step="0.01"
                value={usdAmount}
                onChange={(e) => setUsdAmount(e.target.value)}
                placeholder="0.00"
                className="pl-8"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="rate">為替レート (1USD = 円)</Label>
            <div className="relative">
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">円</span>
              <Input
                id="rate"
                type="number"
                min="0"
                step="0.01"
                value={exchangeRate}
                onChange={(e) => setExchangeRate(e.target.value)}
                placeholder="150.00"
                className="pr-10"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={calculateCost} className="flex-1" size="lg">
            計算する
          </Button>
          <Button onClick={reset} variant="outline" size="lg">
            リセット
          </Button>
        </div>

        {jpyResult !== null && (
          <div className="rounded-lg bg-primary/10 p-6 text-center">
            <div className="text-sm font-medium text-muted-foreground mb-2">計算結果</div>
            <div className="text-4xl font-bold text-primary">
              ¥{jpyResult.toLocaleString("ja-JP", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="mt-2 text-sm text-muted-foreground">
              ${Number.parseFloat(usdAmount).toFixed(2)} × {Number.parseFloat(exchangeRate).toFixed(2)}円
            </div>
          </div>
        )}

        <div className="rounded-lg bg-muted p-4">
          <h3 className="font-semibold text-sm mb-2">計算式</h3>
          <p className="text-sm text-muted-foreground">日本円 = アメリカドル × 為替レート</p>
        </div>
      </CardContent>
    </Card>
  )
}
