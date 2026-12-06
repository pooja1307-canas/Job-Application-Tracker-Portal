import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtStrategyGuard } from './jwt.guard';
import { PrismaService } from './prisma.service';
@Controller('reports')
@UseGuards(JwtStrategyGuard)
export class ReportsController {
  constructor(private prisma:PrismaService) {}
  @Get('summary') async summary(@Req() req:any) {
    const userId=req.user.sub;
    const apps=await this.prisma.application.findMany({where:{userId},select:{stage:true,createdAt:true}});
    const stages=['SAVED','APPLIED','OA','SCREEN','TECH','HM','OFFER','REJECT','WITHDRAWN','ACCEPTED'];
    const funnel=Object.fromEntries(stages.map(s=>[s,apps.filter(a=>a.stage===s).length]));
    const tasks=await this.prisma.task.count({where:{userId,done:false}});
    return {totalApplications:apps.length,activeTasks:tasks,offers:funnel.OFFER+funnel.ACCEPTED,rejected:funnel.REJECT,funnel};
  }
}
