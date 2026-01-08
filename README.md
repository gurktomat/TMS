# TMS Platform - Transportation Management System

Enterprise-grade Transportation Management System with complete fleet, safety, warehouse, and financial management.

## Features

- 🚚 Fleet Management (vehicles, maintenance, inspections)
- 👨‍✈️ Driver Management (HOS compliance, training, violations)
- 📦 Shipment Tracking (real-time GPS, status updates)
- 🏭 Warehouse Operations (inventory, dock scheduling, forklifts)
- 💰 Financial Management (invoicing, payments, settlements)
- 🛡️ Safety Department (incidents, training, compliance)
- 🔧 Maintenance & Repairs (scheduled, emergency, roadside)
- 📄 Document Management (BOL, POD, certifications)

## Tech Stack

- **Backend**: Python 3.11, Django 5.0, Django REST Framework
- **Database**: PostgreSQL 15 with PostGIS
- **Cache**: Redis 7
- **Frontend**: React 18 + TypeScript
- **Infrastructure**: Docker, AWS
- **Monitoring**: Prometheus, Grafana

## Quick Start

```bash
# Clone repository
git clone <your-repo-url>
cd tms-platform

# Copy environment template
cp .env.example .env

# Edit .env with your configurations
nano .env

# Start with Docker
docker-compose up -d

# Run migrations
docker-compose exec app python manage.py migrate

# Create superuser
docker-compose exec app python manage.py createsuperuser

# Access application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000/api/
# Admin: http://localhost:8000/admin/
```

## Documentation

- [Architecture Overview](docs/architecture.md)
- [API Documentation](docs/api.md)
- [Database Schema](docs/database.md)
- [Backup & Recovery](docs/disaster-recovery.md)
- [Security Guidelines](docs/security.md)
- [Deployment Guide](docs/deployment.md)

## Project Structure

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for detailed directory layout.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development guidelines.

## License

Proprietary - All Rights Reserved
# TMS
