function toVal(mix) {
	var k, y, str='';

	if (typeof mix === 'string' || typeof mix === 'number') {
		str += mix;
	} else if (typeof mix === 'object') {
		if (Array.isArray(mix)) {
			var len=mix.length;
			for (k=0; k < len; k++) {
				if (mix[k]) {
					if (y = toVal(mix[k])) {
						str && (str += ' ');
						str += y;
					}
				}
			}
		} else {
			for (y in mix) {
				if (mix[y]) {
					str && (str += ' ');
					str += y;
				}
			}
		}
	}

	return str;
}

function toArr(mix, arr) {
	var k, y, parts;

	if (typeof mix === 'string' || typeof mix === 'number') {
		parts = ('' + mix).split(/\s+/);
		for (k=0; k < parts.length; k++) {
			if (parts[k]) arr.push(parts[k]);
		}
	} else if (typeof mix === 'object') {
		if (Array.isArray(mix)) {
			var len=mix.length;
			for (k=0; k < len; k++) {
				if (mix[k]) toArr(mix[k], arr);
			}
		} else {
			for (y in mix) {
				if (mix[y]) toArr(y, arr);
			}
		}
	}

	return arr;
}

export function clsx() {
	var i=0, tmp, x, str='', len=arguments.length;
	for (; i < len; i++) {
		if (tmp = arguments[i]) {
			if (x = toVal(tmp)) {
				str && (str += ' ');
				str += x
			}
		}
	}
	return str;
}

function arr() {
	var i=0, tmp, out=[], len=arguments.length;
	for (; i < len; i++) {
		if (tmp = arguments[i]) toArr(tmp, out);
	}
	return out;
}

clsx.arr = arr;

export default clsx;
