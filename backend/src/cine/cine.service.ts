import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cine } from './entities/cine.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CineService {
    constructor(
        @InjectRepository(Cine)
        private readonly repository:Repository<Cine>,
    ){}
    findAll(){
        return this.repository
        .createQueryBuilder("")
    }
}
