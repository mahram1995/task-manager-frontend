import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { PasswordResetComponent } from "./password-reset/password-reset.component";
import { ChangeTemporaryPasswordComponent } from "./change-temporary-password/change-temporary-password.component";
const routes: Routes = [
  { path: "", component: LoginComponent },
  { path: "reset-password/:token", component: PasswordResetComponent },
  { path: "change-password", component: ChangeTemporaryPasswordComponent },
];
@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class AuthRoutingModule {}
