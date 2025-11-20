# Part 1: DSA Problem - Second Largest Unique Number

## Problem Statement

Given an array of integers, return the **second largest unique number** in the array.
If it doesn't exist, return **-1**.

## Examples

### Example 1
\`\`\`
Input: [3, 5, 2, 5, 6, 6, 1]
Output: 5

Explanation:
- Unique numbers: [1, 2, 3, 5, 6]
- Sorted: [1, 2, 3, 5, 6]
- Second largest: 5
\`\`\`

### Example 2
\`\`\`
Input: [7, 7, 7]
Output: -1

Explanation:
- Unique numbers: [7]
- Only one unique number, so return -1
\`\`\`

### Example 3
\`\`\`
Input: [1]
Output: -1

Explanation:
- Need at least 2 unique numbers
\`\`\`

### Example 4
\`\`\`
Input: [10, 5, 8, 12, 3]
Output: 10

Explanation:
- Unique numbers: [3, 5, 8, 10, 12]
- Sorted: [3, 5, 8, 10, 12]
- Second largest: 10
\`\`\`

## Solution

### Approach

The optimal approach uses a **single-pass algorithm** with a Set to track unique numbers:

1. Keep track of the **largest** and **second largest** numbers
2. Iterate through the array once
3. For each number:
   - If already seen (in Set), skip it
   - Add it to the Set
   - Update largest and second largest accordingly
4. Return second largest or -1 if doesn't exist

### Algorithm

\`\`\`typescript
function findSecondLargest(arr: number[]): number {
  // Edge case: need at least 2 elements
  if (arr.length < 2) return -1

  let largest = Number.NEGATIVE_INFINITY
  let secondLargest = Number.NEGATIVE_INFINITY
  const seen = new Set<number>()

  for (const num of arr) {
    // Skip if we've already processed this number
    if (seen.has(num)) continue
    seen.add(num)

    // Update largest and second largest
    if (num > largest) {
      secondLargest = largest
      largest = num
    } else if (num > secondLargest) {
      secondLargest = num
    }
  }

  // Return -1 if second largest doesn't exist
  return secondLargest === Number.NEGATIVE_INFINITY ? -1 : secondLargest
}
\`\`\`

### Complexity Analysis

| Metric | Value | Notes |
|--------|-------|-------|
| **Time Complexity** | O(n) | Single pass through array |
| **Space Complexity** | O(n) | Set stores unique numbers |
| **Auxiliary Space** | O(n) | Set data structure |

### Why O(n) and Not O(n²)?

❌ **Naive approach (O(n²))**: Sort the array or use nested loops
\`\`\`typescript
// O(n log n) sorting approach
const sorted = arr.sort((a, b) => b - a)
return sorted.length > 1 ? sorted[1] : -1
\`\`\`

✅ **Optimal approach (O(n))**: Single pass with two variables
\`\`\`typescript
// Single pass, tracks max and second max
for (const num of arr) {
  if (num > largest) {
    secondLargest = largest
    largest = num
  }
}
\`\`\`

## Edge Cases Handled

1. **Array with less than 2 unique numbers**: Return -1
2. **All numbers are the same**: Return -1
3. **Only 1 element in array**: Return -1
4. **Duplicate numbers**: Handled with Set
5. **Negative numbers**: Works correctly
6. **Mixed positive and negative**: Works correctly

## Test Cases

\`\`\`typescript
// Test Case 1: Normal case
findSecondLargest([3, 5, 2, 5, 6, 6, 1]) // Output: 5 ✓

// Test Case 2: All same numbers
findSecondLargest([7, 7, 7]) // Output: -1 ✓

// Test Case 3: Two unique numbers
findSecondLargest([1, 2]) // Output: 1 ✓

// Test Case 4: Negative numbers
findSecondLargest([-1, -5, -3, -2]) // Output: -2 ✓

// Test Case 5: Mixed positive and negative
findSecondLargest([5, -3, 8, -1, 2]) // Output: 5 ✓

// Test Case 6: Empty array
findSecondLargest([]) // Output: -1 ✓

// Test Case 7: Single element
findSecondLargest([42]) // Output: -1 ✓

// Test Case 8: Large numbers
findSecondLargest([1000000, 999999, 500000]) // Output: 999999 ✓
\`\`\`

## Alternative Solutions

### Solution 1: Using Set + Sorting (O(n log n))
\`\`\`typescript
function findSecondLargest(arr: number[]): number {
  const unique = [...new Set(arr)].sort((a, b) => b - a)
  return unique.length > 1 ? unique[1] : -1
}
\`\`\`

### Solution 2: Using Map for frequency (O(n))
\`\`\`typescript
function findSecondLargest(arr: number[]): number {
  const unique = [...new Set(arr)]
  if (unique.length < 2) return -1
  
  const max1 = Math.max(...unique)
  const max2 = Math.max(...unique.filter(n => n !== max1))
  
  return max2
}
\`\`\`

### Solution 3: Using reduce (O(n))
\`\`\`typescript
function findSecondLargest(arr: number[]): number {
  const unique = new Set(arr)
  if (unique.size < 2) return -1
  
  const [largest, secondLargest] = Array.from(unique).reduce(
    ([max1, max2], num) => {
      if (num > max1) return [num, max1]
      if (num > max2) return [max1, num]
      return [max1, max2]
    },
    [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY]
  )
  
  return secondLargest === Number.NEGATIVE_INFINITY ? -1 : secondLargest
}
\`\`\`

## Key Takeaways

✅ **Optimal**: O(n) single-pass solution with Set  
✅ **Readable**: Clear variable names and logic  
✅ **Efficient**: No sorting required  
✅ **Scalable**: Works for large arrays  
✅ **Handles edge cases**: All corner cases covered  

## Implementation in Project

The DSA problem is implemented in the frontend application:
- **Location**: `components/dsa-section.tsx`
- **Interactive**: Test with different inputs in the UI
- **Visualized**: Shows input, output, and explanation
- **Documented**: Includes algorithm complexity and approach
