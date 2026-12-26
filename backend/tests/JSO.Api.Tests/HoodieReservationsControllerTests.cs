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
    public async Task Development_seeder_promotes_the_existing_hoodie_product_and_preserves_its_id_price_and_stock()
    {
        var options = new DbContextOptionsBuilder<JsoDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        await using var db = new JsoDbContext(options);
        var legacy = new Product
        {
            Name = "Hoodie Officiel",
            Slug = "hoodie-officiel",
            Price = 89.90m,
            Currency = "TND",
            Category = "Textile",
            ImageUrl = "/hoodie.svg",
            Stock = 25,
            IsActive = true
        };
        db.Products.Add(legacy);
        await db.SaveChangesAsync();

        await DevelopmentDataSeeder.EnsureOfficialHoodieProductAsync(db);

        var official = await db.Products.SingleAsync();
        Assert.Equal(legacy.Id, official.Id);
        Assert.Equal("JSO 1973 Classique – Hoodie officiel", official.Name);
        Assert.Equal("Collection JSO 1973", official.Category);
        Assert.Equal(89.90m, official.Price);
        Assert.Equal(25, official.Stock);
    }

    [Fact]
    public async Task Production_seeder_creates_official_hoodie_product_when_no_legacy_product_exists()
    {
        var options = new DbContextOptionsBuilder<JsoDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString())
            .Options;

        await using var db = new JsoDbContext(options);
        await DevelopmentDataSeeder.EnsureOfficialHoodieProductAsync(db);

        var official = await db.Products.SingleAsync();
        Assert.Equal("jso-1973-classique", official.Slug);
        Assert.Equal("JSO 1973 Classique – Hoodie officiel", official.Name);
        Assert.Equal(75m, official.Price);
        Assert.True(official.IsActive);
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
