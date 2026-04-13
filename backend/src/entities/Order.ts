import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./User";
import { OrderItem } from "./OrderItem";

export enum PaymentMethod {
  CREDITCARD = "CREDITCARD",
  DEBITCARD = "DEBITCARD",
  COD = "COD",
  BANKTRANSFER = "BANKTRANSFER",
}

export enum OrderStatus {
  PENDING = "PENDING",
  PAID = "PAID",
  SHIPPED = "SHIPPED",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
  REFUNDED = "REFUNDED",
  EXPIRED = "EXPIRED",
}
@Entity("order")
export class Order {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: "simple-enum",
    enum: PaymentMethod,
    default: PaymentMethod.CREDITCARD,
  })
  paymentMethod!: PaymentMethod;

  @Column({ type: "date" })
  createdAt!: Date;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  subTotal!: number;

  @Column({
    type: "simple-enum",
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status!: OrderStatus;

  //   One side of Order-Item
  @OneToMany(() => OrderItem, (orderItem) => orderItem.order)
  orderItem!: OrderItem[];

  //   Many side of User -> Order (fk)
  @ManyToOne(() => User, (user) => user.order)
  @JoinColumn({ name: "user_id" })
  user!: User;
}
