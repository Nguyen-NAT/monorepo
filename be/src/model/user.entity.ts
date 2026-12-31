import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Relation } from "typeorm";
import { Property } from "./property.entity.js";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({nullable: false})
    firstName: string;

    @Column({nullable: false})
    lastName: string;

    @Column({nullable: true})
    email: string;

    @CreateDateColumn()
    createdAt: Date;

   @OneToMany(() => Property, (property) => property.user)
//    @JoinColumn() dùng cái này cho bên cầm FK
   properties: Relation<Property>[];
} 