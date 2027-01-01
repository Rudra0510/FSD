import { Card } from '../../../components/Card';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';
import { Icons } from '../../../components/Icons';
import { formatDate } from '../../../utils/formatters';

export function ItemCard({
  item,
  currentUser,
  isAdmin,
  onContact,
  onToggleStatus,
  onDelete,
}) {
  const isOwner = String(item.postedBy?._id) === String(currentUser?.id);
  const isRecovered = item.status === 'recovered';

  return (
    <Card hover className="item-card animate-fade-up">
      <div className="item-image-wrap">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.itemName} className="item-image" />
        ) : (
          <span className="item-image-placeholder">
            <Icons.image size={28} />
            <span>No photo provided</span>
          </span>
        )}
        <div className="item-overlay-badges">
          <Badge variant={item.type === 'lost' ? 'progress' : 'sunset'} dot>
            {item.type === 'lost' ? 'Lost' : 'Found'}
          </Badge>
          {isRecovered && (
            <Badge variant="success" dot>
              Recovered
            </Badge>
          )}
        </div>
      </div>

      <div className="item-body">
        <h3 className="item-title">{item.itemName}</h3>
        <p className="item-desc">{item.description}</p>

        <div className="item-meta">
          <span className="meta-inline">
            <Icons.mapPin /> {item.location}
          </span>
          <span className="meta-inline">
            <Icons.calendar /> {formatDate(item.dateOccurred || item.createdAt)}
          </span>
          <span className="meta-inline">
            <Icons.profile size={14} /> {item.postedBy?.name || 'Student'}
          </span>
        </div>

        <div className="item-actions">
          {!isOwner && !isRecovered && (
            <Button size="sm" variant="primary" onClick={() => onContact(item)}>
              <Icons.mail /> Contact Poster
            </Button>
          )}
          {(isOwner || isAdmin) && (
            <Button
              size="sm"
              variant={isRecovered ? 'secondary' : 'success'}
              onClick={() => onToggleStatus(item)}
            >
              <Icons.check /> {isRecovered ? 'Reopen' : 'Mark Recovered'}
            </Button>
          )}
          {(isOwner || isAdmin) && (
            <Button size="sm" variant="danger" onClick={() => onDelete(item)} aria-label="Delete item">
              <Icons.trash />
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
