package com.planoverde.controller;

import com.planoverde.entity.Producer;
import com.planoverde.repository.ProducerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/producers")
@RequiredArgsConstructor
public class ProducerController {

    private final ProducerRepository producerRepository;

    /** GET /api/producers — Lista todos os produtores (útil para o MVP). */
    @GetMapping
    public ResponseEntity<List<Producer>> listAll() {
        return ResponseEntity.ok(producerRepository.findAll());
    }

    /** GET /api/producers/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<Producer> getById(@PathVariable Long id) {
        return producerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

