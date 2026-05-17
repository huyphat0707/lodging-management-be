import { Global, Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { PaginationService } from './services/pagination.service';
import { LanguageMiddleware } from './middlewares/language.middleware';

@Global()
@Module({
  providers: [PaginationService],
  exports: [PaginationService],
})
export class CommonModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LanguageMiddleware).forRoutes('*');
  }
}
