
INSERT INTO mushroom (name, scientific_name, description, edibility, season)
VALUES
('Cèpe de Bordeaux', 'Boletus edulis', 'Champignon très recherché, à chair ferme.', 'EDIBLE', 'AUTUMN'),
('Girolle', 'Cantharellus cibarius', 'Champignon jaune orangé, apprécié en cuisine.', 'EDIBLE', 'SUMMER'),
('Trompette de la mort', 'Craterellus cornucopioides', 'Champignon sombre en forme de trompette.', 'EDIBLE', 'AUTUMN'),
('Morille commune', 'Morchella esculenta', 'Champignon alvéolé qui doit être bien cuit.', 'EDIBLE', 'SPRING'),
('Amanite tue-mouches', 'Amanita muscaria', 'Champignon rouge à points blancs, toxique.', 'TOXIC', 'AUTUMN'),
('Amanite phalloïde', 'Amanita phalloides', 'Champignon extrêmement toxique.', 'TOXIC', 'AUTUMN'),
('Pied-de-mouton', 'Hydnum repandum', 'Champignon reconnaissable à ses aiguillons sous le chapeau.', 'EDIBLE', 'AUTUMN'),
('Coprin chevelu', 'Coprinus comatus', 'Champignon à chapeau blanc et écailleux.', 'EDIBLE', 'AUTUMN'),
('Russule émétique', 'Russula emetica', 'Champignon au chapeau rouge, non comestible.', 'INEDIBLE', 'SUMMER'),
('Champignon inconnu', 'Unknown species', 'Espèce dont la comestibilité reste à déterminer.', 'UNKNOWN', 'SPRING');


INSERT INTO observation (observation_date, location, comment, mushroom_id)
VALUES
('2026-09-15', 'Forêt de Rennes', 'Plusieurs spécimens observés.', 1),
('2026-09-20', 'Forêt de Brocéliande', 'Un beau spécimen isolé.', 1),
('2026-07-12', 'Forêt de Rennes', 'Petite cueillette après la pluie.', 2),
('2026-10-05', 'Forêt de Paimpont', 'Nombreuses trompettes sous les feuilles.', 3),
('2026-04-18', 'Forêt de Brocéliande', 'Observation près d un arbre.', 4),
('2026-10-10', 'Forêt de Rennes', 'Observation photographique uniquement.', 5),
('2026-10-15', 'Forêt de Paimpont', 'Spécimen identifié à distance.', 6),
('2026-10-20', 'Forêt de Rennes', 'Plusieurs individus observés.', 7),
('2026-09-25', 'Forêt de Brocéliande', 'Champignons en décomposition.', 8);
