class Homework {
    constructor(subject, pages, completed) {
        this._subject = subject; //string
        this._pages = pages; //num
        this._completed = completed; //bool
        this._deleted = false;
    }

    get subject() {
        return this._subject;
    }

    set subject(subject) {
        this._subject = subject;
    }

    get pages() {
        return this._pages;
    }

    set pages(pages) {
        this._pages = pages;
    }

    get completed() {
        return this._completed;
    }

    set completed(completed) {
        this._completed = completed;
    }

    show() {
        console.log(`subject: ${this._subject}; pages: ${this._pages}; completed: ${this._completed}`);
    }

    _checkDeleted() {
        if (this._deleted) {
            throw new Error("Этот экземпляр был удалён и недоступен.");
        }
    }

    delete() {
        this._deleted = true;
        this._subject = null;
        this._pages = null;
        this._completed = null;
    }

    copy() {
        this._checkDeleted();
        return this;
    }

    _doHomework(){
        this._checkDeleted();
        this._completed = true;
    }

    static clone(homeworkInstance) {
        if (!(homeworkInstance instanceof Homework)) {
            throw new Error("Аргумент должен быть экземпляром Homework");
        }
        return new Homework(
            homeworkInstance.subject,
            homeworkInstance.pages,
            homeworkInstance.completed
        );
    }
}

