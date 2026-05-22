import { ADMIN_MODULE } from '@/api/helper/prefix';
import type { IPage } from '@/api/interface';
import type { IApp } from '@/api/interface/pwa/app';
import http from '@/api';

export const getAppList = (params: IApp.Query) => {
  return http.get<IPage<IApp.Info>>(ADMIN_MODULE + `/pwa/app/list`, params);
};
