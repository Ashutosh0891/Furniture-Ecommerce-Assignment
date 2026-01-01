import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  Put,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { FurnitureService } from './furniture.service';
import { CreateFurnitureDto } from './dto/create-furniture.dto';
import { UpdateFurnitureDto } from './dto/update-furniture.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes } from '@nestjs/swagger';
import { diskStorage } from 'multer';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@nestjs/passport';

@Controller('furniture')
export class FurnitureController {
  constructor(private readonly furnitureService: FurnitureService) {}

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Post()
  @UseInterceptors(
    FileInterceptor('imageUrl', {
      storage: diskStorage({
        destination: 'public/furnitures/',
        filename: (req, file, cb) => {
          console.log(file);
          const timestamp = Date.now();
          const trimmedFilename = file.originalname.replace(/\s+/g, '_');
          const filename = `${timestamp}_${trimmedFilename}`;
          cb(null, filename);
        },
      }),
    }),
  )
  @ApiConsumes('multipart/form-data')
  create(
    @Body() createFurnitureDto: CreateFurnitureDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.furnitureService.create({
      ...createFurnitureDto,
      imageUrl: file.filename,
    });
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Get()
  findAll() {
    return this.furnitureService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.furnitureService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Put(':id')
  @UseInterceptors(
    FileInterceptor('imageUrl', {
      storage: diskStorage({
        destination: 'public/furnitures/',
        filename: (req, file, cb) => {
          console.log(file);
          const timestamp = Date.now();
          const trimmedFilename = file.originalname.replace(/\s+/g, '_');
          const filename = `${timestamp}_${trimmedFilename}`;
          cb(null, filename);
        },
      }),
    }),
  )
  @ApiConsumes('multipart/form-data')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFurnitureDto: UpdateFurnitureDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    console.log({
      updateFurnitureDto,
      file,
    });
    return this.furnitureService.update(id, updateFurnitureDto, file);
  }
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.furnitureService.remove(id);
  }
}
