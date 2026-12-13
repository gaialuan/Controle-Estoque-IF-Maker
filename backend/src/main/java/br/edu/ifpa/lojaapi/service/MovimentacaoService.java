
package br.edu.ifpa.lojaapi.service;

import br.edu.ifpa.lojaapi.model.Item;
import br.edu.ifpa.lojaapi.model.Movimentacao;
import br.edu.ifpa.lojaapi.repository.ItemRepository;
import br.edu.ifpa.lojaapi.repository.MovimentacaoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.Locale;

@Service
public class MovimentacaoService {

    private final ItemRepository itemRepository;
    private final MovimentacaoRepository movimentacaoRepository;

    public MovimentacaoService(
            ItemRepository itemRepository,
            MovimentacaoRepository movimentacaoRepository) {
        this.itemRepository = itemRepository;
        this.movimentacaoRepository = movimentacaoRepository;
    }

    @Transactional
    public Movimentacao registrar(Movimentacao movimentacao) {
        Item item = buscarItem(movimentacao);
        validarQuantidade(movimentacao.getQuantidade());

        String tipo = normalizarTipo(movimentacao.getTipo());
        aplicarMovimentacao(item, tipo, movimentacao.getQuantidade());

        movimentacao.setTipo(tipo);
        movimentacao.setItem(item);

        if (movimentacao.getData() == null) {
            movimentacao.setData(LocalDateTime.now());
        }

        itemRepository.save(item);
        return movimentacaoRepository.save(movimentacao);
    }

    @Transactional
    public Movimentacao atualizar(Long id, Movimentacao dados) {
        Movimentacao antiga = movimentacaoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Movimentação não encontrada."
                ));

        Item itemAntigo = antiga.getItem();

        // Desfaz o efeito da movimentação antiga.
        reverterMovimentacao(
                itemAntigo,
                antiga.getTipo(),
                antiga.getQuantidade()
        );

        // Busca e valida os dados da nova movimentação.
        Item novoItem = buscarItem(dados);
        validarQuantidade(dados.getQuantidade());

        String novoTipo = normalizarTipo(dados.getTipo());

        // Aplica o efeito da nova movimentação.
        aplicarMovimentacao(novoItem, novoTipo, dados.getQuantidade());

        antiga.setItem(novoItem);
        antiga.setTipo(novoTipo);
        antiga.setQuantidade(dados.getQuantidade());
        antiga.setData(dados.getData() != null
                ? dados.getData() : LocalDateTime.now());
        antiga.setResponsavel(dados.getResponsavel());

        itemRepository.save(itemAntigo);
        if (!itemAntigo.getId().equals(novoItem.getId())) {
            itemRepository.save(novoItem);
        }

        return movimentacaoRepository.save(antiga);
    }

    @Transactional
    public void excluir(Long id) {
        Movimentacao movimentacao = movimentacaoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Movimentação não encontrada."
                ));

        // Desfaz o efeito da movimentação antes de excluí-la.
        reverterMovimentacao(
                movimentacao.getItem(),
                movimentacao.getTipo(),
                movimentacao.getQuantidade()
        );

        itemRepository.save(movimentacao.getItem());
        movimentacaoRepository.delete(movimentacao);
    }

    private Item buscarItem(Movimentacao movimentacao) {
        if (movimentacao.getItem() == null ||
                movimentacao.getItem().getId() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Informe o item."
            );
        }

        return itemRepository.findById(movimentacao.getItem().getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Item não encontrado."
                ));
    }

    private void validarQuantidade(Integer quantidade) {
        if (quantidade == null || quantidade <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "A quantidade deve ser maior que zero."
            );
        }
    }

    private String normalizarTipo(String tipo) {
        if (tipo == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Informe o tipo de movimentação."
            );
        }

        String normalizado = tipo.toUpperCase(Locale.ROOT);

        if (!normalizado.equals("ENTRADA") &&
                !normalizado.equals("SAIDA")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Tipo de movimentação inválido."
            );
        }

        return normalizado;
    }

    private void aplicarMovimentacao(
            Item item, String tipo, Integer quantidade) {

        if (tipo.equals("ENTRADA")) {
            item.setQuantidadeDisponivel(
                    item.getQuantidadeDisponivel() + quantidade
            );
        } else {
            if (quantidade > item.getQuantidadeDisponivel()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Quantidade insuficiente em estoque."
                );
            }

            item.setQuantidadeDisponivel(
                    item.getQuantidadeDisponivel() - quantidade
            );
        }
    }

    private void reverterMovimentacao(
            Item item, String tipo, Integer quantidade) {

        if (tipo.equals("ENTRADA")) {
            if (quantidade > item.getQuantidadeDisponivel()) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Não é possível desfazer esta entrada: o estoque atual é insuficiente."
                );
            }

            item.setQuantidadeDisponivel(
                    item.getQuantidadeDisponivel() - quantidade
            );
        } else {
            item.setQuantidadeDisponivel(
                    item.getQuantidadeDisponivel() + quantidade
            );
        }
    }
}
