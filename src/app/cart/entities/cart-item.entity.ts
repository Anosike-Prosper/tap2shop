import { Cart } from './cart.entity';
import { Product } from 'src/app/products/entities/product.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

@Entity()
export class CartItem {
  @PrimaryGeneratedColumn()
  id!: number;

  // this line lives inside one basket
  @ManyToOne(() => Cart, (cart) => cart.items, { onDelete: 'CASCADE' })
  cart!: Cart;

  // this line points at one product on the shelf
  @ManyToOne(() => Product, { eager: true })
  product!: Product;

  @Column()
  quantity!: number;
}
