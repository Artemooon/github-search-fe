import React from 'react';
import './UserCard.scss';
import type { User } from "../../types.ts";

interface UserCardProps {
  user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <div className="user-card">
      <div className="user-card__header">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="user-card__avatar"
        />
        <h3 className="user-card__login">{user.login}</h3>

        {user.name && (
          <p className="user-card__name">{user.name}</p>
        )}

        <div className="user-card__id">
          <span className="truncate">GitHub id: {user.id}</span>
        </div>
      </div>

      {user.bio && (
        <p className="user-card__bio">{user.bio}</p>
      )}

      <div className="user-card__info">

        <div className="user-card__stats">
          {user.followers !== undefined && (
            <div className="user-card__stat">
              <img width="40px" height="40px" className="github-icon" src="/images/user-icon.svg" alt="github-icon"/>
              <span>{user.followers || 0} followers</span>
            </div>
          )}
        </div>

        {user.company && (
          <div className="user-card__info-row">
            <span className="truncate">🏢 {user.company}</span>
          </div>
        )}

        {user.score && (
          <div className="user-card__score">
            Score: {user.score}
          </div>
        )}
      </div>

      <div className="user-card__footer">
        <a href={user.html_url} target="_blank" rel="noopener noreferrer">
          View Profile
        </a>
      </div>
    </div>
  );
};

export default UserCard;
