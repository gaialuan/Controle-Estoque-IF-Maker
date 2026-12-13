package br.edu.ifpa.lojaapi.repository;

import br.edu.ifpa.lojaapi.model.Movimentacao;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MovimentacaoRepository extends JpaRepository<Movimentacao, Long> {
}