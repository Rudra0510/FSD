import { useState } from 'react';
import { Card } from '../../../components/Card';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';
import { Icons } from '../../../components/Icons';
import { formatRelativeTime, getInitials } from '../../../utils/formatters';
import { CommentSection } from './CommentSection';

export function PostCard({
  post,
  currentUser,
  isAdmin,
  onToggleLike,
  onEdit,
  onDelete,
  onAddComment,
  onDeleteComment,
}) {
  const [showComments, setShowComments] = useState(false);
  const [popping, setPopping] = useState(false);

  const isOwner = String(post.author?._id) === String(currentUser?.id);
  const likedByMe = post.likes.some((id) => String(id) === String(currentUser?.id));

  const handleLikeClick = () => {
    setPopping(true);
    setTimeout(() => setPopping(false), 300);
    onToggleLike(post._id);
  };

  return (
    <Card hover className="animate-fade-up">
      <div className="post-header">
        <div className="post-author">
          <div className="avatar avatar-soft">{getInitials(post.author?.name)}</div>
          <div>
            <div className="post-author-name">
              {post.author?.name || 'Student'}
              {post.author?.role === 'admin' && <Badge variant="sunset">Admin</Badge>}
            </div>
            <div className="post-author-meta">
              {post.author?.department ? `${post.author.department} • ` : ''}
              {formatRelativeTime(post.createdAt)}
            </div>
          </div>
        </div>
        <Badge variant="sunset">{post.category}</Badge>
      </div>

      <h3 className="post-title">{post.title}</h3>
      <p className="post-content">{post.content}</p>

      {post.tags?.length > 0 && (
        <div className="tag-row">
          {post.tags.map((tag) => (
            <span key={tag} className="tag-chip">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="post-actions">
        <div className="action-group">
          <Button
            size="sm"
            variant={likedByMe ? 'soft' : 'ghost'}
            className={popping ? 'like-pop' : ''}
            onClick={handleLikeClick}
          >
            <Icons.heart filled={likedByMe} />
            {post.likes.length} {post.likes.length === 1 ? 'Like' : 'Likes'}
          </Button>
          <Button
            size="sm"
            variant={showComments ? 'soft' : 'ghost'}
            onClick={() => setShowComments((prev) => !prev)}
          >
            <Icons.community size={15} />
            {post.comments.length} {post.comments.length === 1 ? 'Comment' : 'Comments'}
          </Button>
        </div>

        {(isOwner || isAdmin) && (
          <div className="action-group">
            {isOwner && (
              <Button size="sm" variant="secondary" onClick={() => onEdit(post)}>
                <Icons.edit /> Edit
              </Button>
            )}
            <Button size="sm" variant="danger" onClick={() => onDelete(post)}>
              <Icons.trash /> {isAdmin && !isOwner ? 'Remove' : 'Delete'}
            </Button>
          </div>
        )}
      </div>

      {showComments && (
        <CommentSection
          post={post}
          currentUser={currentUser}
          isAdmin={isAdmin}
          onAddComment={onAddComment}
          onDeleteComment={onDeleteComment}
        />
      )}
    </Card>
  );
}
