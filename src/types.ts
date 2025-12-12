import type { Owner } from "./components/RepositoryCard/RepositoryCard.tsx";

export enum SearchTypeChoices {
  USERS = "users",
  REPOSITORIES = "repositories",
}

export interface Repository {
  id: number;
  name: string;
  owner: Owner;
  description?: string;
  stargazers_count?: number;
  forks_count?: number;
  language?: string;
  updated_at?: string;
  html_url: string;
}

export interface SearchResponse {
  source: "cache" | "github";
  data: SearchResponseData;
}

export interface SearchResponseData {
  items: Array<User | Repository>;
}

export interface User {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;

  name?: string;
  bio?: string;
  location?: string;
  company?: string;
  type?: string;

  followers?: number;
  public_repos?: number;

  score?: number;
}