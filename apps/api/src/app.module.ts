import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PrismaService } from './prisma.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ApplicationsController } from './applications.controller';
import { ApplicationsService } from './applications.service';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { ReportsController } from './reports.controller';
import { JwtStrategyGuard } from './jwt.guard';

@Module({
  imports: [JwtModule.register({ secret: process.env.JWT_SECRET || 'local-dev-secret-change-me', signOptions: { expiresIn: '7d' } })],
  controllers: [AuthController, ApplicationsController, TasksController, ReportsController],
  providers: [PrismaService, AuthService, ApplicationsService, TasksService, JwtStrategyGuard],
})
export class AppModule {}
