import {
  Collection,
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  NumericType,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Product } from "./Product";
import { User } from "./User";

@Entity("cart_item")
export class CartItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  itemQuantity!: number;

  @Column({ type: "date" })
  addedOn!: Date;

  // Many side of Product -> Cart-Item (fk)
  @ManyToOne(() => Product, (product) => product.cartItem)
  @JoinColumn({ name: "product_id" })
  product!: Product;

  // Many side of User -> Cart-Item (fk)
  @ManyToOne(() => User, (user) => user.cartItem)
  @JoinColumn({ name: "user_id" })
  user!: User;
}
