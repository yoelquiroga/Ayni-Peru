<p align="center">
  <img src="ayniperu-frontend/assets/logo.png" alt="Ayni Perú Logo">
</p>

# Ayni Perú

## 📋 Descripción

Sistema plataforma de gestión social desarrollado para organizaciones solidarias y comunidades peruanas, donde la coordinación manual de voluntarios, la falta de trazabilidad de donaciones y la ausencia de un canal digital de impacto social limitaban la capacidad de ayuda efectiva. La plataforma centraliza la gestión de voluntarios, actividades, beneficiarios y donaciones en un ecosistema digital que optimiza la respuesta social. Implementa autenticación basada en tokens JWT con control de acceso por roles, carga y gestión de imágenes en la nube, carrito persistente de donaciones y un sistema de inscripciones con retroalimentación y calificación. Como resultado, las organizaciones pueden articular voluntarios, registrar beneficiarios, canalizar donaciones y medir su impacto social a través de un dashboard administrativo con métricas en tiempo real.

## ✨ Funcionalidades

- **Autenticación segura con JWT** — Login y registro con tokens Bearer, BCrypt y expiración configurable de 24h
- **Gestión de voluntarios** — Perfil con habilidades, experiencia, disponibilidad, historial de actividades y calificaciones (1-5)
- **Actividades con ciclo de vida** — Estados PENDIENTE, EN_PROGRESO, COMPLETADA, CANCELADA; control de cupos y fechas
- **Sistema de inscripciones** — Inscripción única (unique constraint compuesto), verificación de estado, feedback post-actividad
- **Donaciones con trazabilidad** — Registro por tipo (alimentos, ropa, dinero), unidad de medida, método de pago y vínculo voluntario-beneficiario
- **Dashboard administrativo** — Métricas en tiempo real: total voluntarios, actividades, beneficiarios, donaciones, aliados
- **Gestión de aliados** — CRUD de empresas colaboradoras con logo, sitio web y activación/desactivación lógica

## 🛠 Stack Tecnológico

| Capa | Tecnología |
|---|---|
| Backend | Spring Boot 3.5.9 + Java 17 |
| Frontend | Angular 21 standalone + TypeScript + SCSS |
| Base de Datos | MySQL 8 + InnoDB + utf8mb4 |
| ORM / Data | Spring Data JPA + Hibernate + Jakarta Validation |
| Frontend Assets | RxJS 7.8, Zone.js 0.16, TSLib 2 |
| Seguridad | Spring Security + JWT (jjwt 0.11.5 HMAC-SHA256) + BCrypt |
| Imágenes | Cloudinary HTTP5 2.0.0 |
| Build | Maven (backend) / Angular CLI + Vite (frontend) |
| Testing | Vitest 4 + jsdom 27 |

## 📁 Estructura del Proyecto

```
ayniperu/                          # Backend Spring Boot
├── src/main/java/com/ayniperu/
│   ├── config/                    # Configuraciones (Security, CORS, Cloudinary, Beans)
│   ├── controller/                # REST Controllers (Auth, Actividad, Voluntario, Admin, etc.)
│   ├── dto/                       # Data Transfer Objects (request/response)
│   ├── exception/                 # Excepciones personalizadas + GlobalHandler
│   ├── model/                     # Entidades JPA (Usuario, Voluntario, Actividad, etc.)
│   ├── repository/                # DAOs Spring Data JPA
│   ├── security/                  # JWT utils, AuthFilter, UserDetailsService
│   └── service/                   # Lógica de negocio (Interface + Impl)
└── src/main/resources/
    └── application.properties     # Config BD, JWT secret, Cloudinary

ayniperu-frontend/                 # Frontend Angular
├── src/app/
│   ├── core/
│   │   ├── guards/                # Route guards (auth, admin, voluntario)
│   │   ├── interceptors/          # JWT HTTP Interceptor
│   │   ├── models/                # TypeScript interfaces (usuario, actividad, etc.)
│   │   ├── pipes/                 # Pipes (filter)
│   │   └── services/              # Servicios HTTP (auth, actividad, donacion, etc.)
│   ├── features/
│   │   ├── actividades/           # Lista y detalle de actividades
│   │   ├── admin/                 # Dashboard, CRUDs (actividades, usuarios, aliados, etc.)
│   │   ├── auth/                  # Login
│   │   ├── contacto/              # Página de contacto
│   │   ├── donar/                 # Donaciones (beneficiarios públicos)
│   │   ├── home/                  # Landing page
│   │   └── voluntario/            # Perfil, mis actividades, mis donaciones
│   └── shared/                    # Navbar, Footer, Modales (login, register)
└── src/environments/              # Config API URL (dev/prod)
```

## 🏗 Arquitectura

```
┌─────────────┐     HTTP/JSON      ┌───────────────────┐     JDBC      ┌─────────┐
│  Angular 21  │ ◄──────────────► │  Spring Boot API   │ ◄──────────► │  MySQL  │
│  (Standalone) │    JWT Bearer     │  localhost:8080    │              │  InnoDB │
└─────────────┘                    └───────────────────┘              └─────────┘
       │                                    │
       │ Lazy Loading                       │ Capas:
       │ Route Guards                       │ ┌──────────┐ ┌──────────┐
       │ RxJS BehaviorSubject               │ │ Security │ │ Controller│
       │ HTTP Interceptor (JWT)             │ │ (JWT     │ │ (REST)   │
                                           │ │  Filter) │ └────┬─────┘
                                           │ └──────────┘      │
                                           │ ┌──────────┐ ┌────┴─────┐
                                           │ │ Service  │ │ Repository│
                                           │ │ (Impl)   │ │ (DAO)    │
                                           │ └──────────┘ └──────────┘
```

**Patrones de diseño aplicados:**

- **DAO (Data Access Object):** Repositorios Spring Data JPA encapsulan el acceso a datos con métodos como `findByEstadoIn`, `findByUsuarioId`, `existsByVoluntarioAndActividad`
- **DTO (Data Transfer Object):** Separación de modelos de dominio vs. modelos de API (LoginRequestDTO, AuthResponseDTO, ActividadCreateDTO, etc.)
- **Service Layer:** Interfaces (`UsuarioService`, `ActividadService`) separadas de implementaciones para desacoplar la lógica de negocio
- **Builder:** Lombok `@Builder` en entidades y DTOs para construcción fluida de objetos
- **Filter Chain (Proxy):** `JwtAuthFilter` como `OncePerRequestFilter` intercepta cada petición HTTP antes de llegar al controlador
- **Strategy / Factory:** `DaoAuthenticationProvider` con `PasswordEncoder` configurable (BCrypt)
- **Singleton:** Todos los beans Spring (`@Service`, `@Repository`, `@Component`) son singletons por defecto

**Seguridad:**
- Autenticación stateless con JWT (HS256, 24h expiración)
- Contraseñas hasheadas con BCrypt (strength 12 en admin, 10 en usuarios)
- Autorización por roles via `@PreAuthorize("hasRole('ADMIN')")` y route guards en frontend
- CORS whitelist para origen específico (`localhost:4200`)
- Soft delete con flags booleanos en lugar de eliminación física

**Base de datos:**
- Motor InnoDB con transacciones ACID y claves foráneas con `ON DELETE CASCADE`
- Constraints únicos compuestos (username, email, dni, voluntario+actividad)
- `ddl-auto=validate` para evitar que Hibernate modifique el esquema existente

## 🚀 Requisitos Previos

- **Java 17** (JDK 17+)
- **Node.js 20+** (npm 10+)
- **MySQL 8+** con base de datos creada
- **Maven 3.8+** (incluye wrapper `mvnw`)
- **IDE** (IntelliJ IDEA, VS Code, Eclipse)
- **Git** para clonar el repositorio

## 🔧 Configuración y Ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/ayni-peru.git
cd ayni-peru

# 2. Crear la base de datos MySQL
mysql -u root -p -e "CREATE DATABASE ayniperu_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 3. Configurar backend (renombrar y editar application.properties.example)
cp ayniperu/src/main/resources/application.properties.example ayniperu/src/main/resources/application.properties
#    spring.datasource.username=tu_usuario
#    spring.datasource.password=tu_contraseña
#    jwt.secret=tu_clave_secreta_base64
#    cloudinary.cloud-name=tu_cloud
#    cloudinary.api-key=tu_key
#    cloudinary.api-secret=tu_secret

# 5. Iniciar el backend
cd ayniperu
./mvnw spring-boot:run

# 6. Iniciar el frontend (nueva terminal)
cd ayniperu-frontend
npm install
ng serve

# 7. Abrir en el navegador
#    Frontend: http://localhost:4200
#    Backend API: http://localhost:8080
```

> **Nota:** Reemplaza `tu_usuario`, `tu_contraseña` y las credenciales de Cloudinary con tus propios valores. No uses las credenciales por defecto en producción. Las tablas se crean automáticamente con `ddl-auto=update` (configurado en `application.properties.example`). El esquema completo con datos de ejemplo se provee bajo solicitud.
