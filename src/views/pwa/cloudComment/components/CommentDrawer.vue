<template>
  <el-drawer
    v-model="drawerVisible"
    :destroy-on-close="true"
    size="450px"
    :title="`${drawerProps.title}评论`"
  >
    <el-form
      ref="ruleFormRef"
      label-width="100px"
      label-suffix=" :"
      :rules="rules"
      :model="drawerProps.row"
    >
      <el-form-item
        label="用户名称"
        prop="name"
      >
        <el-input
          v-model="drawerProps.row!.name"
          placeholder="请输入用户名称"
          clearable
        />
      </el-form-item>
      <el-form-item
        label="用户头像"
        prop="avatar"
      >
        <UploadImg
          v-model:image-url="drawerProps.row!.avatar"
          width="135px"
          height="135px"
          :file-size="3"
        >
          <template #empty>
            <el-icon><Avatar /></el-icon>
            <span>请上传头像</span>
          </template>
          <template #tip>
            头像大小不能超过 3M
          </template>
        </UploadImg>
      </el-form-item>
      <el-form-item
        label="评论标题"
        prop="title"
      >
        <el-input
          v-model="drawerProps.row!.title"
          placeholder="请输入评论标题"
          clearable
        />
      </el-form-item>
      <el-form-item
        label="评论内容"
        prop="comment"
      >
        <el-input
          v-model="drawerProps.row!.comment"
          placeholder="请输入评论内容"
          type="textarea"
          clearable
        />
      </el-form-item>
      <el-form-item
        label="评分1-5"
        prop="star"
      >
        <el-input
          v-model="drawerProps.row!.star"
          placeholder="请输入评分"
          clearable
        />
      </el-form-item>
      <el-form-item
        label="评论日期"
        prop="publishDate"
      >
        <el-select
          v-model="drawerProps.row!.publishDate"
          placeholder="请选择评论日期"
          clearable
        >
          <el-option
            v-for="item in dateType"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="备注">
        <el-input
          v-model="drawerProps.row!.remark"
          placeholder="请输入内容"
          type="textarea"
          clearable
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="drawerVisible = false">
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

<script setup lang="ts">
import { ref, reactive } from "vue";
import { ElMessage, FormInstance } from "element-plus";
import UploadImg from "@/components/Upload/Img.vue";
import { dateType } from "@/api/modules/pwa/comment";

const rules = reactive({
  avatar: [{ required: true, message: "请上传用户头像" }],
  name: [{ required: true, message: "请填写用户名称" }],
  title: [{ required: true, message: "请输入评论标题" }],
  comment: [{ required: true, message: "请输入评论内容" }],
  star: [{ required: true, message: "请输入评分" }],
  publishDate: [{ required: true, message: "请选择评论日期" }]
});

const drawerVisible = ref(false);
const drawerProps = ref<View.DefaultParams>({
  title: '',
  row: {},
  api: undefined,
  getTableList: undefined
});
// 接收父组件传过来的参数
const acceptParams = (params: View.DefaultParams) => {
  drawerProps.value = params;
  drawerVisible.value = true;
};

// 提交数据（新增/编辑）
const ruleFormRef = ref<FormInstance>();
const handleSubmit = () => {
  ruleFormRef.value!.validate(async valid => {
    if (!valid) return;
    try {
      await drawerProps.value.api!(drawerProps.value.row);
      ElMessage.success({ message: `${drawerProps.value.title}用户成功！` });
      drawerProps.value.getTableList!();
      drawerVisible.value = false;
    } catch (error) {
      console.log(error);
    }
  });
};

defineExpose({
  acceptParams
});
</script>
