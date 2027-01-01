import { useState } from 'react';
import { Button } from '../../../components/Button';
import { Icons } from '../../../components/Icons';
import { formatRelativeTime } from '../../../utils/formatters';

export function CommentSection({ post, currentUser, isAdmin, onAddComment, onDeleteComment }) {
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setSubmitting(true);
    try {
      await onAddComment(post._id, text.trim());
      setText('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="comments-panel">
      {post.comments.length === 0 ? (
        <p className="text-muted text-small mb-2">No comments yet. Start the conversation!</p>
      ) : (
        post.comments.map((comment) => {
          const canDelete =
            isAdmin ||
            String(comment.author?._id) === String(currentUser?.id) ||
            String(post.author?._id) === String(currentUser?.id);

          return (
            <div key={comment._id} className="comment-item">
              <div>
                <div className="comment-meta">
                  <strong>{comment.author?.name || 'Student'}</strong>
                  <span>{formatRelativeTime(comment.createdAt)}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
              {canDelete && (
                <button
                  type="button"
                  className="modal-close"
                  onClick={() => onDeleteComment(post._id, comment._id)}
                  title="Delete comment"
                  aria-label="Delete comment"
                >
                  <Icons.trash />
                </button>
              )}
            </div>
          );
        })
      )}

      <form className="comment-form" onSubmit={handleSubmit}>
        <input
          className="form-input"
          placeholder="Write a helpful reply..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={1000}
        />
        <Button type="submit" size="sm" disabled={submitting || !text.trim()}>
          {submitting ? 'Posting...' : 'Comment'}
        </Button>
      </form>
    </div>
  );
}
