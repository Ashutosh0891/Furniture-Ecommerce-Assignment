import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Post()
  placeOrder(@Req() req) {
    const userId = req.user.id;
    return this.ordersService.placeOrder(userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Get()
  getMyOrders(@Req() req) {
    const userId = req.user.id;
    return this.ordersService.getUserOrders(userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Get('recommendations')
  getRecommendations(@Req() req) {
    const userId = req.user.id;
    return this.ordersService.getMostPurchasedFurniture(userId);
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth()
  @Get(':id')
  getOrderDetails(@Param('id', ParseIntPipe) id: number, @Req() req) {
    const userId = req.user.id;
    return this.ordersService.getOrderDetails(id, userId);
  }
}
