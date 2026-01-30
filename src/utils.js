/**
 * Utilidades del proyecto
 * MDW101 - Control de Versiones
 */

function generateId() {
    return Math.random().toString(36).substring(2, 9);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('es-EC', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function validateTitle(title) {
    if (!title || typeof title !== 'string') {
        return false;
    }
    return title.trim().length >= 3;
}

function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-');
}

module.exports = {
    generateId,
    formatDate,
    validateTitle,
    slugify
};

function truncateText(text, maxLength = 50) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
}

module.exports.truncateText = truncateText;
