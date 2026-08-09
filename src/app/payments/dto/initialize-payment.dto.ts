import { IsInt, IsPositive } from 'class-validator';

export class InitializePaymentDto {
  @IsInt()
  @IsPositive()
  amount!: number; // amount in NAIRA (we convert to kobo for Paystack)
}
