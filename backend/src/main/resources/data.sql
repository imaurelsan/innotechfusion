INSERT INTO membre (nom, prenom, date_naissance, a_vote)
SELECT 'Dupont', 'Alice', '1985-03-12', false
WHERE NOT EXISTS (
    SELECT 1 FROM membre WHERE nom = 'Dupont' AND prenom = 'Alice' AND date_naissance = '1985-03-12'
);

INSERT INTO membre (nom, prenom, date_naissance, a_vote)
SELECT 'Martin', 'Bob', '1990-07-25', false
WHERE NOT EXISTS (
    SELECT 1 FROM membre WHERE nom = 'Martin' AND prenom = 'Bob' AND date_naissance = '1990-07-25'
);

INSERT INTO membre (nom, prenom, date_naissance, a_vote)
SELECT 'Bernard', 'Clara', '1978-11-03', false
WHERE NOT EXISTS (
    SELECT 1 FROM membre WHERE nom = 'Bernard' AND prenom = 'Clara' AND date_naissance = '1978-11-03'
);

INSERT INTO membre (nom, prenom, date_naissance, a_vote)
SELECT 'Durand', 'David', '1995-01-18', false
WHERE NOT EXISTS (
    SELECT 1 FROM membre WHERE nom = 'Durand' AND prenom = 'David' AND date_naissance = '1995-01-18'
);

INSERT INTO membre (nom, prenom, date_naissance, a_vote)
SELECT 'Leroy', 'Emma', '1988-09-30', false
WHERE NOT EXISTS (
    SELECT 1 FROM membre WHERE nom = 'Leroy' AND prenom = 'Emma' AND date_naissance = '1988-09-30'
);
