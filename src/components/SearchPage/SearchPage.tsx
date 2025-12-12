import React from 'react';
import SearchBar from '../SearchBar/SearchBar.tsx';
import ResultsGrid from '../ResultGrid/ResultsGrid.tsx';
import useSearch from '../../hooks/useSearch.ts';
import './SearchPage.scss';

const SkeletonLoader: React.FC = () => (
  <div className="skeleton-grid">
    {Array.from({ length: 6 }).map((_, idx) => (
      <div className="skeleton-card" key={idx}></div>
    ))}
  </div>
);

const SearchPage: React.FC = () => {
  const {
    searchTerm,
    setSearchTerm,
    searchType,
    setSearchType,
    results,
    loading,
    error,
    handleClearCache,
  } = useSearch();

  const safeResultsData = Array.isArray(results?.data?.items) ? results?.data?.items : [];

  const renderContent = () => {
    if (loading) {
      return <SkeletonLoader />;
    }

    if (error) {
      return <p className="status error">{error}</p>;
    }

    if (searchTerm.length < 3) {
      return <p className="status">Search for amazing things.</p>;
    }

    if (safeResultsData.length === 0) {
      return (
        <p className="status">
          {searchType} with name "{searchTerm}" not found.
        </p>
      );
    }

    return <ResultsGrid results={safeResultsData} searchType={searchType} />;
  };

  return (
    <div className="search-page">
      <div className="search-header-bar">
        <div className="header">
          <img width="40px" height="40px" className="github-icon" src="/images/github-icon.svg" alt="github-icon"/>
          <div className="header-text">
            <h1>GitHub Searcher</h1>
            <span className="caption">Search users or repositories</span>
          </div>
        </div>
        <SearchBar
          searchTerm={searchTerm}
          searchType={searchType}
          onSearchChange={setSearchTerm}
          onSearchTypeChange={setSearchType}
        />
      </div>
      {!loading && safeResultsData && results?.source === "cache" &&
        <button className="clear-cache-btn" onClick={handleClearCache}>
            Clear Cache
        </button>}
      {renderContent()}
    </div>
  );
};

export default SearchPage;
