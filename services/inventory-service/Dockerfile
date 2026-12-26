# run: docker build -f services/inventory-service/Dockerfile -t inventory-service .

# Build stage
FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /workspace

# # way1: Copy parent Maven project
COPY pom.xml ./pom.xml

# Copy pom.xml của tất cả các module để Maven không báo lỗi thiếu module
COPY services/inventory-service/pom.xml ./services/inventory-service/pom.xml
COPY services/facility-service/pom.xml ./services/facility-service/pom.xml
COPY services/accounting-service/pom.xml ./services/accounting-service/pom.xml
COPY services/payment-service/pom.xml ./services/payment-service/pom.xml
# Chỉ copy source code của inventory-service
COPY services/inventory-service/src ./services/inventory-service/src

RUN mvn -f pom.xml -pl services/inventory-service -am clean package -DskipTests

# # way2: Copy parent Maven project và install non-recursive
#COPY pom.xml ./pom.xml
#RUN mvn -N install
#
## Copy inventory module
#COPY services/inventory-service/pom.xml ./services/inventory-service/pom.xml
#COPY services/inventory-service/src ./services/inventory-service/src
# Build trực tiếp module inventory-service
#RUN mvn -f services/inventory-service/pom.xml clean package -DskipTests

# Runtime stage
FROM eclipse-temurin:21-jre

WORKDIR /app

COPY --from=build \
    /workspace/services/inventory-service/target/inventory-service-0.1.0-SNAPSHOT.jar \
    app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
