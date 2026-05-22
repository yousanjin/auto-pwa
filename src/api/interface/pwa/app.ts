// 登录模块
import type { ReqPage } from "@/api/interface";

export namespace IApp {
  export interface Query extends ReqPage {
    name?: string;
  }

  export interface Form {
    geeker_user_id?: number;
    account?: string;
    password?: string;
    google_auth?: string;
    geeker_user_status: number;
    userTagCd: string;
  }

  export interface EditForm {
    geeker_user_id?: number;
    account?: string;
  }

  export interface Info {
    id: string;
    name: string;
    accessMethod: string;
    remark?: string;
    account: string;
    geeker_user_status: number;
    userTagCd: string;
    last_login_time: string;
    create_time: string;
    update_time: string;
    delFlag: string;
  }
  export interface RoleForm {
    role_ids: number[];
    geeker_user_id: number;
  }

  export interface RoleData {
    has_role_ids: number[];
    user_role_rows: RoleInfo[];
  }

  export interface RoleInfo {
    role_id: number;
    name: string;
  }

  export interface PasswordForm {
    old_password: string;
    new_password: string;
  }

  export interface Options {
    geeker_user_id: number;
    account: string;
  }
}
