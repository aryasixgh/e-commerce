import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  NumericType,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { SubCategory } from "./SubCategory";
import { CartItem } from "./CartItem";
import { OrderItem } from "./OrderItem";
import { AttributeOptions } from "./AttributeOptions";
import { Reviews } from "./Reviews";
import { cp } from "node:fs";

@Entity("product")
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "decimal", precision: 10, scale: 2 })
  price!: number;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar" })
  description!: string;

  @Column({ type: "varchar" })
  imageUrl!: string;

  @Column({ type: "int" })
  stockQuantity!: number;

  //   @Column({ type: "boolean", default: false })
  //   deleted!: boolean;
  @DeleteDateColumn()
  deletedAt!: Date;

  @CreateDateColumn({ type: "date" })
  createdAt!: Date;

  //  One Side of Product -> Cart-Item
  @OneToMany(() => CartItem, (cartItem) => cartItem.product)
  cartItem!: CartItem[];

  // One Side of Product -> Order-Item
  @OneToMany(() => OrderItem, (orderItem) => orderItem.product)
  orderItem!: OrderItem[];

  // One Side of Product -> Reviews
  @OneToMany(() => Reviews, (reviews) => reviews.product)
  reviews!: Reviews[];

  // Many side of Sub-category -> product (fk)
  @ManyToOne(() => SubCategory, (subCategory) => subCategory.products)
  @JoinColumn({ name: "sub_category" })
  subCategory!: SubCategory;

  //   Many to Many for Attribute-Options -> Products
  @ManyToMany(
    () => AttributeOptions,
    (attributeOptions) => attributeOptions.products,
  )
  @JoinTable({
    name: "product_attributes",
    joinColumn: { name: "product_id", referencedColumnName: "id" },
    inverseJoinColumn: {
      name: "attribute_option_id",
      referencedColumnName: "id",
    },
  })
  attributeOptions!: AttributeOptions[];
}
