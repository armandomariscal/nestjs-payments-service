import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { NatsService } from '../../../nats/nats.service';
import { CreatePaymentDto } from './create-payment.dto';

@Injectable()
export class CreatePaymentUseCase {
  constructor(private prisma: PrismaService, private nats: NatsService) {}

  async execute(dto: CreatePaymentDto) {
    const payment = await this.prisma.payment.create({ data: dto });
    this.nats.publish('payments.created', payment);
    return payment;
  }
}