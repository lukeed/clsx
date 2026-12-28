function toSet(cls, set) {
	if (typeof cls === 'string' || typeof cls === 'number') {
		if (!cls) return set;
		String(cls).split(/\s+/).forEach(c => {
			if (c) set.add(c);
		});
	} else if (Array.isArray(cls)) {
		for (var i = 0; i < cls.length; i++) {
			toSet(cls[i], set);
		}
	} else if (typeof cls === 'object') {
		for (var key in cls) {
			if (cls[key]) {
				set.add(key);
			} else {
				set.delete(key);
			}
		}
	}
	return set;
}

export function clsx() {
	var i = 0, len = arguments.length, set = new Set();
	for (; i < len; i++) {
		if (arguments[i]) {
			toSet(arguments[i], set);
		}
	}
	return [...set].join(' ');
}

export default clsx;
