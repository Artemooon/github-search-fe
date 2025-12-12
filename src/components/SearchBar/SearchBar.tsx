import React, { type Dispatch, type SetStateAction } from 'react';
import './SearchBar.scss';
import { SearchTypeChoices } from "../../types.ts";

interface SearchBarProps {
  searchTerm: string;
  searchType: SearchTypeChoices;
  onSearchChange: (value: string) => void;
  onSearchTypeChange: Dispatch<SetStateAction<SearchTypeChoices>>;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  searchType,
  onSearchChange,
  onSearchTypeChange,
}) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Start typing to search..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select value={searchType} onChange={(e) => onSearchTypeChange(e.target.value as SearchTypeChoices)}>
        <option value={SearchTypeChoices.USERS}>Users</option>
        <option value={SearchTypeChoices.REPOSITORIES}>Repositories</option>
      </select>
    </div>
  );
};

export default SearchBar;
