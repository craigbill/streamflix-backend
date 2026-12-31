# Streamflix Backend
note i am practicing

## Description
Streamflix is a movie streaming application backend built using Node.js, Express, and MongoDB.

## Technologies
- Node.js
- Express.js
- MongoDB Atlas
- Docker
- GitHub Actions
- AWS ECR

## Docker
Build the Docker image locally:

```bash
docker build -t streamflix-backend:latest .
```

## CI/CD
GitHub Actions automatically builds the Docker image and pushes it to Amazon ECR when changes are pushed to the main branch.

## Environment Variables
- PORT
- MONGO_URI
- JWT_SECRET
- CLIENT_URL

## Author
Cloud / DevOps Engineering Practice Project