/**
 * Aplicación de demostración
 * MDW101 - Control de Versiones
 * Semana 4: Automatización
 */

const config = require('./config');
const utils = require('./utils');

class TaskManager {
    constructor() {
        this.tasks = [];
        this.config = config;
    }

    addTask(title, priority = 'medium') {
        const task = {
            id: utils.generateId(),
            title: title,
            priority: priority,
            completed: false,
            createdAt: new Date().toISOString()
        };
        this.tasks.push(task);
        return task;
    }

    completeTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = true;
            task.completedAt = new Date().toISOString();
        }
        return task;
    }

    getTasks(filter = 'all') {
        switch (filter) {
            case 'completed':
                return this.tasks.filter(t => t.completed);
            case 'pending':
                return this.tasks.filter(t => !t.completed);
            default:
                return this.tasks;
        }
    }

    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;
        return { total, completed, pending };
    }
}

module.exports = TaskManager;
