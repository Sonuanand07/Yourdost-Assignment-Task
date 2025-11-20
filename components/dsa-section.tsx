"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface DSAResult {
  input: number[]
  output: number
  explanation: string
}

export default function DSASection() {
  const [input, setInput] = useState("3, 5, 2, 5, 6, 6, 1")
  const [result, setResult] = useState<DSAResult | null>(null)
  const [loading, setLoading] = useState(false)

  // Function to find second largest unique number - O(n) time complexity
  const findSecondLargest = (arr: number[]): number => {
    if (arr.length < 2) return -1

    let largest = Number.NEGATIVE_INFINITY
    let secondLargest = Number.NEGATIVE_INFINITY
    const seen = new Set<number>()

    for (const num of arr) {
      if (seen.has(num)) continue
      seen.add(num)

      if (num > largest) {
        secondLargest = largest
        largest = num
      } else if (num > secondLargest) {
        secondLargest = num
      }
    }

    return secondLargest === Number.NEGATIVE_INFINITY ? -1 : secondLargest
  }

  const handleSolve = () => {
    setLoading(true)
    setTimeout(() => {
      try {
        const numbers = input
          .split(",")
          .map((n) => Number.parseInt(n.trim()))
          .filter((n) => !isNaN(n))

        if (numbers.length === 0) {
          alert("Please enter valid numbers")
          setLoading(false)
          return
        }

        const answer = findSecondLargest(numbers)
        setResult({
          input: numbers,
          output: answer,
          explanation:
            answer === -1
              ? "No second largest unique number exists (all numbers are the same or less than 2 unique values)"
              : `The second largest unique number is ${answer}. Algorithm finds the largest and second largest in a single pass.`,
        })
      } catch (error) {
        alert("Invalid input format")
      }
      setLoading(false)
    }, 500)
  }

  return (
    <div className="space-y-6">
      <Card className="border-secondary/20 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-secondary to-primary"></div>
        <CardHeader>
          <CardTitle>Part 1: DSA Problem</CardTitle>
          <CardDescription>Second Largest Unique Number Finder</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Problem Description */}
          <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4">
            <h3 className="font-semibold text-secondary mb-2">Problem</h3>
            <p className="text-sm text-muted-foreground mb-3">
              Given an array of integers, return the second largest unique number in the array. If it doesn't exist,
              return -1.
            </p>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold text-foreground">Example 1:</span>
                <span className="text-muted-foreground"> Input: [3, 5, 2, 5, 6, 6, 1] → Output: 5</span>
              </div>
              <div>
                <span className="font-semibold text-foreground">Example 2:</span>
                <span className="text-muted-foreground"> Input: [7, 7, 7] → Output: -1</span>
              </div>
            </div>
          </div>

          {/* Input Section */}
          <div className="space-y-3">
            <label className="block text-sm font-medium">Enter array of numbers (comma-separated)</label>
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., 3, 5, 2, 5, 6, 6, 1"
              className="bg-input/50 border-secondary/30 focus:border-secondary"
            />
            <Button
              onClick={handleSolve}
              disabled={loading}
              className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
            >
              {loading ? "Solving..." : "Find Second Largest"}
            </Button>
          </div>

          {/* Result */}
          {result && (
            <div className="space-y-4">
              <div className="bg-success/5 border border-success/20 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-success">Result</h3>
                  <Badge className="bg-success text-success-foreground">Solved</Badge>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Input Array</p>
                    <p className="font-mono text-sm text-foreground mt-1">[{result.input.join(", ")}]</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Output</p>
                    <p className="text-2xl font-bold text-success mt-1">{result.output}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Explanation</p>
                    <p className="text-sm text-foreground mt-1">{result.explanation}</p>
                  </div>
                </div>
              </div>

              {/* Algorithm Details */}
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <h4 className="font-semibold text-primary mb-3">Algorithm Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-3">
                    <span className="font-bold text-primary min-w-fit">Time Complexity:</span>
                    <span className="text-muted-foreground">O(n) - Single pass through array</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="font-bold text-primary min-w-fit">Space Complexity:</span>
                    <span className="text-muted-foreground">O(n) - Set for tracking unique numbers</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="font-bold text-primary min-w-fit">Approach:</span>
                    <span className="text-muted-foreground">
                      Track largest and second largest while iterating, using a Set to ensure uniqueness
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Code Preview */}
      <Card className="border-secondary/20">
        <CardHeader>
          <CardTitle className="text-base">Solution Code</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-xs">
            {`function findSecondLargest(arr: number[]): number {
  if (arr.length < 2) return -1

  let largest = -Infinity
  let secondLargest = -Infinity
  const seen = new Set<number>()

  for (const num of arr) {
    if (seen.has(num)) continue
    seen.add(num)

    if (num > largest) {
      secondLargest = largest
      largest = num
    } else if (num > secondLargest) {
      secondLargest = num
    }
  }

  return secondLargest === -Infinity ? -1 : secondLargest
}`}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}
