import { createRouter, createWebHistory } from 'vue-router';
import OfertaList from '@/views/OfertaList.vue';
import OfertaCreate from '@/views/OfertaCreate.vue';
import OfertaEdit from '@/views/OfertaEdit.vue';
import OfertaDetail from '@/views/OfertaDetail.vue';

const routes = [
  {
    path: '/',
    redirect: '/ofertas',
  },
  {
    path: '/ofertas',
    name: 'OfertaList',
    component: OfertaList,
  },
  {
    path: '/ofertas/crear',
    name: 'OfertaCreate',
    component: OfertaCreate,
  },
  {
    path: '/ofertas/:id',
    name: 'OfertaDetail',
    component: OfertaDetail,
    props: true,
  },
  {
    path: '/ofertas/:id/editar',
    name: 'OfertaEdit',
    component: OfertaEdit,
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
