# Durion Development Makefile
# Convenient commands for common tasks

.PHONY: help install dev build start clean lint test docker-up docker-down docs

# Colors for output
BLUE := \033[0;34m
GREEN := \033[0;32m
RED := \033[0;31m
NC := \033[0m # No Color

help:
	@echo "$(BLUE)Durion Platform - Development Commands$(NC)"
	@echo ""
	@echo "$(GREEN)Setup:$(NC)"
	@echo "  make install        Install dependencies for all services"
	@echo "  make setup          Full setup with Docker and sample data"
	@echo ""
	@echo "$(GREEN)Development:$(NC)"
	@echo "  make dev            Start backend and frontend in watch mode"
	@echo "  make dev-backend    Start only backend"
	@echo "  make dev-frontend   Start only frontend"
	@echo ""
	@echo "$(GREEN)Build & Deploy:$(NC)"
	@echo "  make build          Build production bundles"
	@echo "  make start          Start production servers"
	@echo "  make docker-build   Build Docker image for backend"
	@echo ""
	@echo "$(GREEN)Database:$(NC)"
	@echo "  make db-up          Start PostgreSQL in Docker"
	@echo "  make db-down        Stop PostgreSQL"
	@echo "  make db-clean       Remove PostgreSQL volume (⚠️ deletes data)"
	@echo ""
	@echo "$(GREEN)Code Quality:$(NC)"
	@echo "  make lint           Run linter on frontend"
	@echo "  make type-check     TypeScript type checking"
	@echo "  make format         Auto-format code (if prettier configured)"
	@echo ""
	@echo "$(GREEN)Utilities:$(NC)"
	@echo "  make logs           View Docker logs"
	@echo "  make clean          Remove build files and node_modules"
	@echo "  make docs           Open documentation locally"
	@echo "  make status         Show service status"
	@echo ""

# Installation
install:
	@echo "$(BLUE)Installing dependencies...$(NC)"
	cd backend && npm install
	cd frontend && npm install
	@echo "$(GREEN)✓ Dependencies installed$(NC)"

setup: install db-up
	@echo "$(BLUE)Setting up development environment...$(NC)"
	@echo "$(GREEN)✓ Database running at localhost:5432$(NC)"
	@echo "$(GREEN)✓ Setup complete!$(NC)"
	@echo ""
	@echo "To start development servers:"
	@echo "  $(BLUE)make dev$(NC)"

# Development
dev:
	@echo "$(BLUE)Starting development servers...$(NC)"
	@echo "Backend: http://localhost:3000/admin"
	@echo "Frontend: http://localhost:3001"
	@echo ""
	@(cd backend && npm run dev) & (cd frontend && npm run dev)

dev-backend:
	cd backend && npm run dev

dev-frontend:
	cd frontend && npm run dev

# Building
build:
	@echo "$(BLUE)Building for production...$(NC)"
	cd backend && npm run build
	cd frontend && npm run build
	@echo "$(GREEN)✓ Build complete$(NC)"

start:
	@echo "$(BLUE)Starting production servers...$(NC)"
	cd backend && npm start & cd frontend && npm start

# Docker
db-up:
	@echo "$(BLUE)Starting PostgreSQL database...$(NC)"
	cd backend && docker-compose up -d
	@echo "$(GREEN)✓ PostgreSQL running at localhost:5432$(NC)"

db-down:
	@echo "$(BLUE)Stopping PostgreSQL database...$(NC)"
	cd backend && docker-compose down
	@echo "$(GREEN)✓ PostgreSQL stopped$(NC)"

db-clean: db-down
	@echo "$(RED)⚠️ Removing database volume (all data will be deleted)$(NC)"
	cd backend && docker volume prune -f
	@echo "$(GREEN)✓ Database cleaned$(NC)"

docker-build:
	@echo "$(BLUE)Building Docker image...$(NC)"
	docker build -t durion-cms:latest backend/
	@echo "$(GREEN)✓ Docker image built$(NC)"

docker-up:
	@echo "$(BLUE)Starting services with Docker Compose...$(NC)"
	cd backend && docker-compose -f docker-compose.prod.yml up -d
	@echo "$(GREEN)✓ Services running$(NC)"

docker-down:
	@echo "$(BLUE)Stopping Docker services...$(NC)"
	cd backend && docker-compose -f docker-compose.prod.yml down
	@echo "$(GREEN)✓ Services stopped$(NC)"

# Code Quality
lint:
	@echo "$(BLUE)Running linter...$(NC)"
	cd frontend && npm run lint
	@echo "$(GREEN)✓ Lint complete$(NC)"

type-check:
	@echo "$(BLUE)Checking TypeScript types...$(NC)"
	cd frontend && npm run type-check
	@echo "$(GREEN)✓ Type check complete$(NC)"

format:
	@echo "$(BLUE)Formatting code...$(NC)"
	cd frontend && npx prettier --write app components lib types
	cd backend && npx prettier --write src
	@echo "$(GREEN)✓ Formatting complete$(NC)"

# Utilities
logs:
	docker-compose logs -f

clean:
	@echo "$(BLUE)Cleaning up...$(NC)"
	rm -rf backend/dist backend/node_modules
	rm -rf frontend/.next frontend/node_modules
	@echo "$(GREEN)✓ Cleaned$(NC)"

docs:
	@echo "$(BLUE)Durion Documentation$(NC)"
	@echo "Opening README in browser..."
	@echo "Quick Start: See QUICKSTART.md"
	@echo "Deployment: See DEPLOYMENT.md"
	@echo "Architecture: See ARCHITECTURE.md"
	@echo "Launch: See LAUNCH_CHECKLIST.md"

status:
	@echo "$(BLUE)Durion Service Status$(NC)"
	@echo ""
	@echo "Database:"
	@docker ps | grep postgres || echo "  $(RED)PostgreSQL: Not running$(NC)"
	@echo ""
	@echo "Services:"
	@lsof -i :3000 > /dev/null && echo "  $(GREEN)Backend: Running (port 3000)$(NC)" || echo "  $(RED)Backend: Not running$(NC)"
	@lsof -i :3001 > /dev/null && echo "  $(GREEN)Frontend: Running (port 3001)$(NC)" || echo "  $(RED)Frontend: Not running$(NC)"

# Default target
.DEFAULT_GOAL := help
