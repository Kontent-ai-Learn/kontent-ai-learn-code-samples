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

var response = (await client.CreateSubscriptionProjectAsync(new SubscriptionProjectCreateModel
{
    Name = "Sample project",
    Datacenter = new SubscriptionDatacenterReference { Id = "eu-01" }
})).EnsureSuccess();
