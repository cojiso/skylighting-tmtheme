-- comment
SELECT name, COUNT(*) AS n, AVG(score) AS mean
FROM students s
LEFT JOIN classes c ON s.class_id = c.id
WHERE s.year >= 2024 AND c.name LIKE 'A%'
GROUP BY name
HAVING COUNT(*) > 1
ORDER BY mean DESC
LIMIT 10;

CREATE TABLE scores (
  id INTEGER PRIMARY KEY,
  value REAL NOT NULL DEFAULT 0.0,
  note TEXT
);
INSERT INTO scores VALUES (1, 3.5, NULL);
