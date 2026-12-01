.PHONY: postCreateCommand test upgrade-hooks

postCreateCommand:
	@echo "Running post create command"
	@echo "Installing bun"
	npm install -g bun
	@echo "Post create command completed"

test:
	bun test tests/

upgrade-hooks:
	@echo "Running pre-commit autoupdate"
	pre-commit autoupdate
	@echo "Pre-commit hooks updated"
