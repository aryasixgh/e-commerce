import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { CartItem } from "./CartItem";
import { Order } from "./Order";
import { Address } from "./Address";

export enum UserRole {
  ADMIN = "ADMIN",
  CUSTOMER = "CUSTOMER",
}

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", nullable: false })
  name!: string;

  @Column({ type: "varchar", nullable: false, unique: true })
  email!: string;

  @Column({ type: "varchar", nullable: false, select: false })
  passwordHash!: string;

  @Column({ type: "simple-enum", enum: UserRole, default: UserRole.CUSTOMER })
  role!: UserRole;

  @CreateDateColumn()
  createdAt!: Date;

  @Column({ default: false })
  isLocked!: boolean;

  // One side of User -> Cart-Item
  @OneToMany(() => CartItem, (cartItem) => cartItem.user)
  cartItem!: CartItem[];

  // One side of User -> Order
  @OneToMany(() => Order, (order) => order.user)
  order!: Order[];

  // One side of User -> Adress
  @OneToMany(() => Address, (address) => address.user)
  address!: Address[];
}
