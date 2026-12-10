// Tip: Find more about JS/TS SDKs at https://kontent.ai/learn/javascript
import { createManagementClient } from '@kontent-ai/management-sdk';

const client = createManagementClient({
  subscriptionId: 'KONTENT_AI_SUBSCRIPTION_ID',
  apiKey: 'KONTENT_AI_SUBSCRIPTION_API_KEY'
});

const response = await client.addSubscriptionProject()
  .withData(
    {
      name: 'Sample project',
      datacenter: {
        id: 'eu-01'
      }
    }
  )
  .toPromise();