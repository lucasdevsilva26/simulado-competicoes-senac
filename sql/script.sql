DROP DATABASE if EXISTS vida_mais_facil;
CREATE DATABASE vida_mais_facil;
USE vida_mais_facil;

CREATE TABLE usuarios(
	id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
	tipo ENUM('paciente', 'profissional') DEFAULT 'paciente',
	nome VARCHAR(150) NOT NULL,
	email VARCHAR(255) NOT NULL UNIQUE,
	senha_hash VARCHAR(255) NOT NULL,
	cpf CHAR(11) NOT NULL UNIQUE,
	telefone CHAR(11) NOT NULL UNIQUE,
	endereco VARCHAR(255) NOT NULL 
);
INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (1, 'Roberto Soares Santos', 'robertoss@email.com', 'robertoSS1', '12345678910', '82912345678', 'rua antunes marques nº 67');
INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (1, 'Matheus Oliveira', 'matheusveira@email.com', 'matheusOl1', '12345678911', '82912345679', 'rua ramom pereira nº 22');
INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (2, 'Maria Eduarda', 'mariaed@email.com', 'Maria123Ed', '12345678912', '82912345680', 'rua pablo santos nº 13');
SELECT * FROM usuarios;

CREATE TABLE tokens(
	id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
	usuario_id INT UNSIGNED NOT NULL,
	token VARCHAR(255) UNIQUE NOT NULL,
	criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	expirado_em DATETIME NOT NULL,
	
	FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
INSERT INTO tokens (usuario_id, token, expirado_em) VALUES (1, 'osaha8b32391', NOW());
INSERT INTO tokens (usuario_id, token, expirado_em) VALUES (2, 'sjaidfj8214f', NOW());
INSERT INTO tokens (usuario_id, token, expirado_em) VALUES (3, 'aoksdfj013u1', NOW());
SELECT * FROM tokens;

CREATE TABLE consultas(
	id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
	usuario_id INT UNSIGNED NOT NULL ,
	profissional_id INT UNSIGNED NOT NULL ,
	valor DECIMAL(10,2) NOT NULL,
	endereco VARCHAR(255) NOT NULL,
	data_consulta DATETIME NOT NULL,
	situacao ENUM('Disponível', 'Reservado', 'Agendado') DEFAULT 'Disponível',
	criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	
	FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
	FOREIGN KEY (profissional_id) REFERENCES usuarios(id)
);
INSERT INTO consultas(usuario_id, profissional_id, valor, endereco, data_consulta) VALUES (1, 3, 123.12, 'rua pablo santos nº 13', DATE_ADD(NOW(), INTERVAL 1 DAY));
INSERT INTO consultas(usuario_id, profissional_id, valor, endereco, data_consulta) VALUES (2, 3, 157.34, 'rua pablo santos nº 13', DATE_ADD(NOW(), INTERVAL 2 DAY));
SELECT * FROM consultas;

CREATE TABLE marcadores(
	id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
	usuario_id INT UNSIGNED,
	glicemia INT UNSIGNED,
	sistolica INT UNSIGNED,
	diastolica INT UNSIGNED,
	peso INT UNSIGNED,
	criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	
	FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (1, 100, 123, 70, 76, NOW(), NOW());
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (1, 105, 113, 62, 78, NOW(), DATE_SUB(NOW(), INTERVAL 1 DAY));
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (1, 95, 95, 75, 79, NOW(), DATE_SUB(NOW(), INTERVAL 2 DAY));

INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (2, 101, 122, 71, 66, NOW(), NOW());
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (2, 103, 111, 64, 68, NOW(), DATE_SUB(NOW(), INTERVAL 1 DAY));
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (2, 97, 97, 76, 69, NOW(), DATE_SUB(NOW(), INTERVAL 2 DAY));

SELECT * FROM marcadores;
