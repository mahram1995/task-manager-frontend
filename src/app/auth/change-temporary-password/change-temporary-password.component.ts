import { Component } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../core/services/auth.service";
import { NotificationService } from "../../core/services/notification.service";
import { UserService } from "../../task/service/userService";

@Component({
  selector: "app-change-temporary-password",
  templateUrl: "./change-temporary-password.component.html",
  styleUrls: ["./change-temporary-password.component.css"],
})
export class ChangeTemporaryPasswordComponent {
  submitting = false;
  passwordMismatch = false;

  form = this.fb.group({
    password: ["", [Validators.required, Validators.minLength(1), Validators.maxLength(100)]],
    confirmPassword: ["", Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router,
  ) {}

  submit(): void {
    this.form.markAllAsTouched();
    this.passwordMismatch =
      this.form.controls.password.value !== this.form.controls.confirmPassword.value;
    if (this.form.invalid || this.passwordMismatch) {
      return;
    }

    this.submitting = true;
    this.userService.changeTemporaryPassword(this.form.controls.password.value!).subscribe({
      next: () => {
        this.authService.completeTemporaryPasswordChange();
        this.notificationService.sendSuccess("Password changed successfully.");
        this.router.navigateByUrl("/dashboard");
      },
      error: () => {
        this.submitting = false;
      },
    });
  }
}
