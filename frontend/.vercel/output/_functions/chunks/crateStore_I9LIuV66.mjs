// src/lib/crateStore.ts
var KEY = "raga-crate";
function getCrate() {
	if (typeof window === "undefined") return [];
	try {
		const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
		return Array.isArray(raw) ? raw : [];
	} catch {
		return [];
	}
}
function isInCrate(id) {
	return getCrate().some((item) => item.id === id);
}
function toggleCrateItem(entry) {
	if (typeof window === "undefined") return false;
	const list = getCrate();
	const exists = list.some((i) => i.id === entry.id);
	const next = exists ? list.filter((i) => i.id !== entry.id) : [entry, ...list];
	localStorage.setItem(KEY, JSON.stringify(next));
	window.dispatchEvent(new CustomEvent("raga-crate-updated"));
	return !exists;
}
export { isInCrate as n, toggleCrateItem as r, getCrate as t };
