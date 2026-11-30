import {execFileSync} from 'node:child_process';
import {mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const coreDir = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const skipBuild = args.includes('--skip-build');
const distArg = args.find((arg) => arg.startsWith('--dist='));
const distTarget = distArg ? distArg.slice('--dist='.length) : 'ts7';

if (!skipBuild) {
  execFileSync(process.execPath, [path.join(coreDir, 'scripts/build-types.js')], {
    cwd: coreDir,
    stdio: 'inherit',
  });
}

const tscVersion = execFileSync('tsc', ['--version'], {cwd: coreDir, encoding: 'utf8'}).trim();
console.log(`Running consumer type checks with tsc ${tscVersion} (dist/${distTarget})...`);

// The package test configuration is non-strict. Check its public declarations as
// a strict consumer too, without imposing strict mode on unrelated source files.
const temporaryDir = mkdtempSync(path.join(coreDir, 'test/.consumer-types-'));
try {
  const fixtureNames = [
    'type-review.types.ts',
    'populate-options-array.types.ts',
    'strict-model.types.ts',
  ];
  for (const name of fixtureNames) {
    const source = readFileSync(path.join(coreDir, 'test', name), 'utf8');
    const target = path.join(temporaryDir, name);
    writeFileSync(
      target,
      source.replaceAll('../src/index.js', `../../dist/${distTarget}/index.js`),
    );
  }

  const declarationFixtureName = 'declaration-emit.types.ts';
  const declarationFixture = path.join(temporaryDir, declarationFixtureName);
  writeFileSync(
    declarationFixture,
    `import type mongoose from 'mongoose';
import {z} from 'zod/v4';
import {
  toMongooseSchema,
  toStrictModel,
  withMongoose,
  type ConvertedDocument,
  type MergeOptions,
  type SchemaDocument,
  type SchemaHydratedDocument,
  type SchemaMetadata,
  type SchemaTypeOptions,
  type WithSchemaMetadata,
  type ZodMongooseSchema,
} from '../../dist/${distTarget}/index.js';
import type {SchemaDocument as FrontendSchemaDocument} from '../../dist/${distTarget}/index.frontend.js';

export type {
  ConvertedDocument,
  FrontendSchemaDocument,
  MergeOptions,
  SchemaDocument,
  SchemaHydratedDocument,
  SchemaMetadata,
  SchemaTypeOptions,
  WithSchemaMetadata,
  ZodMongooseSchema,
};

export const zFile = withMongoose(
  z.object({
    name: z.string(),
    uploadedStartedAt: z.date().default(() => new Date()),
  }),
  {timestamps: true},
);

export type FileDoc = z.infer<typeof zFile>;

export const FileSchema: mongoose.Schema<FileDoc> = toMongooseSchema(zFile, {
  collection: 'files',
}).index({uploadedStartedAt: 1}, {expires: 86400});

export const UnannotatedFileSchema = toMongooseSchema(
  zFile.extend({
    notes: z.string().optional(),
    tags: z.array(z.string()).default([]),
    size: z.number(),
    mimeType: z.string(),
    checksum: z.string().optional(),
    ownerId: z.string(),
    bucket: z.string(),
    region: z.string(),
    isPublic: z.boolean().default(false),
    metadata: z.record(z.string(), z.string()).optional(),
  }),
  {collection: 'files'},
).index({uploadedStartedAt: 1}, {expires: 86400});

export const UnannotatedTimestampedSchema = toMongooseSchema(zFile, {
  collection: 'files',
}).index({uploadedStartedAt: 1}, {expires: 86400});

export const UnannotatedInlineTimestampsSchema = toMongooseSchema(
  zFile.extend({
    extra: z.string().optional(),
  }),
  {collection: 'files', timestamps: true},
).index({uploadedStartedAt: 1}, {expires: 86400});

export const FileModel = toStrictModel<FileDoc>('DeclarationEmitFile', FileSchema);
`,
  );

  const consumerSetups = [
    {
      name: 'nodenext-strict',
      config: {
        compilerOptions: {
          noEmit: true,
          strict: true,
          skipLibCheck: true,
          target: 'esnext',
          module: 'nodenext',
          moduleResolution: 'nodenext',
          esModuleInterop: true,
          noUncheckedIndexedAccess: true,
          noErrorTruncation: false,
        },
        files: fixtureNames,
      },
    },
    {
      name: 'bundler-modern',
      config: {
        compilerOptions: {
          noEmit: true,
          strict: true,
          skipLibCheck: true,
          target: 'esnext',
          module: 'esnext',
          moduleResolution: 'bundler',
          verbatimModuleSyntax: true,
          isolatedModules: true,
          noErrorTruncation: false,
        },
        files: fixtureNames,
      },
    },
    {
      name: 'node16-strict',
      config: {
        compilerOptions: {
          noEmit: true,
          strict: true,
          skipLibCheck: true,
          target: 'es2022',
          module: 'node16',
          moduleResolution: 'node16',
          esModuleInterop: true,
          noErrorTruncation: false,
        },
        files: fixtureNames,
      },
    },
    {
      name: 'nodenext-exact-optional',
      config: {
        compilerOptions: {
          noEmit: true,
          strict: true,
          skipLibCheck: true,
          target: 'esnext',
          module: 'nodenext',
          moduleResolution: 'nodenext',
          esModuleInterop: true,
          exactOptionalPropertyTypes: true,
          noErrorTruncation: false,
        },
        files: fixtureNames,
      },
    },
    {
      name: 'declaration-emit',
      config: {
        compilerOptions: {
          declaration: true,
          emitDeclarationOnly: true,
          outDir: './out-strict',
          strict: true,
          skipLibCheck: true,
          target: 'esnext',
          module: 'nodenext',
          moduleResolution: 'nodenext',
          esModuleInterop: true,
          noErrorTruncation: false,
        },
        files: [declarationFixtureName],
      },
    },
    {
      name: 'declaration-emit-partial-strict',
      config: {
        compilerOptions: {
          declaration: true,
          emitDeclarationOnly: true,
          outDir: './out-partial-strict',
          module: 'nodenext',
          moduleResolution: 'nodenext',
          resolvePackageJsonExports: true,
          esModuleInterop: true,
          isolatedModules: true,
          target: 'ES2023',
          skipLibCheck: true,
          strict: false,
          strictPropertyInitialization: false,
          strictNullChecks: true,
          noImplicitAny: true,
          strictBindCallApply: true,
          forceConsistentCasingInFileNames: true,
          noFallthroughCasesInSwitch: true,
          noErrorTruncation: false,
        },
        files: [declarationFixtureName],
      },
    },
  ];

  for (const setup of consumerSetups) {
    console.log(`Checking consumer types (${setup.name})...`);
    const tsconfigPath = path.join(temporaryDir, `tsconfig.${setup.name}.json`);
    writeFileSync(tsconfigPath, JSON.stringify(setup.config, null, 2));
    execFileSync('tsc', ['-p', tsconfigPath], {cwd: coreDir, stdio: 'inherit'});
  }
} finally {
  rmSync(temporaryDir, {recursive: true, force: true});
}
