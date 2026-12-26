import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { plainToInstance } from "class-transformer";

export const ReqHeader = createParamDecorator(async(target: any, ctx: ExecutionContext)=>{
    const header =  ctx.switchToHttp().getRequest().headers;
    const dto = plainToInstance(target,header,{excludeExtraneousValues: true});
    return dto;
})