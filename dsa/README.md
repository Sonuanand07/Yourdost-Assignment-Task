# DSA Problem: Find Second Largest Unique Number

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
- Sorted in descending order: [6, 5, 3, 2, 1]
- Second largest unique number: 5
\`\`\`

### Example 2
\`\`\`
Input: [7, 7, 7]
Output: -1
Explanation: Only one unique number (7), so no second largest exists.
\`\`\`

### Example 3
\`\`\`
Input: [10, 5]
Output: 5
Explanation: Two unique numbers [5, 10], second largest is 5.
\`\`\`

## Approach

### Algorithm Explanation
This solution uses a **single-pass algorithm** with a Set to track unique numbers:

1. **Initialize** two variables: `largest` and `secondLargest` (both set to -Infinity initially)
2. **Create** a Set to track which numbers we've already seen (to skip duplicates)
3. **Iterate** through the array once:
   - Skip if the number is a duplicate
   - Add the number to the Set
   - If the number is greater than `largest`:
     - Move `largest` to `secondLargest`
     - Update `largest` to the new number
   - Else if the number is greater than `secondLargest`:
     - Update `secondLargest` to this number
4. **Return** `secondLargest` if it exists, otherwise return -1

### Time Complexity
- **O(n)** - We iterate through the array only once
- No nested loops
- Set operations (add, has) are O(1) on average

### Space Complexity
- **O(n)** - We use a Set to store unique numbers
- In the worst case, all numbers are unique

## Implementation

\`\`\`javascript
function findSecondLargestUnique(arr) {
  if (!arr || arr.length < 2) {
    return -1;
  }

  let largest = -Infinity;
  let secondLargest = -Infinity;
  const seen = new Set();

  for (const num of arr) {
    if (seen.has(num)) continue;
    seen.add(num);

    if (num > largest) {
      secondLargest = largest;
      largest = num;
    } else if (num > secondLargest) {
      secondLargest = num;
    }
  }

  return secondLargest === -Infinity ? -1 : secondLargest;
}
\`\`\`

## Test Cases

| Input | Expected Output | Description |
|-------|-----------------|-------------|
| [3, 5, 2, 5, 6, 6, 1] | 5 | Array with duplicates |
| [7, 7, 7] | -1 | All duplicates |
| [10, 5] | 5 | Two unique numbers |
| [1] | -1 | Single element |
| [] | -1 | Empty array |
| [100, 50, 75, 50, 100] | 75 | Complex case |
| [-5, -2, -10, -2] | -5 | Negative numbers |

## Running the Code

\`\`\`bash
# Using Node.js
node second-largest-unique.js

# Using browser console
# Copy and paste the code into browser developer tools
\`\`\`

## Key Insights

1. **Efficiency**: By tracking only the two largest unique values, we avoid sorting or extra space
2. **Uniqueness**: The Set ensures we only consider unique values
3. **Edge Cases**: Handles empty arrays, single elements, all duplicates, and negative numbers
4. **Scalability**: O(n) time ensures it works efficiently even for large arrays

## Alternative Approaches

### Approach 2: Using Set (Less Efficient)
\`\`\`javascript
// Time: O(n log n), Space: O(n)
function findSecondLargestUnique_v2(arr) {
  const unique = [...new Set(arr)];
  if (unique.length < 2) return -1;
  unique.sort((a, b) => b - a);
  return unique[1];
}
\`\`\`

### Approach 3: Using Math.max (Inefficient for large arrays)
\`\`\`javascript
// Time: O(n²), Space: O(1)
function findSecondLargestUnique_v3(arr) {
  let largest = Math.max(...arr);
  arr = arr.filter(x => x !== largest);
  if (arr.length === 0) return -1;
  return Math.max(...arr);
}
\`\`\`

## Conclusion

The recommended solution is the **single-pass algorithm** because it provides:
- ✓ Optimal O(n) time complexity
- ✓ Clear and readable code
- ✓ Efficient handling of duplicates
- ✓ Proper edge case handling
