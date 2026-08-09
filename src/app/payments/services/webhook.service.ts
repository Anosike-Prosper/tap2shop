import { Injectable, RawBodyRequest } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as crypto from 'crypto';
import { Payment } from '../entities/payment.entity';
import { VerifyPaymentService } from './verify-payment.service';

@Injectable()
export class WebhookService {
  constructor(
    @InjectRepository(Payment) private paymentRepo: Repository<Payment>,
    private config: ConfigService,
    private verifyPaymentService: VerifyPaymentService, // reuse fulfillPayment
  ) {}

  async handle(rawBody: Buffer, parsedBody: any, signature: string) {
    // Step 2 — is this REALLY Paystack? (the secret handshake 🔒)
    const secret = this.config.get('PAYSTACK_SECRET_KEY');
    const hash = crypto
      .createHmac('sha512', secret)
      .update(rawBody)
      .digest('hex');
    if (hash !== signature) return; // faker → ignore

    // Step 3 — only care about successful charges
    if (parsedBody.event !== 'charge.success') return;

    // Step 4 — find our note
    const reference = parsedBody.data.reference;
    const payment = await this.paymentRepo.findOne({
      where: { reference },
      relations: ['user'],
    });

    // Steps 5 & 6 — fulfill (fulfillPayment already handles "don't do it twice")
    if (payment) {
      await this.verifyPaymentService.fulfillPayment(payment);
    }
  }
}
