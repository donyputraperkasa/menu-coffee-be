import { IsString, IsArray, ValidateNested, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

class ItemDto {
    @IsInt()
    @Type(() => Number)
    menuId: number;

    @IsInt()
    @Min(1)
    @Type(() => Number)
    quantity: number;
}

export class CreateOrderDto {
    @IsString()
    customerName: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ItemDto)
    items: ItemDto[];
}