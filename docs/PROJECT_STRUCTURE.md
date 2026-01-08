# TMS Project Structure

## Directory Layout

```
tms-platform/
├── backend/                    # Django backend application
│   ├── config/                # Project configuration
│   │   ├── settings/         # Environment-specific settings
│   │   ├── middleware/       # Custom middleware
│   │   └── api/             # API configuration
│   ├── apps/                 # Django applications
│   │   ├── core/            # Core functionality (base models, utils)
│   │   ├── authentication/  # Auth, users, roles
│   │   ├── organizations/   # Organization management
│   │   ├── fleet/          # Vehicle management
│   │   ├── drivers/        # Driver management
│   │   ├── safety/         # Safety department
│   │   ├── operations/     # Shipments, dispatch
│   │   ├── warehouse/      # Warehouse operations
│   │   ├── financial/      # Invoicing, payments
│   │   └── documents/      # Document management
│   ├── manage.py           # Django management script
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile         # Backend container config
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   ├── store/        # Redux store
│   │   ├── utils/        # Utility functions
│   │   ├── types/        # TypeScript types
│   │   └── hooks/        # Custom React hooks
│   ├── public/           # Static assets
│   ├── package.json      # Node dependencies
│   └── Dockerfile       # Frontend container config
├── scripts/              # Operational scripts
│   ├── backup-database.sh
│   ├── restore-database.sh
│   ├── backup-verification.sh
│   └── point-in-time-recovery.sh
├── docker/               # Docker configurations
│   ├── backup/          # Backup container
│   ├── backup-verifier/ # Verification container
│   └── nginx/          # Nginx configs
├── infrastructure/       # Infrastructure as Code
│   └── backup/         # Terraform configs
├── docs/                # Documentation
│   ├── architecture.md
│   ├── api.md
│   ├── database.md
│   └── disaster-recovery.md
├── .env.example         # Environment template
├── .gitignore          # Git ignore rules
├── docker-compose.yml  # Docker Compose config
└── README.md          # Project overview
```

## Key Directories Explained

### Backend Apps Structure
Each Django app follows this structure:
```
apps/appname/
├── models/           # Database models
│   ├── __init__.py
│   └── model_name.py
├── serializers/      # API serializers
│   ├── __init__.py
│   └── serializer_name.py
├── views/           # API views/viewsets
│   ├── __init__.py
│   └── view_name.py
├── tests/           # Unit tests
│   ├── __init__.py
│   ├── test_models.py
│   ├── test_views.py
│   └── test_serializers.py
├── migrations/      # Database migrations
├── admin.py        # Django admin config
├── apps.py         # App configuration
└── urls.py         # URL routing
```

### Where Files Go

**Database Schema**: Already created - `scripts/init-db.sql`
**Backup Scripts**: `scripts/backup-*.sh`
**AWS Infrastructure**: `infrastructure/backup/*.tf`
**Django Models**: `backend/apps/[module]/models/`
**API Endpoints**: `backend/apps/[module]/views/`
**React Components**: `frontend/src/components/`
**Environment Config**: `.env` (copy from `.env.example`)
**Docker Config**: `docker-compose.yml`
**Documentation**: `docs/`
