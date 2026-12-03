import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";

import { Note, Page, Task } from "../../core/models";
import { BaseService } from "../../core/services/base.service";
import { HttpService } from "../../core/services/http.service";
import { Observable } from "rxjs";
import { Environment } from "../../core/environment/environment";
import { UserInfo, UserPayload } from "./task.domain";

export const BASE_URL = Environment.BASE_URL;



const GET_ALL_USER = BASE_URL + "api/auth/get-user";
const GET_USER_BY_ID = BASE_URL + "api/auth/get-user/{userId}";
const SET_USER_ACTIVE = BASE_URL + "api/auth/get-user/{userId}/active";
const SET_TEMPORARY_PASSWORD =
  BASE_URL + "api/auth/get-user/{userId}/temporary-password";
const CHANGE_TEMPORARY_PASSWORD = BASE_URL + "api/auth/change-temporary-password";
const SEND_PASSWORD_RESET = BASE_URL + "api/auth/password-reset-link/{userId}";
const RESET_PASSWORD = BASE_URL + "api/auth/password-reset";
const FETCH_IMAGE_BY_NAME = BASE_URL + "api/auth/get-image/{userName}";
const CREATE_USER = BASE_URL + "api/auth/create";
const UPDATE_USER = BASE_URL + "api/auth/update";
const USER_LOGOUT = BASE_URL + "api/auth/logout";
@Injectable({ providedIn: "root" })
export class UserService extends BaseService {
  constructor(
    private httpclient: HttpClient,
    private http: HttpService,
  ) {
    super();
  }

  public getAllUser(urlSearchParams): Observable<any> {
    return this.http.get(GET_ALL_USER, { params: urlSearchParams });
  }

  public getUserById(userId: number): Observable<UserInfo> {
    return this.http.get(GET_USER_BY_ID.replace("{userId}", String(userId)));
  }

  public setUserActive(userId: number, active: boolean): Observable<UserInfo> {
    const url = SET_USER_ACTIVE.replace("{userId}", String(userId));
    return this.http.put(url, { active });
  }

  public setTemporaryPassword(
    userId: number,
    temporaryPassword: string,
    reason: string,
  ): Observable<void> {
    const url = SET_TEMPORARY_PASSWORD.replace("{userId}", String(userId));
    return this.http.put(url, { temporaryPassword, reason });
  }

  public changeTemporaryPassword(password: string): Observable<void> {
    return this.http.post(CHANGE_TEMPORARY_PASSWORD, { password });
  }

  public sendPasswordResetLink(userId: number): Observable<void> {
    const url = SEND_PASSWORD_RESET.replace("{userId}", String(userId));
    return this.http.post(url, null);
  }

  public resetPassword(token: string, password: string): Observable<void> {
    return this.http.post(RESET_PASSWORD, { token, password });
  }

  public getImageByUserName(userName: string): Observable<ArrayBuffer> {
    const url = this.create(FETCH_IMAGE_BY_NAME, {
      userName: encodeURIComponent(userName),
    });
    return this.http.get(url, { responseType: "arraybuffer" });
  }

  public createUser(
    data: UserPayload,
    urlSearchParams,
  ): Observable<any> {
    return this.http.post(CREATE_USER, data, urlSearchParams);
  }

  public updateUser(data: UserPayload, urlSearchParams): Observable<any> {
    return this.http.post(UPDATE_USER, data, urlSearchParams);
  }

   public logoutUser(data: any, urlSearchParams): Observable<any> {
    return this.http.post(USER_LOGOUT, data, urlSearchParams);
  }
  
}
