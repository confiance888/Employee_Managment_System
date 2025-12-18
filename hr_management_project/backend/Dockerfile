##
# Multi‑stage Dockerfile to build and run the Spring Boot backend.
# The first stage uses a Maven image to compile the application.
# The second stage uses a lightweight JDK to run the compiled JAR.
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
# Package the application without running tests to speed up build
RUN mvn -q -DskipTests package

FROM eclipse-temurin:17
WORKDIR /app
COPY --from=build /app/target/hr-management-1.0.0.jar app.jar
EXPOSE 8080
CMD ["java", "-jar", "/app/app.jar"]