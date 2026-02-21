import { Module } from '@nestjs/common';
import { PaymentsController } from './presentation/payments.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { PaymentsEventsListener } from './events/payments-events.listener';
import { NatsModule } from '../nats/nats.module';
import { CreatePaymentUseCase } from './application/use-cases/create-payment.use-case';
import { ConfirmPaymentUseCase } from './application/use-cases/confirm-payment.use-case';

@Module({
  imports: [PrismaModule, NatsModule],
  controllers: [PaymentsController],
  providers: [
    CreatePaymentUseCase,
    ConfirmPaymentUseCase,
    PaymentsEventsListener,
  ],
})
export class PaymentsModule {}