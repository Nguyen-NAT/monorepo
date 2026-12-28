import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, type Relation } from 'typeorm';
import { PropertyFeature } from './popertyFreature.entity.js';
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
}