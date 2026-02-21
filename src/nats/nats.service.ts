import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { connect, NatsConnection, StringCodec, Subscription } from 'nats';

@Injectable()
export class NatsService implements OnModuleInit, OnModuleDestroy {
  private nc: NatsConnection;
  private sc = StringCodec();

  async onModuleInit() {
    this.nc = await connect({ servers: 'nats://localhost:4222' });
    console.log('Connected to NATS');
  }

  async onModuleDestroy() {
    if (this.nc) await this.nc.close();
    console.log('Disconnected from NATS');
  }

  publish(subject: string, payload: any) {
    if (!this.nc) throw new Error('NATS not connected');
    this.nc.publish(subject, this.sc.encode(JSON.stringify(payload)));
  }

  subscribe(subject: string, callback: (msg: any) => void): Subscription {
    if (!this.nc) throw new Error('NATS not connected');
    const sub = this.nc.subscribe(subject);
    (async () => {
      for await (const m of sub) {
        callback(JSON.parse(this.sc.decode(m.data)));
      }
    })();
    return sub;
  }
}