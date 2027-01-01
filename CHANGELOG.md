# Changelog

Toutes les évolutions notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet suit le [versionnement sémantique](https://semver.org/lang/fr/).

## [1.3.0] - 2027-01-01

### Ajouté
- `GET /api/machine/metrics` : CPU, mémoire, disque et débit réseau de la machine, lus dans Prometheus (PromQL sur node_exporter). Une valeur absente renvoie `null`.
- Variable `PROMETHEUS_URL` (défaut `http://prometheus:9090`).
- Réseau `edge` dans `compose.yaml`, pour que le front de monitoring joigne l'API.

## [1.2.1] - 2026-12-31

### Modifié
- Les migrations Prisma sont appliquées à chaque déploiement, avant le démarrage du conteneur.

## [1.2.0] - 2026-12-30

### Ajouté

- `GET /api/health` renvoie le nom du service : `{ "service": "msrv-monitoring", "status": "ok", "checks": { "database": "up" } }`. Le nom vient de `APP_NAME`.

## [1.1.0] - 2026-12-30

Premier déploiement sur bonsai. Le service tourne dans son conteneur, sur les réseaux `donnees` et `telemetrie`.

### Ajouté

- `Dockerfile` (image Node 26 alpine, build en plusieurs étapes) et `.dockerignore`.
- `compose.yaml` : réseaux externes `donnees` et `telemetrie`, healthcheck sur `/api/health`, journaux limités.
- `ci-deploy.yml` : validation du compose et de l'image sur chaque PR, déploiement sur bonsai à chaque push sur `main`.
- Section « Déploiement » dans le README.

### Modifié

- `.env.template` : base et rôle `monitoring`, identiques à ceux créés sur PostgreSQL.

## [1.0.0] - 2026-12-30

Première version. Le service est un squelette : il n'est pas encore déployé et ne répond encore à aucune requête métier.

### Ajouté

- Squelette NestJS créé depuis `templates/tpl-service`, en architecture hexagonale / DDD.
- Logger structuré en JSON sur stdout (service, environnement, niveau, identifiant de corrélation), envoyé en OTLP au collecteur OpenTelemetry. Désactivable avec `TELEMETRY_ENABLED=false`.
- Lock npm (`package-lock.json`) requis par `npm ci`.
- Workflows GitHub Actions de release : vérification de la branche `release/x.y.z` et de la section CHANGELOG (`ci-release`), création du tag `vX.Y.Z` et de la release GitHub au merge sur `main` (`ci-main`).

### Corrigé

- Mise en forme d'une ligne du logger structuré (Prettier), sans changement de comportement.
