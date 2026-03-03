using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
// Add services to the container
builder.Services.AddControllers();


        //For production -DOCKER
        builder.Services.AddDbContext<MyDbContext>(options =>
        options.UseSqlite("Data Source=/app/mydatabase.db"));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();



// Add services
builder.Services.AddControllers();

// Register DbContext for SQLSERVER
/*builder.Services.AddDbContext<MyDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));*/






//STEP-1 This fixes CORS issue on the ReactJS web app Front end that runs at http://localhost:3000
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});



var app = builder.Build();

// Register DbContext for SQLITE
if (app.Environment.IsDevelopment())
{
    //For development
    builder.Services.AddDbContext<MyDbContext>(options =>
        options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection")));

}
else
{
/*
    //For production -DOCKER
    builder.Services.AddDbContext<MyDbContext>(options =>
    options.UseSqlite("Data Source=/app/mydatabase.db"));*/
}


// Enable Swagger for testing API endpoints
/*if (app.Environment.IsDevelopment())
{*/
app.UseSwagger();
    app.UseSwaggerUI();
/*}*/


//app.UseHttpsRedirection(); 



//STEP-2 This fixes CORS issue on the ReactJS web app Front end that runs at http://localhost:3000
app.UseCors("AllowReactApp");

app.UseAuthorization();

app.MapControllers();

// Register DbContext for SQLITE
if (!app.Environment.IsDevelopment())
{
    //for production USE -like Docker
    using (var scope = app.Services.CreateScope())
    {
        var db = scope.ServiceProvider.GetRequiredService<MyDbContext>();
        db.Database.EnsureCreated();
    }
}


app.Run();