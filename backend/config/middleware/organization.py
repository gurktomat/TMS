"""
Organization middleware for multi-tenant data isolation
"""
from django.utils.deprecation import MiddlewareMixin

class OrganizationMiddleware(MiddlewareMixin):
    def process_request(self, request):
        # Set organization context for row-level security
        if hasattr(request, 'user') and request.user.is_authenticated:
            if hasattr(request.user, 'organization_id'):
                from django.db import connection
                cursor = connection.cursor()
                cursor.execute(
                    "SELECT set_config('app.current_org_id', %s, false)",
                    [str(request.user.organization_id)]
                )
        return None
