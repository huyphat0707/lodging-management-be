# Locations Module

Manage geographic locations (Countries, Provinces, and Districts) for your application.

## Features

- **Countries Management**: Create, read, update, and delete countries
- **Provinces Management**: Manage provinces/states by country
- **Districts Management**: Manage districts/cities by province (optional)
- **Query Provinces by Country**: Get all provinces for a specific country
- **Query Districts by Province**: Get all districts for a specific province
- **Database Relations**: Proper foreign key relationships
- **Seeder**: Import Vietnam location data automatically

## API Endpoints

### Countries

- `POST /locations/countries` - Create a new country (requires auth)
- `GET /locations/countries` - Get all countries (public)
- `GET /locations/countries/:id` - Get country by ID (public)
- `PATCH /locations/countries/:id` - Update country (requires auth)
- `DELETE /locations/countries/:id` - Delete country (requires auth)

### Provinces

- `POST /locations/provinces` - Create a new province (requires auth)
- `GET /locations/provinces` - Get all provinces with optional country filter (public)
- `GET /locations/countries/:countryId/provinces` - Get provinces by country (public)
- `GET /locations/provinces/:id` - Get province by ID (public)
- `PATCH /locations/provinces/:id` - Update province (requires auth)
- `DELETE /locations/provinces/:id` - Delete province (requires auth)

### Districts

- `POST /locations/districts` - Create a new district (requires auth)
- `GET /locations/districts` - Get all districts with optional province filter (public)
- `GET /locations/provinces/:provinceId/districts` - Get districts by province (public)
- `GET /locations/districts/:id` - Get district by ID (public)
- `PATCH /locations/districts/:id` - Update district (requires auth)
- `DELETE /locations/districts/:id` - Delete district (requires auth)

## Usage

### Getting All Countries

```bash
curl http://localhost:3000/locations/countries
```

### Getting Provinces by Country

```bash
curl http://localhost:3000/locations/countries/{countryId}/provinces
```

### Getting Districts by Province

```bash
curl http://localhost:3000/locations/provinces/{provinceId}/districts
```

### Creating a Country (Requires Auth)

```bash
curl -X POST http://localhost:3000/locations/countries \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "code": "VN",
    "name": "Việt Nam",
    "nameEn": "Vietnam",
    "area": 331688,
    "population": 98000000
  }'
```

## Database Schema

### Countries (quoc_gia)
- `id` (UUID, Primary Key)
- `code` (VARCHAR, Unique) - Country code (e.g., VN, US)
- `name` (VARCHAR) - Country name
- `nameEn` (VARCHAR, Nullable) - Country name in English
- `area` (INT, Nullable) - Area in km²
- `population` (BIGINT, Nullable) - Population
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

### Provinces (tinh_thanh)
- `id` (UUID, Primary Key)
- `countryId` (UUID, Foreign Key) - References Country
- `code` (VARCHAR) - Province code
- `name` (VARCHAR) - Province name
- `nameEn` (VARCHAR, Nullable) - Province name in English
- `type` (VARCHAR, Nullable) - Type (Province, City, Special City, etc.)
- `latitude` (DECIMAL, Nullable)
- `longitude` (DECIMAL, Nullable)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

### Districts (quan_huyen)
- `id` (UUID, Primary Key)
- `provinceId` (UUID, Foreign Key) - References Province
- `code` (VARCHAR) - District code
- `name` (VARCHAR) - District name
- `nameEn` (VARCHAR, Nullable) - District name in English
- `type` (VARCHAR, Nullable) - Type (District, Town, etc.)
- `latitude` (DECIMAL, Nullable)
- `longitude` (DECIMAL, Nullable)
- `createdAt` (TIMESTAMP)
- `updatedAt` (TIMESTAMP)

## Data Seeding

The module includes a seeder with Vietnam location data:
- 1 Country: Vietnam (Việt Nam)
- 10+ Provinces: Hà Nội, Hà Giang, Cao Bằng, Bắc Kạn, HCMC, Thái Nguyên, Hòa Bình, Phú Thọ, Vĩnh Phúc, Bắc Ninh
- 50+ Districts across provinces

To run the seeder, you can call the `LocationsSeeder.seed()` method during application initialization.

## File Structure

```
locations/
├── controllers/
│   └── locations.controller.ts
├── dtos/
│   ├── country.dto.ts
│   ├── province.dto.ts
│   └── district.dto.ts
├── entities/
│   ├── country.entity.ts
│   ├── province.entity.ts
│   ├── district.entity.ts
│   └── index.ts
├── seeders/
│   └── locations.seeder.ts
├── services/
│   └── locations.service.ts
├── locations.module.ts
├── index.ts
└── README.md
```

## Notes

- Public endpoints (marked with `@Public()`) don't require authentication
- All write operations (POST, PATCH, DELETE) require JWT authentication
- Pagination is supported on list endpoints with `page` and `limit` query parameters
- Searching is supported with `search` query parameter on applicable endpoints
- Vietnam location data is automatically seeded if it doesn't exist
