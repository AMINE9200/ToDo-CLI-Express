// models/taskModel.js

let tasks = [];
let idCounter = 1;

class Task {
  constructor(title) {
    this.id = idCounter++;
    this.title = title;
    this.completed = false;
  }
}

module.exports = { Task, tasks };
