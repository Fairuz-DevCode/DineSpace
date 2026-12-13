.PHONY: help dev generate-dto docker-setup docker-test docker-stop docker-restart docker-logs test phpstan pint migrate seed setup

help: ## Show this help message
	@echo "Dine Space - Available commands:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2}'

dev: ## Run frontend and backend dev servers
	@trap 'kill 0' EXIT; \
	(cd backend && php artisan serve) & \
	(cd frontend && npm run dev) & \
	wait

generate-dto: ## Generate PHP DTOs from shared/openapi.json
	@cd frontend && npm run openapi:generate
	@node scripts/generate-php-dto.mjs

docker-setup: ## Setup Docker environment
	@echo "Setting up Docker environment..."
	@./docker/docker-setup.sh

docker-test: ## Run all tests in Docker
	@echo "Running tests in Docker..."
	@docker compose -f docker/docker-compose.yml exec app php artisan test

docker-stop: ## Stop Docker containers
	@echo "Stopping Docker containers..."
	@docker compose -f docker/docker-compose.yml down

docker-restart: ## Restart Docker containers
	@echo "Restarting Docker containers..."
	@docker compose -f docker/docker-compose.yml restart

docker-logs: ## Show Docker logs
	@echo "Showing Docker logs..."
	@docker compose -f docker/docker-compose.yml logs -f

test: ## Run PHPUnit tests
	@echo "Running tests..."
	@cd backend && php artisan test

phpstan: ## Run PHPStan static analysis
	@echo "Running PHPStan..."
	@cd backend && vendor/bin/phpstan analyse

pint: ## Run Laravel Pint code formatter
	@echo "Running Pint..."
	@cd backend && vendor/bin/pint

migrate: ## Run database migrations
	@echo "Running migrations..."
	@cd backend && php artisan migrate --seed

setup: ## Quick setup for local development
	@echo "Quick local setup..."
	@cd backend && composer install
	@cd frontend && npm install
