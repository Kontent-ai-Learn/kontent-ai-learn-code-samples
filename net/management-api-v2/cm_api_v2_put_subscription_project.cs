// Tip: Find more about .NET SDKs at https://kontent.ai/learn/net
using Kontent.Ai.Management;
using Kontent.Ai.Management.Configuration;
using Kontent.Ai.Management.Models.Subscription;

// Or register it through DI with services.AddManagementClient()
using var client = new ManagementClient(new ManagementOptions
{
    ApiKey = "KONTENT_AI_SUBSCRIPTION_API_KEY",
    SubscriptionId = "KONTENT_AI_SUBSCRIPTION_ID"
});

var projectId = Guid.Parse("a7d24131-b0c5-4dda-ad78-c0b409951493");

var response = (await client.UpdateSubscriptionProjectAsync(projectId, new SubscriptionProjectUpdateModel
{
    Name = "Renamed project"
})).EnsureSuccess();
