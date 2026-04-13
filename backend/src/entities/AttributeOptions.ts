import {
  Column,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Attribute } from "./Attribute";
import { Product } from "./Product";

@Entity("attribute_options")
export class AttributeOptions {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  value!: string;

  // Many side of Attribute -> Attribute-Options (fk)
  @ManyToOne(() => Attribute, (attribute) => attribute.attributeOptions)
  @JoinColumn({ name: "attribute_options" })
  attribute!: Attribute;

  // Many to Many for Attribute-Options -> Products
  @ManyToMany(() => Product, (product) => product.attributeOptions)
  products!: Product[];
}
