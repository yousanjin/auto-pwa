<template>
  <div class="comment-container table-box">
    <ProTable
      ref="proTableRef"
      title="评论列表"
      row-key="id"
      :indent="20"
      :columns="columns"
      :search-columns="searchColumns"
      :request-api="getTableList"
    >
      <!-- 表格 header 按钮 -->
      <template #tableHeader>
        <el-button
          v-auth="'pwa.comment.btn_add'"
          type="primary"
          :icon="CirclePlus"
          @click="openDrawer('新增')"
        >
          新增菜单
        </el-button>
      </template>
      <template #icon="scope">
        <el-icon
          :size="18"
          v-if="scope.row.meta.icon"
        >
          <SvgIcon
            v-if="scope.row.meta.icon.startsWith('svg-')"
            :name="scope.row.meta.icon.substring(4)"
          />
          <component
            v-else
            :is="scope.row.meta.icon"
          />
        </el-icon>
      </template>
      <template #operation="{ row }">
        <el-button
          v-auth="'pwa.comment.btn_add'"
          type="primary"
          link
          :icon="CirclePlus"
          @click="openDrawer('新增', row)"
        >
          新增
        </el-button>
        <el-button
          v-auth="'pwa.comment.btn_edit'"
          type="primary"
          link
          :icon="EditPen"
          @click="openDrawer('编辑', row, false)"
        >
          编辑
        </el-button>
        <el-button
          v-auth="'pwa.comment.btn_delete'"
          type="primary"
          link
          :icon="Delete"
          @click="deleteInfo(row)"
        >
          删除
        </el-button>
      </template>
    </ProTable>
    <CommentDrawer ref="drawerRef" />
  </div>
</template>

<script setup lang="tsx">
import { CirclePlus, EditPen, Delete } from "@element-plus/icons-vue";
import ProTable from "@/components/ProTable/index.vue";
import type { ColumnProps, SearchProps } from "@/components/ProTable/interface";
import { IComment } from "@/api/interface/pwa/comment";
import { getCommentList } from "@/api/modules/pwa/comment";
import CommentDrawer from "./components/CommentDrawer.vue";
import { ref } from "vue";

const langList = [
  // 中文体系
  { value: "zh", label: "中文" },
  { value: "zh-CN", label: "简体中文" },
  { value: "zh-TW", label: "繁体中文（台湾）" },
  { value: "zh-HK", label: "繁体中文（香港）" },

  // 主流外语
  { value: "en-US", label: "英语" },
  { value: "ja", label: "日语" },
  { value: "ko", label: "韩语" },
  { value: "fr", label: "法语" },
  { value: "de", label: "德语" },
  { value: "es", label: "西班牙语" },
  { value: "pt", label: "葡萄牙语" },
  { value: "ru", label: "俄语" },
  { value: "ar", label: "阿拉伯语" },
  { value: "hi", label: "印地语" },

  // 欧洲语言
  { value: "it", label: "意大利语" },
  { value: "nl", label: "荷兰语" },
  { value: "el", label: "希腊语" },
  { value: "sv", label: "瑞典语" },
  { value: "da", label: "丹麦语" },
  { value: "fi", label: "芬兰语" },
  { value: "no", label: "挪威语" },
  { value: "pl", label: "波兰语" },
  { value: "cs", label: "捷克语" },
  { value: "hu", label: "匈牙利语" },
  { value: "ro", label: "罗马尼亚语" },
  { value: "bg", label: "保加利亚语" },
  { value: "uk", label: "乌克兰语" },

  // 亚洲语言
  { value: "th", label: "泰语" },
  { value: "vi", label: "越南语" },
  { value: "id", label: "印度尼西亚语" },
  { value: "ms", label: "马来语" },
  { value: "tr", label: "土耳其语" },
  { value: "he", label: "希伯来语" },
  { value: "bn", label: "孟加拉语" },
  { value: "fil", label: "菲律宾语" },
  { value: "ta-IN", label: "泰米尔语" },

  // 其他常用
  { value: "la", label: "拉丁语" }
];

// 表格配置项
const columns: ColumnProps<IComment.Info>[] = [
  { type: "selection", width: 80 },
  { prop: "language", label: "语言", width: 120, enum: langList },
  { prop: "name", label: "用户名称", width: 120 },
  {
    prop: "avatar",
    label: "头像",
    width: 130,
    render: scope => {
      return <el-image style="width: 100px; height: 100px" src={`/src/assets/${scope.row.avatar}`} fit="cover" />;
    }
  },
  { prop: "title", label: "标题" },
  { prop: "comment", label: "评论内容" },
  { prop: "star", label: "评分1-5", width: 80 },
  { prop: "remark", label: "备注" },
  { prop: "operation", label: "操作", width: 250, fixed: "right" }
];

// 表格配置项
const searchColumns: SearchProps[] = [
  { prop: "name", label: "用户名称", el: "input" },
  { prop: "title", label: "标题", el: "input" },
  { prop: "star", label: "评分1-5", el: "input" },
  { prop: "language", label: "语言", el: "select" }
];

// 获取table列表
const getTableList = async (params: IComment.Query) => getCommentList(params);

// 打开 drawer(新增、查看、编辑)
const drawerRef = ref<InstanceType<typeof CommentDrawer> | null>(null);
const openDrawer = (title: string, row?: any, tag: boolean = true) => {
  console.log(tag)
  !tag ? row.avatar = `/src/assets/${row.avatar}`:null;
  const params: View.DefaultParams = {
    title,
    row: tag?{}:{ ...row },
    api: async () => {
      return null;
    }
  };
  drawerRef.value?.acceptParams(params);
};

const deleteInfo = ( row?: any)=>{
  console.log(row)
}
</script>

<style scoped lang="scss"></style>
