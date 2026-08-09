import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  HttpCode,
  Req,
  Headers,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorators';
import { User } from '../users/entities/user.entity';
import { VerifyPaymentService } from './services/verify-payment.service';
import { CheckoutService } from './services/checkout.service';
import { WebhookService } from './services/webhook.service';
import type { RawBodyRequest } from '@nestjs/common';

@Controller('api/payments')
export class PaymentsController {
  constructor(
    private readonly verifyPaymentService: VerifyPaymentService,
    private readonly checkoutService: CheckoutService,
    private readonly webhookService: WebhookService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post('checkout')
  async checkout(@CurrentUser() user: User) {
    const data = await this.checkoutService.checkout(user);
    return { success: true, message: 'Checkout initialized', data };
  }

  @UseGuards(JwtAuthGuard)
  @Get('verify/:reference')
  async verify(@Param('reference') reference: string) {
    const data = await this.verifyPaymentService.verify(reference);
    return { success: true, message: 'Payment verified', data };
  }

  @Post('webhook') // 👈 NO guard — public for Paystack
  @HttpCode(200) // always reply 200 fast
  async webhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers('x-paystack-signature') signature: string,
  ) {
    if (!req.rawBody) return;
    await this.webhookService.handle(req.rawBody, req.body, signature);
    return { received: true };
  }
}
