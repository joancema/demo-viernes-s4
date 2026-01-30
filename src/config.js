/**
 * Configuración del proyecto
 * MDW101 - Control de Versiones
 */

const config = {
    app: {
        name: 'TaskManager Demo',
        version: '1.0.0',
        author: 'John Cevallos'
    },
    tasks: {
        maxTasks: 500,
        defaultPriority: 'medium',
        priorities: ['low', 'medium', 'high', 'urgent']
    },
    display: {
        dateFormat: 'es-EC',
        showCompleted: true
    }
};

module.exports = config;
