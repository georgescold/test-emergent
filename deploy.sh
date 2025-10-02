#!/bin/bash

# FlashIA Portfolio Deployment Script
# Usage: ./deploy.sh [development|production]

set -e

ENVIRONMENT=${1:-development}

echo "🎨 Deploying FlashIA Portfolio - $ENVIRONMENT environment"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    print_error "Docker is not running. Please start Docker first."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    print_error "docker-compose is not installed. Please install it first."
    exit 1
fi

# Create necessary directories
print_status "Creating deployment directories..."
mkdir -p logs
mkdir -p ssl
mkdir -p backups

# Environment-specific deployment
if [ "$ENVIRONMENT" = "production" ]; then
    print_status "Deploying to PRODUCTION environment"
    
    # Check for SSL certificates
    if [ ! -f "ssl/cert.pem" ] || [ ! -f "ssl/key.pem" ]; then
        print_warning "SSL certificates not found in ssl/ directory"
        print_warning "The site will run on HTTP only"
    fi
    
    # Build and start production services
    docker-compose --profile production down
    docker-compose --profile production build --no-cache
    docker-compose --profile production up -d
    
    print_status "Production deployment completed!"
    print_status "Frontend: http://localhost (via Nginx)"
    print_status "Backend API: http://localhost/api/"
    print_status "MongoDB: localhost:27017"
    
else
    print_status "Deploying to DEVELOPMENT environment"
    
    # Stop any running containers
    docker-compose down
    
    # Build and start development services
    docker-compose up -d --build
    
    print_status "Development deployment completed!"
    print_status "Frontend: http://localhost:3000"
    print_status "Backend API: http://localhost:8000/api/"
    print_status "MongoDB: localhost:27017"
fi

# Wait for services to be ready
print_status "Waiting for services to start..."
sleep 10

# Health check
print_status "Performing health checks..."

if [ "$ENVIRONMENT" = "production" ]; then
    BACKEND_URL="http://localhost/api/"
    FRONTEND_URL="http://localhost"
else
    BACKEND_URL="http://localhost:8000/api/"
    FRONTEND_URL="http://localhost:3000"
fi

# Check backend
if curl -f $BACKEND_URL > /dev/null 2>&1; then
    print_status "✅ Backend is running"
else
    print_error "❌ Backend health check failed"
fi

# Check frontend
if curl -f $FRONTEND_URL > /dev/null 2>&1; then
    print_status "✅ Frontend is running"
else
    print_error "❌ Frontend health check failed"
fi

# Show running containers
print_status "Running containers:"
docker-compose ps

print_status "Deployment logs available in: logs/"
print_status "To view logs: docker-compose logs -f [service_name]"
print_status "To stop: docker-compose down"

echo ""
echo "🎨 FlashIA Portfolio is ready!"
echo "Visit: $FRONTEND_URL"
echo ""

# Create backup script
cat > backup.sh << 'EOF'
#!/bin/bash
# MongoDB backup script
BACKUP_DIR="backups/$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

echo "Creating MongoDB backup..."
docker exec flashia-db mongodump --authenticationDatabase admin -u admin -p flashia2024 --db flashia_portfolio --out "/tmp/backup"
docker cp flashia-db:/tmp/backup "$BACKUP_DIR/"
echo "Backup created in: $BACKUP_DIR"
EOF

chmod +x backup.sh
print_status "Backup script created: ./backup.sh"