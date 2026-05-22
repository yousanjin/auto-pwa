// import http from "@/api";
// import { ADMIN_MODULE } from "@/api/helper/prefix";
import type { IComment } from '@/api/interface/pwa/comment';
// import type { IPage } from "@/api/interface";
import Comment from '@/assets/json/comments.json';

/**
 * 获取评论列表
 * @param params
 * @returns {*}
 */
export const getCommentList = (params: IComment.Query) => {
  params.limit === 0 ? (params.limit = 10) : null;
  const data = {
    current: params.page,
    limit: params.limit,
    rows: Comment.rows.slice((params.page - 1) * params.limit, params.page * params.limit),
    total: Comment.rows.length,
    total_page: Math.ceil(Comment.rows.length / params.limit)
  };
  console.log('===============================>', data);
  return { data };
  // return http.get<IPage<IComment.Info>>(ADMIN_MODULE + `/pwa/comment/list`, params);
};

export const dateType = [
  { value: '1', label: '1天内' },
  { value: '2', label: '1-2天' },
  { value: '3', label: '2-3天' },
  { value: '4', label: '3-4天' },
  { value: '7', label: '1周前' },
  { value: '11', label: '10-11天' },
  { value: '16', label: '15-16天' },
  { value: '21', label: '20-21天' }
];
