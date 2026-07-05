<script setup>
import { onMounted, reactive, ref } from "vue"
import { useRoute, useRouter } from "vue-router"
import { post } from "../utils/request"
import SpotItem from "../components/SpotItem.vue"
import BudgetTable from "../components/BudgetTable.vue"

const router = useRouter()
const route = useRoute()

//表单数据
const formData = reactive({
  city: "",
  budget: "",
  days: "",
})

//返回的逻辑
const onBack = () => {
  router.back()
}

//加载的逻辑
const isloading = ref(true)

//行程规划的数据
//活动天数
const activeDays = ref([])

const tripData = ref(null)
//异常数据
const errorMessage = ref("")
//获取数据
const fetchTripData = async () => {
  const res = await post("recommend", {
    city: formData.city,
    budget: formData.budget,
    days: formData.days,
  })
  console.log(res.data)
  console.log(res.data.success)
  if (res.data && res.data.success != false) {
    tripData.value = res.data
    isloading.value = false
  } else {
    errorMessage.value = res.data.error
  }
}

//底部按钮逻辑
const goTochat = () => {
  router.push({
    path: "/chat",
    query: {
      scene: "detail",
      city: formData.city,
    },
  })
}
onMounted(() => {
  formData.city = route.query.city
  formData.budget = route.query.budget
  formData.days = route.query.days

  if (formData.city && formData.budget && formData.days) {
    fetchTripData()
  }
})
</script>

<template>
  <div class="page-container">
    <div class="page-header">
      <van-nav-bar
        fixed
        left-text="返回"
        left-arrow
        @click-left="onBack"
        :title="formData.city + '行程规划'"
      />
    </div>

    <!-- 中间内容 -->
    <div class="page-content">
      <div v-if="isloading" class="loading-container">
        <van-loading size="48ox" type="spinner" v-if="isloading">
          正在规划行程，请稍后......
        </van-loading>
      </div>
      <div v-else-if="errorMessage">
        <van-empty :description="errorMessage">
          <van-button type="primary" @click="fetchTripData"
            >重试一下</van-button
          >
        </van-empty>
      </div>

      <!-- 主体部分 -->
      <template v-else-if="tripData && tripData.success !== false">
        <div class="card overview-card">
          <div class="trip-header">
            <h2>{{ tripData.city }}{{ tripData.days }}天行程</h2>
            <div class="trip-budget">预算：{{ tripData.totalBudget }}</div>
          </div>
        </div>

        <!-- 第几天旅游计划 -->
        <van-collapse v-model="activeDays">
          <van-collapse-item
            v-for="day in tripData.dailyItinerary"
            :key="day.day"
            :title="'第' + day.day + '天'"
            :name="day.day"
            ><div class="day-schedule">
              <div class="schedule-section">
                <div class="section-label morning">上午</div>
                <spot-item :data="day.morning"></spot-item>
              </div>
              <div class="schedule-section">
                <div class="section-label afternoon"></div>
                <spot-item :data="day.afternoon"></spot-item>
              </div>
              <div class="schedule-section">
                <div class="section-label evening"></div>
                <spot-item :data="day.evening"></spot-item>
              </div>
            </div>
          </van-collapse-item>
        </van-collapse>

        <!-- 预算明细 -->
        <div class="card budget-card">
          <div class="section-title">预算明细</div>
          <BudgetTable
            :data="tripData.budgetBreakdown"
            :total="tripData.totalBudget"
          ></BudgetTable>
        </div>
        <!-- 温馨提示 -->
        <div
          class="card tips-card"
          v-if="tripData.tips && tripData.tips.length"
        >
          <div class="section-title">温馨提示</div>
          <ul class="tips-list">
            <li v-for="(tip, index) in tripData.tips" :key="index">
              {{ tip }}
            </li>
          </ul>
        </div>
        <!-- 注意事项 -->
        <div
          class="card tips-card"
          v-if="tripData.warnings && tripData.warnings.length"
        >
          <div class="section-title">注意事项</div>
          <ul class="warning-list">
            <li v-for="(warning, index) in tripData.warnings" :key="index">
              {{ warning }}
            </li>
          </ul>
        </div>
      </template>

      <!-- 底部按钮 -->
      <div class="detail-footer" v-if="tripData && tripData.success !== false">
        <van-button
          class="primary-button"
          type="primary"
          size="large"
          round
          @click="goTochat"
          >咨询AI助手
        </van-button>
      </div>
    </div>
  </div>
</template>
<style scoped>
.page-header {
  height: 46px;
}
.overview-card {
  margin-bottom: 16px;
}

.trip-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.trip-header h2 {
  font-size: 20px;
  color: #323233;
  margin: 0;
}

.trip-budget {
  font-size: 16px;
  color: #ee0a24;
  font-weight: 600;
}

.trip-collapse {
  margin-bottom: 16px;
}

.day-schedule {
  padding: 8px 0;
}

.schedule-section {
  margin-bottom: 16px;
}

.schedule-section:last-child {
  margin-bottom: 0;
}

.section-label {
  font-size: 14px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin-bottom: 8px;
}

.section-label.morning {
  background: #fff7e6;
  color: #fa8c16;
}

.section-label.afternoon {
  background: #e6f7ff;
  color: #1890ff;
}

.section-label.evening {
  background: #f6ffed;
  color: #52c41a;
}

.budget-card,
.tips-card,
.warnings-card {
  margin-bottom: 16px;
}

.tips-list,
.warnings-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-list li,
.warnings-list li {
  padding: 8px 0;
  color: #666;
  font-size: 14px;
  border-bottom: 1px solid #f5f5f5;
}

.tips-list li:last-child,
.warnings-list li:last-child {
  border-bottom: none;
}

.detail-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 16px;
  background: #fff;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.05);
  max-width: 750px;
  margin: 0 auto;
}

.error-card {
  text-align: center;
  padding: 40px 16px;
}
</style>
