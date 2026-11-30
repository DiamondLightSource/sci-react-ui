FROM node:24-trixie AS base

RUN apt-get update && apt-get install -y --no-install-recommends \
    libatomic1 \
    vim \
    less \
    && rm -rf /var/lib/apt/lists/*

# pnpm version comes from "packageManager" in package.json
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable

FROM base AS developer
