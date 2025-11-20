/**
 * DSA Problem: Find Second Largest Unique Number
 *
 * Problem Statement:
 * Given an array of integers, return the second largest unique number in the array.
 * If it doesn't exist, return -1.
 *
 * Time Complexity: O(n) - single pass through array
 * Space Complexity: O(1) - constant extra space
 *
 * Examples:
 * Input: [3, 5, 2, 5, 6, 6, 1]
 * Output: 5
 * Explanation: Unique numbers are [1, 2, 3, 5, 6]. Sorted: [1, 2, 3, 5, 6]. Second largest is 5.
 *
 * Input: [7, 7, 7]
 * Output: -1
 * Explanation: Only one unique number (7), so no second largest exists.
 *
 * Input: [10, 5]
 * Output: 5
 * Explanation: Two unique numbers [5, 10]. Second largest is 5.
 */

function findSecondLargestUnique(arr) {
  if (!arr || arr.length < 2) {
    return -1
  }

  // Track the largest and second-largest unique numbers
  let largest = Number.NEGATIVE_INFINITY
  let secondLargest = Number.NEGATIVE_INFINITY
  const seen = new Set()

  // Single pass through array
  for (const num of arr) {
    // Skip if we've already seen this number
    if (seen.has(num)) {
      continue
    }
    seen.add(num)

    // Update largest and second-largest
    if (num > largest) {
      secondLargest = largest
      largest = num
    } else if (num > secondLargest) {
      secondLargest = num
    }
  }

  // Check if second-largest exists
  return secondLargest === Number.NEGATIVE_INFINITY ? -1 : secondLargest
}

// Test Cases
const testCases = [
  {
    input: [3, 5, 2, 5, 6, 6, 1],
    expected: 5,
    description: "Array with duplicates",
  },
  {
    input: [7, 7, 7],
    expected: -1,
    description: "All duplicates - no second largest",
  },
  {
    input: [10, 5],
    expected: 5,
    description: "Two unique numbers",
  },
  {
    input: [1],
    expected: -1,
    description: "Single element",
  },
  {
    input: [],
    expected: -1,
    description: "Empty array",
  },
  {
    input: [100, 50, 75, 50, 100],
    expected: 75,
    description: "More complex case",
  },
  {
    input: [-5, -2, -10, -2],
    expected: -5,
    description: "Negative numbers",
  },
]

// Run tests
console.log("=== Second Largest Unique Number - Test Results ===\n")
testCases.forEach((test) => {
  const result = findSecondLargestUnique(test.input)
  const passed = result === test.expected
  console.log(`Test: ${test.description}`)
  console.log(`Input: [${test.input}]`)
  console.log(`Expected: ${test.expected}`)
  console.log(`Got: ${result}`)
  console.log(`Status: ${passed ? "✓ PASS" : "✗ FAIL"}`)
  console.log("---")
})
