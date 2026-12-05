# syntax=docker/dockerfile:1

# Comments are provided throughout this file to help you get started.
# If you need more help, visit the Dockerfile reference guide at
# https://docs.docker.com/go/dockerfile-reference/

FROM nginx:stable-alpine AS base

FROM base AS website-nginx
WORKDIR /
RUN rm -f /etc/nginx/conf.d/default.conf
COPY ./nginx/configurations /etc/nginx

FROM website-nginx AS website-nginx-test
COPY ./nginx/ci-scripts/generate-dummy-certs.sh /generate-dummy-certs.sh
COPY ./nginx/ci-scripts/replace-upstream-hosts.sh /replace-upstream-hosts.sh
RUN apk add --no-cache openssl && sh /generate-dummy-certs.sh
RUN sh /replace-upstream-hosts.sh && nginx -t