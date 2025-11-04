import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm";

@Entity()
export class Task {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  username!: string;

  @Column()
  email!: string;

  @Column("text")
  text!: string;

  @Column({ default: false })
  done!: boolean;

  @Column({ default: false })
  editedByAdmin!: boolean;

  @CreateDateColumn()
  createdAt!: Date;
}
