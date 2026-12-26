const imageModules = import.meta.glob<{ default: string }>(
	'$lib/assets/**/*.{PNG,png,JPG,jpg,JPEG,jpeg,WEBP,webp}',
	{ eager: true }
);

export function resolveAssetUrl(assetPath: string): string {
	if (!assetPath) return '';
	if (assetPath.startsWith('http') || assetPath.startsWith('/')) {
		return assetPath;
	}
	const fullPath = `/src/lib/assets/${assetPath}`;
	const mod = imageModules[fullPath];
	return mod ? mod.default : assetPath;
}
