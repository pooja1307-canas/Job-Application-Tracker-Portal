import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { IsEnum, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';
import { Stage } from '@prisma/client';
import { JwtStrategyGuard } from './jwt.guard';
import { ApplicationsService } from './applications.service';
class CreateApplicationDto {
  @IsString() @MaxLength(120) company!: string;
  @IsString() @MaxLength(120) roleTitle!: string;
  @IsOptional() @IsString() location?: string;
  @IsOptional() @IsString() source?: string;
  @IsOptional() @IsString() url?: string;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @IsEnum(Stage) stage?: Stage;
}
@Controller('applications')
@UseGuards(JwtStrategyGuard)
export class ApplicationsController {
  constructor(private service: ApplicationsService) {}
  @Get() list(@Req() req:any,@Query('search') search?:string) { return this.service.list(req.user.sub,search); }
  @Post() create(@Req() req:any,@Body() dto:CreateApplicationDto) { return this.service.create(req.user.sub,dto); }
  @Get(':id') get(@Req() req:any,@Param('id') id:string) { return this.service.get(req.user.sub,id); }
  @Patch(':id') update(@Req() req:any,@Param('id') id:string,@Body() dto:Partial<CreateApplicationDto>) { return this.service.update(req.user.sub,id,dto); }
  @Patch(':id/stage') stage(@Req() req:any,@Param('id') id:string,@Body() dto:{stage:Stage}) { return this.service.update(req.user.sub,id,dto); }
  @Delete(':id') remove(@Req() req:any,@Param('id') id:string) { return this.service.remove(req.user.sub,id); }
}
