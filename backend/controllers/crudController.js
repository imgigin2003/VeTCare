const mongoose = require("mongoose");

/**
 * Translates a base44-style query string into a Mongoose query.
 *
 * Frontend conventions handled here:
 *   - ?sort=-created_date  ->  sort by createdAt descending
 *   - ?featured=true       ->  boolean coercion
 *   - ?id=<objectId>       ->  lookup by _id
 *   - any other ?field=val ->  exact match
 */
function buildQuery(rawQuery) {
  const { sort, _sort, _order, ...filters } = rawQuery;
  const where = {};

  for (const [key, value] of Object.entries(filters)) {
    if (key === "id") {
      // Invalid ids simply match nothing rather than throwing.
      where._id = mongoose.isValidObjectId(value)
        ? value
        : new mongoose.Types.ObjectId();
    } else if (value === "true" || value === "false") {
      where[key] = value === "true";
    } else {
      where[key] = value;
    }
  }

  // Map the virtual `created_date` field back to the real `createdAt`.
  let sortSpec = "-createdAt";
  if (sort) {
    sortSpec = sort.replace(/created_date/g, "createdAt");
  } else if (_sort) {
    const field = _sort.replace(/created_date/g, "createdAt");
    sortSpec = (_order === "desc" ? "-" : "") + field;
  }

  return { where, sortSpec };
}

/**
 * Builds a set of REST handlers for a given Mongoose model.
 */
function createCrudController(Model) {
  return {
    // GET /api/<resource>  (list + filter + sort)
    async list(req, res, next) {
      try {
        const { where, sortSpec } = buildQuery(req.query);
        const docs = await Model.find(where).sort(sortSpec);
        res.json(docs);
      } catch (err) {
        next(err);
      }
    },

    // GET /api/<resource>/:id
    async getOne(req, res, next) {
      try {
        if (!mongoose.isValidObjectId(req.params.id)) {
          return res.status(404).json({ error: "Not found" });
        }
        const doc = await Model.findById(req.params.id);
        if (!doc) return res.status(404).json({ error: "Not found" });
        res.json(doc);
      } catch (err) {
        next(err);
      }
    },

    // POST /api/<resource>
    async create(req, res, next) {
      try {
        const doc = await Model.create(req.body);
        res.status(201).json(doc);
      } catch (err) {
        if (err.name === "ValidationError") {
          return res.status(400).json({ error: err.message });
        }
        next(err);
      }
    },

    // PUT /api/<resource>/:id
    async update(req, res, next) {
      try {
        if (!mongoose.isValidObjectId(req.params.id)) {
          return res.status(404).json({ error: "Not found" });
        }
        const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true,
        });
        if (!doc) return res.status(404).json({ error: "Not found" });
        res.json(doc);
      } catch (err) {
        if (err.name === "ValidationError") {
          return res.status(400).json({ error: err.message });
        }
        next(err);
      }
    },

    // DELETE /api/<resource>/:id
    async remove(req, res, next) {
      try {
        if (!mongoose.isValidObjectId(req.params.id)) {
          return res.status(404).json({ error: "Not found" });
        }
        const doc = await Model.findByIdAndDelete(req.params.id);
        if (!doc) return res.status(404).json({ error: "Not found" });
        res.json({ success: true });
      } catch (err) {
        next(err);
      }
    },
  };
}

module.exports = { createCrudController, buildQuery };
