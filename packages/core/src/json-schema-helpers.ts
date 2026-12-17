import type {z} from 'zod/v4';

export const OBJECT_ID_JSON_SCHEMA = {
  type: 'string',
  pattern: String.raw`^[\dA-Fa-f]{24}$`,
};

export const BUFFER_JSON_SCHEMA = {
  type: 'string',
  contentEncoding: 'base64',
  contentMediaType: 'application/octet-stream',
};

/**
 * Attaches a Zod v4 internal `processJSONSchema` hook to a schema so that
 * `schema.toJSONSchema()` (and `z.toJSONSchema(schema)`) can represent custom
 * runtime types like `mongoose.Types.ObjectId` and `Buffer`/`Uint8Array`
 * without throwing "Custom types cannot be represented in JSON Schema".
 */
export const attachJsonSchema = <T extends z.ZodType>(
  schema: T,
  jsonSchema: Record<string, unknown>,
): T => {
  const zodInternal = (schema as any)._zod;
  if (zodInternal) {
    zodInternal.processJSONSchema = (_ctx: unknown, json: Record<string, unknown>) => {
      Object.assign(json, jsonSchema);
    };
  }
  return schema;
};
