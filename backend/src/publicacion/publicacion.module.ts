import { Module } from '@nestjs/common';
import { PublicacionService } from './publicacion.service';
import { PublicacionController } from './publicacion.controller';

@Module({
  providers: [PublicacionService],
  controllers: [PublicacionController]
})
export class PublicacionModule {}
