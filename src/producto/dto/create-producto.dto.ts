import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductoDto {

    @ApiProperty()
    @IsString()
    nombre: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    descripcion?: string;

    @ApiProperty()
    @IsNumber()
    precio: number;

    @ApiProperty()
    @IsOptional()
    imagen?: string
}
