# Architecture InnotechFusion

## 1. Objectif
Application web simple d'émargement pour les élections du conseil d'administration de l'association **InnotechFusion**.
La V1 doit permettre de :

- lister les membres ;
- enregistrer un vote de manière irréversible ;
- conserver une architecture propre, maintenable et industrialisable.

---

## 2. Architecture technique retenue
Le projet suit une structure **monorepo simple** avec séparation claire entre :

- `frontend/` : application Angular pour l'interface utilisateur ;
- `backend/` : API REST Spring Boot contenant la logique métier ;
- `db` : base de données MySQL ;
- `docker-compose.yml` : orchestration globale des services.

### Répartition des responsabilités
- **Angular** affiche la liste des membres et déclenche l'action de vote.
- **Spring Boot** expose l'API REST, applique la règle d'irréversibilité et dialogue avec la base.
- **MySQL** persiste les membres et l'état du vote.
- **nginx** sert le frontend et relaie `/api/` vers le backend.

---

## 3. Flux applicatif
1. L'utilisateur ouvre l'application sur `http://localhost`.
2. Le navigateur charge l'application Angular servie par `nginx`.
3. Le frontend appelle l'API REST `GET /api/membres`.
4. Le backend lit les données dans MySQL et renvoie la liste.
5. Lors d'un clic sur **Voter**, Angular appelle `PATCH /api/membres/{id}/voter`.
6. Le backend vérifie que le membre n'a pas encore voté, met `aVote = true`, puis sauvegarde.
7. Le frontend met à jour l'affichage et remplace le bouton par **A voté**.

---

## 4. Schéma de données V1
La V1 repose sur une table unique, suffisante pour le besoin immédiat.

### Table `membre`
| Champ | Type | Rôle |
|---|---|---|
| `id` | BIGINT | clé primaire |
| `nom` | VARCHAR | nom du membre |
| `prenom` | VARCHAR | prénom du membre |
| `date_naissance` | DATE | contrôle d'identité simple |
| `a_vote` | BOOLEAN | indique si le vote a déjà été enregistré |

### Règle métier principale
- Un membre ne peut voter **qu'une seule fois**.
- Une fois `a_vote` passé à `true`, l'action est considérée comme irréversible.

---

## 5. Projection V2 (sans implémentation)
Pour gérer **plusieurs scrutins** et l'**enregistrement anonyme des votes**, une évolution simple en **3 tables maximum** est proposée.

### Table `membre`
Conserve les informations d'identité des adhérents.

### Table `scrutin`
| Champ | Type | Rôle |
|---|---|---|
| `id` | BIGINT | clé primaire |
| `titre` | VARCHAR | nom du scrutin |
| `date_ouverture` | DATETIME | ouverture du vote |
| `date_cloture` | DATETIME | fermeture du vote |
| `statut` | VARCHAR | brouillon, ouvert, clôturé |

### Table `vote`
| Champ | Type | Rôle |
|---|---|---|
| `id` | BIGINT | clé primaire |
| `scrutin_id` | BIGINT | référence au scrutin |
| `jeton_anonyme` | VARCHAR | identifiant technique non nominatif |
| `choix` | VARCHAR | vote exprimé |
| `date_vote` | DATETIME | date et heure d'enregistrement |

### Principe d'anonymisation V2
- l'identité du membre reste gérée côté émargement applicatif ;
- le vote stocké en base n'utilise qu'un **jeton anonyme** et non le nom/prénom ;
- cela permet de séparer l'identité de l'expression du vote.

---

## 6. Industrialisation et déploiement
### Conteneurs
- **frontend** : build Angular puis service statique `nginx`
- **backend** : build Maven multi-stage puis exécution du JAR Spring Boot
- **db** : MySQL 8 avec volume persistant `db_data`

### CI/CD
Le pipeline GitLab est découpé en 3 étapes :
1. `test`
2. `build`
3. `deploy`

Ce découpage applique un principe de **fail fast** : on teste d'abord, on ne build que si tout passe, puis on ne déploie que sur la branche principale.

---

## 7. Endpoints exposés en V1
- `GET /api/membres` : récupère la liste des membres
- `PATCH /api/membres/{id}/voter` : enregistre le vote d'un membre
