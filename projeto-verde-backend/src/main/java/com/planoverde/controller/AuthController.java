package com.planoverde.controller;

import com.planoverde.dto.LoginRequest;
import com.planoverde.dto.LoginResponse;
import com.planoverde.entity.Producer;
import com.planoverde.repository.ProducerRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Autenticacao do produtor (MVP).
 *
 * Ainda nao usa Spring Security / JWT (veja backlog no CONTEXTO_PROJETO.md):
 * a senha e comparada diretamente com o valor armazenado em passwordHash.
 * Em producao isso sera substituido por BCrypt + token JWT.
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final ProducerRepository producerRepository;

    /** POST /api/auth/login — valida credenciais e devolve o produtor. */
    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        Producer producer = producerRepository
                .findByEmail(request.email().trim().toLowerCase())
                .orElse(null);

        if (producer == null || !producer.getPasswordHash().equals(request.password())) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(new ErrorBody("E-mail ou senha invalidos"));
        }

        return ResponseEntity.ok(new LoginResponse(
                producer.getId(),
                producer.getName(),
                producer.getEmail()
        ));
    }

    /** Pequeno wrapper para devolver a mensagem de erro em JSON. */
    private record ErrorBody(String error) {}
}
