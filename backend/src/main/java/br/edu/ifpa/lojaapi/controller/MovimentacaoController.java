
package br.edu.ifpa.lojaapi.controller;

import br.edu.ifpa.lojaapi.model.Movimentacao;
import br.edu.ifpa.lojaapi.repository.MovimentacaoRepository;
import br.edu.ifpa.lojaapi.service.MovimentacaoService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/movimentacoes")
@CrossOrigin(origins = "http://localhost:4200")
public class MovimentacaoController {

    private final MovimentacaoRepository movimentacaoRepository;
    private final MovimentacaoService movimentacaoService;

    public MovimentacaoController(
            MovimentacaoRepository movimentacaoRepository,
            MovimentacaoService movimentacaoService) {
        this.movimentacaoRepository = movimentacaoRepository;
        this.movimentacaoService = movimentacaoService;
    }

    @GetMapping
    public List<Movimentacao> listar() {
        return movimentacaoRepository.findAll();
    }

    @GetMapping("/{id}")
    public Movimentacao buscarPorId(@PathVariable Long id) {
        return movimentacaoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Movimentação não encontrada."
                ));
    }

    @PostMapping
    public Movimentacao registrar(@RequestBody Movimentacao movimentacao) {
        return movimentacaoService.registrar(movimentacao);
    }

    @PutMapping("/{id}")
    public Movimentacao atualizar(
            @PathVariable Long id,
            @RequestBody Movimentacao movimentacao) {
        return movimentacaoService.atualizar(id, movimentacao);
    }

    @DeleteMapping("/{id}")
    public void excluir(@PathVariable Long id) {
        movimentacaoService.excluir(id);
    }
}
