# Deployment Guide

LocalBoost backend is designed to run in a Dockerized environment or managed instances like AWS Elastic Beanstalk / Heroku.

## Environment Setup
1. Copy `.env.example` to `.env`
2. Configure `MONGO_URI` to point to a MongoDB Atlas cluster or a local instance.
3. Configure `CLIENT_URL` strictly to your production domain to secure CORS.

## Health Probes
The backend exposes DevOps readiness routes for container orchestrators (like Kubernetes):
- `GET /api/health`: Validates Node Event Loop uptime.
- `GET /api/ready`: Validates MongoDB connection (`readyState === 1`).

## Dockerization
When running in Docker, Node's standard `process.on('SIGTERM')` is captured gracefully. The server will:
1. Stop accepting HTTP traffic immediately.
2. Allow active requests to finish processing.
3. Safely disconnect from MongoDB.
4. Exit process `0`.

## Rate Limiting
Ensure you run this behind an Nginx reverse proxy or AWS API Gateway to handle massive loads. Global application-level rate limiting is configured via `express-rate-limit`.
