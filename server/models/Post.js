const { Schema, model, Types } = require('mongoose');

const postSchema = new Schema(
  {
    petName: { type: String, required: true, trim: true },
    petType: { type: String, required: true, trim: true },
    caption: { type: String, trim: true },
    imageUrl: { type: String, trim: true },
    author: { type: Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

module.exports = model('Post', postSchema);
