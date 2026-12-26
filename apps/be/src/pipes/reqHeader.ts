import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { instanceToPlain, plainToInstance } from "class-transformer";

export const ReqHeader = createParamDecorator(
    (target: any, ctx: ExecutionContext)=>{
        const headers =  ctx.switchToHttp().getRequest().headers;
        const dto = plainToInstance(target, headers, { excludeExtraneousValues: true });
        return instanceToPlain(dto);
    }
);