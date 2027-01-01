const express = require('express');
const { protect } = require('../../middleware/auth.middleware');
const {
  listPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  addComment,
  deleteComment,
} = require('./post.controller');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(listPosts)
  .post(createPost);

router.route('/:id')
  .get(getPost)
  .patch(updatePost)
  .delete(deletePost);

router.patch('/:id/like', toggleLike);
router.post('/:id/comments', addComment);
router.delete('/:id/comments/:commentId', deleteComment);

module.exports = router;
