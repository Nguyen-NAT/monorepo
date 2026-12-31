import { Body, Controller, Delete, Get, Param, ParseBoolPipe, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';

import { createPropertyDto } from './dto/createProperty.dto.js';
import { IdIntDto } from './dto/IdInt.dto.js';
import { HeaderDto } from './dto/header.dto.js';
import { ReqHeader } from '../../pipes/reqHeader.js';
import { PropertyService } from './property.service.js';
import { updatePropertyDto } from './dto/updateProperty.dto.js';

@Controller('property')
export class PropertyController {

    constructor(private propertyService: PropertyService) {
        
    }


    @Get()
    findAll() {
        // return 'This action returns all property';
        // sử dụng inject service để gọi hàm findAll
        return this.propertyService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) { //  @Query('sort', ParseBoolPipe) sort: boolean
        return this.propertyService.findOne(id);
    }

    @Post()
    // @UsePipes(new ValidationPipe({whitelist: true})) // forbidNonWhitelisted: true
    // có thể nhét luôn ValidationPipe vào decorator Body luôn giống như ParseIntpipe
    Create(@Body() body: createPropertyDto) {
        return this.propertyService.create(body);
    }

    @Patch(':id')
    // custom validation pipe có thể nhét luôn vào decorator Param giống như ParseIntPipe
    Update(
        @Body() body: updatePropertyDto, 
        @Param('id', ParseIntPipe) id: number,
        // @ReqHeader(HeaderDto) header: HeaderDto
    ) { 
        return this.propertyService.update(id, body);
    }


    @Delete(':id')
    Delete(@Param('id', ParseIntPipe) id: number) {
        return this.propertyService.delete(id);
    }
}
