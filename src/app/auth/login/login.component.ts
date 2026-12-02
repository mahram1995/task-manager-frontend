import { Component, OnInit } from "@angular/core";
import { FormBuilder, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../core/services/auth.service";
import { RouteHistoryService } from "../../core/services/RouteHistoryService ";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent implements OnInit {
  form = this.fb.group({
    userName: ["", [Validators.required]],
    password: ["", [Validators.required]],
  });

  error = "";
  loading = false;

  // Password visibility
  showPassword = false;

  // Password reset properties
  resetDialogVisible = false;
  resetLoading = false;

  resetMethod = "EMAIL";
  resetValue = "";

  resetError = "";
  resetSuccess = "";

  resetMethods = [
    { label: "Email", value: "EMAIL" },
    { label: "Mobile", value: "MOBILE" },
  ];

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private routeHistory: RouteHistoryService,
  ) {}

  ngOnInit(): void {
    if (this.auth.isTokenValid()) {
      this.router.navigateByUrl(
        this.auth.mustChangePassword
          ? "/login/change-password"
          : this.routeHistory.getLastRoute(),
      );
    }
  }

  // Login
  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = "";

    this.auth
      .login(this.form.value.userName!, this.form.value.password!)
      .subscribe({
        next: () => {
          if (this.auth.mustChangePassword) {
            this.router.navigateByUrl("/login/change-password");
            return;
          }

          const lastRoute =
            sessionStorage.getItem("lastVisitedRoute") || "/dashboard";

          this.router.navigateByUrl(lastRoute);
        },
        error: (e) => {
          this.error = e.error?.message || "Unable to login";
          this.loading = false;
        },
      });
  }

  clossResetDialog() {
    this.resetDialogVisible = false;
  }

  // Open password reset dialog
  openResetDialog(): void {
    this.resetDialogVisible = true;

    this.resetValue = "";
    this.resetError = "";
    this.resetSuccess = "";
    this.resetMethod = "EMAIL";
  }

  // Send password reset request
  sendResetCode(): void {
    this.resetError = "";
    this.resetSuccess = "";

    const value = this.resetValue.trim();

    if (!value) {
      this.resetError =
        this.resetMethod === "EMAIL"
          ? "Please enter your email address."
          : "Please enter your mobile number.";
      return;
    }

    if (
      this.resetMethod === "EMAIL" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      this.resetError = "Please enter a valid email address.";
      return;
    }

    if (this.resetMethod === "MOBILE" && !/^\+?[0-9]{10,15}$/.test(value)) {
      this.resetError = "Please enter a valid mobile number.";
      return;
    }

    // TODO: Integrate Spring Boot password reset API here.
    this.resetLoading = true;

    // Temporary placeholder until API integration
    this.resetLoading = false;

    this.resetSuccess = "Password reset API integration is pending.";
  }
}
