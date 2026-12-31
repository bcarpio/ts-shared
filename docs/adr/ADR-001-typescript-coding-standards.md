# ADR-001: TypeScript Coding Standards

## Status: Accepted

## Context

ts-shared publishes the `src/mathx` and `src/strutil` modules, and other repos import them (for example `ts-shared/mathx`). Code reviews and generated code need one short set of TypeScript rules that a diff can visibly follow or break. These rules cover the library modules and any HTTP route handlers added to this repo or its consumers.

## Decision

### Entry points (route handlers, `main`)

1. **Validate external input at the route boundary.** Request bodies, query strings and environment values are parsed with a schema (for example `zod`) before use. Handlers never pass `req.body` straight into library code.

   ```ts
   const SumRequest = z.object({ a: z.number(), b: z.number() });
   app.post("/sum", (req, res) => {
     const { a, b } = SumRequest.parse(req.body);
     res.json({ result: add(a, b) });
   });
   ```

2. **No floating promises.** Every promise is awaited, returned, or ends in `.catch(...)`. Calling an async function without one of these is not allowed.

### Modules (library code such as `src/mathx.ts`)

3. **No `any` in exported signatures.** Exported functions, types and classes use concrete types or `unknown`. `any` in a parameter, return type or exported type is not allowed.

4. **Explicit return types on exported functions.** Write `export function add(a: number, b: number): number`, not `export function add(a: number, b: number)`.

5. **No `console.log` in library code.** Library modules return values or throw errors. Logging belongs to the caller. `console.log`, `console.debug` and `console.info` are not allowed under `src/`.

6. **Throw `Error` objects, not strings.** Use `throw new Error("b must not be zero")`, never `throw "b must not be zero"`.

7. **Do not change an exported signature in place.** `add`, `multiply` and `shout` are imported by other repos. To change parameters or return type, add a new function and keep the old one until consumers move.

## Consequences

### Positive

- Type errors and missing validation show up in review, not at runtime.
- Consumers of `mathx` do not break silently when the library changes.

### Tradeoffs

- A schema library is needed in any repo that adds route handlers.
- Explicit return types add some typing on short functions.

## Related ADRs

- None in this repo.

## References

- TypeScript handbook
- typescript-eslint rules `no-explicit-any`, `explicit-module-boundary-types`, `no-floating-promises`

Version History:
- v1.0 (2026-12-31): Initial decision
