#!/bin/bash

# Setup Environment Script
# This script helps you set up environment files for different stages

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}🚀 Next.js PWA Environment Setup${NC}"
echo ""

# Function to copy template and provide instructions
setup_env() {
    local env_type=$1
    local env_file=$2
    local template_file="env/${env_type}.env.template"
    
    if [ -f "$env_file" ]; then
        echo -e "${YELLOW}⚠️  ${env_file} already exists${NC}"
        read -p "Do you want to overwrite it? (y/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            echo -e "${BLUE}ℹ️  Skipping ${env_file}${NC}"
            return
        fi
    fi
    
    if [ -f "$template_file" ]; then
        cp "$template_file" "$env_file"
        echo -e "${GREEN}✅ Created ${env_file} from template${NC}"
        echo -e "${YELLOW}📝 Please edit ${env_file} with your specific values${NC}"
    else
        echo -e "${RED}❌ Template file ${template_file} not found${NC}"
    fi
}

# Main menu
echo "Select environment to set up:"
echo "1) Local development (.env.local)"
echo "2) Development/staging (.env.development)"
echo "3) Production (.env.production)"
echo "4) All environments"
echo "5) Show current configuration"
echo ""

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo -e "${BLUE}Setting up local development environment...${NC}"
        setup_env "local" ".env.local"
        ;;
    2)
        echo -e "${BLUE}Setting up development environment...${NC}"
        setup_env "development" ".env.development"
        ;;
    3)
        echo -e "${BLUE}Setting up production environment...${NC}"
        setup_env "production" ".env.production"
        ;;
    4)
        echo -e "${BLUE}Setting up all environments...${NC}"
        setup_env "local" ".env.local"
        setup_env "development" ".env.development"
        setup_env "production" ".env.production"
        ;;
    5)
        echo -e "${BLUE}Current environment configuration:${NC}"
        echo ""
        if [ -f ".env.local" ]; then
            echo -e "${GREEN}✅ .env.local exists${NC}"
        else
            echo -e "${RED}❌ .env.local missing${NC}"
        fi
        
        if [ -f ".env.development" ]; then
            echo -e "${GREEN}✅ .env.development exists${NC}"
        else
            echo -e "${RED}❌ .env.development missing${NC}"
        fi
        
        if [ -f ".env.production" ]; then
            echo -e "${GREEN}✅ .env.production exists${NC}"
        else
            echo -e "${RED}❌ .env.production missing${NC}"
        fi
        ;;
    *)
        echo -e "${RED}❌ Invalid choice${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}🎉 Environment setup complete!${NC}"
echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "1. Edit your environment files with actual values"
echo "2. Never commit .env files to git (they're already gitignored)"
echo "3. For deployment, set environment variables in your hosting platform"
echo ""
echo -e "${YELLOW}📚 Read env/README.md for detailed documentation${NC}"