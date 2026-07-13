import { createRouter, createWebHistory } from 'vue-router'

const HomeView = () => import('@/views/HomeView.vue')
const ProjectMorphoView = () => import('@/views/ProjectMorphoView.vue')
const ArticleView = () => import('@/views/ArticleView.vue')
const NotFoundView = () => import('@/views/NotFoundView.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/projets/morpho', name: 'morpho', component: ProjectMorphoView },
    { path: '/journal/:slug', name: 'article', component: ArticleView, props: true },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, top: 60, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router
