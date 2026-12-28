
import { PartialType } from '@nestjs/mapped-types';
import { createPropertyDto } from './createProperty.dto.js';

export class updatePropertyDto extends PartialType(createPropertyDto) {
    // partialtype sẽ tạo ra 1 class mới mà tất cả các thuộc tính của class cha đều là optional 
    // và ở đây class này kế thừa createPropDto nên tất cả các thuộc tính của createPropertyDto đều là optional

}