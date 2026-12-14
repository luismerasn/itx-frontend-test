import './SearchBar.css';

export const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-bar-wrapper">
      <input
        type="search"
        className="search-input"
        placeholder="Buscar por marca o modelo..."
        aria-label="Buscar por marca o modelo"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};