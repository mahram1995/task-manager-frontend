import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { HttpClientModule, HTTP_INTERCEPTORS } from "@angular/common/http";
import Aura from "@primeng/themes/aura";
import { AppComponent } from "./app.component";
import { AppRoutingModule } from "./app-routing.module";
import { AuthInterceptor } from "./core/interceptors/auth.interceptor";
import { NavbarComponent } from "./core/topbar/navbar.component";
import { SidebarComponent } from "./core/sidebar/sidebar.component";
import { TaskService } from "./task/service/task.service";
import { HttpService } from "./core/services/http.service";
import { LoaderOverlayService } from "./core/services/loader.overlay.service";
import { CommonService } from "./core/services/common.service";
import { NotificationService } from "./core/services/notification.service";
import { MessageService } from "primeng/api";
import { DropdownModule } from "primeng/dropdown";
import { FormsModule } from "@angular/forms";
import { ToastModule } from "primeng/toast";
import { ErrorInterceptor } from "./core/interceptors/http.error.handler.intercetor";

@NgModule({
  declarations: [AppComponent, SidebarComponent, NavbarComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
  
  
    HttpClientModule,
    ToastModule,
    AppRoutingModule,
  ],
  providers: [
    TaskService,
    HttpService,
    LoaderOverlayService,
    CommonService,
    NotificationService,
    MessageService,
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
