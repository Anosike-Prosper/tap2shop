import { Body, Injectable } from '@nestjs/common';
import { CreateProductDto } from '../dto/create-product.dto';
import { Product } from '../entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ConflictException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from 'src/app/users/entities/user.entity';

@Injectable()
export class CreateProductService {
  constructor(
    @InjectRepository(Product) private productRepository: Repository<Product>,
  ) {}

  async create(user: User, @Body() dto: CreateProductDto) {
    const productExist = await this.checkProductExist(dto.name);
    if (productExist) {
      throw new ConflictException('Product with this name already exists');
    }
    const product = this.productRepository.create({
      name: dto.name,
      description: dto.description,
      price: dto.price,
      qty: dto.qty,
      createdBy: user,
    });
    return this.productRepository.save(product);
  }

  async checkProductExist(name: string) {
    const product = await this.productRepository.findOne({
      where: { name: name },
    });

    return product;
  }
}
