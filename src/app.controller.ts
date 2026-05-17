import { Controller, Get } from '@nestjs/common';
import { Public } from './common/decorators/public.decorator';
import { AppService } from './app.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Health')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * Health check endpoint
   */
  @Public()
  @Get()
  @ApiOperation({
    summary: 'Health check',
    description: 'Check if the API is up and running',
  })
  @ApiResponse({
    status: 200,
    description: 'API is running',
    schema: {
      example: 'Hello World from HRM System!',
    },
  })
  getHello(): string {
    return this.appService.getHello();
  }

  /**
   * System status endpoint
   */
  @Public()
  @Get('/api/health')
  @ApiOperation({
    summary: 'System status',
    description: 'Get detailed system health and status information',
  })
  @ApiResponse({
    status: 200,
    description: 'System health information',
    schema: {
      example: {
        statusCode: 200,
        message: 'System is healthy',
        data: {
          status: 'ok',
          timestamp: '2025-11-13T10:30:45.123Z',
          uptime: 3600,
          environment: 'development',
        },
        timestamp: '2025-11-13T10:30:45.123Z',
      },
    },
  })
  getStatus() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    };
  }
}
