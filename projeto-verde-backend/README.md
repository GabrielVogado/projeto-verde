# 🌱 Plano Verde — MVP de Rastreabilidade Orgânica

> SaaS de rastreabilidade orgânica para pequenos produtores rurais.
> Transforma o histórico de manejo da lavoura em um QR Code de confiança impresso na embalagem.

---

## 🏗️ Arquitetura do Projeto

```
projeto-verde-backend/   ← Spring Boot 3 + Java 17 + PostgreSQL
projeto-verde-frontend/  ← Angular 20, Mobile-First, SCSS
```

---

## 🚀 Como Executar

### Pré-requisitos
- Java 17+
- Maven 3.8+
- Node.js 18+ e Angular CLI 20+
- PostgreSQL rodando localmente

### 1. Banco de Dados

```sql
CREATE DATABASE planoverde;
```

> As tabelas são criadas automaticamente pelo Hibernate (`ddl-auto=update`).

### 2. Back-end (Spring Boot)

```bash
cd projeto-verde-backend
mvn spring-boot:run
# API disponível em: http://localhost:8080
```

Edite `src/main/resources/application.properties` para ajustar credenciais do PostgreSQL.

### 3. Front-end (Angular)

```bash
cd projeto-verde-frontend
npm install
ng serve
# App disponível em: http://localhost:4200
```

---

## 📡 Endpoints da API

### Fazendas
| Método | Rota                              | Descrição                          |
|--------|-----------------------------------|------------------------------------|
| POST   | `/api/farms`                      | Cadastra nova fazenda              |
| GET    | `/api/farms/producer/{producerId}`| Lista fazendas de um produtor      |
| GET    | `/api/farms/{id}`                 | Detalha uma fazenda                |

### Diário de Manejo
| Método | Rota                                      | Descrição                                  |
|--------|-------------------------------------------|--------------------------------------------|
| POST   | `/api/activities`                         | Registra ação (data/hora automática)       |
| GET    | `/api/activities/farm/{farmId}`           | Lista todos os manejos da fazenda          |
| GET    | `/api/activities/farm/{farmId}/unassigned`| Lista manejos ainda sem lote associado     |

### Lotes (Rastreabilidade)
| Método | Rota                          | Auth | Descrição                                  |
|--------|-------------------------------|------|--------------------------------------------|
| POST   | `/api/batches`                | Sim  | Fecha lote e gera UUID + QR Code           |
| GET    | `/api/batches/public/{uuid}`  | ❌ Não| **Consulta pública** — usado pelo QR Code  |

---

## 🗂️ Entidades JPA

```
Producer  ──< Farm ──< LogActivity >── Batch
```

| Entidade      | Chave Pública     | Descrição                              |
|---------------|-------------------|----------------------------------------|
| `Producer`    | `id` (Long)       | Produtor/usuário do sistema            |
| `Farm`        | `id` (Long)       | Fazenda com GPS, nome, cultura         |
| `LogActivity` | `id` (Long)       | Entrada do Diário (Plantio/Insumo/Colheita + data automática) |
| `Batch`       | **`publicId` (UUID)** | Lote fechado — impresso no QR Code |

---

## 📱 Telas do Front-end

| Rota                     | Componente            | Acesso       | Descrição                             |
|--------------------------|-----------------------|--------------|---------------------------------------|
| `/propriedade`           | FarmRegisterComponent | Produtor     | Cadastro de fazenda + GPS automático  |
| `/diario/:farmId`        | ManagementDiaryComponent | Produtor  | Diário de Manejo com botão FAB "+"    |
| `/lotes/fechar/:farmId`  | BatchCloseComponent   | Produtor     | Checkboxes → Gera QR Code + Imprimir  |
| `/lote/:uuid`            | PublicBatchComponent  | **Público**  | Portal do consumidor com Timeline     |

---

## 🔑 Destaques Técnicos

### Back-end
- **UUID gerado automaticamente** via `@PrePersist` + `UUID.randomUUID()` — nenhum dado do produtor é exposto no QR Code.
- **Data/hora do servidor** via `@PrePersist` com `LocalDateTime.now()` — o produtor não precisa preencher a data.
- **CORS** configurado para `localhost:4200` via `WebMvcConfigurer`.
- **GlobalExceptionHandler** retorna erros padronizados em JSON.

### Front-end
- **HTML5 Geolocation API** no botão "📍 Usar minha localização" — zero dependência externa.
- **QR Code sem biblioteca** — imagem gerada pela URL `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=...`
- **`@media print`** CSS — botão "Imprimir Etiqueta" abre diálogo de impressão focando apenas no QR Code e ID do lote.
- **Timeline** no portal público: nós coloridos por tipo de ação, linha vertical conectando eventos, cards brancos com data, tipo e descrição.
- **Mobile-first**: FAB 64px, inputs 56px de altura, botões grandes, viewport `user-scalable=no`.

---

## 📂 Estrutura de Diretórios

```
projeto-verde-backend/
└── src/main/java/com/planoverde/
    ├── PlanoVerdeApplication.java
    ├── config/         CorsConfig.java
    ├── controller/     FarmController, LogActivityController, BatchController
    ├── dto/            FarmRequest, LogActivityRequest, CreateBatchRequest,
    │                   BatchResponse, LogActivityResponse
    ├── entity/         Producer, Farm, LogActivity, Batch
    ├── exception/      GlobalExceptionHandler
    ├── repository/     ProducerRepository, FarmRepository,
    │                   LogActivityRepository, BatchRepository
    └── service/        FarmService, LogActivityService, BatchService

projeto-verde-frontend/
└── src/app/
    ├── models/         models.ts
    ├── services/       api.ts
    └── pages/
        ├── farm-register/       (Passo 1)
        ├── management-diary/    (Passo 2)
        ├── batch-close/         (Passo 3)
        └── public-batch/        (Passos 4 & 5 — rota pública)
```

---

## 🔜 Próximos Passos (Pós-MVP)

- [ ] Autenticação JWT (Spring Security)
- [ ] Upload de foto da fazenda (S3 / Supabase Storage)
- [ ] Assinatura mensal com Stripe / PagSeguro
- [ ] PWA + modo offline para uso sem internet no campo
- [ ] Notificações push para o produtor

