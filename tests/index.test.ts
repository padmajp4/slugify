import { describe, it, expect } from 'vitest'
import { slugify } from '../src/index'

describe('slugify', () => {
  it('converts basic string to slug', () => {
    expect(slugify('Hello World')).toBe('hello-world')
  })

  it('strips punctuation', () => {
    expect(slugify('Hello, World!')).toBe('hello-world')
  })

  it('handles multiple spaces', () => {
    expect(slugify('multiple   spaces')).toBe('multiple-spaces')
  })

  it('handles leading and trailing spaces', () => {
    expect(slugify('  hello world  ')).toBe('hello-world')
  })

  it('handles unicode accents', () => {
    expect(slugify('Héllo Wörld')).toBe('hello-world')
    expect(slugify('café')).toBe('cafe')
    expect(slugify('naïve')).toBe('naive')
  })

  it('uses custom separator', () => {
    expect(slugify('Hello World', '_')).toBe('hello_world')
  })

  it('uses custom separator via options', () => {
    expect(slugify('Hello World', { separator: '_' })).toBe('hello_world')
  })

  it('preserves case when lowercase is false', () => {
    expect(slugify('Hello World', { lowercase: false })).toBe('Hello-World')
  })

  it('truncates to maxLength', () => {
    expect(slugify('hello world foo bar', { maxLength: 11 })).toBe('hello-world')
  })

  it('does not end with separator after truncation', () => {
    const result = slugify('hello world', { maxLength: 7 })
    expect(result.endsWith('-')).toBe(false)
  })

  it('handles empty string', () => {
    expect(slugify('')).toBe('')
  })

  it('handles string with only special chars', () => {
    expect(slugify('!@#$%')).toBe('')
  })

  it('handles numbers', () => {
    expect(slugify('Version 2.0 Release')).toBe('version-2-0-release')
  })
})
