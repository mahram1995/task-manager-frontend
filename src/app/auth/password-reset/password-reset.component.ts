import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { NotificationService } from "../../core/services/notification.service";
import { UserService } from "../../task/service/userService";

@Component({
  selector: "app-password-reset",
  templateUrl: "./password-reset.component.html",
  styleUrls: ["./password-reset.component.css"],
})
export class PasswordResetComponent implements OnInit {
  token = "";
  passwordMismatch = false;
  submitting = false;

  form = this.fb.group({
    password: ["", [Validators.required, Validators.minLength(8)]],
    confirmPassword: ["", Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private notificationService: NotificationService,
  ) {}

  ngOnInit(): void {
    this.token = this.route.snapshot.paramMap.get("token") ?? "";
  }

  submit(): void {
    this.form.markAllAsTouched();
    this.passwordMismatch =
      this.form.controls.password.value !== this.form.controls.confirmPassword.value;
    if (this.form.invalid || this.passwordMismatch || !this.token) {
      return;
    }

    this.submitting = true;
    this.userService
      .resetPassword(this.token, this.form.controls.password.value!)
      .subscribe({
        next: () => {
          this.notificationService.sendSuccess("Password reset successfully.");
          this.router.navigate(["/login"]);
        },
        error: () => {
          this.submitting = false;
        },
      });
  }
}
