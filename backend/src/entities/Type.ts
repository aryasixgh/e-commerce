import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Category } from "./Category";

@Entity("type")
export class Type {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar" })
  description!: string;

  //   One side for Type -> Category
  @OneToMany(() => Category, (category) => category.type)
  categories!: Category[];
}
