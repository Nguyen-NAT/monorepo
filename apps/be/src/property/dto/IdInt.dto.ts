import { IsInt, IsPositive } from "class-validator";
export class IdIntDto {
    @IsInt()
    @IsPositive()
    id: number;
}