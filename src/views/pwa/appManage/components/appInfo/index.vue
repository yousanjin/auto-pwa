<template>
  <div class="app__info">
    <el-form :model="appInfo" :rules="appInfoRules" ref="formRef" label-width="80px">
      <el-form-item label="应用名称" prop="appName">
        <el-input v-model="appInfo.appName" placeholder="请输入APP名称" />
      </el-form-item>
      <el-form-item label="访问方式">
        <el-radio-group v-model="appInfo.appEntry" text-color="#fff">
          <el-radio-button label="兼容性跳转" value="link" />
          <el-radio-button label="iframe 嵌入" value="iframe" />
          <el-radio-button label="自研H5项目包" value="h5" />
        </el-radio-group>
      </el-form-item>
      <template v-if="isH5">
        <el-form-item label="上传文件" prop="zipFile">
          <el-upload
            ref="zipFile"
            :on-exceed="handleExceed"
            :on-change="handleChange"
            :on-remove="handleRemove"
            :before-upload="beforeAvatarUpload"
            class="app__info-upload"
            accept=".zip"
            :auto-upload="false"
            :limit="1"
          >
            <template #trigger>
              <el-button type="primary" :icon="Upload"> 选择ZIP文件 </el-button>
            </template>
          </el-upload>
        </el-form-item>
        <el-form-item label="入口文件" prop="entryName">
          <el-input v-model="appInfo.entryName" placeholder="请输入入口文件" />
          <el-text size="small" type="primary">如:入口文件是home.html,此处填写''home''; 可不填写,默认''index''</el-text>
        </el-form-item>
      </template>
      <template v-else>
        <el-form-item label="入口地址" prop="entryAddress">
          <el-input v-model="appInfo.entryAddress" placeholder="请输入入口地址" />
        </el-form-item>
      </template>
      <el-form-item label="备&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp注">
        <el-input v-model="appInfo.remark" placeholder="请输入备注" type="textarea" clearable />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { Upload } from "@element-plus/icons-vue";
import { reactive, computed, ref } from "vue";
import { genFileId, ElMessage, type ElForm } from "element-plus";

const formRef = ref<InstanceType<typeof ElForm> | null>(null);

const appInfo = reactive({
  appName: "",
  appEntry: "link",
  entryName: "",
  entryAddress: "",
  remark: "",
  zipFile: [] as File[]
});
const appInfoRules = reactive({
  appName: [{ required: true, message: "请输入APP名称", trigger: "blur" }],
  entryName: [{ required: true, message: "请输入入口文件", trigger: "blur" }],
  entryAddress: [{ required: true, message: "请输入入口地址", trigger: "blur" }],
  zipFile: [
    { required: true, message: "请上传文件", trigger: "change", type: "array" },
    {
      validator: (rule, value, callback) => {
        const file = value;
        if (!file) return callback(new Error("请上传文件"));
        callback();
      },
      trigger: "change"
    }
  ]
});
const isH5 = computed(() => {
  return appInfo.appEntry === "h5";
});

const zipFile = ref();
const handleExceed = files => {
  zipFile.value.clearFiles();
  const file = files[0];
  file.uid = genFileId();
  zipFile.value.handleStart(file);
};

const handleRemove = () => {
  zipFile.value.clearFiles();
  appInfo.zipFile.splice(0);
};

const beforeAvatarUpload = rawFile => {
  console.log(rawFile.type);
  if (rawFile.type !== "application/x-zip-compressed") {
    ElMessage.error({
      message: "请上传zip的文件",
      customClass: "app__info-message"
    });
    return false;
  }
  return true;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const checkAppInfo = () => {
  return new Promise((resolve, reject) => {
    if (formRef.value) {
      formRef.value.validate(valid => {
        if (valid) {
          resolve(valid);
        } else {
          reject(valid);
        }
      });
    } else {
      reject(false);
    }
  });
};
defineExpose({
  checkAppInfo,
  tabName: "AppInfo"
});

const handleChange = uploadFile => {
  appInfo.zipFile[0] = uploadFile.raw;
  console.log("============>", appInfo.zipFile);
};
</script>

<style scoped lang="scss">
.app__info {
  &-upload {
    :deep(.el-upload-list) {
      margin: 0 !important;
    }
  }
}
</style>
