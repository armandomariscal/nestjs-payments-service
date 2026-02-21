import { Controller, Post, Body, Param } from '@nestjs/common';
import { CreatePaymentUseCase } from '../application/use-cases/create-payment.use-case';
import { CreatePaymentDto } from '../application/use-cases/create-payment.dto';
import { ConfirmPaymentUseCase } from '../application/use-cases/confirm-payment.use-case';

@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly createPaymentUseCase: CreatePaymentUseCase,
    private readonly confirmPaymentUseCase: ConfirmPaymentUseCase
  ) {}

  @Post()
  async create(@Body() dto: CreatePaymentDto) {
    return this.createPaymentUseCase.execute(dto);
  }

  @Post(':id/confirm')
  async confirm(@Param('id') id: string) {
    return this.confirmPaymentUseCase.execute(+id);
  }
}