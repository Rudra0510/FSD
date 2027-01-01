import { useCallback, useEffect, useState } from 'react';
import { PageHeader } from '../../../components/PageHeader';
import { Button } from '../../../components/Button';
import { SearchBar } from '../../../components/SearchBar';
import { Modal } from '../../../components/Modal';
import { ConfirmModal } from '../../../components/ConfirmModal';
import { CardSkeleton } from '../../../components/Skeleton';
import { Alert } from '../../../components/Alert';
import { EmptyState } from '../../../components/EmptyState';
import { Icons } from '../../../components/Icons';
import { useAuth } from '../../../hooks/useAuth';
import { useToast } from '../../../hooks/useToast';
import { useDebounce } from '../../../hooks/useDebounce';
import { POST_CATEGORIES } from '../../../utils/constants';
import { communityService } from '../services/communityService';
import { PostCard } from '../components/PostCard';
import { PostForm } from '../components/PostForm';

export function CommunityPage() {
  const { user, isAdmin } = useAuth();
  const { showToast } = useToast();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [scope, setScope] = useState('all');
  const debouncedSearch = useDebounce(search, 300);

  const [formOpen, setFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await communityService.list({
        search: debouncedSearch,
        category,
        mine: scope === 'mine' ? 'true' : '',
      });
      setPosts(data.posts);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, category, scope]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleSave = async (payload) => {
    setSubmitting(true);
    try {
      if (editingPost) {
        const res = await communityService.update(editingPost._id, payload);
        setPosts((prev) => prev.map((p) => (p._id === editingPost._id ? res.post : p)));
        showToast('Post updated.', 'success');
      } else {
        const res = await communityService.create(payload);
        setPosts((prev) => [res.post, ...prev]);
        showToast('Post published.', 'success');
      }
      setFormOpen(false);
      setEditingPost(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLike = async (postId) => {
    try {
      const res = await communityService.toggleLike(postId);
      setPosts((prev) =>
        prev.map((p) => (p._id === postId ? { ...p, likes: res.likes } : p))
      );
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleAddComment = async (postId, text) => {
    try {
      const res = await communityService.addComment(postId, text);
      setPosts((prev) => prev.map((p) => (p._id === postId ? res.post : p)));
      showToast('Comment added.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteComment = async (postId, commentId) => {
    try {
      const res = await communityService.deleteComment(postId, commentId);
      setPosts((prev) => prev.map((p) => (p._id === postId ? res.post : p)));
      showToast('Comment deleted.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeletePost = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await communityService.remove(deleteTarget._id);
      setPosts((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      setDeleteTarget(null);
      showToast('Post removed.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Discussions"
        title={
          <>
            Student <span className="text-gradient">Community</span>
          </>
        }
        subtitle="Ask questions, share study tips, and support your classmates."
        action={
          <Button
            onClick={() => {
              setEditingPost(null);
              setFormOpen(true);
            }}
          >
            <Icons.plus /> New Post
          </Button>
        }
      />

      <div className="toolbar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search posts by title, content, or tag..."
        />
        <select
          className="form-select filter-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
        >
          <option value="">All Categories</option>
          {POST_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <div className="tabs">
          <button
            type="button"
            className={`tab-btn ${scope === 'all' ? 'active' : ''}`}
            onClick={() => setScope('all')}
          >
            All Posts
          </button>
          <button
            type="button"
            className={`tab-btn ${scope === 'mine' ? 'active' : ''}`}
            onClick={() => setScope('mine')}
          >
            My Posts
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4">
          <Alert variant="error" message={error} />
        </div>
      )}

      {loading ? (
        <CardSkeleton count={3} layout="list" />
      ) : posts.length === 0 ? (
        <EmptyState
          icon="community"
          title="No posts found"
          description={
            search || category || scope === 'mine'
              ? 'No posts match the current filter.'
              : 'Be the first to start a discussion in the campus community!'
          }
          action={
            <Button
              onClick={() => {
                setEditingPost(null);
                setFormOpen(true);
              }}
            >
              <Icons.plus /> Create Post
            </Button>
          }
        />
      ) : (
        <div className="feed-list">
          {posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              currentUser={user}
              isAdmin={isAdmin}
              onToggleLike={handleLike}
              onEdit={(p) => {
                setEditingPost(p);
                setFormOpen(true);
              }}
              onDelete={setDeleteTarget}
              onAddComment={handleAddComment}
              onDeleteComment={handleDeleteComment}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={formOpen}
        title={editingPost ? 'Edit Post' : 'Create Community Post'}
        onClose={() => {
          setFormOpen(false);
          setEditingPost(null);
        }}
      >
        <PostForm
          initialData={editingPost}
          onSubmit={handleSave}
          onCancel={() => {
            setFormOpen(false);
            setEditingPost(null);
          }}
          submitting={submitting}
        />
      </Modal>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Post"
        message={`Are you sure you want to delete "${deleteTarget?.title || ''}"?`}
        confirmLabel={
          isAdmin && String(deleteTarget?.author?._id) !== String(user?.id)
            ? 'Remove Post'
            : 'Delete'
        }
        loading={deleting}
        onConfirm={handleDeletePost}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
