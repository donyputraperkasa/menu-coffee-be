import {
    Controller,
    Post,
    Body,
    Get,
    UseGuards,
    Patch,
    Param,
    ParseIntPipe,
    Req,
} from '@nestjs/common';
import { OrdersService } from '../order/order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@Controller('order')
export class OrdersController {
    constructor(private ordersService: OrdersService) {}

    // ✅ kasir membuat order (wajib login)
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('KASIR', 'ADMIN')
    @Post()
    async create(@Body() dto: CreateOrderDto, @Req() req: any) {
        const kasirId = req.user.id; // ambil ID dari JWT
        return this.ordersService.create(dto, kasirId);
    }

    // ✅ kasir lihat daftar pending
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('KASIR', 'ADMIN')
    @Get()
    async listPending() {
        return this.ordersService.listPendingForKasir();
    }

    // ✅ kasir menyelesaikan order
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    @Roles('KASIR', 'ADMIN')
    @Patch(':id/complete')
    async complete(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
        const kasirId = req.user.id;
        return this.ordersService.completeOrder(id, kasirId);
    }
}