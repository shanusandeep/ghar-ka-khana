#!/bin/bash

# Ghar Ka Khana - Automatic Deployment Script
# Server: 45.76.60.120
# Username: root
# Location: /var/www/gharkakhanarva.com

set -e  # Exit on any error

# Configuration
SERVER="45.76.60.120"
USERNAME="root"
REMOTE_PATH="/var/www/gharkakhanarva.com"
# Kept outside the web root: rsync --delete cannot remove it and visitors cannot download it
BACKUP_ROOT="/var/backups/gharkakhanarva.com"
SITE_URL="https://gharkakhanarva.com"
BUILD_FOLDER="dist"

# One shared SSH connection, so the server password is typed once, straight into ssh
SSH_SOCKET_DIR="$(mktemp -d /tmp/gkk-ssh.XXXXXX)"
SSH_OPTS="-o StrictHostKeyChecking=accept-new -o ControlMaster=auto -o ControlPath=$SSH_SOCKET_DIR/s -o ControlPersist=300"

# Same server as lightsandstory, so use its deploy key when present. Otherwise ssh asks for the password.
SSH_KEY="${SSH_KEY:-$HOME/.ssh/lightsandstory_deploy}"
if [ -f "$SSH_KEY" ]; then
    SSH_OPTS="$SSH_OPTS -i $SSH_KEY"
fi

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

close_connection() {
    ssh $SSH_OPTS -O exit "$USERNAME@$SERVER" 2>/dev/null || true
    rm -rf "$SSH_SOCKET_DIR"
}

run_remote() {
    ssh $SSH_OPTS "$USERNAME@$SERVER" "$@"
}

# Function to check if required tools are installed
check_dependencies() {
    print_status "Checking dependencies..."
    
    if ! command -v ssh &> /dev/null; then
        print_error "SSH is not installed. Please install it first."
        exit 1
    fi
    
    if ! command -v rsync &> /dev/null; then
        print_error "rsync is not installed. Please install it first."
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed. Please install it first."
        exit 1
    fi
    
    print_success "All dependencies are available"
}

# Function to build the project
build_project() {
    print_status "Building the project..."
    
    # Install dependencies if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        print_status "Installing dependencies..."
        npm install
    fi
    
    # Build the project
    npm run build
    
    if [ ! -d "$BUILD_FOLDER" ]; then
        print_error "Build failed - $BUILD_FOLDER folder not found"
        exit 1
    fi
    
    print_success "Project built successfully"
}

# Function to create backup on server. Any failure here stops the deploy.
create_backup() {
    print_status "Creating backup on server..."

    BACKUP_FILE="$BACKUP_ROOT/backup_$(date +%Y-%m-%d_%H%M%S).tar.gz"
    run_remote "
        set -e
        mkdir -p '$BACKUP_ROOT'
        chmod 700 '$BACKUP_ROOT'
        tar -czf '$BACKUP_FILE' --exclude='./backup' --exclude='*.log' -C '$REMOTE_PATH' .
        tar -tzf '$BACKUP_FILE' | grep -qx './index.html'
        ls -lh '$BACKUP_FILE'
    "

    print_success "Backup saved and checked: $BACKUP_FILE"
}

# Upload the build, retrying if the connection drops
upload() {
    for attempt in 1 2 3; do
        if rsync -avz -e "ssh $SSH_OPTS" \
            --exclude='/backup' \
            --exclude='/.well-known' \
            --exclude='.git' \
            --exclude='node_modules' \
            --exclude='.env*' \
            --exclude='*.sh' \
            "$@" "$BUILD_FOLDER/" "$USERNAME@$SERVER:$REMOTE_PATH/"; then
            return 0
        fi
        print_warning "Upload attempt $attempt failed"
        sleep 3
    done
    print_error "Upload failed. To roll back, on the server run: tar -xzf $BACKUP_FILE -C $REMOTE_PATH"
    exit 1
}

# Function to deploy to server
deploy_to_server() {
    print_status "Deploying to server..."
    
    # Upload build files to server.
    # IMPORTANT: source here is $BUILD_FOLDER (dist/), so .js IS the bundle and
    # MUST be transferred. Earlier versions of this script excluded *.js, which
    # silently broke production (nginx fell back to index.html, MIME error in
    # the browser). Keep these excludes scoped to obvious source/meta files only.
    # New files go up first and index.html switches over last, so a dropped
    # connection never leaves visitors on a page whose files are missing.
    upload --exclude='/index.html'
    # Old hashed bundles stay: a browser holding a cached index.html still asks for them
    upload --delete --filter='protect /assets/*'

    print_success "Files uploaded to server"
    
    # Set proper permissions
    run_remote "
        cd $REMOTE_PATH
        chmod -R 755 .
        chown -R www-data:www-data .
        echo 'Permissions set successfully'
    "
    
    print_success "Permissions updated"
}

# Function to verify deployment
verify_deployment() {
    print_status "Verifying deployment..."
    
    # Check if files exist on server
    run_remote "
        cd $REMOTE_PATH
        if [ -f 'index.html' ]; then
            echo 'index.html exists'
        else
            echo 'ERROR: index.html not found'
            exit 1
        fi
        
        if [ -d 'assets' ]; then
            echo 'assets directory exists'
        else
            echo 'WARNING: assets directory not found'
        fi
    "
    
    # Checking index.html alone is not enough: the JS bundle must really be served as JS
    BUNDLE=$(grep -oE '/assets/index-[^"]+\.js' "$BUILD_FOLDER/index.html" | head -1)
    CONTENT_TYPE=$(curl -s -o /dev/null -w '%{http_code} %{content_type}' "$SITE_URL$BUNDLE")
    case "$CONTENT_TYPE" in
        "200 "*javascript*) print_success "Live site serves $BUNDLE" ;;
        *)
            print_error "Live JS bundle is wrong ($CONTENT_TYPE). To roll back, on the server run:"
            echo "  tar -xzf $BACKUP_FILE -C $REMOTE_PATH"
            exit 1
            ;;
    esac

    print_success "Deployment verification completed"
}

# Function to show deployment summary
show_summary() {
    echo ""
    echo "=========================================="
    echo "           DEPLOYMENT SUMMARY"
    echo "=========================================="
    echo "Server: $SERVER"
    echo "Path: $REMOTE_PATH"
    echo "Backup: $BACKUP_FILE"
    echo "Deployment Time: $(date)"
    echo "=========================================="
    echo ""
    print_success "Deployment completed successfully!"
    echo ""
    echo "You can access your site at: $SITE_URL"
}

# Main deployment function
main() {
    echo "=========================================="
    echo "    GHAR KA KHANA - DEPLOYMENT SCRIPT"
    echo "=========================================="
    echo ""
    
    # Check if we're in the right directory
    if [ ! -f "package.json" ]; then
        print_error "package.json not found. Please run this script from the project root directory."
        exit 1
    fi
    
    # Run deployment steps
    check_dependencies
    build_project
    create_backup
    deploy_to_server
    verify_deployment
    show_summary
}

# Handle script interruption
trap 'print_error "Deployment interrupted!"; exit 1' INT TERM
trap close_connection EXIT

# Run main function
main "$@"
