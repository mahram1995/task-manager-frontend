import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { AuthService } from "../services/auth.service";
import { UserService } from "../../task/service/userService";

@Component({
  selector: "app-navbar",
  templateUrl: "./navbar.component.html",
  styleUrl: "./navbar.component.css",
})
export class NavbarComponent implements OnInit, OnDestroy {
  @Output() toggleSidebar = new EventEmitter<void>();

  currentDateTime = "";
  userPhotoUrl: string | null = null;
  private timer: any;
  private userPhotoObjectUrl: string | null = null;

  constructor(
    private auth: AuthService,
    private router: Router,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    this.updateDateTime();

    this.timer = setInterval(() => {
      this.updateDateTime();
    }, 1000);

    const userName = this.auth.userName;
    if (userName) {
      this.userService.getImageByUserName(userName).subscribe({
        next: (image) => {
          const imageType = this.getImageType(new Uint8Array(image));
          this.userPhotoObjectUrl = URL.createObjectURL(
            new Blob([image], { type: imageType }),
          );
          this.userPhotoUrl = this.userPhotoObjectUrl;
        },
        error: () => {
          this.userPhotoUrl = null;
        },
      });
    }
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
    if (this.userPhotoObjectUrl) {
      URL.revokeObjectURL(this.userPhotoObjectUrl);
    }
  }

  updateDateTime(): void {
    this.currentDateTime = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: "Asia/Dhaka",
    }).format(new Date());
  }

  get userName(): string {
    return this.auth.userName || "User";
  }

  private getImageType(image: Uint8Array): string {
    if (
      image[0] === 0x89 &&
      image[1] === 0x50 &&
      image[2] === 0x4e &&
      image[3] === 0x47
    ) {
      return "image/png";
    }
    if (image[0] === 0xff && image[1] === 0xd8 && image[2] === 0xff) {
      return "image/jpeg";
    }
    if (
      image[0] === 0x47 &&
      image[1] === 0x49 &&
      image[2] === 0x46 &&
      image[3] === 0x38
    ) {
      return "image/gif";
    }
    if (
      image[0] === 0x52 &&
      image[1] === 0x49 &&
      image[2] === 0x46 &&
      image[3] === 0x46 &&
      image[8] === 0x57 &&
      image[9] === 0x45 &&
      image[10] === 0x42 &&
      image[11] === 0x50
    ) {
      return "image/webp";
    }
    return "image/jpeg";
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(["/login"]);
  }
}
