"""
Audit middleware to log all database changes
"""
from django.utils.deprecation import MiddlewareMixin

class AuditMiddleware(MiddlewareMixin):
    def process_request(self, request):
        # Store user info for audit logging
        if hasattr(request, 'user') and request.user.is_authenticated:
            from django.db import connection
            cursor = connection.cursor()
            cursor.execute(
                "SELECT set_config('app.current_user_id', %s, false)",
                [str(request.user.id)]
            )
        return None
