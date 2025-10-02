import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

    canActivate(context: ExecutionContext): boolean {
        const required = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
        context.getHandler(),
        context.getClass(),
        ]);

        // Jika route tidak butuh role, izinkan akses
        if (!required) return true;

        const { user } = context.switchToHttp().getRequest();

        // 🔥 Tambahan proteksi
        if (!user) {
        throw new ForbiddenException(
            'User tidak ditemukan di request. Pastikan JwtAuthGuard dijalankan terlebih dahulu.',
        );
        }

        if (!required.includes(user.role)) {
        throw new ForbiddenException(
            `Akses ditolak. Dibutuhkan role: ${required.join(', ')}, tapi kamu: ${user.role}`,
        );
        }

        return true;
    }
}