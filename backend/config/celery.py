"""
Celery configuration for background tasks
"""
import os
from celery import Celery
from celery.schedules import crontab

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings.production')

app = Celery('tms')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()

# Periodic tasks
app.conf.beat_schedule = {
    'backup-database-every-6-hours': {
        'task': 'core.tasks.backup_database',
        'schedule': crontab(minute=0, hour='*/6'),
    },
    'cleanup-old-sessions-daily': {
        'task': 'core.tasks.cleanup_sessions',
        'schedule': crontab(hour=2, minute=0),
    },
    'check-vehicle-maintenance-daily': {
        'task': 'fleet.tasks.check_maintenance_due',
        'schedule': crontab(hour=6, minute=0),
    },
    'calculate-driver-hos-daily': {
        'task': 'drivers.tasks.calculate_hos_violations',
        'schedule': crontab(hour=1, minute=0),
    },
}
