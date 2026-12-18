FROM mcr.microsoft.com/dotnet/sdk:10.0.400-alpine3.23 AS build
WORKDIR /src

COPY . .
RUN dotnet restore src/backend/Axis.Worker/Axis.Worker.csproj
RUN dotnet publish src/backend/Axis.Worker/Axis.Worker.csproj \
    --configuration Release \
    --output /app/publish \
    --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0-alpine3.23 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

USER $APP_UID
ENTRYPOINT ["dotnet", "Axis.Worker.dll"]
