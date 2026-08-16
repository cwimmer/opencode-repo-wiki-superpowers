.PHONY: postCreateCommand test upgrade-hooks

postCreateCommand:
	@echo "Running post create command"
	@echo "Installing bun"
	npm install -g bun
	@echo "Post create command completed"

test:
	$(MAKE) -C plugins test

upgrade-hooks:
	@echo "Running pre-commit autoupdate"
	pre-commit autoupdate
	@echo "Pre-commit hooks updated"
