import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, type Relation, OneToMany, ManyToOne } from 'typeorm';
import { PropertyFeature } from './popertyFreature.entity.js';
import { User } from './user.entity.js';
@Entity()
export class Property {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column({default: 0})
    price: number;

    // FK
    @OneToOne(
        () => PropertyFeature, 
        propertyFeature => propertyFeature.property, 
        { cascade: true })
    propertyFeature: Relation<PropertyFeature>;

    // FK
    @ManyToOne(()=> User, (user) => user.properties)
    user: Relation<User>;
}