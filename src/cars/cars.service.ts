import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, CreateCar } from 'src/models/car.model';

@Injectable()
export class CarsService {

    private cars: Car[] = [
        { id: 1, name: "Toyota", model: 2025 },
        { id: 2, name: "Tesla", model: 2025 },
        { id: 3, name: "Mazda", model: 2025 },
    ];

    findAllCars(): Car[] {
        return this.cars;
    }

    getCarById(id: number): Car {
        const car = this.cars.find(car => car.id === id);
        if (!car) {
            throw new NotFoundException(`Car with id ${id} doesn't exist`);
        }
        return car;
    }

    createCar(car: CreateCar): Car {
        const ids = this.cars.map(c => c.id);
        const nextId = this.cars.length > 0 ? Math.max(...ids) + 1 : 1;

        const newCar: Car = {
            id: nextId,
            ...car
        };

        this.cars.push(newCar);
        return newCar;
    }

    updateCar(id: number, updatedData: CreateCar): Car {
        const car = this.getCarById(id);

        car.name = updatedData.name;
        car.model = updatedData.model;

        return car;
    }

    deleteCar(id: number): { message: string } {
        const index = this.cars.findIndex(car => car.id === id);

        if (index === -1) {
            throw new NotFoundException(`Car with id ${id} doesn't exist`);
        }

        this.cars.splice(index, 1);

        return { message: `Car with id ${id} deleted successfully` };
    }
}