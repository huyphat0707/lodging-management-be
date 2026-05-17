import { Injectable } from '@nestjs/common';

@Injectable()
export class PaginationService {
  paginate<T>(data: T[], totalCount: number, page: number, pageSize: number): { data: T[], meta: any } {
    const totalPages = Math.ceil(totalCount / pageSize);

    return {
      data,
      meta: {
        totalCount: Number(totalCount),
        currentPage: Number(page),
        totalPages: Number(totalPages),
        pageSize: Number(pageSize),
      },
    };
  }
}
