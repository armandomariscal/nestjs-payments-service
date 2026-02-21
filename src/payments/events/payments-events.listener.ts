import { Injectable, OnModuleInit } from '@nestjs/common';
import { NatsService } from '../../nats/nats.service';

@Injectable()
export class PaymentsEventsListener implements OnModuleInit {
  constructor(private nats: NatsService) {}

  onModuleInit() {
    this.nats.subscribe('payments.created', (msg) => {
      console.log('Evento de orden recibido:', msg);
    });
  }
}