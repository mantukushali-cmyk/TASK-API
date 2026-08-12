class TaskService {
    constructor(taskRepository) {
        this.taskRepository = taskRepository;
    }

    async getAllTasks() {
        return await this.taskRepository.findAll();
    }

    async getTaskById(id) {
        return await this.taskRepository.findById(id);
    }

    async createTask(title) {
        return await this.taskRepository.create(title);
    }

    async updateTask(id, title, done) {
        return await this.taskRepository.update(id, title, done);
    }

    async deleteTask(id) {
        return await this.taskRepository.delete(id);
    }
}

module.exports = TaskService;