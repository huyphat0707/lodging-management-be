import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Country } from '../entities/country.entity';
import { Province } from '../entities/province.entity';
import { District } from '../entities/district.entity';
import { CreateCountryDto, UpdateCountryDto, FilterCountryDto } from '../dtos/country.dto';
import { CreateProvinceDto, UpdateProvinceDto, FilterProvinceDto } from '../dtos/province.dto';
import { CreateDistrictDto, UpdateDistrictDto, FilterDistrictDto } from '../dtos/district.dto';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepository: Repository<Country>,
    @InjectRepository(Province)
    private readonly provinceRepository: Repository<Province>,
    @InjectRepository(District)
    private readonly districtRepository: Repository<District>,
  ) {}

  // ============ Countries ============

  async createCountry(createDto: CreateCountryDto): Promise<Country> {
    const existing = await this.countryRepository.findOne({
      where: { code: createDto.code },
    });
    if (existing) {
      throw new ConflictException(`Quốc gia với mã ${createDto.code} đã tồn tại`);
    }

    const country = this.countryRepository.create(createDto);
    return this.countryRepository.save(country);
  }

  async findAllCountries(filters: FilterCountryDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.countryRepository.createQueryBuilder('country')
      .leftJoinAndSelect('country.provinces', 'provinces');

    if (filters.search) {
      query.andWhere('(country.ten ILIKE :search OR country.ten_tieng_anh ILIKE :search OR country.ma ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('country.ten', 'ASC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findCountryById(id: string): Promise<Country> {
    const country = await this.countryRepository.findOne({
      where: { id },
      relations: ['provinces'],
    });
    if (!country) {
      throw new NotFoundException('Quốc gia không tồn tại');
    }
    return country;
  }

  async updateCountry(id: string, updateDto: UpdateCountryDto): Promise<Country> {
    await this.findCountryById(id);
    await this.countryRepository.update({ id }, updateDto);
    return this.findCountryById(id);
  }

  async deleteCountry(id: string): Promise<void> {
    await this.findCountryById(id);
    await this.countryRepository.delete({ id });
  }

  // ============ Provinces ============

  async createProvince(createDto: CreateProvinceDto): Promise<Province> {
    // Verify country exists
    const country = await this.countryRepository.findOne({
      where: { id: createDto.countryId },
    });
    if (!country) {
      throw new NotFoundException('Quốc gia không tồn tại');
    }

    const existing = await this.provinceRepository.findOne({
      where: { code: createDto.code, countryId: createDto.countryId },
    });
    if (existing) {
      throw new ConflictException(`Tỉnh thành với mã ${createDto.code} trong quốc gia này đã tồn tại`);
    }

    const province = this.provinceRepository.create(createDto);
    return this.provinceRepository.save(province);
  }

  async findAllProvinces(filters: FilterProvinceDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const skip = (page - 1) * limit;

    const query = this.provinceRepository.createQueryBuilder('province')
      .leftJoinAndSelect('province.country', 'country')
      .leftJoinAndSelect('province.districts', 'districts');

    if (filters.countryId) {
      query.andWhere('province.quoc_gia_id = :countryId', { countryId: filters.countryId });
    }

    if (filters.search) {
      query.andWhere('(province.ten ILIKE :search OR province.ten_tieng_anh ILIKE :search OR province.ma ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('province.ten', 'ASC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findProvinceById(id: string): Promise<Province> {
    const province = await this.provinceRepository.findOne({
      where: { id },
      relations: ['country', 'districts'],
    });
    if (!province) {
      throw new NotFoundException('Tỉnh thành không tồn tại');
    }
    return province;
  }

  async findProvincesByCountry(countryId: string, filters: FilterProvinceDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 100;
    const skip = (page - 1) * limit;

    const query = this.provinceRepository.createQueryBuilder('province')
      .leftJoinAndSelect('province.districts', 'districts')
      .where('province.quoc_gia_id = :countryId', { countryId });

    if (filters.search) {
      query.andWhere('(province.ten ILIKE :search OR province.ten_tieng_anh ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('province.ten', 'ASC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async updateProvince(id: string, updateDto: UpdateProvinceDto): Promise<Province> {
    await this.findProvinceById(id);
    await this.provinceRepository.update({ id }, updateDto);
    return this.findProvinceById(id);
  }

  async deleteProvince(id: string): Promise<void> {
    await this.findProvinceById(id);
    await this.provinceRepository.delete({ id });
  }

  // ============ Districts ============

  async createDistrict(createDto: CreateDistrictDto): Promise<District> {
    // Verify province exists
    const province = await this.provinceRepository.findOne({
      where: { id: createDto.provinceId },
    });
    if (!province) {
      throw new NotFoundException('Tỉnh thành không tồn tại');
    }

    const existing = await this.districtRepository.findOne({
      where: { code: createDto.code, provinceId: createDto.provinceId },
    });
    if (existing) {
      throw new ConflictException(`Quận huyện với mã ${createDto.code} trong tỉnh này đã tồn tại`);
    }

    const district = this.districtRepository.create(createDto);
    return this.districtRepository.save(district);
  }

  async findAllDistricts(filters: FilterDistrictDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 20;
    const skip = (page - 1) * limit;

    const query = this.districtRepository.createQueryBuilder('district')
      .leftJoinAndSelect('district.province', 'province');

    if (filters.provinceId) {
      query.andWhere('district.tinh_thanh_id = :provinceId', { provinceId: filters.provinceId });
    }

    if (filters.search) {
      query.andWhere('(district.ten ILIKE :search OR district.ten_tieng_anh ILIKE :search OR district.ma ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('district.ten', 'ASC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async findDistrictById(id: string): Promise<District> {
    const district = await this.districtRepository.findOne({
      where: { id },
      relations: ['province'],
    });
    if (!district) {
      throw new NotFoundException('Quận huyện không tồn tại');
    }
    return district;
  }

  async findDistrictsByProvince(provinceId: string, filters: FilterDistrictDto = {}) {
    const page = filters.page || 1;
    const limit = filters.limit || 100;
    const skip = (page - 1) * limit;

    const query = this.districtRepository.createQueryBuilder('district')
      .where('district.tinh_thanh_id = :provinceId', { provinceId });

    if (filters.search) {
      query.andWhere('(district.ten ILIKE :search OR district.ten_tieng_anh ILIKE :search)', {
        search: `%${filters.search}%`,
      });
    }

    query.orderBy('district.ten', 'ASC');

    const [data, total] = await query
      .skip(skip)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit };
  }

  async updateDistrict(id: string, updateDto: UpdateDistrictDto): Promise<District> {
    await this.findDistrictById(id);
    await this.districtRepository.update({ id }, updateDto);
    return this.findDistrictById(id);
  }

  async deleteDistrict(id: string): Promise<void> {
    await this.findDistrictById(id);
    await this.districtRepository.delete({ id });
  }
}
