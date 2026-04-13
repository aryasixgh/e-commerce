import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  NumericType,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Product } from "./Product";
import { Order } from "./Order";

@Entity("order_item")
export class OrderItem {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  quantity!: number;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  priceAtPurchase!: number;

  // Many side of Product -> Order-Item (fk)
  @ManyToOne(() => Product, (product) => product.orderItem)
  @JoinColumn({ name: "product_id" })
  product!: Product;

  // Many side of Order -> Order-Item (fk)
  @ManyToOne(() => Order, (order) => order.orderItem)
  @JoinColumn({ name: "order_id" })
  order!: Order;
}
