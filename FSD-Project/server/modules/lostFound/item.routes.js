const express = require('express');
const { protect } = require('../../middleware/auth.middleware');
const { uploadItemImage } = require('../../middleware/upload.middleware');
const {
  listItems,
  getItem,
  getItemContact,
  createItem,
  updateItemStatus,
  deleteItem,
} = require('./item.controller');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(listItems)
  .post(uploadItemImage, createItem);

router.get('/:id', getItem);
router.get('/:id/contact', getItemContact);
router.patch('/:id/status', updateItemStatus);
router.delete('/:id', deleteItem);

module.exports = router;
