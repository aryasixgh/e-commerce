import { SrvRecord } from "node:dns";
import {
  Column,
  Entity,
  OneToMany,
  PrimaryColumn,
  PrimaryGeneratedColumn,
} from "typeorm";
import { AttributeOptions } from "./AttributeOptions";

@Entity("attribute")
export class Attribute {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  name!: string;

  //   One side of Attribute -> Attribute-Options
  @OneToMany(
    () => AttributeOptions,
    (attributeOptions) => attributeOptions.attribute,
  )
  attributeOptions!: AttributeOptions[];
}
