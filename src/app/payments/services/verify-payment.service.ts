import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClearCartService } from 'src/app/cart/services/clear-cart.service';
import { Payment, PaymentStatus } from '../entities/payment.entity';

@Injectable()
export class VerifyPaymentService {
  constructor(
    @InjectRepository(Payment) private paymentRepo: Repository<Payment>,
    private config: ConfigService,
    private clearCartService: ClearCartService,
  ) {}

  async verify(reference: string) {
    const payment = await this.paymentRepo.findOne({
      where: { reference },
      relations: ['user'],
    });
    if (!payment) throw new NotFoundException('Payment not found');

    // ask Paystack the truth
    const res = await fetch(
      `${this.config.get('PAYSTACK_BASE_URL')}/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${this.config.get('PAYSTACK_SECRET_KEY')}`,
        },
      },
    );

    const data = await res.json();

    if (data.status && data.data.status === 'success') {
      this.fulfillPayment(payment); // mark as success and clear cart--- shared logic
    } else {
      payment.status = PaymentStatus.FAILED;
      await this.paymentRepo.save(payment);
    }

    return { status: payment.status };
  }

  // 👇 the "what happens on success" logic — used by BOTH verify and webhook
  async fulfillPayment(payment: Payment) {
    if (payment.status === PaymentStatus.SUCCESS) return; // idempotent: already done → stop
    payment.status = PaymentStatus.SUCCESS;
    await this.paymentRepo.save(payment);
    await this.clearCartService.clear(payment.user);
  }
}
