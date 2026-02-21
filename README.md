# NestJS Payments Service

Este microservicio forma parte de una arquitectura de microservicios separada, implementado en **NestJS** y destinado a manejar los pagos de órdenes.  
Se ha separado de `orders-service` por **razones profesionales y de escalabilidad**, manteniendo cada microservicio enfocado en su dominio:

- `orders-service`: gestión de órdenes.  
- `payments-service`: gestión de pagos.  

Ambos microservicios se comunican mediante **NATS** y comparten la misma base de datos PostgreSQL para persistencia, pero no acceden directamente a las tablas del otro servicio, manteniendo la **independencia y la modularidad**.

---

## Características principales

- **TypeScript estricto (solo en orders-service)**: el microservicio `payments-service` se mantiene **sin strict mode** de manera intencional para fines didácticos y comparación con `orders-service`, que sí usa strict mode para garantizar máxima seguridad de tipos.
- **Validación con `class-validator`**: los eventos entrantes se validan mediante DTOs antes de procesarse.  
- **Arquitectura modular**: la aplicación está organizada en módulos (`orders`, `nats`, etc.) para mantener separación de responsabilidades.  
- **Repository pattern**: el acceso a la base de datos está abstraído mediante Prisma (y se puede encapsular en interfaces para pruebas unitarias).  
- **Manejo correcto de errores**: se usan excepciones y logs claros para manejar fallos de forma segura.  
- **Dockerfile funcional**: el microservicio puede ejecutarse dentro de un contenedor Docker de manera independiente.  
- **docker-compose**: incluye:
  - Servicio (`payments-service`)  
  - Base de datos PostgreSQL  
  - Servidor NATS para la comunicación entre microservicios

---

## Relación con `orders-service`

1. Cuando un pago es confirmado, `payments-service` publica un evento `payments.confirmed` en NATS.  
2. `orders-service` escucha este evento y actualiza el estado de la orden a `PAID`.  
3. Cada microservicio mantiene su propia lógica y datos, evitando acoplamiento directo.

---

## Instalación y ejecución

1. Clonar el repositorio:  

```bash
git clone https://github.com/armandomariscal/nestjs-payments-service.git
cd nestjs-payments-service

npm install

docker-compose up -d

npm run start:dev

nestjs-payments-service/
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   ├── nats/
│   │   ├── nats.module.ts
│   │   └── nats.service.ts
│   ├── payments/
│   │   ├── application/
│   │   │   ├── use-cases/
│   │   │   │   └── confirm-payment.use-case.ts
│   │   └── payments.module.ts
│   └── prisma/
│       ├── prisma.module.ts
│       └── prisma.service.ts
├── Dockerfile
└── docker-compose.yml

```

## Notas adicionales

- Cada microservicio es independiente, permitiendo escalabilidad y despliegues separados.
- La comunicación mediante NATS asegura eventual consistency entre pagos y órdenes.
- La validación de eventos y la idempotencia aseguran que los eventos duplicados no afecten la base de datos.