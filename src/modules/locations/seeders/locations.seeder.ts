import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Country } from '../entities/country.entity';
import { Province } from '../entities/province.entity';
import { District } from '../entities/district.entity';

@Injectable()
export class LocationsSeeder {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepository: Repository<Country>,
    @InjectRepository(Province)
    private readonly provinceRepository: Repository<Province>,
    @InjectRepository(District)
    private readonly districtRepository: Repository<District>,
  ) {}

  async seed() {
    const vietnamExists = await this.countryRepository.findOne({
      where: { code: 'VN' },
    });

    if (vietnamExists) {
      console.log('Vietnam data already exists. Skipping seeder.');
      return;
    }

    console.log('Seeding Vietnam locations data...');

    // Create Vietnam country
    const vietnam = await this.countryRepository.save({
      code: 'VN',
      name: 'Việt Nam',
      nameEn: 'Vietnam',
      area: 331688,
      population: 98000000,
    });

    // Create provinces with districts
    const provinceData = [
      {
        code: '01',
        name: 'Hà Nội',
        nameEn: 'Ha Noi',
        type: 'City',
        latitude: 21.0285,
        longitude: 105.8542,
        districts: [
          { code: '001', name: 'Ba Đình', nameEn: 'Ba Dinh', type: 'District', latitude: 21.0533, longitude: 105.8394 },
          { code: '002', name: 'Hoàn Kiếm', nameEn: 'Hoan Kiem', type: 'District', latitude: 21.0285, longitude: 105.8542 },
          { code: '003', name: 'Tây Hồ', nameEn: 'Tay Ho', type: 'District', latitude: 21.0765, longitude: 105.8271 },
          { code: '004', name: 'Cầu Giấy', nameEn: 'Cau Giay', type: 'District', latitude: 21.0299, longitude: 105.7857 },
          { code: '005', name: 'Đống Đa', nameEn: 'Dong Da', type: 'District', latitude: 20.995, longitude: 105.8475 },
        ],
      },
      {
        code: '02',
        name: 'Hà Giang',
        nameEn: 'Ha Giang',
        type: 'Province',
        latitude: 22.8038,
        longitude: 104.6794,
        districts: [
          { code: '002_001', name: 'Hà Giang', nameEn: 'Ha Giang', type: 'Town', latitude: 22.8038, longitude: 104.6794 },
          { code: '002_002', name: 'Vị Xuyên', nameEn: 'Vi Xuyen', type: 'District', latitude: 22.4892, longitude: 104.5261 },
          { code: '002_003', name: 'Yên Minh', nameEn: 'Yen Minh', type: 'District', latitude: 23.1858, longitude: 104.7247 },
        ],
      },
      {
        code: '03',
        name: 'Cao Bằng',
        nameEn: 'Cao Bang',
        type: 'Province',
        latitude: 22.868,
        longitude: 106.2547,
        districts: [
          { code: '003_001', name: 'Cao Bằng', nameEn: 'Cao Bang', type: 'Town', latitude: 22.868, longitude: 106.2547 },
          { code: '003_002', name: 'Bảo Lạc', nameEn: 'Bao Lac', type: 'District', latitude: 22.7391, longitude: 105.6561 },
          { code: '003_003', name: 'Hà Lang', nameEn: 'Ha Lang', type: 'District', latitude: 22.9667, longitude: 106.0833 },
        ],
      },
      {
        code: '04',
        name: 'Bắc Kạn',
        nameEn: 'Bac Kan',
        type: 'Province',
        latitude: 22.1483,
        longitude: 105.8327,
        districts: [
          { code: '004_001', name: 'Bắc Kạn', nameEn: 'Bac Kan', type: 'Town', latitude: 22.1483, longitude: 105.8327 },
          { code: '004_002', name: 'Ngân Sơn', nameEn: 'Ngan Son', type: 'District', latitude: 22.0667, longitude: 105.5 },
          { code: '004_003', name: 'Ba Bể', nameEn: 'Ba Be', type: 'District', latitude: 22.3667, longitude: 105.6333 },
        ],
      },
      {
        code: '05',
        name: 'Thành phố Hồ Chí Minh',
        nameEn: 'Ho Chi Minh City',
        type: 'City',
        latitude: 10.7769,
        longitude: 106.7009,
        districts: [
          { code: '005_001', name: 'Quận 1', nameEn: 'District 1', type: 'District', latitude: 10.776, longitude: 106.7065 },
          { code: '005_002', name: 'Quận 2', nameEn: 'District 2', type: 'District', latitude: 10.8, longitude: 106.7667 },
          { code: '005_003', name: 'Quận 3', nameEn: 'District 3', type: 'District', latitude: 10.7833, longitude: 106.6667 },
          { code: '005_004', name: 'Quận 4', nameEn: 'District 4', type: 'District', latitude: 10.7667, longitude: 106.7 },
          { code: '005_005', name: 'Quận 5', nameEn: 'District 5', type: 'District', latitude: 10.76, longitude: 106.6667 },
        ],
      },
      {
        code: '06',
        name: 'Thái Nguyên',
        nameEn: 'Thai Nguyen',
        type: 'Province',
        latitude: 21.5933,
        longitude: 105.8433,
        districts: [
          { code: '006_001', name: 'Thái Nguyên', nameEn: 'Thai Nguyen', type: 'City', latitude: 21.5933, longitude: 105.8433 },
          { code: '006_002', name: 'Sơn Dương', nameEn: 'Son Duong', type: 'District', latitude: 21.4333, longitude: 105.6833 },
          { code: '006_003', name: 'Định Hóa', nameEn: 'Dinh Hoa', type: 'District', latitude: 21.8333, longitude: 105.8333 },          { code: '004', name: 'Phú Lương', nameEn: 'Phu Luong', type: 'District', latitude: 21.75, longitude: 105.5333 },
          { code: '005', name: 'Võ Nhai', nameEn: 'Vo Nhai', type: 'District', latitude: 21.8667, longitude: 105.7333 },
          { code: '006', name: 'Đại Từ', nameEn: 'Dai Tu', type: 'District', latitude: 21.5667, longitude: 105.5833 },
          { code: '007', name: 'Mỏ Chợt', nameEn: 'Mo Chot', type: 'District', latitude: 21.3667, longitude: 105.85 },        ],
      },
      {
        code: '07',
        name: 'Hòa Bình',
        nameEn: 'Hoa Binh',
        type: 'Province',
        latitude: 20.8238,
        longitude: 105.3406,
        districts: [
          { code: '007_001', name: 'Hòa Bình', nameEn: 'Hoa Binh', type: 'City', latitude: 20.8238, longitude: 105.3406 },
          { code: '007_002', name: 'Tân Lạc', nameEn: 'Tan Lac', type: 'District', latitude: 20.7, longitude: 105.2333 },
          { code: '007_003', name: 'Lương Sơn', nameEn: 'Luong Son', type: 'District', latitude: 20.8667, longitude: 105.5 },
        ],
      },
      {
        code: '08',
        name: 'Phú Thọ',
        nameEn: 'Phu Tho',
        type: 'Province',
        latitude: 21.614,
        longitude: 105.3377,
        districts: [
          { code: '008_001', name: 'Việt Trì', nameEn: 'Viet Tri', type: 'City', latitude: 21.614, longitude: 105.3377 },
          { code: '008_002', name: 'Phú Thọ', nameEn: 'Phu Tho', type: 'Town', latitude: 21.4333, longitude: 105.2167 },
          { code: '008_003', name: 'Ân Thi', nameEn: 'An Thi', type: 'District', latitude: 21.7333, longitude: 105.3667 },
        ],
      },
      {
        code: '09',
        name: 'Vĩnh Phúc',
        nameEn: 'Vinh Phuc',
        type: 'Province',
        latitude: 21.3149,
        longitude: 105.6024,
        districts: [
          { code: '009_001', name: 'Vĩnh Yên', nameEn: 'Vinh Yen', type: 'City', latitude: 21.3149, longitude: 105.6024 },
          { code: '009_002', name: 'Phúc Yên', nameEn: 'Phuc Yen', type: 'Town', latitude: 21.3833, longitude: 105.7333 },
          { code: '009_003', name: 'Lập Thạch', nameEn: 'Lap Thach', type: 'District', latitude: 21.1167, longitude: 105.7667 },
        ],
      },
      {
        code: '10',
        name: 'Bắc Ninh',
        nameEn: 'Bac Ninh',
        type: 'Province',
        latitude: 21.1827,
        longitude: 106.0746,
        districts: [
          { code: '010_001', name: 'Bắc Ninh', nameEn: 'Bac Ninh', type: 'City', latitude: 21.1827, longitude: 106.0746 },
          { code: '010_002', name: 'Từ Sơn', nameEn: 'Tu Son', type: 'City', latitude: 21.1333, longitude: 106.05 },
          { code: '010_003', name: 'Gia Bình', nameEn: 'Gia Binh', type: 'District', latitude: 21.2333, longitude: 106.1667 },
        ],
      },
    ];

    for (const prov of provinceData) {
      const province = await this.provinceRepository.save({
        countryId: vietnam.id,
        code: prov.code,
        name: prov.name,
        nameEn: prov.nameEn,
        type: prov.type,
        latitude: prov.latitude,
        longitude: prov.longitude,
      });

      for (const dist of prov.districts) {
        await this.districtRepository.save({
          provinceId: province.id,
          code: dist.code,
          name: dist.name,
          nameEn: dist.nameEn,
          type: dist.type,
          latitude: dist.latitude,
          longitude: dist.longitude,
        });
      }
    }

    console.log('Vietnam locations data seeded successfully!');
  }
}
