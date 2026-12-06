import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { IsDateString, IsOptional, IsString } from 'class-validator';
import { JwtStrategyGuard } from './jwt.guard';
import { TasksService } from './tasks.service';
class CreateTaskDto {
  @IsString() title!:string;
  @IsDateString() dueAt!:string;
  @IsOptional() @IsString() applicationId?:string;
}
@Controller('tasks')
@UseGuards(JwtStrategyGuard)
export class TasksController {
  constructor(private service:TasksService) {}
  @Get() list(@Req() req:any) { return this.service.list(req.user.sub); }
  @Post() create(@Req() req:any,@Body() dto:CreateTaskDto) { return this.service.create(req.user.sub,dto); }
  @Patch(':id') update(@Req() req:any,@Param('id') id:string,@Body() dto:{done?:boolean;title?:string;dueAt?:string}) { return this.service.update(req.user.sub,id,dto); }
  @Delete(':id') remove(@Req() req:any,@Param('id') id:string) { return this.service.remove(req.user.sub,id); }
}
