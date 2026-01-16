# Rolldown Beta.60 tsconfig paths auto-resolution issue

## Description

Rolldown beta.60 enables tsconfig resolution by default, causing workspace packages in monorepo to be resolved to source directories instead of dist files specified in `package.json` exports.

## Reproduction

```bash
pnpm install
pnpm run build
// open app/dist/out.js        
```

## Output Comparison

**Beta.57 (correct)**:
```js
const EMPTY_OBJ = {};
export { EMPTY_OBJ };
```

**Beta.60 (incorrect)**:
```js
const EMPTY_OBJ = __DEV__ ? Object.freeze({}) : {};
export { EMPTY_OBJ };
```
