<template>
  <el-drawer
    id="elDrawer"
    class="drawer__container"
    v-model="visible"
    size="50%"
    @open="handleDrawerOpen"
  >
    <template #header>
      <div class="title">
        {{ paramsProps.title }}
      </div>
    </template>
    <el-tabs
      v-model="activeTab"
      type="border-card"
      :before-leave="handleBeforeLeave"
    >
      <el-tab-pane
        name="AppInfo"
        label="APP基本信息"
      >
        <AppInfo ref="appInfoRef" />
      </el-tab-pane>
      <el-tab-pane
        name="CompanyInfo"
        label="商店信息"
      >
        <CompanyInfo ref="shopInfoRef" />
      </el-tab-pane>
      <el-tab-pane
        name="ShowComment"
        label="商店评论"
      >
        <ShowComment />
      </el-tab-pane>
      <el-tab-pane
        name="ShowData"
        label="商店数据"
      >
        <ShowData />
      </el-tab-pane>
      <el-tab-pane
        name="ShowSetting"
        label="显示设置"
      >
        <ShowSetting />
      </el-tab-pane>
      <el-tab-pane
        name="AttributionSetting"
        label="归因设置"
      >
        <AttributionSetting />
      </el-tab-pane>
    </el-tabs>
    <template #footer>
      <el-button @click="visible = false">
        取消
      </el-button>
      <el-button
        type="primary"
        @click="handleSubmit"
      >
        确定
      </el-button>
    </template>
  </el-drawer>
</template>

<script lang="ts" setup>
import AppInfo from "../appInfo/index.vue";
import CompanyInfo from "../shopInfo/index.vue";
import ShowComment from "../shopComment/index.vue";
import ShowData from "../shopData/index.vue";
import ShowSetting from "../showSetting/index.vue";
import AttributionSetting from "../AttributionSetting/index.vue";
import type { TabPaneName } from "element-plus";
import { ref } from "vue";

const appInfoRef = ref();
const shopInfoRef = ref();

const activeTab = ref("AppInfo");

const visible = ref(false);
const paramsProps = ref<View.DefaultParams>({
  title: '',
  row: {},
  api: undefined,
  getTableList: undefined
});

// 接收父组件传过来的参数
const acceptParams = (params: View.DefaultParams) => {
  paramsProps.value = params;
  visible.value = true;
};

const handleSubmit = async ()=>{
   
  await appInfoRef.value?.checkAppInfo();
  await shopInfoRef.value?.checkShopInfo();
}

const handleBeforeLeave = async (activeName: TabPaneName, oldActiveName: TabPaneNam) => {
  console.log("handleBeforeLeave", activeName, oldActiveName);
  return true;
  if (appInfoRef.value?.tabName === oldActiveName) {
    return await appInfoRef.value?.checkAppInfo();
  }
  if (shopInfoRef.value?.tabName === oldActiveName) {
    console.log(shopInfoRef);
    return await shopInfoRef.value?.checkShopInfo();
  }
};

const handleDrawerOpen = async () => {
  console.log("handleDrawerOpen");
};

defineExpose({
  acceptParams
})
</script>
<style lang="scss">
.drawer__container {
  background: #f6f6f6;
  overflow: hidden;
  user-select: none;
  &-content {
    display: flex;
    gap: 10px;
    width: 100%;
    height: 100%;
  }
  &-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    height: 100%;
    overflow: auto;
    #app-info {
      flex-shrink: 0;
    }
    #shop-lang {
      flex-shrink: 0;
    }
  }
}
</style>
