CREATE DATABASE Pessoa;

use Pessoa;

CREATE TABLE pessoa (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100),
    email VARCHAR(100),
    idade INT
);

INSERT INTO pessoa (nome, email, idade)
VALUES ('João', 'joao@email.com', 20);

INSERT INTO pessoa (nome, email, idade)
VALUES ('Maria', 'maria@email.com', 25);

SELECT * FROM pessoa;