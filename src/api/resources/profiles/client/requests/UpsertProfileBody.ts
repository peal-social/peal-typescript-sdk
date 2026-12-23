export interface UpsertProfileBody {
  externalId: string;
  displayName: string;
  metadata?: Record<string, string>;
  timeZone?: string;
}
