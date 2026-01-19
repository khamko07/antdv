<template>
  <div class="coming-soon-page">
    <a-layout>
      <a-layout-header class="header">
        <div class="header-content">
          <a-button type="link" @click="goHome" class="back-button">
            <ArrowLeftOutlined />
            Về Trang Chủ
          </a-button>
        </div>
      </a-layout-header>

      <a-layout-content class="content">
        <div class="coming-soon-container">
          <div class="icon-wrapper">
            <RocketOutlined class="rocket-icon" />
          </div>
          
          <a-typography-title :level="1" class="title">
            {{ componentTitle }}
          </a-typography-title>
          
          <a-typography-title :level="3" class="subtitle">
            Đang Phát Triển
          </a-typography-title>
          
          <a-typography-paragraph class="description">
            Component này sẽ được cập nhật trong thời gian tới. 
            Hãy quay lại sau để khám phá chi tiết về {{ componentTitle }} nhé!
          </a-typography-paragraph>

          <a-space direction="vertical" size="large" style="width: 100%; max-width: 400px;">
            <a-alert
              message="Thông Báo"
              :description="`Tính năng ${componentTitle} đang được xây dựng. Vui lòng quay lại trang chủ để khám phá các component khác.`"
              type="info"
              show-icon
            />

            <a-progress
              :percent="35"
              status="active"
              :strokeColor="{
                from: '#667eea',
                to: '#764ba2',
              }"
            />

            <a-button type="primary" size="large" block @click="goHome">
              <HomeOutlined />
              Quay Lại Trang Chủ
            </a-button>
          </a-space>
        </div>
      </a-layout-content>
    </a-layout>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  ArrowLeftOutlined,
  RocketOutlined,
  HomeOutlined
} from '@ant-design/icons-vue'

const router = useRouter()
const route = useRoute()

const componentTitle = computed(() => {
  return route.meta.title || 'Component'
})

const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.coming-soon-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 0;
  height: auto;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 16px 40px;
}

.back-button {
  color: #667eea;
  font-weight: 600;
  font-size: 16px;
}

.back-button:hover {
  color: #764ba2;
}

.content {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 80px);
  padding: 40px;
}

.coming-soon-container {
  text-align: center;
  max-width: 600px;
  width: 100%;
  animation: fadeIn 0.8s ease-out;
}

.icon-wrapper {
  margin-bottom: 32px;
  animation: float 3s ease-in-out infinite;
}

.rocket-icon {
  font-size: 120px;
  color: white;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
}

.title {
  color: white !important;
  font-size: 56px !important;
  font-weight: 800 !important;
  margin-bottom: 16px !important;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.subtitle {
  color: rgba(255, 255, 255, 0.95) !important;
  font-size: 32px !important;
  font-weight: 600 !important;
  margin-bottom: 24px !important;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
}

.description {
  color: rgba(255, 255, 255, 0.9) !important;
  font-size: 18px !important;
  margin-bottom: 48px !important;
  line-height: 1.6;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    padding: 16px 24px;
  }

  .content {
    padding: 24px;
  }

  .rocket-icon {
    font-size: 80px;
  }

  .title {
    font-size: 36px !important;
  }

  .subtitle {
    font-size: 24px !important;
  }

  .description {
    font-size: 16px !important;
  }
}
</style>
