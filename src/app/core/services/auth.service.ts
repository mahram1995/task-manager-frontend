import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { tap } from "rxjs";
import { Environment } from "../../core/environment/environment";

export const BASE_URL = Environment.BASE_URL;

const API = BASE_URL + "api";

@Injectable({ providedIn: "root" })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(userName: string, password: string) {
    return this.http
      .post<{
        token: string;
        userName: string;
        mustChangePassword: boolean;
      }>(`${API}/auth/login`, { userName, password })
      .pipe(
        tap((r) => {
          localStorage.setItem("jwt", r.token);
          localStorage.setItem("userName", r.userName);
          localStorage.setItem("mustChangePassword", String(r.mustChangePassword));
        }),
      );
  }

  logout() {
    localStorage.removeItem("jwt");
    localStorage.removeItem("userName");
    localStorage.removeItem("mustChangePassword");
  }

  completeTemporaryPasswordChange(): void {
    localStorage.setItem("mustChangePassword", "false");
  }

  get token(): string | null {
    return localStorage.getItem("jwt");
  }

  get loggedIn(): boolean {
    return !!this.token;
  }

  get userName(): string | null {
    return localStorage.getItem("userName");
  }

  get mustChangePassword(): boolean {
    return localStorage.getItem("mustChangePassword") === "true";
  }

  isTokenValid(): boolean {
    const token = this.token;

    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }
}
