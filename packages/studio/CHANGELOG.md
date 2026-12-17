# @nullix/zod-mongoose-studio

## 3.7.1

### Patch Changes

- f3aec51: Added attachJsonSchema to fix issue 144, thanks to @EmilianoBruni for reporting
- Updated dependencies [f3aec51]
  - @nullix/zod-mongoose@3.7.1

## 3.7.0

### Minor Changes

- 1fb8267: added support for typescript 6 and fixed emits of schema-types

  Special mentions
  - @exptom for raising issue #130

### Patch Changes

- Updated dependencies [1fb8267]
  - @nullix/zod-mongoose@3.7.0

## 3.6.0

### Minor Changes

- aadb67b: Minor bumps in packages causing cascading minor bumps

### Patch Changes

- Updated dependencies [aadb67b]
  - @nullix/zod-mongoose@3.6.0

## 3.5.0

### Minor Changes

- aeaef9b: Add type-safe MongoDB query filter inference with `InferQueryFilter` and alias `InferFilter`. Update documentation and add tests for query filter utilities.

### Patch Changes

- Updated dependencies [aeaef9b]
  - @nullix/zod-mongoose@3.5.0

## 3.4.0

### Minor Changes

- 73f428a: Preserve stored values through schema conversion and document validation. Fix array element options and explicit defaults, numeric enums, valid empty strings, and heterogeneous tuples. Primitive literals now enforce their values without inventing defaults. Keep native Mongoose primitive-union casting for compatibility.

  Arrays no longer receive Mongoose's implicit empty-list default: required arrays reject omission and optional arrays stay omitted. Use an explicit `.default([])` where an empty list is intended.

  Parse transformed input once before storage. Pipes, preprocessors, and codecs validate their declared output during the document lifecycle without rerunning input callbacks. Bare transforms use Mixed to avoid input-type casting and guessed return types; add `.pipe(outputSchema)` for stored-value validation. The validation and migration guides explain this boundary with construction and assignment examples.

### Patch Changes

- Updated dependencies [73f428a]
  - @nullix/zod-mongoose@3.4.0

## 3.3.4

### Patch Changes

- 2a1c489: Actually, this is a docs fix! But pipeline is uniform!
- Updated dependencies [2a1c489]
  - @nullix/zod-mongoose@3.3.4

## 3.3.3

### Patch Changes

- Updated dependencies [89fd40c]
- Updated dependencies [89fd40c]
- Updated dependencies [6563e75]
  - @nullix/zod-mongoose@3.3.3

## 3.3.2

### Patch Changes

- 64f7aee: Bundle precomputed Zod types for Monaco editor, replacing runtime generation.
- Updated dependencies [64f7aee]
  - @nullix/zod-mongoose@3.3.2

## 3.3.1

### Patch Changes

- 06be33f: Isolated execution logic for Zod-Mongoose Studio
- Updated dependencies [06be33f]
  - @nullix/zod-mongoose@3.3.1

## 3.3.0

### Minor Changes

- 6bd9531: Preserve and validate unknown keys from loose and catchall Zod objects in Mongoose documents, reject unknown keys from strict objects, and keep `.required()` and `exactOptional()` field types. Document object-mode behavior and its query-update caveats.

### Patch Changes

- 657cb4d: **Buffer validation fix:** `zBuffer()` accepts BSON `Binary` values from Mongoose `document.toObject()`, so the default Zod validation hook accepts edited Buffer fields.
- 76c9eb2: Carry Mongoose query helpers, methods, statics, and explicitly typed virtuals through `toMongooseSchema()` to compiled models.
- Updated dependencies [6bd9531]
- Updated dependencies [657cb4d]
- Updated dependencies [76c9eb2]
  - @nullix/zod-mongoose@3.3.0

## 3.2.0

### Patch Changes

- Updated dependencies [13c3cd3]
  - @nullix/zod-mongoose@3.2.0

## 3.1.1

### Patch Changes

- 5dab917: revert some depcreation and export spec for nuxt
- Updated dependencies [5dab917]
  - @nullix/zod-mongoose@3.1.1

## 3.1.0

### Minor Changes

- c32aa25: Add a Nuxt conditional-export entry point and `InferDocument`/`InferInput` type aliases. Deprecate `setFrontendMode()` and legacy inference aliases.

### Patch Changes

- Updated dependencies [c32aa25]
  - @nullix/zod-mongoose@3.1.0

## 3.0.0

### Major Changes

- 8c8db79: Replace `discriminatorModelPrefix` with `modelName` for Mongoose discriminators; update docs, code, and tests accordingly.

### Patch Changes

- Updated dependencies [8c8db79]
  - @nullix/zod-mongoose@3.0.0

## 2.6.0

### Minor Changes

- 1e7d05a: Add `discriminatorModelPrefix` option for Mongoose discriminators to avoid global model name collisions; update docs and tests accordingly.

### Patch Changes

- Updated dependencies [1e7d05a]
  - @nullix/zod-mongoose@2.6.0

## 2.5.6

### Patch Changes

- ff6e010: Add request-scoping via parse lock; ensure hook cleanup and improve error handling in parse API
- Updated dependencies [ff6e010]
  - @nullix/zod-mongoose@2.5.6

## 2.5.5

### Patch Changes

- d98f4cb: Enhance discriminated union handling in schema extraction; add tests for complex base schemas, nested schemas, and zRef integration; refactor for type prettification and schema comparison.
- Updated dependencies [d98f4cb]
  - @nullix/zod-mongoose@2.5.5

## 2.5.4

### Patch Changes

- 730becc: Added helpers for infer functions so z.infer makes a oBjectId
- Updated dependencies [730becc]
  - @nullix/zod-mongoose@2.5.4

## 2.5.3

### Patch Changes

- ed34d59: Add frontend resolver for paths
- Updated dependencies [ed34d59]
  - @nullix/zod-mongoose@2.5.3

## 2.5.2

### Patch Changes

- 5b4fa25: import order issue fixed
- Updated dependencies [5b4fa25]
  - @nullix/zod-mongoose@2.5.2

## 2.5.1

### Patch Changes

- 44957ba: docs update auto validate feature
- Updated dependencies [44957ba]
  - @nullix/zod-mongoose@2.5.1

## 2.5.0

### Minor Changes

- 4c261d5: validate before save

### Patch Changes

- Updated dependencies [4c261d5]
  - @nullix/zod-mongoose@2.5.0

## 2.4.2

### Patch Changes

- d5d243c: Prevent mongoose from loading in frontend
- Updated dependencies [d5d243c]
  - @nullix/zod-mongoose@2.4.2

## 2.4.1

### Patch Changes

- 8a58fa4: Refactor: split `mongoose-helpers` for isomorphic usage, enhance `zObjectId`/`zRef`, and update docs formatting.
- Updated dependencies [8a58fa4]
  - @nullix/zod-mongoose@2.4.1

## 2.4.0

### Minor Changes

- 7038069: Add `toStrictModel` for type-safe population in Mongoose models with Zod validation.

### Patch Changes

- Updated dependencies [7038069]
  - @nullix/zod-mongoose@2.4.0

## 2.3.0

### Minor Changes

- dd50bd6: Replace `zPopulated` with `zRef`, add `populateZodSchema`, and refactor metadata extraction with `getMongooseMeta`

### Patch Changes

- Updated dependencies [dd50bd6]
  - @nullix/zod-mongoose@2.3.0

## 2.2.0

### Minor Changes

- 80db1a8: Records are now POJO instead of converted to maps

### Patch Changes

- 76c7732: Transform and coarce fixes
- Updated dependencies [76c7732]
- Updated dependencies [80db1a8]
  - @nullix/zod-mongoose@2.2.0

## 2.1.0

### Minor Changes

- 986bb88: z.object to subschema unless speficfied

### Patch Changes

- 986bb88: make meta for withMongoose optional
- Updated dependencies [986bb88]
- Updated dependencies [986bb88]
  - @nullix/zod-mongoose@2.1.0

## 2.0.0

### Major Changes

- Major release for Mongoose 9 support.

### Patch Changes

- Updated dependencies
  - @nullix/zod-mongoose@2.0.0

## 1.0.13

### Patch Changes

- 170518d: remove test from prepublishOnly script
- Updated dependencies [170518d]
  - @nullix/zod-mongoose@1.0.13

## 1.0.12

### Patch Changes

- 46f3323: Update tag checking
- Updated dependencies [46f3323]
  - @nullix/zod-mongoose@1.0.12

## 1.0.11

### Patch Changes

- 9525d1e: try fixing parse.post
- Updated dependencies [9525d1e]
  - @nullix/zod-mongoose@1.0.11

## 1.0.10

### Patch Changes

- a3f1f4e: github pages and manul tagging
- Updated dependencies [a3f1f4e]
  - @nullix/zod-mongoose@1.0.10

## 1.0.9

### Patch Changes

- 47118c7: manual git tags
- Updated dependencies [47118c7]
  - @nullix/zod-mongoose@1.0.9

## 1.0.8

### Patch Changes

- 6451775: update doc actions
- Updated dependencies [6451775]
  - @nullix/zod-mongoose@1.0.8

## 1.0.7

### Patch Changes

- b756ee6: update relawsee steps
- Updated dependencies [b756ee6]
  - @nullix/zod-mongoose@1.0.7

## 1.0.6

### Patch Changes

- cdda32f: Docs are now build with release for synced deployment later on, try fix wierd pnpm static error code
- 7f5f372: update doc build
- Updated dependencies [cdda32f]
- Updated dependencies [7f5f372]
  - @nullix/zod-mongoose@1.0.6

## 1.0.5

### Patch Changes

- 12bbcad: update playground and relasese steps
- Updated dependencies [12bbcad]
  - @nullix/zod-mongoose@1.0.5

## 1.0.4

### Patch Changes

- 2f60bea: add acces public to release step
- 2f60bea: v6 for release
- Updated dependencies [2f60bea]
- Updated dependencies [2f60bea]
  - @nullix/zod-mongoose@1.0.4

## 1.0.3

### Patch Changes

- bae8d27: update repo url and captial
- Updated dependencies [bae8d27]
  - @nullix/zod-mongoose@1.0.3

## 1.0.2

### Patch Changes

- 9d754b9: update npm registry
- Updated dependencies [9d754b9]
  - @nullix/zod-mongoose@1.0.2

## 1.0.1

### Patch Changes

- 3454377: do not build docs for release
- Updated dependencies [3454377]
  - @nullix/zod-mongoose@1.0.1

## 1.0.0

### Major Changes

- 038e1f4: Initial release of zod-mongoose for public use

### Patch Changes

- 52d8187: release version updates
- 7a9de05: release and docs updates
- 76368d7: internal changes for release
- Updated dependencies [52d8187]
- Updated dependencies [038e1f4]
- Updated dependencies [7a9de05]
- Updated dependencies [76368d7]
  - @nullix/zod-mongoose@1.0.0
