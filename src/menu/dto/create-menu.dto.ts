import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateMenuDto {
    @IsNotEmpty()
    name: string;

    @IsNumber()
    price: number;

    @IsNumber()
    categoryId: number;
}