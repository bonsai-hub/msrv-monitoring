# Changelog

Toutes les évolutions notables de ce projet sont documentées ici.

Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le projet suit le [versionnement sémantique](https://semver.org/lang/fr/).

## [1.0.0] - 2026-12-30

Première version. Le service est un squelette : il n'est pas encore déployé et ne répond encore à aucune requête métier.

### Ajouté

- Squelette NestJS créé depuis `templates/tpl-service`, en architecture hexagonale / DDD.
- Logger structuré en JSON sur stdout (service, environnement, niveau, identifiant de corrélation), envoyé en OTLP au collecteur OpenTelemetry. Désactivable avec `TELEMETRY_ENABLED=false`.
- Lock npm (`package-lock.json`) requis par `npm ci`.
- Workflows GitHub Actions de release : vérification de la branche `release/x.y.z` et de la section CHANGELOG (`ci-release`), création du tag `vX.Y.Z` et de la release GitHub au merge sur `main` (`ci-main`).

### Corrigé

- Mise en forme d'une ligne du logger structuré (Prettier), sans changement de comportement.
