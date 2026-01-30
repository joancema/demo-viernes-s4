/**
 * Tests para TaskManager
 * MDW101 - Control de Versiones
 */

const TaskManager = require('../src/app');

describe('TaskManager', () => {
    let manager;

    beforeEach(() => {
        manager = new TaskManager();
    });

    test('debe crear una instancia vacía', () => {
        expect(manager.tasks).toHaveLength(0);
    });

    test('debe agregar una tarea', () => {
        const task = manager.addTask('Mi primera tarea');
        expect(task.title).toBe('Mi primera tarea');
        expect(task.completed).toBe(false);
        expect(manager.tasks).toHaveLength(1);
    });

    test('debe completar una tarea', () => {
        const task = manager.addTask('Tarea a completar');
        manager.completeTask(task.id);
        expect(task.completed).toBe(true);
    });

    test('debe filtrar tareas pendientes', () => {
        manager.addTask('Tarea 1');
        const task2 = manager.addTask('Tarea 2');
        manager.completeTask(task2.id);
        
        const pending = manager.getTasks('pending');
        expect(pending).toHaveLength(1);
    });

    test('debe calcular estadísticas', () => {
        manager.addTask('Tarea 1');
        manager.addTask('Tarea 2');
        const task3 = manager.addTask('Tarea 3');
        manager.completeTask(task3.id);

        const stats = manager.getStats();
        expect(stats.total).toBe(3);
        expect(stats.completed).toBe(1);
        expect(stats.pending).toBe(2);
    });
});
