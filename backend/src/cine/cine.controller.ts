import { Controller, Get } from '@nestjs/common';
import { CineService } from './cine.service';

@Controller('cine')
export class CineController {
    constructor(private readonly cineService:CineService){

    }
    @Get()
    findAll(){
        return this.cineService.findAll();
    }
}
