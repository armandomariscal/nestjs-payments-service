import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { NatsService } from '../../../nats/nats.service';

@Injectable()
export class ConfirmPaymentUseCase {
  constructor(private prisma: PrismaService, private nats: NatsService) {}

  async execute(paymentId: number) {
    const payment = await this.prisma.payment.findUnique({ where: { id: paymentId } });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (payment.status !== 'PENDING') {
      throw new BadRequestException(`Cannot confirm a payment with status ${payment.status}`);
    }

    const updated = await this.prisma.payment.update({
      where: { id: paymentId },
      data: { status: 'CONFIRMED', updatedAt: new Date() },
    });

    this.nats.publish('payments.confirmed', updated);

    return updated;
  }
}