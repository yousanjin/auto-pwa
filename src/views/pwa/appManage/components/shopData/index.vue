<template>
  <div class="shop__data">
    <el-form label-width="80px">
      <el-form-item label="下&nbsp&nbsp载&nbsp&nbsp数">
        <el-input v-model="showDataInfo.downloadCount" placeholder="请输入下载数" />
      </el-form-item>
      <el-form-item label="评&nbsp&nbsp论&nbsp&nbsp量">
        <el-input v-model="showDataInfo.commentCount" placeholder="请输入评论量" />
      </el-form-item>
      <el-form-item label="评&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp分">
        <div class="shop__data-item">
          <div class="shop__data-score">
            <span class="num">{{ showDataInfo.score }}</span>
            <span class="desc">最终得分</span>
          </div>
          <div class="shop__data-ranking">
            <div class="shop__data-slider" v-for="(item, index) in showDataInfo.ranking" :key="index">
              <span>{{ showDataInfo.ranking.length - index }}</span>
              <el-slider v-model="showDataInfo.ranking[index]" @change="handleSliderChange(index, $event)" />
            </div>
          </div>
        </div>
      </el-form-item>
      <el-form-item label="年龄限制">
        <el-input-number v-model="showDataInfo.age" :min="1" controls-position="right" />
      </el-form-item>
      <el-form-item label="APP标签">
        <div class="shop__data-tag">
          <el-tag
            v-for="tag in showDataInfo.appTag"
            :key="tag"
            closable
            :disable-transitions="false"
            @close="handleAppTagClose(tag)"
          >
            {{ tag }}
          </el-tag>
          <el-input
            v-if="inputTagVisible"
            style="width: 100px"
            ref="InputRef"
            v-model="inputTagValue"
            size="small"
            @keyup.enter="handleAppTagInputConfirm"
            @blur="handleAppTagInputConfirm"
          />
          <el-button v-else size="small" @click="showInput"> + 添加标签 </el-button>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, nextTick, watch } from "vue";
import type { InputInstance } from "element-plus";
const inputTagVisible = ref(false);
const inputTagValue = ref("");
const InputRef = ref<InputInstance>();
const showDataInfo = reactive({
  downloadCount: 0,
  commentCount: 0,
  ranking: [86, 11, 3, 2, 0],
  score: 0,
  age: 18,
  appTag: ["Games", "Tool"]
});

watch(
  () => showDataInfo.ranking,
  newVal => {
    let total: number = 0;
    let copies = 0;
    const len = newVal.length;
    for (let i = 0; i < len; i++) {
      total += (len - i) * newVal[i];
      copies += newVal[i];
    }
    const score = Math.round((total / copies) * 10) / 10;
    showDataInfo.score = isNaN(score) ? 0 : score;
  },
  {
    immediate: true,
    deep: true
  }
);
const handleSliderChange = (index, value) => {
  showDataInfo.ranking[index] = value;
};
const handleAppTagClose = (tag: string) => {
  showDataInfo.appTag.splice(showDataInfo.appTag.indexOf(tag), 1);
};
const showInput = () => {
  inputTagVisible.value = true;
  nextTick(() => {
    InputRef.value!.input!.focus();
  });
};
const handleAppTagInputConfirm = () => {
  if (inputTagValue.value) {
    showDataInfo.appTag.push(inputTagValue.value);
  }
  inputTagVisible.value = false;
  inputTagValue.value = "";
};
</script>

<style scoped lang="scss">
.shop__data {
  &-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
  }
  &-score {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 1rem;
    width: 30%;
    height: 100%;
    color: #666;
    .num {
      font-size: 40px;
      font-weight: 500;
    }
    .desc {
      font-size: 16px;
    }
  }
  &-ranking {
    flex: 1;
  }
  &-slider {
    display: flex;
    align-items: center;
    width: 100%;
    span {
      margin-right: 2rem;
    }
  }
  &-tag {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
  }
}
</style>
