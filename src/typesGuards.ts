import type { Repository, User } from "./types.ts";

export function isUser(item: unknown): item is User {
  return (
    typeof item === "object" &&
    item !== null &&
    "login" in item &&
    "avatar_url" in item
  );
}

export function isRepository(item: unknown): item is Repository {
  return (
    typeof item === "object" &&
    item !== null &&
    "name" in item &&
    "owner" in item &&
    "stargazers_count" in item
  );
}
