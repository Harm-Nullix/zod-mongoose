import {z} from 'zod/v4';
import type mongoose from 'mongoose';
import {withMongoose, MongooseMeta} from './registry.js';
import {getMongoose} from './config.js';
import {ZRefBrand} from './mongoose-helpers.shared.js';
import {
  attachJsonSchema,
  BUFFER_JSON_SCHEMA,
  OBJECT_ID_JSON_SCHEMA,
} from './json-schema-helpers.js';

export * from './mongoose-helpers.shared.js';
export * from './geojson-helpers.js';
const preprocessFn = (val: unknown) => (val === null ? undefined : val);
export const zObjectId = (options?: MongooseMeta) => {
  const objectIdSchema = attachJsonSchema(
    z.custom<mongoose.Types.ObjectId>((val) => {
      const mongooseInstance = getMongoose();
      return mongooseInstance && val instanceof mongooseInstance.Types.ObjectId;
    }),
    OBJECT_ID_JSON_SCHEMA,
  );

  const unionSchema = attachJsonSchema(
    z.union([objectIdSchema, z.string().regex(/^[\dA-Fa-f]{24}$/, 'Invalid ObjectId')]),
    OBJECT_ID_JSON_SCHEMA,
  );

  const baseUnion = z.preprocess(preprocessFn, unionSchema);

  // Define the input type validation (Accepts ObjectId OR String)
  const inputSchema = z.codec(baseUnion, objectIdSchema, {
    decode: (val: any) => {
      const mongooseInstance = getMongoose();
      if (!mongooseInstance) return val;

      // If it's already an instance, return it exactly as-is to preserve reference memory!
      if (val instanceof mongooseInstance.Types.ObjectId) {
        return val;
      }

      // Only construct a new one if it's a string representation
      return new mongooseInstance.Types.ObjectId(val);
    },
    encode: (val: mongoose.Types.ObjectId) => val.toString(),
  });

  // we force the type signature using an explicit cast on the returned Zod schema.
  return withMongoose(inputSchema, {
    type: getMongoose()?.Schema.Types.ObjectId || 'ObjectId',
    ...options,
  });
};

export const zBuffer = (options?: MongooseMeta) =>
  withMongoose(
    z.preprocess<unknown, z.ZodCustom<Buffer, Buffer>, Buffer | Uint8Array | mongoose.mongo.Binary>(
      (val) => {
        const Binary = getMongoose()?.mongo.Binary;
        return Binary && val instanceof Binary
          ? Buffer.from((val as mongoose.mongo.Binary).value())
          : val;
      },
      attachJsonSchema(
        z.custom<Buffer>((val) => val instanceof Uint8Array),
        BUFFER_JSON_SCHEMA,
      ),
    ),
    {type: getMongoose()?.Schema.Types.Buffer || 'Buffer', ...options},
  );

export const zRef = <T extends z.ZodType>(ref: string, schema: T, options?: MongooseMeta) => {
  const objectIdSchema = zObjectId();

  const base = z.codec(z.union([objectIdSchema, schema]), objectIdSchema as any, {
    decode: (val: any) => (typeof val === 'object' && val !== null && '_id' in val ? val._id : val),
    encode: (val: any) => val,
  });

  return withMongoose(base as any, {
    type: getMongoose()?.Schema.Types.ObjectId || 'ObjectId',
    ref,
    refSchema: schema,
    ...options,
  }) as unknown as z.ZodType<(string | mongoose.Types.ObjectId) & Partial<ZRefBrand<T>>, any> &
    ZRefBrand<T>;
};
