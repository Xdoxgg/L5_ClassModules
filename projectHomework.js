class ProjectHomework extends Homework {
    constructor(subject, pages, completed, deadline) {
        super(subject, pages, completed);
        this._deadline = deadline;
    }

    get deadline() {
        if (this._deleted) throw new Error("Экземпляр удалён");
        return this._deadline;
    }

    set deadline(value) {
        if (this._deleted) throw new Error("Экземпляр удалён");
        this._deadline = value;
    }

    show() {
        if (this._deleted) {
            console.log("Экземпляр удалён");
            return;
        }
        console.log(`subject: ${this._subject}; pages: ${this._pages}; completed: ${this._completed}; deadline: ${this._deadline}`);
    }

    delete() {
        super.delete();
        this._deadline = null;
    }

    copy() {
        if (this._deleted) throw new Error("Экземпляр удалён");
        return this;
    }

    static clone(projectHomeworkInstance) {
        if (!(projectHomeworkInstance instanceof ProjectHomework)) {
            throw new Error("Аргумент должен быть экземпляром ProjectHomework");
        }
        return new ProjectHomework(
            projectHomeworkInstance.subject,
            projectHomeworkInstance.pages,
            projectHomeworkInstance.completed,
            projectHomeworkInstance.deadline
        );
    }
}