FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
EXPOSE 5000
USER node
CMD ["npm", "start"]

#####===================================== ygfxfgchxergchvyvuyuyyg

# FROM ubuntu

# RUN apt-get update && apt-get install -y 
# RUN apt install openjdk-17-jre-headless -y 
# RUN apt install maven -y

# COPY ./src /app/src
# COPY ./pom.xml /app

# RUN mvn -f /app/pom.xml clean package -DskipTests

# COPY ./target/*.jar /app/app.jar

# EXPOSE 8080
# ENTRYPOINT ["java", "-jar", "app.jar"] 