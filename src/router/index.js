import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import Button from '../views/Button.vue'
import Table from '../views/Table.vue'
import Card from '../views/Card.vue'
import Dropdown from '../views/Dropdown.vue'
import Form from '../views/Form.vue'
import Modal from '../views/Modal.vue'
import DatePicker from '../views/DatePicker.vue'
import Drawer from '../views/Drawer.vue'
import Menu from '../views/Menu.vue'
import Pagination from '../views/Pagination.vue'
import Tabs from '../views/Tabs.vue'
import Steps from '../views/Steps.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/table',
    name: 'Table',
    component: Table
  },
  {
    path: '/dropdown',
    name: 'Dropdown',
    component: Dropdown
  },
  {
    path: '/form',
    name: 'Form',
    component: Form
  },
  {
    path: '/modal',
    name: 'Modal',
    component: Modal
  },
  {
    path: '/button',
    name: 'Button',
    component: Button
  },
  {
    path: '/card',
    name: 'Card',
    component: Card
  },
  {
    path: '/datepicker',
    name: 'DatePicker',
    component: DatePicker
  },
  {
    path: '/drawer',
    name: 'Drawer',
    component: Drawer
  },
  {
    path: '/menu',
    name: 'Menu',
    component: Menu
  },
  {
    path: '/pagination',
    name: 'Pagination',
    component: Pagination
  },
  {
    path: '/tabs',
    name: 'Tabs',
    component: Tabs
  },
  {
    path: '/steps',
    name: 'Steps',
    component: Steps
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router;
