# msrv-monitoring

API du dashboard de monitoring. Elle interroge Loki (logs), Tempo (traces) et Prometheus (métriques) avec leurs API HTTP, met les résultats en forme pour `mfe-monitoring`, et enregistre l'historique des déploiements envoyés par GitHub Actions.

Elle ne reçoit aucune télémétrie : les services envoient leurs logs, traces et métriques au collecteur OpenTelemetry (dépôt `infra-monitoring`), qui les dispatche vers Loki, Tempo et Prometheus.

Décision : [0018](../docs/decisions/0018-telemetrie.md). Fiche : `docs/architecture/services/msrv-monitoring.md`.

## Démarrage

```bash
cp .env.template .env   # adapter les valeurs locales
npm ci                  # installe et génère le client Prisma (postinstall)
npm run start:dev
```

## Commandes

| Commande | Rôle |
|---|---|
| `npm run build` | Compilation |
| `npm test` | Tests unitaires |
| `npm run test:e2e` | Tests e2e, contre une base PostgreSQL réelle (voir `.env.template`) |
| `npm run lint`, `npm run format:check` | Qualité |
| `npm run deps:check` | Règles de couches |

## Télémétrie

Les logs partent sur stdout en JSON et sont envoyés en OTLP au collecteur (`OTEL_EXPORTER_OTLP_ENDPOINT`). Désactivable avec `TELEMETRY_ENABLED=false`.

## Déploiement

Le service tourne sur bonsai via `compose.yaml` (réseaux `donnees` et `telemetrie`). Les fichiers de déploiement sont ceux du squelette, voir `ci-deploy.yml` :

- `ci.yml` vérifie le code sur chaque PR et push.
- `ci-deploy.yml` valide le compose et l'image sur chaque PR, puis déploie sur bonsai à chaque push sur `main` (donc après le merge d'une release).
- Le `.env` sur bonsai est écrit depuis le secret `ENV_CONTENT` de `ci-deploy.yml`. Il ne doit jamais être commité.

Secrets du dépôt : `TS_AUTHKEY`, `DEPLOY_SSH_KEY`, `DEPLOY_HOST`, `DEPLOY_HOST_FINGERPRINT`, `DEPLOY_USER`, `MONITORING_DB_PASSWORD`, `MONITORING_DEPLOY_TOKEN`.

Premier déploiement : le dépôt doit être cloné sur bonsai dans `/opt/bonsai/msrv-monitoring` (runbook 10), sinon le déploiement échoue.

## Statut

Squelette créé depuis `templates/tpl-service`. La base `monitoring`, son rôle et les secrets de base et de déploiement sont en place. Déployé sur bonsai depuis la v1.1.0 (conteneur `healthy`, `/api/health` répond avec la base joignable). Les requêtes vers Loki, Tempo et Prometheus restent à faire.
