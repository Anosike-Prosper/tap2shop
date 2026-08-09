import { Module } from '@nestjs/common';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cart-item.entity';
import { Product } from '../products/entities/product.entity';
import { AddToCartService } from './services/add-to-cart.services';
import { GetCartService } from './services/get-cart.service';
import { RemoveCartItemService } from './services/remove-cart-item.service';
import { UpdateCartItemService } from './services/update-cart-item.service';
import { ClearCartService } from './services/clear-cart.service';
import { CartController } from './cart.controller';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Cart, CartItem, Product])],
  controllers: [CartController],
  providers: [
    AddToCartService,
    GetCartService,
    RemoveCartItemService,
    UpdateCartItemService,
    ClearCartService,
  ],

  exports: [GetCartService, ClearCartService],
})
export class CartModule {}
