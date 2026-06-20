package com.planoverde.config;

import com.planoverde.entity.Producer;
import com.planoverde.repository.ProducerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * Insere um produtor padrão no banco na primeira execução (banco vazio).
 * Em produção isso seria substituído pelo fluxo real de cadastro/login.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final ProducerRepository producerRepository;

    /** Credenciais do produtor demo usadas na tela de login do MVP. */
    private static final String DEMO_EMAIL    = "demo@planoverde.com.br";
    private static final String DEMO_PASSWORD = "demo123";

    @Override
    public void run(String... args) {
        producerRepository.findByEmail(DEMO_EMAIL).ifPresentOrElse(existing -> {
            // Garante que o produtor demo tenha uma senha conhecida para o login do MVP,
            // mesmo que o banco ja tivesse sido criado com o hash antigo ("demo-hash-mvp").
            if (!DEMO_PASSWORD.equals(existing.getPasswordHash())) {
                existing.setPasswordHash(DEMO_PASSWORD);
                producerRepository.save(existing);
                log.info("Senha do produtor demo atualizada para o login do MVP.");
            }
            log.info("Produtor(es) ja existem no banco — DataInitializer ignorado.");
        }, () -> {
            Producer defaultProducer = Producer.builder()
                    .name("Produtor Demo")
                    .email(DEMO_EMAIL)
                    .passwordHash(DEMO_PASSWORD)
                    .build();
            Producer saved = producerRepository.save(defaultProducer);
            log.info("Produtor padrao criado: id={}, email={}", saved.getId(), saved.getEmail());
        });
    }
}

