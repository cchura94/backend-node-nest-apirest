import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('productos')
export class Producto {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string;

    @Column({type: 'text', nullable: true})
    descripcion?: string;

    @Column({type: 'decimal'})
    precio: number;

    @Column({nullable: true})
    imagen: string;

}
