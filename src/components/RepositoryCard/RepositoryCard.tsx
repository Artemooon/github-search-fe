import React from 'react';
import './RepositoryCard.scss';
import type { Repository } from "../../types.ts";

export interface Owner {
  login: string;
  avatar_url: string;
  type?: string;
}

interface RepositoryCardProps {
  repo: Repository;
}

const RepositoryCard: React.FC<RepositoryCardProps> = ({ repo }) => {
  return (

  <div className="repo-card">
    <div className="repo-card__header">
      <img
        src={repo.owner.avatar_url}
        alt={repo.owner.login}
        className="repo-card__avatar"
      />
      <div className="repo-card__owner">
        <p className="repo-card__owner-name">{repo.owner.login}</p>
        <p className="repo-card__owner-type">{repo.owner.type || 'User'}</p>
      </div>
    </div>

    <div className="repo-card__body">
      <div className="repo-card__title-row">
        <h3 className="repo-card__title">{repo.name}</h3>
      </div>
      {repo.description && (
        <p className="repo-card__description">{repo.description}</p>
      )}
    </div>

    <div className="repo-card__stats">
      <div className="repo-card__stats-row">
        <div className="repo-card__stat">
          <img width="20px" height="20px" src="/images/star-icon.svg" alt="github-icon"/>
          <span>{(repo.stargazers_count || 0).toLocaleString()}</span>
        </div>
        <div className="repo-card__stat">
          <img width="20px" height="20px" src="/images/git-fork.svg" alt="github-icon"/>
          <span>{(repo.forks_count || 0).toLocaleString()}</span>
        </div>
      </div>
    </div>

    <div className="repo-card__footer">
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
      >
        View Repository
      </a>
    </div>
  </div>
  )
};

export default RepositoryCard;
