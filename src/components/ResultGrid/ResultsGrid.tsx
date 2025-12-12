import React from 'react';
import './ResultsGrid.scss';
import { type Repository, SearchTypeChoices, type User } from "../../types.ts";
import { isRepository, isUser } from "../../typesGuards.ts";
import UserCard from "../UserCard/UserCard.tsx";
import RepositoryCard from "../RepositoryCard/RepositoryCard.tsx";

interface ResultsGridProps {
  results: Array<User | Repository>;
  searchType: SearchTypeChoices;
}

const ResultsGrid: React.FC<ResultsGridProps> = ({ results, searchType }) => {
  return (
    <div className="results-grid">
      {results.map((result) => (
        <div key={result.id} className="result-card">
          {searchType === SearchTypeChoices.USERS && isUser(result) ? (
            <UserCard user={result} />
          ) : searchType === SearchTypeChoices.REPOSITORIES && isRepository(result) && (
            <>
              <RepositoryCard repo={result} />
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default ResultsGrid;
