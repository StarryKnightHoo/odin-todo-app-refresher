import { format, compareAsc } from 'date-fns';

export class Todo {
    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }

    get title() {
        return this._title;
    }
    get description() {
        return this._description;
    }
    get dueDate() {
        return this._dueDate;
    }
    get priority() {
        return this._priority;
    }
    set title(title) {
        if (title.length < 1) {
            throw new Error("Please input a title for this todo!");
        }
        if (title.length > 100) {
            throw new Error("Please input a shorter title!");
        }
        this._title = title;
    }
    set description(description) {
        if (description.length < 1) {
            throw new Error("Please input a description for this todo!");
        }
        if (description.length > 500) {
            throw new Error("Please input a shorter description!");
        }
        this._description = description;
    }
    set dueDate(dueDate) {
        const datetimeLocalRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?$/;
        let timeNow = new Date();
        let formattedTimeNow = format(timeNow, "yyyy-MM-dd'T'HH:mm");
        if (datetimeLocalRegex.test(dueDate) === false) {
            throw new Error("Please input a valid time!");
        }
        let dueDateFormat = new Date(dueDate);
            if (compareAsc(dueDateFormat, timeNow) === 1) {
                this._dueDate = dueDate;
            } else {
                throw new Error("Please input a valid time!");
            }
    }
    set priority(priority) {
        if (priority !== "High" && priority !== "Medium" && priority !== "Low") {
            throw new Error("Please input a valid priority for this todo!");
        }
        this._priority = priority;
    }
    packForStorage() {
        return [this._title, this._description, this._dueDate, this._priority];
    }
}