import { factorial } from './factorial'

describe('factorial', () => {
  test('returns 1 for 0 (base case)', () => {
    expect(factorial(0)).toBe(1)
  })

  test('returns 1 for 1 (base case)', () => {
    expect(factorial(1)).toBe(1)
  })

  test('computes factorial for small positive integers', () => {
    expect(factorial(2)).toBe(2)
    expect(factorial(3)).toBe(6)
    expect(factorial(4)).toBe(24)
    expect(factorial(5)).toBe(120)
  })

  test('computes factorial for larger numbers', () => {
    expect(factorial(10)).toBe(3628800)
  })

  test('throws for negative input', () => {
    // Define behavior: factorial not defined for negative integers
    expect(() => factorial(-1)).toThrow()
  })

  test('throws for non-integer input', () => {
    // If called with a non-integer, implementation should indicate invalid input
    // Since the current implementation expects a number and recurses, we treat non-integers as invalid
    // e.g., 3.5
    // Use any() wrapper to bypass TypeScript static typing in tests
    expect(() => factorial(3.5 as any)).toThrow()
  })
})
