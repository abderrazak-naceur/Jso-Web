using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using JSO.Infrastructure;

namespace JSO.Infrastructure.Migrations.Postgres;

[DbContext(typeof(JsoDbContext))]
[Migration("20261226090000_AddHoodieReservations")]
public sealed class AddHoodieReservations : Migration
{
    protected override void Up(MigrationBuilder m)
    {
        m.CreateTable("HoodieReservations", table => new
        {
            Id = table.Column<Guid>(type: "uuid", nullable: false),
            ConfirmationCode = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
            ProductId = table.Column<Guid>(type: "uuid", nullable: false),
            ProductName = table.Column<string>(type: "character varying(160)", maxLength: 160, nullable: false),
            Size = table.Column<string>(type: "character varying(8)", maxLength: 8, nullable: false),
            Quantity = table.Column<int>(type: "integer", nullable: false),
            UnitPrice = table.Column<decimal>(type: "numeric(14,2)", precision: 14, scale: 2, nullable: false),
            Currency = table.Column<string>(type: "character varying(8)", maxLength: 8, nullable: false),
            CustomerName = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: false),
            CustomerPhone = table.Column<string>(type: "character varying(32)", maxLength: 32, nullable: false),
            City = table.Column<string>(type: "character varying(80)", maxLength: 80, nullable: true),
            FulfillmentPreference = table.Column<string>(type: "character varying(32)", maxLength: 32, nullable: true),
            Status = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false, defaultValue: "Pending"),
            CreatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: false),
            UpdatedAt = table.Column<DateTimeOffset>(type: "timestamp with time zone", nullable: true)
        }, constraints: table => table.PrimaryKey("PK_HoodieReservations", x => x.Id));
        m.CreateIndex("IX_HoodieReservations_ConfirmationCode", "HoodieReservations", "ConfirmationCode", unique: true);
        m.CreateIndex("IX_HoodieReservations_Status_CreatedAt", "HoodieReservations", new[] { "Status", "CreatedAt" });
        m.CreateIndex("IX_HoodieReservations_ProductId", "HoodieReservations", "ProductId");
    }
    protected override void Down(MigrationBuilder m) => m.DropTable("HoodieReservations");
}