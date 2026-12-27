import { IsInt, IsPositive, isPositive, IsString, length, Length } from "class-validator";

export class createPropertyDto {
    @IsString()
    @Length(2, 50)//{groups: ['create']}
    // @Length(1, 50, {groups: ['update']})
    name: string;
    
    @IsString()//{always: true}
    description: string;

    @IsInt() //{always: true}
    @IsPositive()
    price: number;

    
}