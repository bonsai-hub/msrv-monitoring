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

## Statut

Squelette créé depuis `templates/tpl-service`. La base `monitoring`, son rôle et les secrets `MONITORING_DB_PASSWORD` et `MONITORING_DEPLOY_TOKEN` sont en place. Pas encore déployé sur bonsai : le dépôt n'a pas encore de workflow de déploiement. Les requêtes vers Loki, Tempo et Prometheus restent à faire.
