<template>
  <div>
    <el-form label-width="80px">
      <el-form-item label="评论管理">
        <el-button type="primary" size="small" :icon="Edit" @click="selectComment">选择评论</el-button>
      </el-form-item>
      <el-form-item>
        <el-button size="small" type="danger" :icon="Delete">全部删除</el-button>
        <el-table :data="commentData" style="width: 100%">
          <el-table-column type="selection" width="55" />
          <el-table-column property="nickname" label="用户昵称" />
          <el-table-column property="avatar" label="头像" />
          <el-table-column property="title" label="评论标题" />
          <el-table-column property="content" label="评论内容" />
          <el-table-column property="score" label="评分 1-5" />
          <el-table-column fixed="right" label="操作" min-width="120">
            <template #default>
              <el-button type="primary" size="small"> 删除 </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form-item>
    </el-form>
    <el-dialog class="comment__dialog" v-model="commentDataVisible" title="选择截图获取视频" width="800">
      <div class="comment__dialog-action">
        <div class="operation">
          <el-radio-group v-model="commentSource" text-color="#fff">
            <el-radio-button value="all">全部</el-radio-button>
            <el-radio-button value="auto">自动生成</el-radio-button>
            <el-radio-button value="add">手动添加</el-radio-button>
          </el-radio-group>
          <el-switch v-model="checkedValue" active-text="已选" />
        </div>
        <div class="search">
          <el-button type="primary">确定</el-button>
        </div>
      </div>
      <div>
        <el-table class="comment__dialog-content">
          <el-table-column type="selection" width="55" />
          <el-table-column property="nickname" label="用户昵称" />
          <el-table-column property="avatar" label="头像" />
          <el-table-column property="title" label="评论标题" />
          <el-table-column property="content" label="评论内容" />
          <el-table-column property="score" label="评分 1-5" />
        </el-table>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Delete, Edit } from "@element-plus/icons-vue";
const commentDataVisible = ref(false);
const commentSource = ref("auto");
const checkedValue = ref(false);
const commentData = ref([]);

const selectComment = () => {
  commentDataVisible.value = true;
};
</script>

<style scoped lang="scss">
.comment__dialog {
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
