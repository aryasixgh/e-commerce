import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { Type } from "./Type";
import { SubCategory } from "./SubCategory";

@Entity("category")
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar" })
  description!: string;

  // Many side for Type -> Category
  @ManyToOne(() => Type, (type) => type.categories)
  @JoinColumn({ name: "type_id" })
  type!: Type;

  // One side for Category -> Sub-Category
  @OneToMany(() => SubCategory, (subCategory) => subCategory.category)
  subCategories!: SubCategory[];
}
