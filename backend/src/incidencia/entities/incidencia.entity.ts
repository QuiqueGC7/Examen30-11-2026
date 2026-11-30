
import { Publicacion } from "src/publicacion/entities/publicacion.entity";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "INCIDENCIA" })
export class Incidencia {
  @PrimaryGeneratedColumn({ name: "ID" })
  id!: number;

  @Column({ name: "DESCRIPCION", type: "varchar", length: 300 })
  descripcion!: string;
  
  @Column({ name: "PRIORIDAD", type: "integer",})
  prioridad!: number;
  
  @ManyToOne(() => Publicacion, (publicacion) => publicacion.incidencia, {nullable: false})

  @JoinColumn({name: "ID_PUBLICACION"})

  publicacion!: Publicacion[];
}