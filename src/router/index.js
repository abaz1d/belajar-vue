import { createRouter, createWebHistory } from 'vue-router'
import TemplateSyntax from '../views/TemplateSyntax.vue'
import Reactivity from '../views/Reactivity.vue'
import Computed from '../views/Computed.vue'
import ClassStyle from '../views/ClassStyle.vue'
import ConditionalRendering from '../views/ConditionalRendering.vue'
import ListRendering from '../views/ListRendering.vue'
import EventHandling from '../views/EventHandling.vue'
import FormBinding from '../views/FormBinding.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/template-syntax'
    },
    {
      path: '/template-syntax',
      name: 'template-syntax',
      component: TemplateSyntax
    },
    {
      path: '/reactivity',
      name: 'reactivity',
      component: Reactivity
    },
    {
      path: '/computed',
      name: 'computed',
      component: Computed
    },
    {
      path: '/class-style',
      name: 'class-style',
      component: ClassStyle
    },
    {
      path: '/conditional-rendering',
      name: 'conditional-rendering',
      component: ConditionalRendering
    },
    {
      path: '/list-rendering',
      name: 'list-rendering',
      component: ListRendering
    },
    {
      path: '/event-handling',
      name: 'event-handling',
      component: EventHandling
    },
    {
      path: '/form-binding',
      name: 'form-binding',
      component: FormBinding
    }
  ]
})

export default router
