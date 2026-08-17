export function caesarCipher(input: string, shift: number): string {
  const normalizedShift = ((shift % 26) + 26) % 26
  return input.replace(/[a-zA-Z]/g, (char) => {
    const base =
      char >= 'a' && char <= 'z' ? 'a'.charCodeAt(0) : 'A'.charCodeAt(0)
    const code = char.charCodeAt(0) - base
    const shifted = (code + normalizedShift) % 26
    return String.fromCharCode(base + shifted)
  })
}

export default caesarCipher
