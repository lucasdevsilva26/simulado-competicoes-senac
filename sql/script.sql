DROP DATABASE if EXISTS vida_mais_facil;
CREATE DATABASE vida_mais_facil;
USE vida_mais_facil;

CREATE TABLE usuarios(
	id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
	tipo ENUM('paciente', 'profissional') DEFAULT 'paciente',
	nome VARCHAR(255) NOT NULL,
	email VARCHAR(255) NOT NULL UNIQUE,
	senha_hash VARCHAR(255) NOT NULL,
	cpf CHAR(11) NOT NULL UNIQUE,
	telefone CHAR(30) NOT NULL,
	endereco VARCHAR(255) NOT NULL 
);

CREATE TABLE tokens(
	id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
	usuario_id INT UNSIGNED NOT NULL,
	token VARCHAR(255) UNIQUE NOT NULL,
	criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	expirado_em DATETIME NOT NULL,
	
	FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE consultas(
	id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
	usuario_id INT UNSIGNED ,
	profissional_id INT UNSIGNED NOT NULL ,
	valor DECIMAL(10,2) NOT NULL,
	endereco VARCHAR(255) NOT NULL,
	data_consulta DATETIME NOT NULL,
	tipo_consulta VARCHAR(255) NOT NULL,
	situacao ENUM('Disponível', 'Reservado', 'Agendado') DEFAULT 'Disponível',
	criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
	atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
	
	FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
	FOREIGN KEY (profissional_id) REFERENCES usuarios(id)
);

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

INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (1, 'Roberto Soares Santos', 'robertoss@email.com', 'robertoSS1', '12345678910', '82912345678', 'rua antunes marques nº 67');
INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (1, 'Matheus Oliveira', 'matheusveira@email.com', 'matheusOl1', '12345678911', '82912345679', 'rua ramom pereira nº 22');
INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (2, 'Maria Eduarda', 'mariaed@email.com', '5c456a50a957e93d47d14f53870adc71012c43087a23bbd0328a7870979ae146', '12345678912', '82912345680', 'rua pablo santos nº 13');
INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (2, 'Rogerio Palmares', 'rogeriop@email.com', '9a8810ab8940138e570d7fe22b95fa5b6684b71042b7b8803eefe7e76e915e77', '12345678913', '82912345680', 'rua pablo santos nº 13');
INSERT INTO usuarios (tipo, nome, email, senha_hash, cpf, telefone, endereco) VALUES (2, 'Ramos Marques', 'marquesR@email.com', '650688e9cf22639f80a31e9ed6c8900d2f7a52d92d7c3b8c6de8f7a53c499b9b.', '12345678914', '82912345680', 'rua pablo santos nº 13');

INSERT INTO tokens (usuario_id, token, expirado_em) VALUES (1, '5c456a50a957e93d47d14f53870adc71012c43087a23bbd0328a7870979ae146', DATE_ADD(NOW(), INTERVAL 30 SECOND));
INSERT INTO tokens (usuario_id, token, expirado_em) VALUES (2, '9a8810ab8940138e570d7fe22b95fa5b6684b71042b7b8803eefe7e76e915e77', DATE_ADD(NOW(), INTERVAL 30 SECOND));
INSERT INTO tokens (usuario_id, token, expirado_em) VALUES (3, '650688e9cf22639f80a31e9ed6c8900d2f7a52d92d7c3b8c6de8f7a53c499b9b', DATE_ADD(NOW(), INTERVAL 30 SECOND));	

INSERT INTO consultas(profissional_id, valor, endereco, data_consulta, tipo_consulta) VALUES (3, 345.33, 'rua pablo santos nº 13', DATE_ADD(NOW(), INTERVAL 1 DAY), "Cardiologista");
INSERT INTO consultas(profissional_id, valor, endereco, data_consulta, tipo_consulta) VALUES (3, 157.34, 'rua pablo santos nº 13', DATE_ADD(NOW(), INTERVAL 3 DAY), "Cardiologista");
INSERT INTO consultas(profissional_id, valor, endereco, data_consulta, tipo_consulta) VALUES (4, 214.76, 'rua roger matos nº 34', DATE_ADD(NOW(), INTERVAL 4 DAY), "Gastroenterologista");
INSERT INTO consultas(profissional_id, valor, endereco, data_consulta, tipo_consulta) VALUES (4, 432.98, 'rua roger matos nº 34', DATE_ADD(NOW(), INTERVAL 2 DAY), "Gastroenterologista");
INSERT INTO consultas(profissional_id, valor, endereco, data_consulta, tipo_consulta) VALUES (5, 123.12, 'rua anaquin starvares nº 67', DATE_ADD(NOW(), INTERVAL 5 DAY), "Oncologista");
INSERT INTO consultas(profissional_id, valor, endereco, data_consulta, tipo_consulta) VALUES (5, 157.34, 'rua anaquin starvares nº 67', DATE_ADD(NOW(), INTERVAL 6 DAY), "Oncologista");

INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (1, 100, 123, 70, 76, NOW(), NOW());
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (1, 105, 113, 62, 78, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY));
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (1, 95, 95, 75, 79, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY));
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (2, 101, 122, 71, 66, NOW(), NOW());
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (2, 103, 111, 64, 68, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY));
INSERT INTO marcadores(usuario_id, glicemia, sistolica, diastolica, peso, criado_em, atualizado_em) VALUES (2, 97, 97, 76, 69, DATE_SUB(NOW(), INTERVAL 2 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY));

SELECT * FROM usuarios;
SELECT * FROM consultas;
SELECT * FROM marcadores;
SELECT * FROM tokens;