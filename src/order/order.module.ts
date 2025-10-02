import { Module } from '@nestjs/common';
import { OrdersController } from './order.controller';
import { OrdersService } from './order.service';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
    controllers: [OrdersController],
    providers: [OrdersService],
    imports: [PrismaModule],
})
export class OrderModule {}