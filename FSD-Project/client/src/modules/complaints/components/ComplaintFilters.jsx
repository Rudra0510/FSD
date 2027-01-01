import { SearchBar } from '../../../components/SearchBar';
import { COMPLAINT_CATEGORIES, COMPLAINT_STATUSES } from '../../../utils/constants';

export function ComplaintFilters({ search, onSearchChange, category, onCategoryChange, status, onStatusChange }) {
  return (
    <div className="toolbar">
      <SearchBar
        value={search}
        onChange={onSearchChange}
        placeholder="Search complaints by title, description, or location..."
      />
      <select
        className="form-select filter-select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        aria-label="Filter by category"
      >
        <option value="">All Categories</option>
        {COMPLAINT_CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <select
        className="form-select filter-select"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        aria-label="Filter by status"
      >
        <option value="">All Statuses</option>
        {COMPLAINT_STATUSES.map((st) => (
          <option key={st} value={st}>
            {st}
          </option>
        ))}
      </select>
    </div>
  );
}
