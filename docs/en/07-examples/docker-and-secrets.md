# Session 5. Docker: no secrets in the container or its layers

🌐 **English** · [Русский](../../07-examples/docker-and-secrets.md)

**Level:** advanced · **Format:** teaching reconstruction · **Environment:** Docker with BuildKit

## Context

The container starts, and `find / -name .env` returns nothing. The team nearly declares the image safe—but a secret may have entered the build context, a build command, image config, or an early layer and remained after the file was deleted.

The skill in this session is to **inspect the entire artifact and build process, not only the container's final filesystem**.

## Where we are working

The real project root is open, containing `Dockerfile`, `.dockerignore`, manifests, and lockfiles. The image is built locally under a temporary tag such as `guide-app:local`; no production registry or real credentials enter the teaching session.

First decide the deployment model separately: frontend and API do not have to share one image or process merely because the agent suggests it.

## 1. Investigate what enters the image

```text
Read Dockerfile, .dockerignore, manifests, lockfiles, and the production runtime
description. Do not build or edit yet. Show:
- what enters the build context;
- which artifacts the final stage needs;
- where the build or runtime needs credentials;
- which user starts the process and how health/readiness is checked.

Propose a minimal multi-stage diff. .env* and credentials must not enter the
context. Build-time secrets use a BuildKit secret mount, never ARG/ENV.
The final stage receives only runtime artifacts and runs as non-root.
```

## 2. Annotate the conversation

```text
Agent: I will add .env to .dockerignore and inspect the final container.

You: That is not enough. Show the context actually sent. Do not pass a secret
     through ARG, ENV, or RUN echo. After the build, inspect history, image config,
     and layers before checking runtime.

Agent: I will copy the whole workspace from the build stage into the final stage.

You: Copy only named runtime artifacts. Development dependencies, package caches,
     VCS metadata, and build tools do not belong in the final stage.
```

The first intervention expands verification from the visible filesystem to the whole artifact. The second keeps a multi-stage Dockerfile from becoming a formality.

## 3. What belongs in the solution

| Area | Verifiable rule |
| :-- | :-- |
| Build context | `.dockerignore` excludes `.env*`, VCS metadata, credentials, caches, and local artifacts |
| Dependencies | The build follows lockfiles; build-time credentials use BuildKit secret mounts |
| Stages | The final stage receives only required runtime artifacts, without build tools or development dependencies |
| Base image | A reviewed digest has a controlled update process rather than becoming a forgotten permanent pin |
| Runtime | The process is non-root; ports, entrypoint, and health/readiness match the deployment model |
| Artifact | Image config, history, and layers contain no credentials; scan/SBOM records point to the exact digest |

`.dockerignore` reduces the build context but does not erase an unsafe image or cache that already exists. Deleting a file in a later layer also does not remove its bytes from an earlier layer.

## 4. Obtain evidence

After review, build a local image without a real production secret and record the exact tag:

```bash
docker build -t guide-app:local .
docker history --no-trunc guide-app:local
docker image inspect guide-app:local
```

The remaining checks must come from the project rather than a universal recipe:

- the image builds from a clean repository copy without a local `.env`;
- layer analysis does not find a secret file deleted later;
- the container starts under the expected non-root user;
- the health/readiness endpoint actually responds;
- SBOM and scanner reports identify the same image digest and a recorded policy.

Do not promise an image size or speedup without measurement. If size matters, record the command, digest, and actual before/after values.

## If the session drifts

- **A secret appeared in `ARG`, `ENV`, a command, or a layer.** Treat the credential as exposed: stop distributing the image, rotate the secret, and rebuild safely. A new commit does not clean an old artifact.
- **`.env` is absent from the final container but entered the context.** Fix `.dockerignore`, remove unsafe artifacts/cache under team procedure, and assess rotation.
- **The scanner is green but its version and policy are unknown.** Record the tool, databases, severity threshold, and exceptions; “green” alone is not verifiable.
- **The image works only as root.** Fix ownership and writable paths instead of enabling privileged runtime.
- **The base digest is stale.** Update it through review and repeat build/test/scan; do not remove pinning for convenience.

Official references: [Build secrets](https://docs.docker.com/build/building/secrets/) and [Build context](https://docs.docker.com/build/concepts/context/). For production credentials and registries, open the [Advanced Security & Governance Handbook](../../../handbook/README.md).

Now choose one task from the [exercises](../08-exercises.md) and run your own session using the same structure.
