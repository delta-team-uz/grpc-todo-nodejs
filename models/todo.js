const mongoose = require("mongoose");
const Types = mongoose.Schema.Types;
const uuid = require("uuid")

const todoSchema = new mongoose.Schema({
    _id: { type: Types.String, default: uuid.v4 },
    text: { type: Types.String, required: true },
    completed: { type: Types.Boolean, default: false },
}, { timestamps: true });

todoSchema.index({ id: 1 }, { unique: true });



module.exports = mongoose.model("Todo", todoSchema);