import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { UserInfo } from "../../service/task.domain";
import { UserService } from "../../service/userService";
import { NotificationService } from "../../../core/services/notification.service";
import { AuthService } from "../../../core/services/auth.service";

@Component({
  selector: "app-user-details",
  templateUrl: "./user-details.component.html",
  styleUrls: ["./user-details.component.css"],
})
export class UserDetailsComponent implements OnInit {
  user?: UserInfo;
  canManageUser = false;
  resetDialogVisible = false;
  resetSubmitting = false;
  temporaryPasswordForm = this.fb.group({
    temporaryPassword: [
      "",
      [Validators.required, Validators.minLength(1), Validators.maxLength(100)],
    ],
    reason: [
      "",
      [Validators.required, Validators.pattern(/\S/), Validators.maxLength(500)],
    ],
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private notificationService: NotificationService,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const userId = Number(params.get("userId"));
      if (Number.isInteger(userId) && userId > 0) {
        this.userService.getUserById(userId).subscribe((user) => {
          this.user = {
            ...user,
            userPhotoUrl: this.getUserPhotoSrc(user.userPhoto),
          };
          this.canManageUser = user.userName === this.authService.userName;
        });
      }
    });
  }

  back(): void {
    this.router.navigate(["/user/list"]);
  }

  sendPasswordReset(): void {
    this.temporaryPasswordForm.reset();
    this.resetDialogVisible = true;
  }

  setTemporaryPassword(): void {
    this.temporaryPasswordForm.markAllAsTouched();
    if (this.temporaryPasswordForm.invalid || !this.user?.id) {
      return;
    }

    const { temporaryPassword, reason } = this.temporaryPasswordForm.getRawValue();
    this.resetSubmitting = true;
    this.userService
      .setTemporaryPassword(this.user.id, temporaryPassword!, reason!.trim())
      .subscribe({
        next: () => {
          this.resetSubmitting = false;
          this.resetDialogVisible = false;
          this.temporaryPasswordForm.reset();
          this.notificationService.sendSuccess(
            `Temporary password set for ${this.user?.userName}.`,
          );
        },
        error: () => {
          this.resetSubmitting = false;
        },
      });
  }

  toggleActive(): void {
    if (!this.user?.id) {
      return;
    }

    this.userService
      .setUserActive(this.user.id, !this.user.active)
      .subscribe((updatedUser) => {
        this.user = { ...updatedUser, userPhotoUrl: this.user?.userPhotoUrl };
        this.notificationService.sendSuccess(
          this.user.active ? "User activated." : "User disabled.",
        );
      });
  }

  private getUserPhotoSrc(userPhoto: UserInfo["userPhoto"]): string | undefined {
    if (typeof userPhoto !== "string" || !userPhoto) {
      return undefined;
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
}
