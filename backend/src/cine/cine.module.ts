import { Module } from '@nestjs/common';
import { CineService } from './cine.service';
import { CineController } from './cine.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cine } from './entities/cine.entity';
import { Proyeccion } from 'src/proyeccion/entities/proyeccion.entity';

@Module({
  imports: TypeOrmModule.forFeature([Cine,Proyeccion])
  providers: [CineService],
  controllers: [CineController]
})
export class CineModule {}
