<template>
  <div class="component-page">
    <a-layout>
      <a-layout-header class="header">
        <div class="header-content">
          <a-button type="link" @click="goHome" class="back-button">
            <ArrowLeftOutlined />
            Về Trang Chủ
          </a-button>
          <h2>Table Component - Tập Luyện</h2>
        </div>
      </a-layout-header>

      <a-layout-content class="content">
        <div class="container">
          <a-card title="Hãy tự tạo Table ở đây!" class="demo-card">
            <p>👉 Tham khảo: <a href="https://antdv.com/components/table" target="_blank">https://antdv.com/components/table</a></p>
            <!-- Viết code của bạn ở đây -->
            
          </a-card>
        </div>
      </a-layout-content>
    </a-layout>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ArrowLeftOutlined } from '@ant-design/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/')
}

// Viết code JavaScript của bạn ở đây
// Ví dụ: tạo columns, data, pagination...

</script>

<style scoped>
.component-page {
  min-height: 100vh;
  background: #f0f2f5;
}

.header {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 0;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.header-content h2 {
  margin: 0;
  color: #1890ff;
}

.back-button {
  color: #1890ff;
  font-weight: 600;
}

.content {
  padding: 24px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.demo-card {
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.demo-card :deep(.ant-card-head) {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.demo-card :deep(.ant-card-head-title) {
  color: white;
  font-weight: 600;
}
</style>
