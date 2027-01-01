import { Icons } from './Icons';

export function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="search-box">
      <span className="search-box-icon">
        <Icons.lostFound />
      </span>
      <input
        type="search"
        className="form-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </div>
  );
}
