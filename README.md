# @padmaj/slugify

Convert strings to URL-friendly slugs. Handles unicode, configurable separator, optional max length. Zero dependencies. Works in Node and browser.

## Install

```bash
npm install @padmaj/slugify
```

## Usage

```ts
import { slugify } from '@padmaj/slugify'

slugify('Hello World!')          // → 'hello-world'
slugify('Héllo Wörld')          // → 'hello-world'
slugify('café au lait')         // → 'cafe-au-lait'
slugify('Version 2.0 Release')  // → 'version-2-0-release'
slugify('  multiple   spaces ') // → 'multiple-spaces'
```

### Custom separator

```ts
slugify('Hello World', '_')              // → 'hello_world'
slugify('Hello World', { separator: '.' }) // → 'hello.world'
```

### Preserve case

```ts
slugify('Hello World', { lowercase: false }) // → 'Hello-World'
```

### Limit length

```ts
slugify('hello world foo bar', { maxLength: 11 }) // → 'hello-world'
```

Truncation never leaves a trailing separator.

## API

### `slugify(input, separatorOrOptions?)`

| Option | Type | Default | Description |
|---|---|---|---|
| `separator` | `string` | `'-'` | Character(s) used between words |
| `lowercase` | `boolean` | `true` | Convert to lowercase |
| `maxLength` | `number` | — | Truncate slug to this length |

Returns a `string`. Returns `''` for empty or all-special-character input.

## Notes

- Unicode accents are stripped via `NFD` normalization (`é → e`, `ö → o`).
- Consecutive non-alphanumeric characters are collapsed into a single separator.
- Leading and trailing separators are removed.
- The `separator` is safely escaped before use in regex — passing `+`, `.*`, or other regex chars is safe.
- For untrusted input, always set `maxLength` to avoid generating unexpectedly long slugs.

## License

MIT
