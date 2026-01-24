# Deployment Guide

This guide covers the deployment of the Education Website Template.

## Deployment Options

### 1. Vercel (Recommended)

The easiest way to deploy this project is via [Vercel](https://vercel.com).

1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Import the project in Vercel.
3. Configure the following environment variables if needed (though not required for the basic template):
   - `NEXT_PUBLIC_APP_URL`
4. The project is already configured with `vercel.json` for optimal settings.

### 2. Docker (Standalone)

You can build and run the project using Docker for standalone deployment.

#### Build the image:

```bash
docker build -t education-website-template .
```

#### Run the container:

```bash
docker run -p 3000:3000 education-website-template
```

The Dockerfile uses a multi-stage build and Next.js standalone output to minimize image size.

### 3. Manual Standalone Build

1. Run `bun run build`.
2. The output will be in `.next/standalone`.
3. You can run it using:

```bash
node .next/standalone/server.js
```

Note: You will need to copy the `public` and `.next/static` directories to the standalone folder as per Next.js documentation.

## CI/CD

The project includes GitHub Actions workflows for:

- **CI**: Runs linting, type-checking, and tests on every push and PR.
- **CD**: Automatically deploys to Vercel (Production and Preview).

Ensure you have configured the following secrets in your GitHub repository for CD to work:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
