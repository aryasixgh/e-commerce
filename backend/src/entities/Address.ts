import {
  Collection,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from "typeorm";
import { User } from "./User";

@Entity("address")
export class Address {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar" })
  addressLine!: string;

  @Column({ type: "int" })
  pincode!: number;

  // Many side of User -> Address (fk)
  @ManyToOne(() => User, (user) => user.address)
  @JoinColumn({ name: "user_id" })
  user!: User;
}
