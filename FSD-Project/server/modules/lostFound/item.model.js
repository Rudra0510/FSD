const mongoose = require('mongoose');

const ITEM_TYPES = ['lost', 'found'];
const ITEM_STATUSES = ['open', 'recovered'];

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, 'Please specify if the item is lost or found'],
      enum: ITEM_TYPES,
    },
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      minlength: [2, 'Item name must be at least 2 characters'],
      maxlength: [100, 'Item name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [5, 'Description must be at least 5 characters'],
      maxlength: [1500, 'Description cannot exceed 1500 characters'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      minlength: [2, 'Location must be at least 2 characters'],
      maxlength: [150, 'Location cannot exceed 150 characters'],
    },
    imageFileName: {
      type: String,
      default: '',
    },
    contactNote: {
      type: String,
      trim: true,
      maxlength: [250, 'Contact details cannot exceed 250 characters'],
      default: '',
    },
    status: {
      type: String,
      enum: ITEM_STATUSES,
      default: 'open',
    },
    dateOccurred: {
      type: Date,
      default: Date.now,
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true }
);

itemSchema.set('toJSON', {
  virtuals: true,
  transform: (_doc, ret) => {
    ret.imageUrl = ret.imageFileName ? `/uploads/lostFound/${ret.imageFileName}` : '';
    return ret;
  },
});

const LostFoundItem = mongoose.model('LostFoundItem', itemSchema);

module.exports = { LostFoundItem, ITEM_TYPES, ITEM_STATUSES };
