/**
 * Result of service collision detection.
 */
export type CollisionResult = Readonly<{
  hasCollision: boolean;
  conflictingIds: readonly string[];
}>;