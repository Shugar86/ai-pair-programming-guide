# Advanced: the secret that is “not” in the container

🌐 **English** · [Русский](../../07-examples/infra-docker.md)

The container is running and `find / -name .env` finds nothing. The team calls the image safe—until `docker history` reveals a token from an old build step. The file left the final filesystem, but the data remained in the artifact.

This story teaches one skill: **prove that a secret is absent from the whole image, not only the running container**.

> This is an advanced scenario. Before building a company image or supplying registry credentials, open the [Advanced Security & Governance Handbook](../../../handbook/README.md). What follows is a teaching reconstruction; there is no Docker fixture, built image, or size measurement here.

## Short dialogue

```text
You: Inspect manifests, lockfiles, and the production deployment model. Do not build yet.
     Show what enters the build context, which stages are needed, and where secrets appear.

Agent: I will add .env to .dockerignore and inspect the final container after the build.

You: That is not enough. Do not pass secrets through ARG/ENV. Use a secret mount
     for build-time access. Inspect history, image config, and layers, then runtime.
```

Before writing the Dockerfile, separately decide whether nginx and the API truly belong in one image/process model. One container is not an automatic goal.

## What belongs in the solution

| Area | Verifiable rule |
| :-- | :-- |
| Build context | `.dockerignore` excludes `.env*`, VCS metadata, credentials, caches, and local artifacts. Inspect the context actually sent, not only the file's text. |
| Dependencies | The build follows lockfiles. Build-time secrets use BuildKit secret mounts, never `ARG` or `ENV`. |
| Stages | The final stage receives runtime artifacts only; build tools and development dependencies are not copied into it. |
| Base image | Use a reviewed digest and a controlled update process, not a tag/digest that is pinned and forgotten forever. |
| Runtime | The process runs as non-root; image config contains no secrets; ports, entrypoint, and health/readiness match the deployment model. |
| Supply chain | The team retains an SBOM and scans vulnerabilities/secrets with an approved tool under a versioned policy. |

## What you will see

- the image builds from a clean checkout without a local `.env`;
- `docker history --no-trunc` and `docker image inspect` reveal no credentials in commands, environment, or config;
- layer-by-layer analysis does not find a secret file that was deleted later;
- runtime starts as the expected non-root user and answers its health/readiness probe;
- SBOM/scan reports are tied to the exact image digest.

Do not compare size with an invented goal. If size matters, record the command, digest, and measured value.

## If you see something else

- **A secret appeared in `ARG` or `RUN echo ...`.** Treat it as exposed, remove it from build history, rotate the credential, and move to a secret mount.
- **`.env` is absent from the final container but entered the build context.** Fix `.dockerignore`, remove unsafe cache/artifacts, and rebuild with a new credential if exposure is possible.
- **The scanner is green but the policy is unknown.** Record tool/version, databases, severity threshold, and exceptions; “green” alone is not verifiable.
- **The final image works only as root.** Fix ownership, writable paths, and user; do not hide the problem with privileged runtime.
- **The base digest is stale.** Update it through review and repeat build/test/scan; do not remove pinning.

## Terms after verification

A Docker image consists of **layers**; deleting a file in a later layer does not erase its bytes from an earlier one. `docker history` exposes build commands, while `docker image inspect` exposes final config. A **BuildKit secret mount** makes a credential available to one build step without recording it in a layer through the standard mechanism. An **SBOM** lists image components; a digest uniquely identifies the verified artifact.

Next: [CI as a trust boundary](infra-ci.md).
