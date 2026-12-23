import { PealClient } from '@peal-social/sdk';

(async () => {
  const client = new PealClient({ token: 'YOUR_TOKEN' });
  await client.analytics.listAccountMetrics({
    connectionId: 'connectionId',
    cursor: 'cursor',
    limit: 'limit',
    platform: 'platform',
    profileId: 'profileId',
  });
})();
