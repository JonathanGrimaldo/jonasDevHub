import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/design-patterns',
    name: 'design-patterns',
    component: () => import('./views/DesignPatternsView.vue'),
  },
  {
    path: '/design-patterns/:category/:pattern',
    name: 'design-patterns-pattern',
    component: () => import('./views/DetailDesignPatternView.vue'),
  },
]

export default routes
