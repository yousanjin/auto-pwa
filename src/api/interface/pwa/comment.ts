import type { IPageQuery } from "@/api/interface";

export namespace IComment {
  export interface Query extends IPageQuery {
    name?: string;
  }

  export interface Form {
    role_id?: number;
    name: string;
    remark: string;
  }

  export interface Info {
    id?: number;
    remark: string;
    name: string;
    avatar: string;
    title: string;
    comment: string;
    star: number;
    language?: string;
    publishDate: string;
  }

  export interface Menu {
    menuLists: MenuTree[];
    selectIds: string[];
  }

  export interface MenuTree {
    menu_id: number;
    parent_id: number;
    title: string;
    children: MenuTree[];
  }

  export interface MenuForm {
    menuIds: string[];
    roleId: number;
  }
}
