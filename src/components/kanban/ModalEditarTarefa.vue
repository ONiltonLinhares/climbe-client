<template>
  <ModalCriarTarefa :tarefa="tarefa" @close="$emit('close')" @save="$emit('save', $event)" />
</template>

<script>
import ModalCriarTarefa from './ModalCriarTarefa.vue'
export default {
  name: 'ModalEditarTarefa',
  components: { ModalCriarTarefa },
  props: { tarefa: { type: Object, required: true } },
}
</script>

<style scoped>
/* sem estilo adicional — reaproveita ModalCriarTarefa */
</style>
