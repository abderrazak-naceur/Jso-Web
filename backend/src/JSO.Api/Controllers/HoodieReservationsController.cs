using JSO.Domain;
using JSO.Infrastructure;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using System.Security.Cryptography;

namespace JSO.Api.Controllers;

[ApiController]
[Route("api/shop/hoodie-reservations")]
public sealed class HoodieReservationsController(JsoDbContext db, AuditService audit) : ControllerBase
{
    private static readonly string[] Sizes = ["T1", "T2", "T3", "T4", "T5", "T6"];
    private static readonly Dictionary<string, string[]> Transitions = new()
    {
        ["Pending"] = ["Confirmed", "Cancelled"],
        ["Confirmed"] = ["Fulfilled", "Cancelled"],
        ["Fulfilled"] = [],
        ["Cancelled"] = []
    };

    [AllowAnonymous]
    [HttpPost]
    [EnableRateLimiting("public-write")]
    public async Task<IActionResult> Create(CreateHoodieReservationRequest request, CancellationToken ct)
    {
        var name = request.CustomerName?.Trim();
        var phone = request.CustomerPhone?.Trim();
        var size = request.Size?.Trim().ToUpperInvariant();
        if (string.IsNullOrWhiteSpace(name) || name.Length > 100)
            return BadRequest(new { message = "Veuillez saisir votre nom (100 caractères maximum)." });
        if (string.IsNullOrWhiteSpace(phone) || phone.Length > 32 || phone.Count(char.IsDigit) < 7)
            return BadRequest(new { message = "Veuillez saisir un numéro de téléphone valide." });
        if (size is null || !Sizes.Contains(size))
            return BadRequest(new { message = "Taille invalide. Choisissez T1 à T6." });
        if (request.Quantity is < 1 or > 20 || request.ProductId == Guid.Empty)
            return BadRequest(new { message = "Produit ou quantité invalide." });

        var product = await db.Products.AsNoTracking().SingleOrDefaultAsync(x => x.Id == request.ProductId && x.IsActive, ct);
        if (product is null) return NotFound(new { message = "Produit indisponible." });

        var reservation = new HoodieReservation
        {
            ConfirmationCode = "JSO-" + Convert.ToHexString(RandomNumberGenerator.GetBytes(5)),
            ProductId = product.Id, ProductName = product.Name, Size = size, Quantity = request.Quantity,
            UnitPrice = product.Price, Currency = product.Currency, CustomerName = name, CustomerPhone = phone,
            City = string.IsNullOrWhiteSpace(request.City) ? null : request.City.Trim()[..Math.Min(request.City.Trim().Length, 80)],
            FulfillmentPreference = request.FulfillmentPreference is "ClubPickup" or "Delivery" ? request.FulfillmentPreference : null
        };
        db.Set<HoodieReservation>().Add(reservation);
        await db.SaveChangesAsync(ct);
        return Created("", new { reservation.ConfirmationCode, reservation.Status, message = "Pré-réservation enregistrée. Aucun paiement en ligne n'est demandé. Le club vous contactera pour confirmer." });
    }

    [Authorize(Roles = "SuperAdmin,ClubAdmin,ShopManager")]
    [HttpGet("/api/admin/shop/reservations")]
    public async Task<IActionResult> AdminList([FromQuery] string? status, CancellationToken ct)
    {
        var query = db.Set<HoodieReservation>().AsNoTracking();
        if (!string.IsNullOrWhiteSpace(status)) query = query.Where(x => x.Status == status);
        return Ok(await query.OrderByDescending(x => x.CreatedAt).Select(x => new
        {
            x.Id, x.ConfirmationCode, x.ProductName, x.Size, x.Quantity, x.UnitPrice, x.Currency,
            x.CustomerName, x.CustomerPhone, x.City, x.FulfillmentPreference, x.Status, x.CreatedAt
        }).ToListAsync(ct));
    }

    [Authorize(Roles = "SuperAdmin,ClubAdmin,ShopManager")]
    [HttpPut("/api/admin/shop/reservations/{id:guid}/status")]
    public async Task<IActionResult> UpdateStatus(Guid id, ReservationStatusRequest request, CancellationToken ct)
    {
        var target = request.Status?.Trim();
        if (target is null || !Transitions.ContainsKey(target)) return BadRequest(new { message = "Statut invalide." });
        var item = await db.Set<HoodieReservation>().SingleOrDefaultAsync(x => x.Id == id, ct);
        if (item is null) return NotFound();
        if (item.Status == target) return Ok(new { item.Id, item.Status });
        if (!Transitions[item.Status].Contains(target)) return BadRequest(new { message = "Transition de statut interdite." });
        item.Status = target; item.UpdatedAt = DateTimeOffset.UtcNow;
        await db.SaveChangesAsync(ct);
        await audit.LogAsync("HOODIE_RESERVATION_STATUS", "HoodieReservation", item.Id.ToString(),
            User.FindFirst("sub")?.Value, User.FindFirst("email")?.Value,
            HttpContext.Connection.RemoteIpAddress?.ToString(), new { item.Status }, ct);
        return Ok(new { item.Id, item.Status });
    }
}
public sealed record CreateHoodieReservationRequest(Guid ProductId, string CustomerName, string CustomerPhone, string Size, int Quantity, string? City, string? FulfillmentPreference);
public sealed record ReservationStatusRequest(string Status);