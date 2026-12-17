import {describe, expect, test} from 'bun:test';
import {z} from 'zod/v4';
import * as Backend from '../src/index.js';
import * as Frontend from '../src/index.frontend.js';

const OBJECT_ID_PATTERN = String.raw`^[\dA-Fa-f]{24}$`;

describe('JSON Schema generation (toJSONSchema)', () => {
  describe.each([
    ['Backend', Backend],
    ['Frontend', Frontend],
  ])('%s helpers', (label, helpers) => {
    const {zObjectId, zBuffer, zRef, zPoint, zPolygon, populateZodSchema} = helpers;

    test('plain standalone helpers convert without wrapping in z.object()', () => {
      expect(zObjectId().toJSONSchema() as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
      });

      expect(zObjectId().toJSONSchema({io: 'input'}) as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
      });

      expect(zBuffer().toJSONSchema() as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'string',
        contentEncoding: 'base64',
        contentMediaType: 'application/octet-stream',
      });

      expect(zBuffer().toJSONSchema({io: 'input'}) as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'string',
        contentEncoding: 'base64',
        contentMediaType: 'application/octet-stream',
      });

      const AuthorSchema = z.object({_id: zObjectId(), name: z.string()});
      expect(zRef('Author', AuthorSchema).toJSONSchema() as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
      });
    });

    test('zObjectId() converts to a 24-char hex string schema', () => {
      const schema = z.object({field: zObjectId()});

      expect(schema.toJSONSchema() as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'object',
        properties: {
          field: {
            type: 'string',
            pattern: OBJECT_ID_PATTERN,
          },
        },
        required: ['field'],
        additionalProperties: false,
      });

      expect(z.toJSONSchema(schema, {io: 'input'}) as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'object',
        properties: {
          field: {
            type: 'string',
            pattern: OBJECT_ID_PATTERN,
          },
        },
        ...(label === 'Frontend' ? {required: ['field']} : {}),
      });
    });

    test('zObjectId() preserves wrappers and metadata', () => {
      const schema = z.object({
        opt: zObjectId().optional(),
        nullable: zObjectId().nullable(),
        nullish: zObjectId().nullish(),
        withDefault: (zObjectId() as z.ZodType).default('507f1f77bcf86cd799439011'),
        arr: z.array(zObjectId()),
        rec: z.record(z.string(), zObjectId()),
        described: zObjectId().meta({description: 'User identifier'}),
        legacyDescribe: zObjectId().describe('Legacy description'),
        readonlyField: zObjectId().readonly(),
        unionField: z.union([zObjectId(), z.number()]),
        nested: z
          .object({
            innerId: zObjectId().optional(),
          })
          .optional(),
      });

      const jsonSchema = schema.toJSONSchema() as any;
      expect(jsonSchema.properties.opt).toEqual({
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
      });
      expect(jsonSchema.properties.nullable).toEqual({
        anyOf: [{type: 'string', pattern: OBJECT_ID_PATTERN}, {type: 'null'}],
      });
      expect(jsonSchema.properties.nullish).toEqual({
        anyOf: [{type: 'string', pattern: OBJECT_ID_PATTERN}, {type: 'null'}],
      });
      expect(jsonSchema.properties.withDefault).toEqual({
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
        default: '507f1f77bcf86cd799439011',
      });
      expect(jsonSchema.properties.arr).toEqual({
        type: 'array',
        items: {type: 'string', pattern: OBJECT_ID_PATTERN},
      });
      expect(jsonSchema.properties.rec).toEqual({
        type: 'object',
        propertyNames: {type: 'string'},
        additionalProperties: {type: 'string', pattern: OBJECT_ID_PATTERN},
      });
      expect(jsonSchema.properties.described).toEqual({
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
        description: 'User identifier',
      });
      expect(jsonSchema.properties.legacyDescribe).toEqual({
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
        description: 'Legacy description',
      });
      expect(jsonSchema.properties.readonlyField).toEqual({
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
        readOnly: true,
      });
      expect(jsonSchema.properties.unionField).toEqual({
        anyOf: [{type: 'string', pattern: OBJECT_ID_PATTERN}, {type: 'number'}],
      });
      expect(jsonSchema.properties.nested).toEqual({
        type: 'object',
        properties: {
          innerId: {type: 'string', pattern: OBJECT_ID_PATTERN},
        },
        additionalProperties: false,
      });
      expect(jsonSchema.required).toEqual([
        'nullable',
        'withDefault',
        'arr',
        'rec',
        'described',
        'legacyDescribe',
        'readonlyField',
        'unionField',
      ]);
    });

    test('zBuffer() converts to base64 string schema in both input and output modes', () => {
      const schema = z.object({
        file: zBuffer(),
        optFile: zBuffer().optional(),
        describedFile: zBuffer().meta({description: 'Binary payload'}),
      });

      const expectedBufferSchema = {
        type: 'string',
        contentEncoding: 'base64',
        contentMediaType: 'application/octet-stream',
      };

      expect(schema.toJSONSchema() as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'object',
        properties: {
          file: expectedBufferSchema,
          optFile: expectedBufferSchema,
          describedFile: {
            ...expectedBufferSchema,
            description: 'Binary payload',
          },
        },
        required: ['file', 'describedFile'],
        additionalProperties: false,
      });

      expect(schema.toJSONSchema({io: 'input'}) as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'object',
        properties: {
          file: expectedBufferSchema,
          optFile: expectedBufferSchema,
          describedFile: {
            ...expectedBufferSchema,
            description: 'Binary payload',
          },
        },
        required: ['file', 'describedFile'],
      });
    });

    test('zRef() emits ObjectId string on output, union on input, and object when populated', () => {
      const AuthorSchema = z.object({
        _id: zObjectId(),
        name: z.string(),
      });

      const PostSchema = z.object({
        title: z.string(),
        author: zRef('Author', AuthorSchema),
        coAuthor: zRef('Author', AuthorSchema).optional().meta({description: 'Optional co-author'}),
      });

      // Output (default): zRef resolves to ObjectId string schema
      expect(PostSchema.toJSONSchema() as Record<string, unknown>).toEqual({
        $schema: 'https://json-schema.org/draft/2020-12/schema',
        type: 'object',
        properties: {
          title: {type: 'string'},
          author: {type: 'string', pattern: OBJECT_ID_PATTERN},
          coAuthor: {
            type: 'string',
            pattern: OBJECT_ID_PATTERN,
            description: 'Optional co-author',
          },
        },
        required: ['title', 'author'],
        additionalProperties: false,
      });

      // Input: zRef accepts either ObjectId string or populated AuthorSchema
      const inputJson = PostSchema.toJSONSchema({io: 'input'}) as any;
      expect(inputJson.properties.author).toEqual({
        anyOf: [
          {type: 'string', pattern: OBJECT_ID_PATTERN},
          {
            type: 'object',
            properties: {
              _id: {type: 'string', pattern: OBJECT_ID_PATTERN},
              name: {type: 'string'},
            },
            required: label === 'Frontend' ? ['_id', 'name'] : ['name'],
          },
        ],
      });

      // Populated: populateZodSchema replaces zRef with AuthorSchema
      const populatedJson = populateZodSchema(PostSchema).toJSONSchema() as any;
      expect(populatedJson.properties.author).toEqual({
        type: 'object',
        properties: {
          _id: {type: 'string', pattern: OBJECT_ID_PATTERN},
          name: {type: 'string'},
        },
        required: ['_id', 'name'],
        additionalProperties: false,
      });
    });

    test('zBuffer() and zRef() preserve nullable, nullish, and array wrappers', () => {
      const AuthorSchema = z.object({_id: zObjectId(), name: z.string()});
      const schema = z.object({
        nullableBuf: zBuffer().nullable(),
        nullishBuf: zBuffer().nullish(),
        bufArr: z.array(zBuffer()),
        nullableRef: zRef('Author', AuthorSchema).nullable(),
        nullishRef: zRef('Author', AuthorSchema).nullish(),
        refArr: z.array(zRef('Author', AuthorSchema)),
      });

      const jsonSchema = schema.toJSONSchema() as any;
      const expectedBuf = {
        type: 'string',
        contentEncoding: 'base64',
        contentMediaType: 'application/octet-stream',
      };
      const expectedOid = {
        type: 'string',
        pattern: OBJECT_ID_PATTERN,
      };

      expect(jsonSchema.properties.nullableBuf).toEqual({anyOf: [expectedBuf, {type: 'null'}]});
      expect(jsonSchema.properties.nullishBuf).toEqual({anyOf: [expectedBuf, {type: 'null'}]});
      expect(jsonSchema.properties.bufArr).toEqual({type: 'array', items: expectedBuf});
      expect(jsonSchema.properties.nullableRef).toEqual({anyOf: [expectedOid, {type: 'null'}]});
      expect(jsonSchema.properties.nullishRef).toEqual({anyOf: [expectedOid, {type: 'null'}]});
      expect(jsonSchema.properties.refArr).toEqual({type: 'array', items: expectedOid});
    });

    test('zPoint() and zPolygon() convert cleanly to JSON Schema', () => {
      const geoSchema = z.object({
        location: zPoint(),
        area: zPolygon().optional(),
      });

      const jsonSchema = geoSchema.toJSONSchema() as any;
      expect(jsonSchema.properties.location.type).toBe('object');
      expect(jsonSchema.properties.location.properties.type).toEqual({
        type: 'string',
        const: 'Point',
      });
      expect(jsonSchema.properties.area.type).toBe('object');
      expect(jsonSchema.properties.area.properties.type).toEqual({
        type: 'string',
        const: 'Polygon',
      });
    });
  });
});
