##
# Multi-stage build for React frontend. First stage installs dependencies
# and builds the production bundle. Second stage serves the static files
# with nginx. Note: this requires network access to fetch npm packages.
FROM node:18 AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:stable
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80