package com.example.devweb.service;

import org.springframework.stereotype.Service;
import com.example.devweb.repository.ProdutoRepository;
import com.example.devweb.entity.Produto;
import java.util.List;
import java.util.Optional;

@Service
public class ProdutoService {

    private final ProdutoRepository repositorio;

    public ProdutoService(ProdutoRepository repositorio) {
        this.repositorio = repositorio;
    }

    public List<Produto> listarTodos() {
        return repositorio.findAll();
    }

    public Optional<Produto> buscarPorId(Long id) {
        return repositorio.findById(id);
    }

    public Produto salvar(Produto p) {
        return repositorio.save(p);
    }

    public Produto atualizar(Long id, Produto dados) {
        Optional<Produto> opt = repositorio.findById(id);
        if (!opt.isPresent()) {
            return null;
        }
        Produto prod = opt.get();
        prod.setNome(dados.getNome());
        prod.setFabricante(dados.getFabricante());
        prod.setPreco(dados.getPreco());
        prod.setQuantidade(dados.getQuantidade());
        prod.setDescricao(dados.getDescricao());
        return repositorio.save(prod);
    }

    public boolean excluir(Long id) {
        Optional<Produto> opt = repositorio.findById(id);
        if (!opt.isPresent()) {
            return false;
        }
        repositorio.deleteById(id);
        return true;
    }
}

