// This sample shows the same task in Delivery SDK v16 and v17. Use the code that matches your version.

// ======== @kontent-ai/delivery-sdk v16 ========
import { createDeliveryClient } from '@kontent-ai/delivery-sdk';

const deliveryClient = createDeliveryClient({
  environmentId: '8d20758c-d74c-4f59-ae04-ee928c0816b7'
});

const response = await deliveryClient.items()
    .toPromise();

// ======== @kontent-ai/delivery-sdk v17 ========
import { createDeliveryClient } from '@kontent-ai/delivery-sdk';

const deliveryClient = createDeliveryClient({
  apiMode: 'public',
  environmentId: '8d20758c-d74c-4f59-ae04-ee928c0816b7'
});

const response = await deliveryClient.listContentItems()
    .fetchPage();
