import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Property } from '../entities/property.entity.js';
import { Repository } from 'typeorm/repository/Repository.js';
import { createPropertyDto } from './dto/createProperty.dto.js';
import { updatePropertyDto } from './dto/updateProperty.dto.js';

@Injectable()
export class PropertyService {
    // constructor này sẽ inject repository của entity Property vào service này, để service này có thể
    //  sử dụng các hàm của repository property để thao tác với database
    constructor(@InjectRepository(Property) private propertyRepo: Repository<Property>) {}

    async findAll(){
        // return await this.propertyRepo.find();
        const properties = await this.propertyRepo.find();
        if (!properties || properties.length === 0) {
            throw new Error('No properties found');
        }
        return properties;
    };
    async findOne(id: number){
        // return await this.propertyRepo.findOne({ where: { id } });
        // another way to handle the findOne method with error handling
        const property = await this.propertyRepo.findOne({ where: { id } });
        if (!property) {
            throw new Error(`Property with id ${id} not found`);
        }
        return property;
    };
    async create(dto : createPropertyDto){
        return await this.propertyRepo.save(dto); 
    };
    async update(id: number, dto: updatePropertyDto){
        const property = await this.propertyRepo.findOne({ where: { id } });
        if (!property) {
            throw new Error(`Property with id ${id} not found`);
        }
        // update the property with the new values from the dto
        // but if we have 1mil element this will patch that 1 mil element, -> our server cooked
        // property.name = dto.name;
        // property.description = dto.description;
        // property.price = dto.price;
        // return await this.propertyRepo.save(property);

        // another way to update the property with the new values from the dto
        return await this.propertyRepo.update({id}, dto); 
        // {id} = {id: id}  // update({id}, dto) = update({id: id}, dto)
        
    };
 

    async delete(id: number){
        const property = await this.propertyRepo.findOne({ where: { id } });
        if (!property) {
            throw new Error(`Property with id ${id} not found`);
        }
        return await this.propertyRepo.delete(property);
    };
}
