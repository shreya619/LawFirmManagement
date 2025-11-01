@echo off
echo Starting LawFirmPro Backend...
cd backend
mvn clean install
mvn spring-boot:run