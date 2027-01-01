const { LostFoundItem, ITEM_TYPES, ITEM_STATUSES } = require('./item.model');
const { lostFoundDir } = require('../../middleware/upload.middleware');
const ApiError = require('../../utils/ApiError');
const asyncHandler = require('../../utils/asyncHandler');
const { isValidObjectId, escapeRegex } = require('../../utils/validators');
const { safeUnlink } = require('../../utils/fileHelper');

// GET /api/lost-found
const listItems = asyncHandler(async (req, res) => {
  const { type, status, search, mine } = req.query;
  const filter = {};

  if (type && ITEM_TYPES.includes(type)) {
    filter.type = type;
  }
  if (status && ITEM_STATUSES.includes(status)) {
    filter.status = status;
  }
  if (mine === 'true') {
    filter.postedBy = req.user._id;
  }
  if (search && typeof search === 'string' && search.trim()) {
    const safe = escapeRegex(search.trim());
    filter.$or = [
      { itemName: { $regex: safe, $options: 'i' } },
      { description: { $regex: safe, $options: 'i' } },
      { location: { $regex: safe, $options: 'i' } },
    ];
  }

  const items = await LostFoundItem.find(filter)
    .populate('postedBy', 'name department year')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: items.length,
    items,
  });
});

// GET /api/lost-found/:id
const getItem = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid item ID.');
  }

  const item = await LostFoundItem.findById(req.params.id).populate(
    'postedBy',
    'name department year'
  );
  if (!item) {
    throw new ApiError(404, 'Item not found.');
  }

  res.json({ success: true, item });
});

// GET /api/lost-found/:id/contact
const getItemContact = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid item ID.');
  }

  const item = await LostFoundItem.findById(req.params.id).populate(
    'postedBy',
    'name email phone department year'
  );
  if (!item) {
    throw new ApiError(404, 'Item not found.');
  }

  res.json({
    success: true,
    contact: {
      name: item.postedBy.name,
      email: item.postedBy.email,
      phone: item.postedBy.phone || '',
      department: item.postedBy.department || '',
      year: item.postedBy.year || '',
      note: item.contactNote || '',
    },
  });
});

// POST /api/lost-found
const createItem = asyncHandler(async (req, res) => {
  const { type, itemName, description, location, contactNote, dateOccurred } = req.body;

  if (!ITEM_TYPES.includes(type)) {
    if (req.file) safeUnlink(lostFoundDir, req.file.filename);
    throw new ApiError(400, 'Type must be either "lost" or "found".');
  }
  if (!itemName || typeof itemName !== 'string' || itemName.trim().length < 2) {
    if (req.file) safeUnlink(lostFoundDir, req.file.filename);
    throw new ApiError(400, 'Item name must be at least 2 characters.');
  }
  if (!description || typeof description !== 'string' || description.trim().length < 5) {
    if (req.file) safeUnlink(lostFoundDir, req.file.filename);
    throw new ApiError(400, 'Description must be at least 5 characters.');
  }
  if (!location || typeof location !== 'string' || location.trim().length < 2) {
    if (req.file) safeUnlink(lostFoundDir, req.file.filename);
    throw new ApiError(400, 'Location is required.');
  }

  let parsedDate = Date.now();
  if (dateOccurred) {
    const candidate = new Date(dateOccurred);
    if (!Number.isNaN(candidate.getTime())) {
      parsedDate = candidate;
    }
  }

  const item = await LostFoundItem.create({
    type,
    itemName: itemName.trim(),
    description: description.trim(),
    location: location.trim(),
    imageFileName: req.file ? req.file.filename : '',
    contactNote: typeof contactNote === 'string' ? contactNote.trim().slice(0, 250) : '',
    dateOccurred: parsedDate,
    postedBy: req.user._id,
  });

  await item.populate('postedBy', 'name department year');

  res.status(201).json({
    success: true,
    message: `${type === 'lost' ? 'Lost' : 'Found'} item posted successfully.`,
    item,
  });
});

// PATCH /api/lost-found/:id/status (Owner or Admin)
const updateItemStatus = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid item ID.');
  }

  const item = await LostFoundItem.findById(req.params.id);
  if (!item) {
    throw new ApiError(404, 'Item not found.');
  }

  const isOwner = String(item.postedBy) === String(req.user._id);
  if (!isOwner && req.user.role !== 'admin') {
    throw new ApiError(403, 'Only the item owner or an admin can update its status.');
  }

  const nextStatus = req.body.status === 'open' ? 'open' : 'recovered';
  item.status = nextStatus;
  await item.save();
  await item.populate('postedBy', 'name department year');

  res.json({
    success: true,
    message: nextStatus === 'recovered' ? 'Item marked as recovered.' : 'Item reopened.',
    item,
  });
});

// DELETE /api/lost-found/:id (Owner or Admin)
const deleteItem = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid item ID.');
  }

  const item = await LostFoundItem.findById(req.params.id);
  if (!item) {
    throw new ApiError(404, 'Item not found.');
  }

  const isOwner = String(item.postedBy) === String(req.user._id);
  if (!isOwner && req.user.role !== 'admin') {
    throw new ApiError(403, 'You do not have permission to delete this item.');
  }

  if (item.imageFileName) {
    safeUnlink(lostFoundDir, item.imageFileName);
  }
  await item.deleteOne();

  res.json({
    success: true,
    message: 'Item removed successfully.',
  });
});

module.exports = {
  listItems,
  getItem,
  getItemContact,
  createItem,
  updateItemStatus,
  deleteItem,
};
