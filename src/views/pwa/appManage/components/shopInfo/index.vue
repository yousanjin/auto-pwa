<template>
  <div class="shop__info">
    <el-form :model="shopInfo" :rules="shopInfoRules" ref="formRef" label-width="80px">
      <el-form-item label="应用名称" prop="appName">
        <el-input v-model="shopInfo.appName" placeholder="请输入应用名称" />
      </el-form-item>
      <el-form-item label="公司名称" prop="companyName">
        <el-input v-model="shopInfo.companyName" placeholder="请输入公司名称" />
      </el-form-item>
      <el-form-item label="应用简介" prop="appIntro">
        <el-input v-model="shopInfo.appIntro" placeholder="请输入应用简介" type="textarea" />
      </el-form-item>
      <el-form-item label="应用图标" prop="iconList">
        <el-upload
          ref="iconRef"
          v-model:file-list="shopInfo.iconList"
          list-type="picture-card"
          :auto-upload="false"
          :on-exceed="handleIconExceed"
          :on-preview="handleIconPreview"
          :on-remove="handleIconRemove"
          :limit="1"
        >
          <el-icon><Plus /></el-icon>
          <template #tip>
            <div class="shop__info-tip">
              <el-text size="small" type="primary">上传图标，请上传512*512分辨率以上的图片</el-text>
            </div>
          </template>
        </el-upload>
      </el-form-item>
      <el-form-item label="截图来源">
        <el-radio-group v-model="dataSource" text-color="#fff" size="small">
          <el-radio-button value="local">本地数据</el-radio-button>
          <el-radio-button value="cloud">云数据</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="应用截图" prop="imageList">
        <el-upload
          class="shop__info-upload"
          v-model:file-list="shopInfo.imageList"
          list-type="picture-card"
          :auto-upload="false"
          :on-preview="handleImagePreview"
          :on-remove="handleImageRemove"
          :limit="6"
        >
          <el-icon><Plus /></el-icon>
          <template #tip>
            <div class="shop__info-tip">
              <el-text size="small" type="primary">上传应用视频或者截图，推荐比例9:16，请保持尺寸一致! 数量最多为6</el-text>
            </div>
          </template>
        </el-upload>
      </el-form-item>
      <el-form-item label="开&nbsp&nbsp发&nbsp&nbsp者">
        <el-input v-model="shopInfo.appIntro" placeholder="请输入开发这" />
      </el-form-item>
    </el-form>
    <el-dialog v-model="previewInfo.isPreview">
      <img w-full :src="previewInfo.url" alt="Preview Image" />
    </el-dialog>
    <el-dialog class="cloud__dialog" v-model="cloudDataVisible" title="选择截图获取视频" width="800" @close="handleCloudClose">
      <div class="cloud__dialog-action">
        <div class="operation">
          <el-radio-group v-model="dataType" text-color="#fff">
            <el-radio-button value="all">全部</el-radio-button>
            <el-radio-button value="image">图片</el-radio-button>
            <el-radio-button value="video">视频</el-radio-button>
          </el-radio-group>
          <el-switch v-model="checkedValue" active-text="已选" />
        </div>
        <div class="search">
          <el-button type="primary">确定</el-button>
        </div>
      </div>
      <div>
        <el-table class="cloud__dialog-content">
          <el-table-column type="selection" width="55" />
          <el-table-column property="Poster" label="名称" />
          <el-table-column property="cover" label="封面" />
          <el-table-column property="lang" label="语言" />
          <el-table-column property="type" label="类型" />
        </el-table>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import { genFileId, type UploadProps } from "element-plus";

const formRef = ref();
const dataSource = ref("local");
const dataType = ref("all");
const previewInfo = reactive({ isPreview: false, url: "" });
const shopInfo = reactive({ appName: "", companyName: "", appIntro: "", iconList: [], imageList: [] });
const shopInfoRules = reactive({
  appName: [{ required: true, message: "请输入APP名称", trigger: "blur" }],
  companyName: [{ required: true, message: "请输入公司名称", trigger: "blur" }],
  appIntro: [{ required: true, message: "请输入应用简介", trigger: "blur" }],
  iconList: [
    { required: true, message: "请上传文件", trigger: "change", type: "array" },
    {
      validator: (rule, value, callback) => {
        const file = value;
        if (!file) return callback(new Error("请上传文件"));
        callback();
      },
      trigger: "change"
    }
  ],
  imageList: [
    { required: true, message: "请上传文件", trigger: "change", type: "array" },
    {
      validator: (rule, value, callback) => {
        const file = value;
        if (!file) return callback(new Error("请上传文件"));
        if (file.length > 6) {
          return callback(new Error("数量不能超过六个"));
        }
        if (file.length < 3) {
          return callback(new Error("数量不能少于三个"));
        }
        callback();
      },
      trigger: "change"
    }
  ]
});
const iconRef = ref();
const cloudDataVisible = ref(false);
const checkedValue = ref(false);
watch(
  () => dataSource.value,
  newVal => {
    if (newVal === "cloud") {
      cloudDataVisible.value = true;
    } else {
      cloudDataVisible.value = false;
    }
  }
);
const handleCloudClose = () => {
  dataSource.value = "local";
};
const handleIconExceed = files => {
  iconRef.value.clearFiles();
  const file = files[0];
  file.uid = genFileId();
  iconRef.value.handleStart(file);
};

const handleImageRemove: UploadProps["onRemove"] = (uploadFile, uploadFiles) => {
  console.log(uploadFile, uploadFiles);
};

const handleImagePreview: UploadProps["onPreview"] = uploadFile => {
  previewInfo.url = uploadFile.url!;
  previewInfo.isPreview = true;
};

const handleIconRemove: UploadProps["onRemove"] = (uploadFile, uploadFiles) => {
  iconRef.value.clearFiles();
  shopInfo.iconList.splice(0);
  console.log(uploadFile, uploadFiles);
};

const handleIconPreview: UploadProps["onPreview"] = uploadFile => {
  previewInfo.url = uploadFile.url!;
  previewInfo.isPreview = true;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const checkShopInfo = () => {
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
  checkShopInfo,
  tabName: "CompanyInfo"
});
</script>

<style scoped lang="scss">
.shop__info {
  :deep(.el-form-item) {
    margin-bottom: 16px !important;
  }
  &-upload {
    :deep(.el-upload--picture-card),
    :deep(.el-upload-list--picture-card .el-upload-list__item) {
      height: auto !important;
      aspect-ratio: 9 / 16;
    }

    /* 确保中间的加号垂直居中 */
    :deep(.el-upload--picture-card) {
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  &-tip {
    line-height: 18px;
  }
}
.cloud__dialog {
  &-action {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 10px;
    border-bottom: 1px solid #eee;
    .operation {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1rem;
    }
  }
}
</style>
