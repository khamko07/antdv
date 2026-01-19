<template>
  <div class="home-page">
    <div class="header">
      <h1>Ant Design Vue Learning Hub</h1>
      <p>Chọn một component để bắt đầu học</p>
    </div>

    <div class="container">
      <div v-for="component in components" :key="component.name" class="component-card">
        <div class="card-cover" :style="{ background: component.gradient }">
          <component :is="component.icon" class="icon" />
        </div>
        <div class="card-body">
          <div class="card-info">
            <a-avatar :style="{ backgroundColor: component.color }" :size="48">
              <template #icon>
                <component :is="component.icon" />
              </template>
            </a-avatar>
            <div class="card-text">
              <h3>{{ component.name }}</h3>
              <p>{{ component.description }}</p>
            </div>
          </div>
          <a-button type="primary" ghost @click="navigateTo(component.path)">
            Xem Chi Tiết
            <ArrowRightOutlined />
          </a-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {
  TableOutlined,
  DownOutlined,
  FormOutlined,
  AppstoreOutlined,
  CalendarOutlined,
  MenuOutlined,
  DashboardOutlined,
  FolderOutlined,
  OrderedListOutlined,
  ArrowRightOutlined,
  LayoutOutlined,
  PlusCircleOutlined
} from '@ant-design/icons-vue'

const router = useRouter()

const components = [
  {
    name: 'Button',
    path: '/button',
    description: 'Nút bấm với nhiều kiểu dáng và kích thước',
    icon: PlusCircleOutlined,
    color: '#722ed1',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },
  {
    name: 'Table',
    path: '/table',
    description: 'Hiển thị dữ liệu dạng bảng với pagination, sorting',
    icon: TableOutlined,
    color: '#1890ff',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    name: 'Card',
    path: '/card',
    description: 'Thẻ nội dung linh hoạt và mở rộng',
    icon: LayoutOutlined,
    color: '#13c2c2',
    gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
  },
  {
    name: 'Form',
    path: '/form',
    description: 'Form nhập liệu với validation',
    icon: FormOutlined,
    color: '#faad14',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    name: 'Dropdown',
    path: '/dropdown',
    description: 'Menu thả xuống với nhiều tùy chọn',
    icon: DownOutlined,
    color: '#52c41a',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    name: 'Modal',
    path: '/modal',
    description: 'Hộp thoại popup cho các tác vụ quan trọng',
    icon: AppstoreOutlined,
    color: '#eb2f96',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
  },
  {
    name: 'DatePicker',
    path: '/datepicker',
    description: 'Chọn ngày tháng dễ dàng',
    icon: CalendarOutlined,
    color: '#1890ff',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  },
  {
    name: 'Drawer',
    path: '/drawer',
    description: 'Panel trượt từ cạnh màn hình',
    icon: MenuOutlined,
    color: '#52c41a',
    gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)'
  },
  {
    name: 'Menu',
    path: '/menu',
    description: 'Menu điều hướng nhiều cấp',
    icon: MenuOutlined,
    color: '#faad14',
    gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
  },
  {
    name: 'Pagination',
    path: '/pagination',
    description: 'Phân trang cho danh sách dài',
    icon: DashboardOutlined,
    color: '#eb2f96',
    gradient: 'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)'
  },
  {
    name: 'Tabs',
    path: '/tabs',
    description: 'Tab chuyển đổi nội dung',
    icon: FolderOutlined,
    color: '#722ed1',
    gradient: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)'
  },
  {
    name: 'Steps',
    path: '/steps',
    description: 'Hiển thị tiến trình từng bước',
    icon: OrderedListOutlined,
    color: '#13c2c2',
    gradient: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)'
  }
]

const navigateTo = (path) => {
  router.push(path)
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: #f5f5f5;
  padding: 24px;
}

.header {
  text-align: center;
  margin-bottom: 40px;
  padding: 40px 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.header h1 {
  margin: 0 0 12px 0;
  color: #1890ff;
  font-size: 32px;
}

.header p {
  margin: 0;
  color: #666;
  font-size: 16px;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.component-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
}

.component-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.card-cover {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-cover .icon {
  font-size: 80px;
  color: white;
}

.card-body {
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.card-info {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.card-text h3 {
  margin: 0 0 4px 0;
  font-size: 18px;
  color: #333;
}

.card-text p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

@media (max-width: 768px) {
  .home-page {
    padding: 16px;
  }

  .header {
    padding: 24px 16px;
  }

  .header h1 {
    font-size: 24px;
  }

  .card-cover {
    height: 150px;
  }

  .card-cover .icon {
    font-size: 60px;
  }

  .card-body {
    flex-direction: column;
    align-items: flex-start;
  }

  .card-body .ant-btn {
    width: 100%;
  }
}
</style>

