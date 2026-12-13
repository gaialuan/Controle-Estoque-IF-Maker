CREATE TABLE item (
    id BIGSERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    quantidade_disponivel INTEGER NOT NULL DEFAULT 0,
    quantidade_minima INTEGER NOT NULL DEFAULT 0,
    localizacao VARCHAR(150) NOT NULL
);

CREATE TABLE movimentacao (
    id BIGSERIAL PRIMARY KEY,
    item_id BIGINT NOT NULL,
    tipo VARCHAR(10) NOT NULL,
    quantidade INTEGER NOT NULL,
    data TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    responsavel VARCHAR(150) NOT NULL,
    CONSTRAINT fk_movimentacao_item
        FOREIGN KEY (item_id) REFERENCES item(id),
    CONSTRAINT chk_movimentacao_tipo
        CHECK (tipo IN ('ENTRADA', 'SAIDA')),
    CONSTRAINT chk_movimentacao_quantidade
        CHECK (quantidade > 0)
);