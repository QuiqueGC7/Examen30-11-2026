import { Injectable } from '@nestjs/common';
import { Publicacion } from './entities/publicacion.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class PublicacionService {
    constructor(
            @InjectRepository(Publicacion)
            private readonly publicacionRepository: Repository<Publicacion>,
    
        ) {}
    
         findOne() {
        return this.publicacionRepository
          .createQueryBuilder("publicacion")
          .getMany();
      }
}
