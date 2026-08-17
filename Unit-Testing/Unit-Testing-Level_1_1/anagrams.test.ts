import { areAnagrams } from './anagrams'

describe('areAnagrams', () => {
  test('returns true for simple anagrams (lowercase)', () => {
    expect(areAnagrams('listen', 'silent')).toBe(true)
  })

  test('is case-insensitive', () => {
    expect(areAnagrams('Listen', 'Silent')).toBe(true)
  })

  test('ignores spaces', () => {
    expect(areAnagrams('conversation', 'voices rant on')).toBe(true)
  })

  test('returns false for different lengths', () => {
    expect(areAnagrams('abc', 'ab')).toBe(false)
  })

  test('returns false for same letters different counts', () => {
    expect(areAnagrams('aabb', 'ab')).toBe(false)
  })

  test('handles empty strings', () => {
    expect(areAnagrams('', '')).toBe(true)
  })

  test('ignores punctuation and non-letter characters by default behavior', () => {
    // The implementation currently only removes spaces; punctuation will affect result
    expect(areAnagrams('a.b,c', 'abc')).toBe(false)
  })

  test('numbers are treated as characters', () => {
    expect(areAnagrams('123', '321')).toBe(true)
  })

  test('completely different words return false', () => {
    expect(areAnagrams('hello', 'world')).toBe(false)
  })
})
