
# React Quiz App

A client-side quiz application built with React. Select from multiple quizzes, test your knowledge through timed questions, and review your results after completing an attempt.

## Features

- **Multiple Quizzes:** Choose between different quizzes from a central home screen.
- **Timed Questions:** Answer questions within the available time or automatically skip them.
- **Answer Feedback:** See whether your selected answer is correct or incorrect.
- **Randomized Answers:** Answer options are shuffled for each question.
- **Quiz Summary:** Review your answers and see your overall results after completing a quiz.
- **Persistent Results:** Store the latest completed result for each quiz in browser local storage.
- **Previous Results:** Return to the home screen and review the last completed attempt for any quiz.
- **Responsive Interface:** A straightforward interface styled with custom CSS.

## Technology Stack

- **React 19** – Component-based UI and state management.
- **JavaScript** – Application logic and event handling.
- **Vite** – Development server and production build tooling.
- **CSS** – Application styling.
- **Browser Local Storage** – Client-side persistence of quiz results.
- **Caddy** – Serves the production static build and handles SPA fallback.
- **Podman / OCI** – Builds and runs the production container.
- **Jenkins** – Automates the homelab deployment pipeline.
- **GitHub Container Registry** – Stores production container images.

## Local Development

### Prerequisites

- Node.js 22
- npm

Install dependencies from the lockfile:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Vite prints the local URL when the server starts.

Generate a production build:

```bash
npm run build
```

The generated application is written to `dist/`.

Preview the production build locally:

```bash
npm run preview
```

### Test the production container locally

The production image uses the same Dockerfile and Caddy configuration as the homelab deployment.

Build the image:

```bash
podman build -t localhost/react-quiz-app:local .
```

Run the container:

```bash
podman run \
  --detach \
  --name react-quiz-app-local \
  --publish 127.0.0.1:18082:8080 \
  localhost/react-quiz-app:local
```

Verify the homepage and SPA fallback:

```bash
curl --fail --head http://127.0.0.1:18082/

curl --fail --head http://127.0.0.1:18082/__deployment_route_check
```

Both requests should return an HTTP success status.

Remove the local test container when finished:

```bash
podman rm --force react-quiz-app-local
```

## Automated Homelab Deployment

The production workflow is intentionally separate from desktop development:

1. Develop and test the application locally.
2. Commit and push changes to `main` on GitHub.
3. Jenkins on the homelab polls the repository and checks out the latest commit.
4. Jenkins builds the production OCI image using rootless Podman.
5. Jenkins publishes the image to GitHub Container Registry (GHCR) and captures its immutable SHA-256 digest.
6. Jenkins creates and stages a deployment manifest.
7. The homelab's restricted `deploy-container-service` helper deploys the digest-pinned image using rootful Podman and systemd Quadlet.
8. Host-level Caddy provides HTTPS and reverse-proxies requests to the container.
9. Jenkins verifies the application endpoint and SPA fallback. A failed post-deployment smoke test triggers rollback.

The intended application URL is:

https://quiz-app.apps.alexpaquette.dev

### Jenkins job configuration

Create a regular Pipeline job on the homelab Jenkins instance with the following settings:

| Setting | Value |
|---|---|
| Definition | Pipeline script from SCM |
| SCM | Git |
| Repository URL | https://github.com/apaquette/react-quiz-app.git |
| Branch specifier | `*/main` |
| Script path | `Jenkinsfile` |

The pipeline polls the configured branch every five minutes, so no public webhook endpoint is required.

Keep this job restricted to the trusted `main` branch. Do not execute unreviewed pull-request code with production deployment credentials.

The Jenkins instance requires the Pipeline, Git, and Credentials Binding plugins.

Configure a Jenkins username/password credential with ID `ghcr-publish`, containing the GitHub username and a token with permission to publish packages to GHCR.

If the GHCR package is private, the homelab's rootful Podman runtime also needs a separate read-only registry credential for pulling images. The Jenkins push credential is not automatically available to rootful Podman.

### Deployment platform

The homelab deployment platform must already be activated.

The following are infrastructure responsibilities managed by the `nixos-server` repository:

- Rootless Podman for Jenkins image builds.
- Rootful Podman for production containers.
- systemd Quadlet for container lifecycle management.
- Host-level Caddy for HTTPS and reverse proxying.
- The restricted `deploy-container-service` deployment helper.
- Application deployment directories and permissions.

This repository does not configure or modify the NixOS host.

## Implementation Notes

The production image uses a multi-stage Docker build.

Node.js is used only to install dependencies and generate the production assets. The final runtime image contains Caddy and the generated static files.

The container listens on port `8080` and runs as non-root UID/GID `10001`.

The application does not require server-side persistent storage.

Quiz results are stored using browser local storage. Each quiz has its own saved result, identified by its unique quiz ID. Completing the same quiz again overwrites its previous result.

Local storage is specific to the browser and origin. Results are not synchronized between devices or browsers.

The deployment pipeline sets `PERSISTENT_DATA` to `false`, as the application does not store user data on the server.

### Infrastructure References

The deployment follows the generic application hosting architecture documented in:

[Application Deployment Platform](https://github.com/apaquette/nixos-server/blob/main/docs/application-deployment.md)

The React container configuration follows the existing [React Project Manager](https://github.com/apaquette/react-project-management) deployment.

## License

No open-source license is currently provided.
