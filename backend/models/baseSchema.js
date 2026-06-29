/**
 * Shared schema options so every entity exposes a base44-style shape:
 *   { id, ...fields, created_date, updated_date }
 * instead of Mongoose's default { _id, __v, createdAt, updatedAt }.
 */
const baseSchemaOptions = {
  timestamps: true,
  toJSON: {
    virtuals: true,
    versionKey: false,
    transform(_doc, ret) {
      ret.id = ret._id.toString();
      delete ret._id;
      if (ret.createdAt) {
        ret.created_date = ret.createdAt;
        delete ret.createdAt;
      }
      if (ret.updatedAt) {
        ret.updated_date = ret.updatedAt;
        delete ret.updatedAt;
      }
      return ret;
    },
  },
};

module.exports = { baseSchemaOptions };
