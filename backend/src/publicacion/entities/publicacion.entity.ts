
import { Incidencia } from "src/incidencia/entities/incidencia.entity";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "PUBLICACION" })
export class Publicacion {
  @PrimaryGeneratedColumn({ name: "ID" })
  id!: number;

  @Column({ name: "NOMBRE", type: "varchar", length: 120 })
  nombre!: string;

  @Column({ name: "PAGINAS", type: "integer",})
  prioridad!: number;

  @OneToMany(() => Incidencia, (incidencia) => incidencia.publicacion)

  incidencia!: Incidencia[];
}