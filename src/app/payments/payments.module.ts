import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Payment } from './entities/payment.entity';
import { InitializePaymentService } from './services/initialize-payment.service';
import { VerifyPaymentService } from './services/verify-payment.service';
import { CartModule } from '../cart/cart.module';
import { CheckoutService } from './services/checkout.service';
import { WebhookService } from './services/webhook.service';

@Module({
  imports: [TypeOrmModule.forFeature([Payment]), CartModule],
  controllers: [PaymentsController],
  providers: [
    InitializePaymentService,
    VerifyPaymentService,
    CheckoutService,
    WebhookService,
  ],
})
export class PaymentsModule {}
