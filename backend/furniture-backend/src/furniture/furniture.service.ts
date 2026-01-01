import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateFurnitureDto } from './dto/create-furniture.dto';
import { UpdateFurnitureDto } from './dto/update-furniture.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Furniture } from './entities/furniture.entity';
import { Repository } from 'typeorm';

@Injectable()
export class FurnitureService {
  constructor(
    @InjectRepository(Furniture)
    private readonly furnitureRepo: Repository<Furniture>,
  ) {}
  async create(createFurnitureDto: CreateFurnitureDto) {
    try {
      const existingFurniture = await this.furnitureRepo.findOne({
        where: {
          name: createFurnitureDto.name,
          isActive: true,
        },
      });

      if (existingFurniture) {
        throw new ConflictException(
          `Furniture with name "${createFurnitureDto.name}" already exists`,
        );
      }

      const furniture = this.furnitureRepo.create(createFurnitureDto);
      return await this.furnitureRepo.save(furniture);
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async findAll() {
    try {
      const furnitureList = await this.furnitureRepo.find({
        where: {
          isActive: true,
        },
      });

      return {
        furnitures: furnitureList,
        totalFurnitures: furnitureList.length,
      };
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async findOne(id: number) {
    try {
      const existingFurniture = await this.furnitureRepo.findOne({
        where: { id: id, isActive: true },
      });

      if (!existingFurniture) {
        throw new NotFoundException('Furniture not found');
      }

      return existingFurniture;
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async update(
    id: number,
    updateFurnitureDto: UpdateFurnitureDto,
    file?: Express.Multer.File,
  ) {
    try {
      const furniture = await this.furnitureRepo.findOne({
        where: {
          id: id,
          isActive: true,
        },
      });

      if (!furniture) {
        throw new NotFoundException('Furniture not found');
      }

      const existingFurniture = await this.furnitureRepo.findOne({
        where: {
          name: updateFurnitureDto.name,
          isActive: true,
        },
      });

      if (existingFurniture) {
        throw new ConflictException(
          `Furniture with name "${updateFurnitureDto.name}" already exists`,
        );
      }

      if (file) {
        updateFurnitureDto.imageUrl = file.filename;
      }

      Object.keys(updateFurnitureDto).forEach((key) => {
        if (updateFurnitureDto[key] === undefined)
          delete updateFurnitureDto[key];
      });

      Object.assign(furniture, updateFurnitureDto);

      return this.furnitureRepo.save(furniture);
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async remove(id: number) {
    try {
      const existingFurniture = await this.furnitureRepo.findOne({
        where: { id: id, isActive: true },
      });

      if (!existingFurniture) {
        throw new NotFoundException('Furniture not found');
      }

      existingFurniture.isActive = false;
      existingFurniture.isDeleted = true;

      await this.furnitureRepo.save(existingFurniture);

      return { deleted: true };
    } catch (error) {
      console.log(error);
      return error;
    }
  }
}
