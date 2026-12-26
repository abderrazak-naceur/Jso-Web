using JSO.Api.Controllers;
using JSO.Domain;
using JSO.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace JSO.Api.Tests;

public sealed class HoodieReservationsControllerTests
{
    [Fact]
    public void Public_create_action_explicitly_allows_anonymous_requests()
    {
        var action = typeof(HoodieReservationsController).GetMethod(nameof(HoodieReservationsController.Create));

        Assert.NotNull(action);
        Assert.NotNull(Attribute.GetCustomAttribute(action!, typeof(AllowAnonymousAttribute)));
    }

    [Fact]
    public async Task Anonymous_create_persists_a_pre_reservation_without_creating_a_customer_account()
    {
        var options = new DbContextOptionsBuilder<JsoDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        await using var db = new JsoDbContext(options);
        var product = new Product
        {
            Name = "JSO 1973 Classique – Hoodie officiel",
            Slug = "jso-1973-classique",
            Price = 75,
            Currency = "TND",
            IsActive = true,
            Stock = 0
        };
        db.Products.Add(product);
        await db.SaveChangesAsync();

        // Create() does not use AuditService; the admin status actions do.
        var controller = new HoodieReservationsController(db, null!);
        var request = new CreateHoodieReservationRequest(
            product.Id,
            "Test Supporter",
            "+216 20 123 456",
            "T4",
            2,
            "Oudhref",
            "ClubPickup");

        var response = await controller.Create(request, CancellationToken.None);

        Assert.IsType<CreatedResult>(response);
        var saved = await db.HoodieReservations.SingleAsync();
        Assert.Equal(product.Id, saved.ProductId);
        Assert.Equal("Test Supporter", saved.CustomerName);
        Assert.Equal("+216 20 123 456", saved.CustomerPhone);
        Assert.Equal("T4", saved.Size);
        Assert.Equal(2, saved.Quantity);
        Assert.Equal("Oudhref", saved.City);
        Assert.Equal("ClubPickup", saved.FulfillmentPreference);
        Assert.Equal("Pending", saved.Status);
        Assert.StartsWith("JSO-", saved.ConfirmationCode);
    }
}
