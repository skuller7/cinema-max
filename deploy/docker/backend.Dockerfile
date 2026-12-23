# Build context: repo root
#   docker build -f deploy/docker/backend.Dockerfile -t cinema-max-backend:<tag> .
#
# The image has no application.properties: configure it with env variables
# (SPRING_DATASOURCE_URL/USERNAME/PASSWORD, APP_ADMIN_USERNAME/PASSWORD,
#  SPRING_JPA_HIBERNATE_DDL_AUTO=validate).

# Stage 1: build the jar with Maven
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY backend/programski-jezici/pom.xml .
RUN mvn -q dependency:go-offline
COPY backend/programski-jezici/src ./src
# contextLoads test needs a database, so tests are skipped in the image build
RUN mvn -q -DskipTests package

# Stage 2: run on a JRE as an unprivileged user
FROM eclipse-temurin:21-jre
RUN useradd -r -u 10001 cinemamax
WORKDIR /opt/cinema-max
COPY --from=build /src/target/programski-jezici-*.jar app.jar
USER 10001
EXPOSE 8080
# Heap is sized from the container memory limit, not the host's RAM
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
