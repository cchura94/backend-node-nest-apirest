import { Controller, Get, Query } from "@nestjs/common";
import { CategoriaService } from "./categoria.service";

@Controller()
export class CategoriaController{

    constructor(private categoriaService: CategoriaService){

    }

    @Get("/categoria")
    funlistar(@Query() query){
        console.log(query);
        return this.categoriaService.lista();
    }
}