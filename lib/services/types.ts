/**
 * Wynik analizy kolizji przy wyborze usług.
 *
 * @property hasCollision - Informuje, czy wykryto konflikt dla analizowanego wyboru.
 * @property conflictingIds - Lista identyfikatorów usług powodujących konflikt.
 */
export type CollisionResult = Readonly<{
  hasCollision: boolean;
  conflictingIds: readonly string[];
}>;
