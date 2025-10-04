"use client"

import { useState, useEffect } from "react"
import { DollarSign, Percent, Users, Minus, Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const tipOptions = [15, 20, 25]

export function TippingCalculator() {
  const [bill, setBill] = useState<string>("100.00")
  const [tipPercentage, setTipPercentage] = useState<number>(20)
  const [customTipPercentage, setCustomTipPercentage] = useState<string>("")
  const [numberOfPeople, setNumberOfPeople] = useState<number>(2)

  const [tipPerPerson, setTipPerPerson] = useState<string>("$0.00")
  const [totalPerPerson, setTotalPerPerson] = useState<string>("$0.00")
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    })
  }

  useEffect(() => {
    if (!isMounted) return;

    const billAmount = parseFloat(bill) || 0
    const peopleCount = numberOfPeople || 1
    const customTip = parseFloat(customTipPercentage) || 0
    const finalTipPercentage = (customTip > 0 ? customTip : tipPercentage) / 100

    if (billAmount > 0 && peopleCount > 0 && finalTipPercentage >= 0) {
      const totalTip = billAmount * finalTipPercentage
      const totalBill = billAmount + totalTip
      setTipPerPerson(formatCurrency(totalTip / peopleCount))
      setTotalPerPerson(formatCurrency(totalBill / peopleCount))
    } else {
      setTipPerPerson(formatCurrency(0))
      setTotalPerPerson(formatCurrency(0))
    }
  }, [bill, tipPercentage, customTipPercentage, numberOfPeople, isMounted])

  const handleCustomTipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomTipPercentage(e.target.value)
    if (e.target.value !== "") {
      setTipPercentage(0)
    }
  }

  const handleTipOptionClick = (tip: number) => {
    setTipPercentage(tip)
    setCustomTipPercentage("")
  }

  const handlePeopleChange = (change: number) => {
    setNumberOfPeople((prev) => Math.max(1, prev + change))
  }

  return (
    <Card className="w-full max-w-md shadow-2xl bg-card border-border/50 rounded-2xl">
      <CardHeader className="text-center p-8">
        <CardTitle className="text-4xl font-headline font-extrabold text-primary tracking-tight">Split Tip Bliss</CardTitle>
        <CardDescription className="text-muted-foreground pt-2">
          Calculate tips and split bills with ease.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8 px-8">
        <div className="space-y-3">
          <Label htmlFor="bill" className="text-base font-medium">Bill Amount</Label>
          <div className="relative">
            <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              id="bill"
              type="number"
              placeholder="0.00"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              className="pl-11 text-xl font-semibold h-12"
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-base font-medium">Select Tip %</Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {tipOptions.map((tip) => (
              <Button
                key={tip}
                variant={tipPercentage === tip ? "default" : "outline"}
                onClick={() => handleTipOptionClick(tip)}
                className="text-base h-12"
              >
                {tip}%
              </Button>
            ))}
            <div className="relative">
               <Percent className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="number"
                placeholder="Custom"
                value={customTipPercentage}
                onChange={handleCustomTipChange}
                className="pl-10 text-center text-base h-12"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label htmlFor="people" className="text-base font-medium">Number of People</Label>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="h-12 w-12" onClick={() => handlePeopleChange(-1)} disabled={numberOfPeople <= 1}>
              <Minus className="h-5 w-5" />
            </Button>
            <div className="relative flex-grow">
               <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
               <Input
                  id="people"
                  type="number"
                  min="1"
                  value={numberOfPeople}
                  onChange={(e) => setNumberOfPeople(Math.max(1, parseInt(e.target.value) || 1))}
                  className="pl-11 text-center text-xl font-semibold h-12"
               />
            </div>
            <Button variant="outline" size="icon" className="h-12 w-12" onClick={() => handlePeopleChange(1)}>
              <Plus className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col items-stretch space-y-6 bg-primary/5 p-8 mt-8 rounded-b-2xl">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-base text-foreground/90 font-medium">Tip Amount</p>
            <p className="text-sm text-muted-foreground">per person</p>
          </div>
          <p className="text-3xl font-bold font-headline text-primary transition-all duration-300">
            {isMounted ? tipPerPerson : '$0.00'}
          </p>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <p className="text-base text-foreground/90 font-medium">Total</p>
            <p className="text-sm text-muted-foreground">per person</p>
          </div>
          <p className="text-4xl font-bold font-headline text-primary transition-all duration-300">
            {isMounted ? totalPerPerson : '$0.00'}
          </p>
        </div>
      </CardFooter>
    </Card>
  )
}
