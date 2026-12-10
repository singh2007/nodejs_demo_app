# nodejs-demo-app CI/CD Pipeline

Automated CI/CD pipeline using **GitHub Actions** and **DockerHub** for a sample Node.js application.

## Pipeline Workflow
Triggered on every push to the `main` branch:
1. **Test job:** Installs dependencies with `npm ci` and runs unit tests via `npm test`.
2. **Build & Push job:** Logs into DockerHub using GitHub Actions secrets, builds the Docker image using `Dockerfile`, and pushes `<dockerhub-username>/nodejs-demo-app:latest` to DockerHub.

## GitHub Secrets Required
- `DOCKERHUB_USERNAME`: Your DockerHub username
- `DOCKERHUB_TOKEN`: Your DockerHub access token

## Local Verification
```bash
npm test
docker build -t nodejs-demo-app .
docker run -p 3000:3000 nodejs-demo-app