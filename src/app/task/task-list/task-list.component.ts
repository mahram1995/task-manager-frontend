import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { Task } from "../../core/models";
import { TaskService } from "../service/task.service";
import { TASK_LIST_DATA } from "../service/task.domain";
@Component({
  selector: "app-task-list",
  templateUrl: "./task-list.component.html",
  styleUrls: ["./task-list.component.css"],
})
export class TaskListComponent implements OnInit, OnDestroy {
  clientOptions = TASK_LIST_DATA.CLIENT;
  priorityOptions = TASK_LIST_DATA.PRIORITY;
  sprintOptions = TASK_LIST_DATA.SPRINT_LIST;
  devStatusOptions = TASK_LIST_DATA.DEV_STATUS;
  deliveryStatusOptions = TASK_LIST_DATA.DELIVERY_STATUS;
  rows: Task[] = [];
  total = 0;
  totalPages = 1;
  page = 0;
  size = 10;
  filters: any = {
    taskName: "",
    client: "",
    sprintNo: "",
    developer: "",
    supportMits: "",
    internalMits: "",
    priority: "",
    devStatus: "",
    deliveryStatus: "",
  };
  private refreshInterval: any;

  urlSearchMap: Map<string, any> = new Map();
  constructor(
    private taskService: TaskService,
    private router: Router,
  ) {}
  ngOnInit() {
    this.fetchTask(null);
    this.refreshInterval = setInterval(() => {
      this.fetchTask(null);
    }, 15000);
  }

  ngOnDestroy(): void {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  fetchTask(urlSearchMap: any) {
    this.urlSearchMap.set("size", this.size);
    this.urlSearchMap.set("sort", "createDate,desc");
    this.taskService.fetchTask(this.urlSearchMap).subscribe((data) => {
      this.rows = data.content;
      this.total = data.totalElements;
      this.totalPages = data.totalPages;
    });
  }
    back(): void {
    this.router.navigate(["/user/list"]);
  }

  refresh() {
    this.filters = {
      taskName: "",
      client: "",
      sprintNo: "",
      developer: "",
      supportMits: "",
      internalMits: "",
      priority: "",
      devStatus: "",
      deliveryStatus: "",
    };
    this.fetchTask(null);
  }

  search() {
    this.page = 0;
    Object.entries(this.filters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        this.urlSearchMap.set(key, value as string);
      }
    });
    this.fetchTask(null);
  }
  edit(t: Task) {
    this.router.navigate(["/tasks/edit", t.id]);
  }
  details(t: Task) {
    this.router.navigate(["/tasks/details", t.id]);
  }
  notes(t: Task) {
    this.router.navigate(["/tasks/notes", t.id]);
  }

  remove(t: Task) {
    //  if (confirm("Delete this task?"))  this.api.delete(t.id).subscribe(() => this.load());
  }

  next(delta: number) {
    this.page = Math.max(
      0,
      Math.min(Math.ceil(this.total / this.size) - 1, this.page + delta),
    );
    this.urlSearchMap.set("page", this.page);

    this.fetchTask(this.urlSearchMap);
  }
  create() {
    this.router.navigate(["/tasks/create"]);
  }
}
