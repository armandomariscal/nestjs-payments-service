import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Payments Service - microservicio de aprendizaje en NestJS y NATS, relacionado con Orders Service para la gestión de pagos y actualización de órdenes.';
  }
}
