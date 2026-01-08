from django.contrib import admin
from django.urls import path, include
from django.views.generic import RedirectView
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    # Root redirect to API
    path('', RedirectView.as_view(url='/api/', permanent=False)),
    
    # Admin
    path('admin/', admin.site.urls),
    
    # API Documentation
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
    
    # Core API (health check, root)
    path('api/', include('apps.core.urls')),
    
    # Module APIs
    path('api/auth/', include('apps.authentication.urls')),
    path('api/organizations/', include('apps.organizations.urls')),
    path('api/fleet/', include('apps.fleet.urls')),
    path('api/drivers/', include('apps.drivers.urls')),
    path('api/safety/', include('apps.safety.urls')),
    path('api/operations/', include('apps.operations.urls')),
    path('api/warehouse/', include('apps.warehouse.urls')),
    path('api/financial/', include('apps.financial.urls')),
    path('api/documents/', include('apps.documents.urls')),
]
