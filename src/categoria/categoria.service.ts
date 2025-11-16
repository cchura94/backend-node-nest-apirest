import { Injectable } from "@nestjs/common";

@Injectable()
export class CategoriaService{

    lista(){
        return ["ROPA", "ELECTRONICOS", "JUGUETES"];
    }
}