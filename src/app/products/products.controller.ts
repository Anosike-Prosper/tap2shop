import { Controller, Param, UseGuards } from '@nestjs/common';
import { Body, Post, Get, Patch, Delete } from '@nestjs/common';
import { CreateProductService } from './services/create-product.service';
import { GetProductService } from './services/get-product.service';
import { GetAllProductService } from './services/get-all-products.service';
import { DeleteProductService } from './services/delete-product.service';
import { UpdateProductService } from './services/update-product.service';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/enums/user-type.enum';
import { RolesGuard } from '../../common/guards/roles.guard';
import { User } from '../users/entities/user.entity';
import { CurrentUser } from '../auth/decorators/current-user.decorators';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('api/products')
export class ProductsController {
  constructor(
    private readonly createProductService: CreateProductService,
    private readonly getProductService: GetProductService,
    private readonly getAllProductsService: GetAllProductService,
    private readonly deleteProductService: DeleteProductService,
    private readonly updateProductService: UpdateProductService,
  ) {}

  @Post()
  async createProduct(
    @CurrentUser() user: User,
    @Body() body: CreateProductDto,
  ) {
    const product = await this.createProductService.create(user, body);
    return { success: true, message: 'Product created', data: product };
  }

  @Get()
  async getAllProducts() {
    const data = await this.getAllProductsService.getAllProducts();
    return { success: true, message: 'Products retrieved', data: data };
  }

  @Get(':productId')
  async getProductById(@Param('productId') productId: number) {
    const product = await this.getProductService.getProductById(productId);
    return { success: true, message: 'Product retrieved', data: product };
  }

  @Delete(':productId')
  async deleteProduct(@Param('productId') productId: number) {
    await this.deleteProductService.delete(productId);
    return { success: true, message: 'Product deleted successfully' };
  }

  @Patch(':productId')
  async updateProduct(
    @Param('productId') productId: number,
    @Body() body: UpdateProductDto,
  ) {
    const data = await this.updateProductService.update(productId, body);
    return {
      success: true,
      message: 'Product updated successfully',
      data: data,
    };
  }
}
