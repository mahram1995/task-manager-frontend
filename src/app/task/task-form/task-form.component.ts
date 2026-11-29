import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { TaskService } from "../service/task.service";
import { TaskPayload } from "../../core/models";
import { FormBaseComponent } from "../../core/base-component/form.base.component";
import { CommonService } from "../../core/services/common.service";
import { Location } from "@angular/common";
import { NotificationService } from "../../core/services/notification.service";
import { TASK_LIST_DATA } from "../service/task.domain";
@Component({
  selector: "app-task-form",
  templateUrl: "./task-form.component.html",
  styleUrls: ["./task-form.component.css"],
})
export class TaskFormComponent extends FormBaseComponent implements OnInit {
  clientOptions = TASK_LIST_DATA.CLIENT;
  priorityOptions = TASK_LIST_DATA.PRIORITY;
  sprintOptions = TASK_LIST_DATA.SPRINT_LIST;
  devStatusOptions = TASK_LIST_DATA.DEV_STATUS;
  deliveryStatusOptions = TASK_LIST_DATA.DELIVERY_STATUS;
  developerOptions = TASK_LIST_DATA.DEVELOPER;
  required_field: any = {
    bankCode: "Bank Code",
    bankName: "Bank Name",
    countryCode: "Country",
  };
  id: number | null = null;
  taskForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private taskService: TaskService,
    private notificationService: NotificationService,
    protected override commonService: CommonService,
    protected override router: Router,
    protected override location: Location,
  ) {
    super(location, commonService);
  }
  ngOnInit() {
    this.preparedTaskForm(new TaskPayload());
  }

  preparedTaskForm(data?: TaskPayload): void {
    this.taskForm = this.fb.group({
      id: [data?.id ?? null],
      // Basic Information
      taskName: [
        data?.taskName ?? "",
        [Validators.required, Validators.maxLength(200)],
      ],
      description: [data?.description ?? ""],
      client: [data?.client ?? null],
      supportMits: [data?.supportMits ?? null],
      internalMits: [data?.internalMits ?? null],
      devStatus: [data?.devStatus ?? "PENDING"],
      priority: [data?.priority ?? "NORMAL"],
      // Delivery Information
      deliveryStatus: [data?.deliveryStatus ?? "PENDING"],
      // Schedule Information
      expectedStartDate: [data?.expectedStartDate ?? null],
      actualStartDate: [data?.actualStartDate ?? null],
      expectedEndDate: [data?.expectedEndDate ?? null],
      actualEndDate: [data?.actualEndDate ?? null],
      expectedDeliveryDate: [data?.expectedDeliveryDate ?? null],
      deliveryDate: [data?.deliveryDate ?? null],
    });
  }

  save() {
    let formData = this.taskForm.getRawValue();
    if (this.commonService.isFormInvalid(this.taskForm, this.required_field)) {
      return;
    }

    this.taskService
      .createTask(formData, this.userlParams)
      .subscribe((response) => {
        this.notificationService.sendSuccess("Task Add Successfully");

        this.router.navigate(["/tasks"]);
      });
    // const request =   this.id !== null ? this.api.update(this.id, v) : this.api.create(v);
    // request.subscribe(() => this.router.navigate(["/tasks"]));
  }
  cancel() {
    this.router.navigate(["/tasks"]);
  }
}
