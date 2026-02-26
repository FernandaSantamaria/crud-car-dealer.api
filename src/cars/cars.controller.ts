import { 
  Body, 
  Controller, 
  Get, 
  Param, 
  ParseIntPipe, 
  Post, 
  Put, 
  Delete 
} from '@nestjs/common';

import { CarsService } from './cars.service';
import type { CreateCar } from 'src/models/car.model';

@Controller('cars')
export class CarsController {

    constructor(private readonly carsService: CarsService) {}

    @Get()
    getAllCars() {
        return this.carsService.findAllCars();
    }

    @Get(':id')
    getCarsById(@Param('id', ParseIntPipe) id: number) {
        return this.carsService.getCarById(id);
    }

    @Post()
    createCar(@Body() body: CreateCar) {
        return this.carsService.createCar(body);
    }

    @Put(':id')
    updateCar(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: CreateCar
    ) {
        return this.carsService.updateCar(id, body);
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseIntPipe) id: number) {
        return this.carsService.deleteCar(id);
    }
}