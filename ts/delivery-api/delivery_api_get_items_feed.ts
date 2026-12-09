// This sample shows the same task in Delivery SDK v16 and v17. Use the code that matches your version.

// ======== @kontent-ai/delivery-sdk v16 ========
import { createDeliveryClient } from '@kontent-ai/delivery-sdk';

const deliveryClient = createDeliveryClient({
  environmentId: 'KONTENT_AI_ENVIRONMENT_ID'
});

// Gets a feed of all articles in the project
const response = await deliveryClient.itemsFeed()
  .type('article')
  .toAllPromise();

// ======== @kontent-ai/delivery-sdk v17 ========
import { createDeliveryClient } from '@kontent-ai/delivery-sdk';

const deliveryClient = createDeliveryClient({
  apiMode: 'public',
  environmentId: 'KONTENT_AI_ENVIRONMENT_ID'
});

// Gets a feed of all articles in the project
const { responses } = await deliveryClient.itemsFeed({ ofContentTypes: ['article'] })
  .fetchAllPages();
