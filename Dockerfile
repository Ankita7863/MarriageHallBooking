
# Stage 1: Build the Spring Boot application
FROM maven:3.9.9-eclipse-temurin-17 AS build

WORKDIR /app

# Copy Maven configuration
COPY pom.xml .

# Copy source code
COPY src ./src

# Build the application
RUN mvn clean package -DskipTests

# Stage 2: Run the application
FROM eclipse-temurin:17-jre

WORKDIR /app

# Create database directory
RUN mkdir -p /app/data

# Copy generated JAR file
COPY --from=build /app/target/marriage-hall-booking-1.0.0.jar app.jar

# Render port
EXPOSE 10000

# Start Spring Boot
ENTRYPOINT ["sh", "-c", "java -jar app.jar"]
