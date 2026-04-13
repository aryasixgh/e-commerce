import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Category } from "./Category";
import { Product } from "./Product";

@Entity("sub_category")
export class SubCategory {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar" })
  description!: string;

  // One side for Sub-Category -> Product (fk)
  @OneToMany(() => Product, (product) => product.subCategory)
  products!: Product[];

  // Many side for Category -> Sub-Category
  @ManyToOne(() => Category, (category) => category.subCategories)
  @JoinColumn({ name: "category_id" })
  category!: Category;
}
