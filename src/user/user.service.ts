import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService) {}

    async create(dto: CreateUserDto) {
        const hashed = await bcrypt.hash(dto.password, 10);
        return this.prisma.user.create({
        data: {
            ...dto,
            password: hashed,
            role: dto.role ?? Role.KASIR,
        },
        });
    }

    findAll() {
        return this.prisma.user.findMany();
    }

    findOne(id: number) {
        return this.prisma.user.findUnique({ where: { id } });
    }

    async update(id: number, dto: UpdateUserDto) {
        if (dto.password) dto.password = await bcrypt.hash(dto.password, 10);
        return this.prisma.user.update({ where: { id }, data: dto });
    }

    remove(id: number) {
        return this.prisma.user.delete({ where: { id } });
    }

    findByEmail(email: string) {
        return this.prisma.user.findUnique({ where: { email } });
    }
}