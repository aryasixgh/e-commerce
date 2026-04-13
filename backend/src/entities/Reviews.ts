import { CONNREFUSED } from "node:dns";
import {
  Check,
  Collection,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Product } from "./Product";

@Entity("reviews")
@Check(`"rating" <= 5`)
@Check(`"rating" > 0`)
export class Reviews {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "date" })
  dateAdded!: Date;

  @Column({ type: "int" })
  rating!: number;

  @Column({ type: "varchar" })
  description!: string;

  // Many side of Product -> Reviews
  @ManyToOne(() => Product, (product) => product.reviews)
  @JoinColumn({ name: "product_id" })
  product!: Product;
}
