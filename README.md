# InnotechFusion – Application d'émargement

## Description
Application de gestion de l'émargement pour les élections du conseil d'administration de l'association InnotechFusion.

## Stack technique
- **Front-end** : Angular + nginx
- **Back-end** : Spring Boot (Java 17)
- **Base de données** : MySQL 8
- **Conteneurisation** : Podman / Podman Compose

## Prérequis
- Java 17 + Maven si lancement hors conteneurs
- Node.js 20+ et npm
- Podman installé
- La commande `podman compose` disponible

## Lancer l'application avec Podman
```bash
podman compose up --build
```

L'application est accessible sur `http://localhost`.

## Arrêter proprement
```bash
podman compose down
```

## Voir les logs
```bash
podman compose logs -f backend
```

## Lancer les tests

### Back-end
```bash
cd backend
mvn test
```

### Front-end
```bash
cd frontend
npm install
npm run test:ci
```

## Structure du projet
Voir `docs/architecture.md`.


