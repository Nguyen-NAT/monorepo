import { Expose } from "class-transformer";
import { IsString } from "class-validator";

export class HeaderDto {
    @IsString()
    @Expose({ name: 'accessToken' })
    accessToken: string;

}