## 3.7.1

### Patch Changes

- f3aec51: Added attachJsonSchema to fix issue 144, thanks to @EmilianoBruni for reporting

## 3.7.0

### Minor Changes

- 1fb8267: added support for typescript 6 and fixed emits of schema-types

  Special mentions
  - @exptom for raising issue #130

## 3.6.0

### Minor Changes

- aadb67b: Minor bumps in packages causing cascading minor bumps

## 3.5.0

### Minor Changes

- aeaef9b: Add type-safe MongoDB query filter inference with `InferQueryFilter` and alias `InferFilter`. Update documentation and add tests for query filter utilities.

## 3.4.0

### Minor Changes

- 73f428a: Preserve stored values through schema conversion and document validation. Fix array element options and explicit defaults, numeric enums, valid empty strings, and heterogeneous tuples. Primitive literals now enforce their values without inventing defaults. Keep native Mongoose primitive-union casting for compatibility.

  Arrays no longer receive Mongoose's implicit empty-list default: required arrays reject omission and optional arrays stay omitted. Use an explicit `.default([])` where an empty list is intended.

  Parse transformed input once before storage. Pipes, preprocessors, and codecs validate their declared output during the document lifecycle without rerunning input callbacks. Bare transforms use Mixed to avoid input-type casting and guessed return types; add `.pipe(outputSchema)` for stored-value validation. The validation and migration guides explain this boundary with construction and assignment examples.

## 3.3.4

### Patch Changes

- 2a1c489: Actually, this is a docs fix! But pipeline is uniform!

## 3.3.3

### Patch Changes

- 89fd40c: Reject non-reference population paths and preserve strict population through native fluent queries, lean queries, and document creation. Merge repeated nested query population options while retaining Mongoose's document replacement behavior. Infer generated fields from literal schema options and typed `withMongoose()` metadata, preserving explicit option overrides and custom hydrated types.

  Keep the Strict Model guide focused on everyday usage and move advanced inference guidance to TypeScript Details. Add strict consumer checks against the emitted declarations.

- 89fd40c: Infer populated result types for options arrays in strict model queries and documents, including nested arrays and reusable readonly tuples. Preserve schema extensions during population. Dynamic arrays retain both ID and populated possibilities.
- 6563e75: Preserve schema types through `toStrictModel()`, including query helpers, statics, instance methods, virtuals, and hydrated document overrides. Keep fluent helper types around strict population calls. Carry custom hydrated document types and typed plugin callbacks through `toMongooseSchema()`.

## 3.3.2

### Patch Changes

- 64f7aee: Bundle precomputed Zod types for Monaco editor, replacing runtime generation.

## 3.3.1

### Patch Changes

- 06be33f: Isolated execution logic for Zod-Mongoose Studio

## 3.3.0

### Minor Changes

- 6bd9531: Preserve and validate unknown keys from loose and catchall Zod objects in Mongoose documents, reject unknown keys from strict objects, and keep `.required()` and `exactOptional()` field types. Document object-mode behavior and its query-update caveats.

### Patch Changes

- 657cb4d: **Buffer validation fix:** `zBuffer()` accepts BSON `Binary` values from Mongoose `document.toObject()`, so the default Zod validation hook accepts edited Buffer fields.
- 76c9eb2: Carry Mongoose query helpers, methods, statics, and explicitly typed virtuals through `toMongooseSchema()` to compiled models.

## 3.2.0

### Minor Changes

- 13c3cd3: Add browser-safe `zPoint()` and `zPolygon()` GeoJSON helpers with Zod validation and Mongoose subdocument metadata.

## 3.1.1

### Patch Changes

- 5dab917: revert some depcreation and export spec for nuxt

## 3.1.0

### Minor Changes

- c32aa25: Add a Nuxt conditional-export entry point and `InferDocument`/`InferInput` type aliases. Deprecate `setFrontendMode()` and legacy inference aliases.

## 3.0.0

### Major Changes

- 8c8db79: Replace `discriminatorModelPrefix` with `modelName` for Mongoose discriminators; update docs, code, and tests accordingly.

## 2.6.0

### Minor Changes

- 1e7d05a: Add `discriminatorModelPrefix` option for Mongoose discriminators to avoid global model name collisions; update docs and tests accordingly.

## 2.5.6

### Patch Changes

- ff6e010: Add request-scoping via parse lock; ensure hook cleanup and improve error handling in parse API

## 2.5.5

### Patch Changes

- d98f4cb: Enhance discriminated union handling in schema extraction; add tests for complex base schemas, nested schemas, and zRef integration; refactor for type prettification and schema comparison.

## 2.5.4

### Patch Changes

- 730becc: Added helpers for infer functions so z.infer makes a oBjectId

## 2.5.3

### Patch Changes

- ed34d59: Add frontend resolver for paths

## 2.5.2

### Patch Changes

- 5b4fa25: import order issue fixed

## 2.5.1

### Patch Changes

- 44957ba: docs update auto validate feature

## 2.5.0

### Minor Changes

- 4c261d5: validate before save

## 2.4.2

### Patch Changes

- d5d243c: Prevent mongoose from loading in frontend

## 2.4.1

### Patch Changes

- 8a58fa4: Refactor: split `mongoose-helpers` for isomorphic usage, enhance `zObjectId`/`zRef`, and update docs formatting.

## 2.4.0

### Minor Changes

- 7038069: Add `toStrictModel` for type-safe population in Mongoose models with Zod validation.

## 2.3.0

### Minor Changes

- dd50bd6: Replace `zPopulated` with `zRef`, add `populateZodSchema`, and refactor metadata extraction with `getMongooseMeta`
- Added `toStrictModel` for automatic type-safe population based on `zRef` metadata.

## 2.2.0

### Minor Changes

- 80db1a8: Records are now POJO instead of converted to maps

### Patch Changes

- 76c7732: Transform and coarce fixes

## 2.1.0

### Minor Changes

- 986bb88: z.object to subschema unless speficfied

### Patch Changes

- 986bb88: make meta for withMongoose optional

## 2.0.0

### Major Changes

- Major release for Mongoose 9 support.

## 1.0.13

### Patch Changes

- 170518d: remove test from prepublishOnly script

## 1.0.12

### Patch Changes

- 46f3323: Update tag checking

## 1.0.11

### Patch Changes

- 9525d1e: try fixing parse.post

## 1.0.10

### Patch Changes

- a3f1f4e: github pages and manul tagging

## 1.0.9

### Patch Changes

- 47118c7: manual git tags

## 1.0.8

### Patch Changes

- 6451775: update doc actions

## 1.0.7

### Patch Changes

- b756ee6: update relawsee steps

## 1.0.6

### Patch Changes

- cdda32f: Docs are now build with release for synced deployment later on, try fix wierd pnpm static error code
- 7f5f372: update doc build

## 1.0.5

### Patch Changes

- 12bbcad: update playground and relasese steps

## 1.0.4

### Patch Changes

- 2f60bea: add acces public to release step
- 2f60bea: v6 for release

## 1.0.3

### Patch Changes

- bae8d27: update repo url and captial

## 1.0.2

### Patch Changes

- 9d754b9: update npm registry

## 1.0.1

### Patch Changes

- 3454377: do not build docs for release

## 1.0.0

### Major Changes

- 038e1f4: Initial release of zod-mongoose for public use

### Patch Changes

- 52d8187: release version updates
- 7a9de05: release and docs updates
- 76368d7: internal changes for release

## 0.2.0

- Renamed package to `@nullix/zod-mongoose`.
- Migrated to `Harm-Nullix/zod-mongoose` repository.
- Full support for Zod v4 and Mongoose 8+.
- Added Hookable system for extensible conversion.
- Added `PopulatedSchema` utility type.
- Simplified `_id` handling.

## 0.1.1 (mongoose-zod)

- Added the ability to opt out of zod prototype extension and set the default `toMongooseSchema` options in `setup` function.

## 0.1.0

- When using `.lean()`, for fields of `Buffer` type an actual `Buffer` instance is returned instead of `Binary`.
- Prevent `mongoose-lean-defaults` from setting `undefined` to the missing fields.
- Merge type options set multiple times with `.mongooseTypeOptions()`.
- Make sure `genTimestampsSchema` sets the correct `timestamps` schema option in addition.
- All generated mongoose schemas now have `strict` option set to `throw`. There's an option to override this behaviour for all the schemas or per a schema basis.

## 0.0.7

## 0.0.6

- Fixed an erroneous sub schema validation error if one of its fields has `Buffer` type.

## 0.0.5

- Fix the issue resulting in fields with custom types set via `mongooseZodCustomType` still having `Mixed` type in the resulting schema.
- Fields assigned a `Buffer` mongoose type now have a native `Buffer` TypeScript type.

## 0.0.4

- Fix ESM & DTS outputs.

## 0.0.3

- Add type-safe alternatives for `validate`/`required` type options: `mzValidate` and `mzRequired`.
- Set `minimize: false` in schema options by default.
- Detect if the following plugins are installed and automatically register them on created schemas: `mongoose-lean-virtuals`, `mongoose-lean-defaults`, `mongoose-lean-getters`.
- Set `virtuals: true`, `defaults: true` and `getters: true` automatically when using `.lean()` query method if respective plugins are installed as well as `versionKey: false`.

## 0.0.2

- Throw an error upon schema generation if zod's `.optional()` is used but mongoose's `required` set to true or vice versa.
- Switch to using native mongoose types for number/string/boolean/date with value casting disabled to fix type specific operators not recognized by mongoose.

## 0.0.1

Initial release.
