import { NgModule } from "@angular/core";
import { SharedModule } from "../shared/shared.module";
import { AuthRoutingModule } from "./auth-routing.module";
import { LoginComponent } from "./login/login.component";
import { PasswordResetComponent } from "./password-reset/password-reset.component";
import { ChangeTemporaryPasswordComponent } from "./change-temporary-password/change-temporary-password.component";
@NgModule({
  declarations: [
    LoginComponent,
    PasswordResetComponent,
    ChangeTemporaryPasswordComponent,
  ],
  imports: [SharedModule, AuthRoutingModule],
})
export class AuthModule {}
