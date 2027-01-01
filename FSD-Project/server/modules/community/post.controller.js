const { Post, POST_CATEGORIES } = require('./post.model');
const ApiError = require('../../utils/ApiError');
const asyncHandler = require('../../utils/asyncHandler');
const { isValidObjectId, escapeRegex } = require('../../utils/validators');

function normalizeTags(rawTags) {
  if (!rawTags) return [];
  const arr = Array.isArray(rawTags)
    ? rawTags
    : typeof rawTags === 'string'
      ? rawTags.split(',')
      : [];
  return [...new Set(arr.map((t) => String(t).trim().toLowerCase().slice(0, 24)).filter(Boolean))].slice(0, 5);
}

const populatePost = (query) =>
  query
    .populate('author', 'name role department year')
    .populate('comments.author', 'name role department');

// GET /api/community
const listPosts = asyncHandler(async (req, res) => {
  const { search, category, mine } = req.query;
  const filter = {};

  if (category && POST_CATEGORIES.includes(category)) {
    filter.category = category;
  }
  if (mine === 'true') {
    filter.author = req.user._id;
  }
  if (search && typeof search === 'string' && search.trim()) {
    const safe = escapeRegex(search.trim());
    filter.$or = [
      { title: { $regex: safe, $options: 'i' } },
      { content: { $regex: safe, $options: 'i' } },
      { tags: { $regex: safe, $options: 'i' } },
    ];
  }

  const posts = await populatePost(Post.find(filter).sort({ createdAt: -1 }));

  res.json({
    success: true,
    count: posts.length,
    posts,
  });
});

// GET /api/community/:id
const getPost = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const post = await populatePost(Post.findById(req.params.id));
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  res.json({ success: true, post });
});

// POST /api/community
const createPost = asyncHandler(async (req, res) => {
  const { title, content, category, tags } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    throw new ApiError(400, 'Title must be at least 3 characters.');
  }
  if (!content || typeof content !== 'string' || content.trim().length < 5) {
    throw new ApiError(400, 'Content must be at least 5 characters.');
  }

  const safeCategory = POST_CATEGORIES.includes(category) ? category : 'Question';

  const post = await Post.create({
    title: title.trim(),
    content: content.trim(),
    category: safeCategory,
    tags: normalizeTags(tags),
    author: req.user._id,
  });

  const populated = await populatePost(Post.findById(post._id));

  res.status(201).json({
    success: true,
    message: 'Post published successfully.',
    post: populated,
  });
});

// PATCH /api/community/:id (Owner only)
const updatePost = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const post = await Post.findById(req.params.id);
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }
  if (String(post.author) !== String(req.user._id)) {
    throw new ApiError(403, 'You can only edit your own posts.');
  }

  const { title, content, category, tags } = req.body;
  if (typeof title === 'string') {
    if (title.trim().length < 3) {
      throw new ApiError(400, 'Title must be at least 3 characters.');
    }
    post.title = title.trim();
  }
  if (typeof content === 'string') {
    if (content.trim().length < 5) {
      throw new ApiError(400, 'Content must be at least 5 characters.');
    }
    post.content = content.trim();
  }
  if (category && POST_CATEGORIES.includes(category)) {
    post.category = category;
  }
  if (tags !== undefined) {
    post.tags = normalizeTags(tags);
  }

  await post.save();
  const populated = await populatePost(Post.findById(post._id));

  res.json({
    success: true,
    message: 'Post updated successfully.',
    post: populated,
  });
});

// DELETE /api/community/:id (Owner or Admin)
const deletePost = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const post = await Post.findById(req.params.id);
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  const isOwner = String(post.author) === String(req.user._id);
  if (!isOwner && req.user.role !== 'admin') {
    throw new ApiError(403, 'You do not have permission to delete this post.');
  }

  await post.deleteOne();

  res.json({
    success: true,
    message: 'Post deleted successfully.',
  });
});

// PATCH /api/community/:id/like
const toggleLike = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const post = await Post.findById(req.params.id);
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  const userId = String(req.user._id);
  const index = post.likes.findIndex((id) => String(id) === userId);
  const liked = index === -1;

  if (liked) {
    post.likes.push(req.user._id);
  } else {
    post.likes.splice(index, 1);
  }

  await post.save();

  res.json({
    success: true,
    liked,
    likesCount: post.likes.length,
    likes: post.likes,
  });
});

// POST /api/community/:id/comments
const addComment = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid post ID.');
  }

  const { text } = req.body;
  if (!text || typeof text !== 'string' || !text.trim()) {
    throw new ApiError(400, 'Comment text is required.');
  }

  const post = await Post.findById(req.params.id);
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  post.comments.push({
    author: req.user._id,
    text: text.trim().slice(0, 1000),
  });
  await post.save();

  const populated = await populatePost(Post.findById(post._id));

  res.status(201).json({
    success: true,
    message: 'Comment added.',
    post: populated,
  });
});

// DELETE /api/community/:id/comments/:commentId
const deleteComment = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id) || !isValidObjectId(req.params.commentId)) {
    throw new ApiError(400, 'Invalid post or comment ID.');
  }

  const post = await Post.findById(req.params.id);
  if (!post) {
    throw new ApiError(404, 'Post not found.');
  }

  const comment = post.comments.id(req.params.commentId);
  if (!comment) {
    throw new ApiError(404, 'Comment not found.');
  }

  const isCommentOwner = String(comment.author) === String(req.user._id);
  const isPostOwner = String(post.author) === String(req.user._id);
  const isAdmin = req.user.role === 'admin';

  if (!isCommentOwner && !isPostOwner && !isAdmin) {
    throw new ApiError(403, 'You do not have permission to delete this comment.');
  }

  comment.deleteOne();
  await post.save();

  const populated = await populatePost(Post.findById(post._id));

  res.json({
    success: true,
    message: 'Comment deleted.',
    post: populated,
  });
});

module.exports = {
  listPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  toggleLike,
  addComment,
  deleteComment,
};
