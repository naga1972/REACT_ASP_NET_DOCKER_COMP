# Build stage
# Build stage
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY WebApp5/WebApp5.csproj ./WebApp5/
RUN dotnet restore ./WebApp5/WebApp5.csproj

COPY WebApp5/. ./WebApp5/
WORKDIR /src/WebApp5
RUN dotnet publish -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
EXPOSE 8080
COPY --from=build /app .
ENTRYPOINT ["dotnet", "WebApp5.dll"]