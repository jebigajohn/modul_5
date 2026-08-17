import { caesarCipher } from './caesarCipher'

it('should shift letters correctly', () => {
  // Setup
  const input = 'abc'
  const shift = 3

  // Execute
  const result = caesarCipher(input, shift)

  // Assertions
  expect(result).toBe('def')
})
