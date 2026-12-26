class CommandPaletteStore {
	open = $state(false);
	initialQuery = $state('');

	show(query = '') {
		this.initialQuery = query;
		this.open = true;
	}

	close() {
		this.open = false;
	}

	toggle() {
		this.open = !this.open;
	}
}

export const commandPalette = new CommandPaletteStore();
