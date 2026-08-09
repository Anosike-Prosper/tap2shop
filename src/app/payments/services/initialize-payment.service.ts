import { Injectable, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { randomUUID } from 'crypto';
import { Payment, PaymentStatus } from '../entities/payment.entity';
import { User } from 'src/app/users/entities/user.entity';

@Injectable()
export class InitializePaymentService {
  constructor(
    @InjectRepository(Payment) private paymentRepo: Repository<Payment>,
    private config: ConfigService,
  ) {}

  async initialize(user: User, amountNaira: number) {
    const reference = `PS_${randomUUID()}`;
    const amountKobo = amountNaira * 100; // ← the kobo gotcha!

    // 1. save our own record FIRST (status pending)
    await this.paymentRepo.save(
      this.paymentRepo.create({
        reference,
        amount: amountKobo,
        status: PaymentStatus.PENDING,
        user,
      }),
    );

    // 2. tell Paystack the amount
    const res = await fetch(
      `${this.config.get('PAYSTACK_BASE_URL')}/transaction/initialize`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.config.get('PAYSTACK_SECRET_KEY')}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.email,
          amount: amountKobo,
          reference,
        }),
      },
    );

    const data = await res.json();
    if (!data.status) {
      throw new BadRequestException(data.message || 'Could not start payment');
    }

    // 3. hand the "doorway link" back to the frontend
    return {
      authorization_url: data.data.authorization_url,
      reference,
    };
  }
}
