# Infrastructure: a Docker image

🌐 **English** · [Русский](../../07-examples/infra-docker.md)

**Status:** teaching reconstruction; there is no Docker fixture or image-size measurement here.

## Acceptance criteria

- the build context and `.dockerignore` exclude `.env*`, VCS metadata, credentials, caches, and local artifacts;
- lockfiles make builds reproducible; build secrets use BuildKit secret mounts, not `ARG`/`ENV`;
- the final stage contains runtime artifacts only, runs as non-root, and stores no secrets;
- base images use reviewed digests and a controlled update process;
- health/readiness is checked on a running container; the image passes the team's versioned scan policy.

## Request

```text
Inspect manifests, lockfiles, and the production deployment model.
First show stages, runtime processes, ports, and the secret threat model.
Then prepare Dockerfile and .dockerignore. Never copy .env, pass secrets through ARG/ENV,
or run the final image as root. Before editing, check whether two deployable images/services
fit the target better than nginx and the API in one container.
```

One nginx-plus-API container is not automatically sound. Make the agent inspect the deployment target and process model first.

## Secret verification

`find / -name .env` in a running container is insufficient: data may remain in layers, history, image config, or build cache. Inspect:

1. the actual build context and `.dockerignore`;
2. `docker history --no-trunc` and `docker image inspect` for values in commands/config;
3. an exported image layer-by-layer with the team's approved scanner;
4. image user, entrypoint, environment, ports, and healthcheck;
5. vulnerability/SBOM results against the team's policy.

Do not compare image size to an invented target. Record the digest, command, and measured size.

Next: [CI](infra-ci.md).
