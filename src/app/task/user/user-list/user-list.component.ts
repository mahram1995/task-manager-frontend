import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import { Router } from "@angular/router";
import {
  USER_CATEGORY,
  USER_STATUS,
  UserInfo,
  UserPayload,
} from "../../service/task.domain";
import { UserService } from "../../service/userService";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { FormBaseComponent } from "../../../core/base-component/form.base.component";
import { CommonService } from "../../../core/services/common.service";
import { Location } from "@angular/common";
import { NotificationService } from "../../../core/services/notification.service";

@Component({
  selector: "user-list",
  templateUrl: "./user-list.component.html",
  styleUrls: ["./user-list.component.css"],
})
export class UserListComponent extends FormBaseComponent implements OnInit {
  @ViewChild("userPhotoInput")
  private userPhotoInput?: ElementRef<HTMLInputElement>;

  userCategory = USER_CATEGORY;
  userStatus = USER_STATUS;
  showUserCreateForm = false;
  isEditMode = false;
  userPhotoPreview: string | null = null;
  private existingUserPhoto: string | null = null;
  private existingUserPhotoName: string | null = null;
  rows: UserInfo[] = [];
  total = 0;
  totalPages = 1;
  page = 0;
  size = 10;
  filters: any = {
    userName: "",
    email: "",
    mobileNo: "",
    category: "",
    active: null,
  };
  required_field: any = {
    userName: "User Name",
    mobileNo: "Mobile Number",
    password: "Password",
    email: "Email",
  };
  userForm: FormGroup;
  urlSearchMap: Map<string, any> = new Map();
  constructor(
    private userService: UserService,
    private fb: FormBuilder,
    protected override commonService: CommonService,
    private notificationService: NotificationService,
    protected override router: Router,
    protected override location: Location,
  ) {
    super(location, commonService);
  }
  ngOnInit() {
    this.fetchUsers(null);
    this.preparedUserForm(new UserInfo());
  }

  async save(): Promise<void> {
    this.userForm.markAllAsTouched();
    if (this.commonService.isFormInvalid(this.userForm, this.required_field)) {
      return;
    }

    const formValues = this.userForm.getRawValue();
    let userPhoto: string | null =
      typeof formValues.userPhoto === "string" ? formValues.userPhoto : null;
    if (formValues.userPhoto instanceof File) {
      try {
        userPhoto = await this.fileToBase64(formValues.userPhoto);
      } catch {
        this.notificationService.sendError(
          "Could not read the selected image. Please select it again.",
        );
        return;
      }
    }

    const payload: UserPayload = { ...formValues, userPhoto };
    if (this.isEditMode && !formValues.password) {
      delete payload.password;
    }

    const request = this.isEditMode
      ? this.userService.updateUser(payload, this.userlParams)
      : this.userService.createUser(payload, this.userlParams);

    request.subscribe(() => {
      this.notificationService.sendSuccess(
        this.isEditMode
          ? "User updated successfully."
          : "User added successfully.",
      );
      this.showUserCreateForm = false;
      this.isEditMode = false;
      this.fetchUsers(this.urlSearchMap);
    });
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result !== "string") {
          reject(new Error("Image could not be read as Base64."));
          return;
        }

        const separatorIndex = reader.result.indexOf(",");
        if (separatorIndex < 0) {
          reject(new Error("Image data is not a valid data URL."));
          return;
        }

        resolve(reader.result.slice(separatorIndex + 1));
      };
      reader.onerror = () =>
        reject(reader.error ?? new Error("Image could not be read."));
      reader.readAsDataURL(file);
    });
  }
  // const request =   this.id !

  preparedUserForm(data?: UserInfo): void {
    this.userForm = this.fb.group({
      id: [data?.id ?? null],
      userName: [
        data?.userName ?? "",
        [Validators.required, Validators.pattern(/^\S+$/)],
      ],
      password: [
        data?.id == null ? (data?.password ?? null) : null,
        data?.id == null ? Validators.required : [],
      ],
      email: [data?.email ?? null, [Validators.required, Validators.email]],
      category: [data?.category ?? null],
      mobileNo: [
        data?.mobileNo ?? null,
        [Validators.required, Validators.pattern(/^\d{11}$/)],
      ],
      userPhoto: [data?.userPhoto ?? null, this.validateUserPhoto],
      userPhotoName: [data?.userPhotoName ?? null],
      active: [data?.active ?? true],
    });
  }

  onUserPhotoChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const photoControl = this.userForm.controls["userPhoto"];
    const photoNameControl = this.userForm.controls["userPhotoName"];
    const file = input.files?.[0] ?? null;
    photoControl.setValue(
      file ?? (this.isEditMode ? this.existingUserPhoto : null),
    );
    photoNameControl.setValue(
      file?.name ?? (this.isEditMode ? this.existingUserPhotoName : null),
    );
    photoControl.markAsTouched();
    photoControl.markAsDirty();

    if (!file) {
      this.userPhotoPreview = this.getUserPhotoSrc(this.existingUserPhoto);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        this.userPhotoPreview = reader.result;
      } else {
        this.notificationService.sendError(
          "Could not preview the selected image.",
        );
      }
    };
    reader.onerror = () =>
      this.notificationService.sendError(
        "Could not preview the selected image.",
      );
    reader.readAsDataURL(file);
  }

  private validateUserPhoto(control: AbstractControl): ValidationErrors | null {
    const file = control.value;
    if (!(file instanceof File)) {
      return null;
    }

    if (!file.type.startsWith("image/")) {
      return { imageType: true };
    }

    return file.size < 40 * 1024 || file.size > 300 * 1024
      ? { imageSize: { actualSizeKb: file.size / 1024 } }
      : null;
  }

  fetchUsers(urlSearchMap: any) {
    this.urlSearchMap.set("size", this.size);
    this.urlSearchMap.set("sort", "createDate,desc");
    this.userService.getAllUser(this.urlSearchMap).subscribe((data) => {
      this.rows = data.content.map((user: UserInfo) => ({
        ...user,
        userPhotoUrl: this.getUserPhotoSrc(user.userPhoto) ?? undefined,
      }));
      this.total = data.totalElements;
      this.totalPages = data.totalPages;
    });
  }

  getUserPhotoSrc(userPhoto: File | string | null | undefined): string | null {
    if (typeof userPhoto !== "string" || !userPhoto) {
      return null;
    }

    if (userPhoto.startsWith("data:image/")) {
      return userPhoto;
    }

    const imageType = userPhoto.startsWith("iVBORw0KGgo")
      ? "image/png"
      : userPhoto.startsWith("R0lGOD")
        ? "image/gif"
        : userPhoto.startsWith("UklGR")
          ? "image/webp"
          : "image/jpeg";

    return `data:${imageType};base64,${userPhoto}`;
  }

    back(): void {
    this.router.navigate(["/user/list"]);
  }
  refresh() {
    this.filters = {
      userName: "",
      email: "",
      mobileNo: "",
      category: "",
      active: null,
    };
    this.urlSearchMap = new Map();
    this.fetchUsers(null);
  }

  search() {
    this.page = 0;
    Object.entries(this.filters).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== "") {
        this.urlSearchMap.set(key, value as string);
      }
    });
    this.fetchUsers(null);
  }

  edit(t: UserInfo) {
    this.isEditMode = true;
    this.existingUserPhoto =
      typeof t.userPhoto === "string" ? t.userPhoto : null;
    this.existingUserPhotoName = t.userPhotoName ?? null;
    this.userPhotoPreview = this.getUserPhotoSrc(t.userPhoto);
    this.preparedUserForm(t);
    this.clearPhotoInput();
    this.showUserCreateForm = true;
  }
  details(t: UserInfo) {
    this.router.navigate(["/user/details", t.id]);
  }
  notes(t: UserInfo) {
    this.router.navigate(["/user/notes", t.id]);
  }

  remove(t: UserInfo) {
    //  if (confirm("Delete this task?"))  this.api.delete(t.id).subscribe(() => this.load());
  }

  next(delta: number) {
    this.page = Math.max(
      0,
      Math.min(Math.ceil(this.total / this.size) - 1, this.page + delta),
    );
    this.urlSearchMap.set("page", this.page);

    this.fetchUsers(this.urlSearchMap);
  }

  create() {
    this.isEditMode = false;
    this.existingUserPhoto = null;
    this.existingUserPhotoName = null;
    this.userPhotoPreview = null;
    this.preparedUserForm(new UserInfo());
    this.clearPhotoInput();
    this.showUserCreateForm = true;
  }

  private clearPhotoInput(): void {
    if (this.userPhotoInput) {
      this.userPhotoInput.nativeElement.value = "";
    }
  }
}
