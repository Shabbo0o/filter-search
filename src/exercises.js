

// ====== Higher-order functions ======
export function hasOutOfStock(items) {
    return items.some(item => !item.inStock);
}

export function allAffordable(items, max) {
    return items.every(item => item.price <= max);
}

export function findByTag(items, tag) {
    return items.find(item => item.tags.includes(tag));
}

export function totalPrice(items) {
    return items.reduce((sum, item) => sum + item.price, 0);
}

export function sortByName(items, direction = "asc") {
    return [...items].sort((a, b) => {
        const compare = a.name.localeCompare(b.name);
        return direction === "asc" ? compare : -compare;
    });
}

// ====== Regex ======
export function extractHashtags(text) {
    const matches = text.match(/#[\wåäöÅÄÖ]+/g);
    return matches || [];
}

export function isValidSwedishZip(code) {
    return /^\d{3}\s?\d{2}$/.test(code);
}

export function maskEmails(text) {
    return text.replace(
        /([a-zA-Z0-9._%+-])([a-zA-Z0-9._%+-]*)(@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g,
        (_, firstChar, _rest, domain) => `${firstChar}***${domain}`
    );
}

// ====== Rekursion ======
export function deepCountTags(items) {
    return items.reduce((count, item) => {
        let total = count + (item.tags?.length || 0);
        if (item.children) {
        total += deepCountTags(item.children);
    }
    return total;
    }, 0);
}

export function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
export function findByIdRecursive(items, id) {
    for (const item of items) {
        if (item.id === id) return item;
        if (item.children) {
            const found = findByIdRecursive(item.children, id);
            if (found) return found;
        }
    }
    return undefined;
}


// ====== Functional programming ======
export function setInStock(items, id, value) {
    return items.map(item =>
    item.id === id ? { ...item, inStock: value } : item
    );
}
export function curry(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn(...args);
        } else {
            return (...next) => curried(...args, ...next);
        }
    };
}

export const priceAtMost = (max) => (item) => item.price <= max;
