import { Controller, Post } from '@nestjs/common';
import { PublicacionService } from './publicacion.service';

@Controller('publicacion')
export class PublicacionController {
    constructor(private readonly publicacionService:PublicacionService){
    
        }
    @Post()
    findOne(){
        
        return this.publicacionService.findOne();
    }

}
