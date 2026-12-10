// Tip: Find more about JS/TS SDKs at https://kontent.ai/learn/javascript
import { createManagementClient } from '@kontent-ai/management-sdk';

const client = createManagementClient({
  subscriptionId: 'KONTENT_AI_SUBSCRIPTION_ID',
  apiKey: 'KONTENT_AI_SUBSCRIPTION_API_KEY'
});

const response = await client.updateSubscriptionProject()
  .byProjectId('a7d24131-b0c5-4dda-ad78-c0b409951493')
  .withData(
    {
      name: 'Renamed project'
    }
  )
  .toPromise();