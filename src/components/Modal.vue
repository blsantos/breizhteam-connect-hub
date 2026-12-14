<template>
  <TransitionRoot as="template" :show="open">
    <Dialog as="div" class="relative z-[9999]" @close="$emit('close')">
      <TransitionChild
        as="template"
        enter="ease-out duration-300"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="ease-in duration-200"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
      </TransitionChild>

      <div class="fixed inset-0 z-[10000] w-screen overflow-y-auto">
        <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <TransitionChild
            as="template"
            enter="ease-out duration-300"
            enter-from="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enter-to="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-200"
            leave-from="opacity-100 translate-y-0 sm:scale-100"
            leave-to="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <DialogPanel 
              class="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:p-6"
              :class="sizeClasses"
            >
              <!-- Header -->
              <div class="flex items-start justify-between mb-4">
                <div class="flex items-center">
                  <div
                    v-if="icon"
                    class="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full sm:mx-0 sm:h-10 sm:w-10"
                    :class="iconBgClass"
                  >
                    <component :is="icon" :class="iconColorClass" class="h-6 w-6" />
                  </div>
                  <div class="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                    <DialogTitle as="h3" class="text-base font-semibold leading-6 text-gray-900">
                      {{ title }}
                    </DialogTitle>
                    <div v-if="subtitle" class="mt-2">
                      <p class="text-sm text-gray-500">{{ subtitle }}</p>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  class="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                  @click="$emit('close')"
                >
                  <span class="sr-only">Close</span>
                  <XMarkIcon class="h-6 w-6" />
                </button>
              </div>

              <!-- Content -->
              <div class="mt-4">
                <slot />
              </div>

              <!-- Footer -->
              <div v-if="showFooter" class="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-3">
                <slot name="footer" :close="() => $emit('close')">
                  <button
                    v-if="confirmText"
                    type="button"
                    :disabled="loading"
                    class="inline-flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold text-white shadow-sm sm:w-auto"
                    :class="confirmButtonClass"
                    @click="$emit('confirm')"
                  >
                    <div v-if="loading" class="mr-2">
                      <div class="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    </div>
                    {{ loading ? loadingText : confirmText }}
                  </button>
                  <button
                    type="button"
                    class="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                    @click="$emit('close')"
                  >
                    {{ cancelText }}
                  </button>
                </slot>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue'
import { XMarkIcon } from '@heroicons/vue/24/outline'

interface Props {
  open: boolean
  title: string
  subtitle?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  icon?: any
  iconType?: 'success' | 'warning' | 'error' | 'info' | 'primary'
  confirmText?: string
  cancelText?: string
  loadingText?: string
  loading?: boolean
  showFooter?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  iconType: 'primary',
  cancelText: 'Annuler',
  loadingText: 'En cours...',
  loading: false,
  showFooter: true
})

defineEmits<{
  close: []
  confirm: []
}>()

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-md',
    lg: 'sm:max-w-lg',
    xl: 'sm:max-w-xl',
    full: 'sm:max-w-4xl'
  }
  return sizes[props.size]
})

const iconBgClass = computed(() => {
  const classes = {
    success: 'bg-green-100',
    warning: 'bg-yellow-100',
    error: 'bg-red-100',
    info: 'bg-blue-100',
    primary: 'bg-primary-100'
  }
  return classes[props.iconType]
})

const iconColorClass = computed(() => {
  const classes = {
    success: 'text-green-600',
    warning: 'text-yellow-600',
    error: 'text-red-600',
    info: 'text-blue-600',
    primary: 'text-primary-600'
  }
  return classes[props.iconType]
})

const confirmButtonClass = computed(() => {
  const classes = {
    success: 'bg-green-600 hover:bg-green-500 focus-visible:outline-green-600',
    warning: 'bg-yellow-600 hover:bg-yellow-500 focus-visible:outline-yellow-600',
    error: 'bg-red-600 hover:bg-red-500 focus-visible:outline-red-600',
    info: 'bg-blue-600 hover:bg-blue-500 focus-visible:outline-blue-600',
    primary: 'bg-primary-600 hover:bg-primary-500 focus-visible:outline-primary-600'
  }
  const baseClass = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2'
  return `${baseClass} ${classes[props.iconType]} ${props.loading ? 'opacity-75 cursor-not-allowed' : ''}`
})
</script>