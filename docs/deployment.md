# Deployment Guide

## Current status

This repository commit contains documentation only. There is no application build to deploy yet. The following is a proposed deployment path for the future implementation.

## Suggested topology

- Next.js frontend: Vercel or equivalent.
- NestJS API and worker: managed Node.js/container hosting.
- PostgreSQL: managed database with automated backups.
- Redis: managed Redis-compatible service.
- Audio/assets: private S3-compatible object storage.
- Domain and TLS: configure when a domain is acquired; initial preview subdomains can be used for development.

## Environments

Maintain separate local, staging and production environments. Use separate provider credentials, databases, storage buckets and webhook URLs. Never test production campaigns or calls with real customers.

## Deployment sequence

1. Create managed PostgreSQL and Redis instances.
2. Configure secrets in hosting provider's secret manager.
3. Run reviewed database migrations.
4. Deploy API and background worker.
5. Configure HTTPS webhook endpoints and provider allowlists.
6. Deploy frontend with the correct public API origin.
7. Configure CORS, cookies, trusted origins and WebSocket origin.
8. Run smoke tests and verify health/readiness.
9. Enable provider integrations gradually after compliance and security review.

## CI/CD

Recommended pipeline: formatting/lint -> typecheck -> unit tests -> integration tests -> build -> dependency/security checks -> deploy to staging -> smoke tests -> production approval. Use immutable build artifacts and a rollback procedure.

## Operations

Set up uptime checks, error monitoring, structured logs, metrics, database backup verification, queue monitoring, provider webhook failure alerts and incident runbooks.

## Cost and availability

Free hosting tiers may sleep, impose quotas, restrict workers or expire databases. They are suitable only for prototypes if their limitations are understood. Do not promise permanent uptime or durable storage on a free tier.