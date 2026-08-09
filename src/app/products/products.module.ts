import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsController } from './products.controller';
import { Product } from './entities/product.entity';
import { CreateProductService } from './services/create-product.service';
import { GetProductService } from './services/get-product.service';
import { GetAllProductService } from './services/get-all-products.service';
import { UpdateProductService } from './services/update-product.service';
import { DeleteProductService } from './services/delete-product.service';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  controllers: [ProductsController],
  providers: [
    CreateProductService,
    GetProductService,
    GetAllProductService,
    UpdateProductService,
    DeleteProductService,
  ],
})
export class ProductsModule {}
