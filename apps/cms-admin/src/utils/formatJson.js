// Serialises data exactly the way Prettier formats the same file in the
// repo, so a CMS save never fights format-on-save or `npm run format`.
//
// It uses the same Prettier version (pinned in package.json) and the same
// repo-root .prettierrc as the editor and CLI. Prettier is loaded lazily,
// only when the first save happens, so it does not slow down the admin's
// initial load.
//
// Note: the browser build of Prettier does not apply `overrides` from
// .prettierrc. If overrides are ever added there, mirror them here.

import prettierrcText from "../../../../.prettierrc?raw";

const prettierConfig = JSON.parse(prettierrcText);

let prettierModules = null;

function loadPrettier() {
	if (!prettierModules) {
		prettierModules = Promise.all([
			import("prettier/standalone"),
			import("prettier/plugins/babel"),
			import("prettier/plugins/estree"),
		]).catch((err) => {
			// Allow a retry on the next save (e.g. after a flaky network chunk load).
			prettierModules = null;
			throw err;
		});
	}
	return prettierModules;
}

/**
 * @param {unknown} data       Value to serialise.
 * @param {string}  filepath   Repo path of the target file (decides the Prettier parser).
 * @returns {Promise<string>}  Prettier-formatted JSON text.
 */
export async function formatJson(data, filepath) {
	const raw = JSON.stringify(data, null, 2);
	try {
		const [prettier, babel, estree] = await loadPrettier();
		return await prettier.format(raw, {
			...prettierConfig,
			filepath,
			plugins: [babel, estree],
		});
	} catch (err) {
		// Never block a save over formatting: valid JSON is still written,
		// and the next `npm run format` tidies it up.
		console.warn("Prettier formatting failed, saving unformatted JSON:", err?.message);
		return raw + "\n";
	}
}
