<template>
  <div class="app-container table-box">
    <ProTable :columns="columns" :request-api="getTableList">
      <template #tableHeader>
        <el-button type="primary" :icon="CirclePlus" @click="openPaneDrawer('新增用户')"> 新增用户 </el-button>
      </template>
    </ProTable>
    <PaneDrawer ref="paneDrawerRef" />
  </div>
</template>

<script setup lang="ts">
import ProTable from "@/components/ProTable/index.vue";
import type { ColumnProps } from "@/components/ProTable/interface";
import type { IApp } from "@/api/interface/pwa/app";
import { getAppList } from "@/api/modules/pwa/app";
import { CirclePlus } from "@element-plus/icons-vue";
import PaneDrawer from "./components/paneDrawer/index.vue";
import { ref } from "vue";
// 表格配置项
const columns: ColumnProps<IApp.Info>[] = [
  { prop: "name", label: "APP信息", width: 150 },
  {
    prop: "accessMethod",
    label: "访问方式"
  },
  {
    prop: "remark",
    label: "备注"
  },
  { prop: "operation", label: "操作", width: 360, fixed: "right" }
];

// 获取table列表
const getTableList = (params: IApp.Query) => {
  return getAppList(params);
};

const paneDrawerRef = ref<InstanceType<typeof PaneDrawer>>();
const openPaneDrawer = (title: string) => {
  const params: View.DefaultParams = {
    title,
    row: {},
    api: async () => {
      console.log("api");
    }
  };
  paneDrawerRef.value?.acceptParams(params);
};
</script>

<style scoped lang="scss"></style>
