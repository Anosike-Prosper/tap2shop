import { User } from 'src/app/users/entities/user.entity';
import { CartItem } from './cart-item.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class Cart {
  @PrimaryGeneratedColumn()
  id!: number;

  // one basket belongs to one user
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user!: User;

  // one basket holds many lines (teddy line, car line...)
  @OneToMany(() => CartItem, (item) => item.cart, { cascade: true })
  items!: CartItem[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
