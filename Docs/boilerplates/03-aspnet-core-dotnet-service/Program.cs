using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddOpenApi();
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = builder.Configuration["Auth:Authority"] ?? "https://api.haseebautos.com";
        options.Audience = builder.Configuration["Auth:Audience"] ?? "https://api.haseebautos.com";
        options.TokenValidationParameters = new TokenValidationParameters { ValidateIssuer = true, ValidateAudience = true, ValidateLifetime = true };
    });
builder.Services.AddAuthorization();

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();
app.Use(async (ctx, next) =>
{
    if (ctx.User.Identity?.IsAuthenticated == true)
    {
        var biz = ctx.User.FindFirst("business_id")?.Value;
        if (!long.TryParse(biz, out var bid)) { ctx.Response.StatusCode = 401; return; }
        ctx.Items["BusinessId"] = bid;
    }
    await next();
});
app.MapControllers();
app.MapOpenApi("/openapi/v1.json");
app.Run();
