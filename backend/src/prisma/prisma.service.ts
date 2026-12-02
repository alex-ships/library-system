import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import * as prismaNamespace from '@prisma/client';
import type { PrismaClient as PrismaClientType } from '@prisma/client';

export const PrismaClientBase: typeof PrismaClientType =
  (prismaNamespace as unknown as { default?: { PrismaClient: typeof PrismaClientType } }).default
    ?.PrismaClient ?? prismaNamespace.PrismaClient;

@Injectable()
export class PrismaService extends PrismaClientBase implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  async onModuleInit() {
    if (!process.env.DATABASE_URL) {
      this.logger.warn('DATABASE_URL is not set; skipping eager Prisma connection.');
      return;
    }
    try {
      await this.$connect();
    } catch (error) {
      this.logger.error('Failed to connect to database during module init', error);
    }
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
