import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property, PropertyType, PropertyStatus } from '../entities/property.entity';
import { Room, RoomStatus } from '../../rooms/entities/room.entity';
import { User } from '../../users/entities/user.entity';
import { Organization } from '../../organizations/entities/organization.entity';

@Injectable()
export class PropertiesSeeder {
  constructor(
    @InjectRepository(Property)
    private readonly propertyRepository: Repository<Property>,
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
  ) {}

  async seed() {
    // Check if sample data already exists
    const existingProperty = await this.propertyRepository.findOne({
      where: { name: 'Demo Boarding House - Hà Nội' },
    });

    if (existingProperty) {
      console.log('Sample property data already exists. Skipping seeder.');
      return;
    }

    console.log('Seeding sample properties and rooms data...');

    // Get admin user and organization
    const admin = await this.userRepository.findOne({
      where: { email: 'admin@lodging.com' },
    });

    const org = admin ? await this.organizationRepository.findOne({
      where: { ownerId: admin.id },
    }) : null;

    if (!admin || !org) {
      console.log('Admin user or organization not found. Skipping properties seeder.');
      return;
    }

    // Sample properties
    const sampleProperties = [
      {
        name: 'Demo Boarding House - Hà Nội',
        address: '123 Nguyễn Huệ, Ba Đình, Hà Nội',
        type: PropertyType.BOARDING,
        totalRooms: 12,
        status: PropertyStatus.ACTIVE,
        electricityPrice: 3500,
        waterPrice: 25000,
        rooms: [
          { roomNumber: '101', type: 'Standard', price: 2000000, status: RoomStatus.AVAILABLE },
          { roomNumber: '102', type: 'Standard', price: 2000000, status: RoomStatus.OCCUPIED },
          { roomNumber: '103', type: 'Standard', price: 2000000, status: RoomStatus.AVAILABLE },
          { roomNumber: '201', type: 'VIP', price: 3000000, status: RoomStatus.AVAILABLE },
          { roomNumber: '202', type: 'VIP', price: 3000000, status: RoomStatus.OCCUPIED },
          { roomNumber: '203', type: 'VIP', price: 3000000, status: RoomStatus.MAINTENANCE },
          { roomNumber: '301', type: 'Standard', price: 2000000, status: RoomStatus.AVAILABLE },
          { roomNumber: '302', type: 'Standard', price: 2000000, status: RoomStatus.AVAILABLE },
          { roomNumber: '303', type: 'Standard', price: 2000000, status: RoomStatus.OCCUPIED },
          { roomNumber: '401', type: 'Deluxe', price: 4000000, status: RoomStatus.AVAILABLE },
          { roomNumber: '402', type: 'Deluxe', price: 4000000, status: RoomStatus.AVAILABLE },
          { roomNumber: '403', type: 'Deluxe', price: 4000000, status: RoomStatus.OCCUPIED },
        ],
      },
      {
        name: 'Modern Hotel - Hồ Chí Minh',
        address: '456 Lê Lợi, Quận 1, TP. Hồ Chí Minh',
        type: PropertyType.HOTEL,
        totalRooms: 25,
        status: PropertyStatus.ACTIVE,
        electricityPrice: 4000,
        waterPrice: 30000,
        rooms: [
          { roomNumber: 'R101', type: 'Standard', price: 1500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R102', type: 'Standard', price: 1500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'R103', type: 'Standard', price: 1500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R104', type: 'Standard', price: 1500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R105', type: 'Standard', price: 1500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'R201', type: 'Superior', price: 2500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R202', type: 'Superior', price: 2500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R203', type: 'Superior', price: 2500000, status: RoomStatus.MAINTENANCE },
          { roomNumber: 'R204', type: 'Superior', price: 2500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'R205', type: 'Superior', price: 2500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R301', type: 'Deluxe', price: 3500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R302', type: 'Deluxe', price: 3500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'R303', type: 'Deluxe', price: 3500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R304', type: 'Deluxe', price: 3500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R305', type: 'Deluxe', price: 3500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'R401', type: 'Suite', price: 5000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R402', type: 'Suite', price: 5000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'R403', type: 'Suite', price: 5000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R404', type: 'Suite', price: 5000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R405', type: 'Suite', price: 5000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'R501', type: 'Premium Suite', price: 7000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R502', type: 'Premium Suite', price: 7000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R503', type: 'Premium Suite', price: 7000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'R504', type: 'Premium Suite', price: 7000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'R505', type: 'Premium Suite', price: 7000000, status: RoomStatus.OCCUPIED },
        ],
      },
      {
        name: 'Cozy Homestay - Đà Nẵng',
        address: '789 Tôn Đức Thắng, Hải Châu, Đà Nẵng',
        type: PropertyType.HOMESTAY,
        totalRooms: 8,
        status: PropertyStatus.ACTIVE,
        electricityPrice: 3000,
        waterPrice: 20000,
        rooms: [
          { roomNumber: 'A01', type: 'Single', price: 800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'A02', type: 'Single', price: 800000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'A03', type: 'Single', price: 800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'B01', type: 'Double', price: 1200000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'B02', type: 'Double', price: 1200000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'B03', type: 'Double', price: 1200000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'C01', type: 'Family', price: 1800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'C02', type: 'Family', price: 1800000, status: RoomStatus.MAINTENANCE },
        ],
      },
      {
        name: 'Budget Motel - Hải Phòng',
        address: '321 Lạch Tray, Hải Phòng',
        type: PropertyType.BOARDING,
        totalRooms: 15,
        status: PropertyStatus.ACTIVE,
        electricityPrice: 3200,
        waterPrice: 22000,
        rooms: [
          { roomNumber: 'M01', type: 'Compact', price: 1200000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M02', type: 'Compact', price: 1200000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'M03', type: 'Compact', price: 1200000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M04', type: 'Compact', price: 1200000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M05', type: 'Compact', price: 1200000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'M06', type: 'Standard', price: 1800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M07', type: 'Standard', price: 1800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M08', type: 'Standard', price: 1800000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'M09', type: 'Standard', price: 1800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M10', type: 'Standard', price: 1800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M11', type: 'Premium', price: 2500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'M12', type: 'Premium', price: 2500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M13', type: 'Premium', price: 2500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'M14', type: 'Premium', price: 2500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'M15', type: 'Premium', price: 2500000, status: RoomStatus.MAINTENANCE },
        ],
      },
      {
        name: 'Luxury Resort - Nha Trang',
        address: '555 Trần Phú, Nha Trang',
        type: PropertyType.HOTEL,
        totalRooms: 30,
        status: PropertyStatus.ACTIVE,
        electricityPrice: 4500,
        waterPrice: 35000,
        rooms: [
          { roomNumber: 'GR101', type: 'Garden View', price: 3800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'GR102', type: 'Garden View', price: 3800000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'GR103', type: 'Garden View', price: 3800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'GR104', type: 'Garden View', price: 3800000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'GR105', type: 'Garden View', price: 3800000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'SV201', type: 'Sea View', price: 5500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'SV202', type: 'Sea View', price: 5500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'SV203', type: 'Sea View', price: 5500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'SV204', type: 'Sea View', price: 5500000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'SV205', type: 'Sea View', price: 5500000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'SV206', type: 'Sea View', price: 5500000, status: RoomStatus.MAINTENANCE },
          { roomNumber: 'DX301', type: 'Deluxe Sea View', price: 7000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'DX302', type: 'Deluxe Sea View', price: 7000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'DX303', type: 'Deluxe Sea View', price: 7000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'DX304', type: 'Deluxe Sea View', price: 7000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'DX305', type: 'Deluxe Sea View', price: 7000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'PR401', type: 'Presidential Suite', price: 10000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'PR402', type: 'Presidential Suite', price: 10000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'PR403', type: 'Presidential Suite', price: 10000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'PR404', type: 'Presidential Suite', price: 10000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'VL501', type: 'Villa', price: 15000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'VL502', type: 'Villa', price: 15000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'VL503', type: 'Villa', price: 15000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'VL504', type: 'Villa', price: 15000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'VL505', type: 'Villa', price: 15000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'PV601', type: 'Penthouse Villa', price: 20000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'PV602', type: 'Penthouse Villa', price: 20000000, status: RoomStatus.OCCUPIED },
          { roomNumber: 'PV603', type: 'Penthouse Villa', price: 20000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'PV604', type: 'Penthouse Villa', price: 20000000, status: RoomStatus.AVAILABLE },
          { roomNumber: 'PV605', type: 'Penthouse Villa', price: 20000000, status: RoomStatus.MAINTENANCE },
        ],
      },
    ];

    // Create properties and rooms
    for (const propData of sampleProperties) {
      const property = await this.propertyRepository.save({
        name: propData.name,
        address: propData.address,
        type: propData.type,
        totalRooms: propData.totalRooms,
        status: propData.status,
        electricityPrice: propData.electricityPrice,
        waterPrice: propData.waterPrice,
        ownerId: admin.id,
        organizationId: org.id,
      });

      // Create rooms for this property
      for (const roomData of propData.rooms) {
        await this.roomRepository.save({
          roomNumber: roomData.roomNumber,
          type: roomData.type,
          price: roomData.price,
          status: roomData.status,
          propertyId: property.id,
          organizationId: org.id,
        });
      }

      console.log(`✅ Property created: ${propData.name} with ${propData.totalRooms} rooms`);
    }

    console.log('Sample properties and rooms seeded successfully!');
  }
}
