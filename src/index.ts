export interface SlugifyOptions {
  separator?: string
  lowercase?: boolean
  maxLength?: number
}

export function slugify(input: string, separatorOrOptions?: string | SlugifyOptions): string {
  const options: SlugifyOptions =
    typeof separatorOrOptions === 'string'
      ? { separator: separatorOrOptions }
      : separatorOrOptions ?? {}

  const { separator = '-', lowercase = true, maxLength } = options
  if (separator.length > 10) throw new RangeError('slugify: separator must be 10 characters or fewer')

  let str = input
    // normalize unicode: decompose accented chars (é → e + ́)
    .normalize('NFD')
    // strip combining diacritical marks
    .replace(/[̀-ͯ]/g, '')
    // replace non-alphanumeric chars with separator
    .replace(/[^a-zA-Z0-9]+/g, separator)
    // trim leading/trailing separators
    .replace(new RegExp(`^${escapeRe(separator)}+|${escapeRe(separator)}+$`, 'g'), '')

  if (lowercase) str = str.toLowerCase()
  if (maxLength) str = str.slice(0, maxLength).replace(new RegExp(`${escapeRe(separator)}+$`), '')

  return str
}

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
