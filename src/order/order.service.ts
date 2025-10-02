import {
    Injectable,
    BadRequestException,
    NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderStatus } from '@prisma/client';

@Injectable()
export class OrdersService {
    constructor(private prisma: PrismaService) {}

    // ✅ Tambahkan kasirId dari user login
    async create(dto: CreateOrderDto, kasirId: number) {
        const menuIds = dto.items.map((i) => i.menuId);
        const menu = await this.prisma.menu.findMany({
            where: { id: { in: menuIds } },
        });

        const menuMap = new Map(menu.map((m) => [m.id, m]));
        let total = 0;

        for (const it of dto.items) {
            const menu = menuMap.get(it.menuId);
            if (!menu)
                throw new BadRequestException(`Menu id ${it.menuId} tidak ditemukan`);
            if (!menu.isAvailable)
                throw new BadRequestException(`${menu.name} tidak tersedia`);
            total += menu.price * it.quantity;
        }

        const order = await this.prisma.order.create({
        data: {
            customerName: dto.customerName,
            totalPrice: total,
            kasirId, // ✅ simpan kasir yang membuat order
            status: OrderStatus.PENDING,
            orderItems: {
            create: dto.items.map((i) => ({
                menuId: i.menuId,
                quantity: i.quantity,
            })),
            },
        },
        include: { orderItems: { include: { menu: true } } },
        });
        return order;
    }

    async listPendingForKasir() {
        return this.prisma.order.findMany({
            where: { status: OrderStatus.PENDING },
            include: { orderItems: { include: { menu: true } } },
            orderBy: { createdAt: 'asc' },
        });
    }

    async completeOrder(orderId: number, kasirId: number) {
        const ord = await this.prisma.order.findUnique({ where: { id: orderId } });
            if (!ord) throw new NotFoundException('Order tidak ditemukan');
            if (ord.status === OrderStatus.COMPLETED)
            throw new BadRequestException('Order sudah selesai');

            return this.prisma.order.update({
                where: { id: orderId },
                data: { status: OrderStatus.COMPLETED, kasirId },
        });
    }
}