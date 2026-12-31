import { IsBoolean, IsNumber, isNumber, IsPositive } from "class-validator";
import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, type Relation } from "typeorm";
import { Property } from "./property.entity.js";

@Entity()
export class PropertyFeature {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    @IsNumber()
    @IsPositive()
    bedrooms: number;
    
    @Column()
    @IsNumber()
    @IsPositive()
    bathrooms: number;

    @Column()
    @IsNumber()
    @IsPositive()
    parkingSpots: number;

    @Column()
    @IsNumber()
    @IsPositive()
    area: number;

    @Column({default: false})
    @IsBoolean()
    hasPool: boolean;

    @Column({default: false})
    @IsBoolean()
    hasYard: boolean;
    
    @Column({default: false})
    @IsBoolean()
    hasBalcony: boolean;
    
    //FK
    @OneToOne(()=>Property, property => property.propertyFeature)// 2 ways relationship
    @JoinColumn() // dùng cái này cho bên cầm FK
    property: Relation<Property>;

}