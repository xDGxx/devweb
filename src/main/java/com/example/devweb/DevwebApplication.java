package com.example.devweb;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import com.example.devweb.entity.Produto;
import com.example.devweb.repository.ProdutoRepository;

import java.math.BigDecimal;

@SpringBootApplication
public class DevwebApplication {

    public static void main(String[] args) {
        SpringApplication.run(DevwebApplication.class, args);
    }

    @Bean
    public CommandLineRunner seed(ProdutoRepository produtoRepository) {
        return args -> {
            if (produtoRepository.count() == 0) {
                Produto p1 = new Produto();
                p1.setNome("Notebook Asus Classic");
                p1.setFabricante("Asus");
                p1.setPreco(new BigDecimal("2000.00"));
                p1.setQuantidade(10);
                p1.setDescricao("Notebook com configuração para o dia a dia");
                produtoRepository.save(p1);

                Produto p2 = new Produto();
                p2.setNome("Smartphone Galaxy X");
                p2.setFabricante("Samsung");
                p2.setPreco(new BigDecimal("2500.00"));
                p2.setQuantidade(3);
                p2.setDescricao("Celular com bom custo-benefício");
                produtoRepository.save(p2);
            }
        };
    }
}
