import { Body, Controller, Get, Header, Headers, Param, ParseBoolPipe, ParseIntPipe, Patch, Post, Query, UsePipes, ValidationPipe } from '@nestjs/common';

import { createPropertyDto } from './dto/createProperty.dto.js';
import { IdIntDto } from './dto/IdInt.dto.js';
import { HeaderDto } from './dto/header.dto.js';

@Controller('property')
export class PropertyController {
    @Get()
    findAll(): string {
        return 'This action returns all property';
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number, @Query('sort', ParseBoolPipe) sort: boolean): string {
        // console.log('id', id);
        console.log('typeof id', typeof id);
        // console.log('sort', sort);
        console.log('typeof sort', typeof sort);
        return `This action returns a #${id} property`;
    }

    @Post()
    // @UsePipes(new ValidationPipe({whitelist: true})) // forbidNonWhitelisted: true
    // có thể nhét luôn ValidationPipe vào decorator Body luôn giống như ParseIntpipe
    Create(@Body() body: createPropertyDto) {
        return body;
    }

    @Patch(':id')
    // custom validation pipe có thể nhét luôn vào decorator Param giống như ParseIntPipe
    Update(
        @Body() body: createPropertyDto, 
        @Param() id: IdIntDto,// this just a custom validation pipe, can use numbe instead
        @Headers() headers: HeaderDto // 'host' 
    ) { 
        console.log('idurl', id);
        return headers;
    }
}
