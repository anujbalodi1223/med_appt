# React app
FROM node:22-alpine AS client
WORKDIR /client
COPY src/stayhealthy.client/package.json src/stayhealthy.client/package-lock.json ./
RUN npm ci
COPY src/stayhealthy.client/ ./
RUN npm run build

# API
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY src/StayHealthy.Server/ StayHealthy.Server/
RUN dotnet publish StayHealthy.Server/StayHealthy.Server.csproj -c Release -o /app -p:SkipClientBuild=true

FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /app ./
COPY --from=client /StayHealthy.Server/build ./build
RUN mkdir data && chown app:app data
USER app

ENV ASPNETCORE_HTTP_PORTS=10000
ENV Database__Provider=Sqlite
ENV ConnectionStrings__Default="Data Source=data/stayhealthy.db"
EXPOSE 10000
ENTRYPOINT ["dotnet", "StayHealthy.Server.dll"]
