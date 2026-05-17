import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { DashboardService } from '../services/dashboard.service';
import { CurrentOrg } from '../../../common/decorators/current-org.decorator';

@ApiTags('Dashboard')
@ApiBearerAuth()
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('stats')
  @ApiOperation({ summary: 'Get summary statistics for the organization dashboard' })
  @ApiResponse({ status: 200, description: 'Overview statistics, revenue, and operation alerts' })
  async getStats(
    @CurrentOrg() orgId: string,
    @Query('propertyType') propertyType?: string,
  ) {
    return this.dashboardService.getStats(orgId, propertyType);
  }

  @Get('reports/revenue')
  @ApiOperation({ summary: 'Get detailed revenue report' })
  @ApiResponse({ status: 200, description: 'Revenue grouped by property' })
  async getRevenueReport(
    @CurrentOrg() orgId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    const start = startDate ? new Date(startDate) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const end = endDate ? new Date(endDate) : new Date();
    return this.dashboardService.getRevenueReport(orgId, start, end);
  }
}
