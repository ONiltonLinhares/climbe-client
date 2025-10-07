<template>
  <div class="container gradient-bg">
    <NavBar />
    <h2 class="text-white">Contratos</h2>

    <TabelaContratos :items="items" />
  </div>
</template>

<script>
import NavBar from '@/components/NavBar.vue'
import TabelaContratos from '@/components/contratos/TabelaContratos.vue'

export default {
  components: {
    NavBar,
    TabelaContratos,
  },

  data() {
    return {
      items: [
        {
          id: '001',
          cliente: 'Cliente 1',
          criacao: '2023-08-22',
          vencimento: '2026-09-22',
          status: 'Ativo',
        },
        {
          id: '002',
          cliente: 'Cliente 2',
          criacao: '2023-08-23',
          vencimento: '2023-09-23',
          status: 'Inativo',
        },
        {
          id: '003',
          cliente: 'Cliente 3',
          criacao: '2023-08-24',
          vencimento: '2026-09-24',
          status: 'Em Análise',
        },
        {
          id: '004',
          cliente: 'Cliente 4',
          criacao: '2023-08-25',
          vencimento: '2024-09-25',
          status: 'Expirado',
        },
        {
          id: '005',
          cliente: 'Cliente 5',
          criacao: '2023-08-26',
          vencimento: '2026-09-26',
          status: 'Ativo',
        },
        {
          id: '006',
          cliente: 'Cliente 6',
          criacao: '2023-08-27',
          vencimento: '2026-09-27',
          status: 'Ativo',
        },
        {
          id: '007',
          cliente: 'Cliente 7',
          criacao: '2023-08-28',
          vencimento: '2026-09-28',
          status: 'Ativo',
        },
        {
          id: '008',
          cliente: 'Cliente 8',
          criacao: '2023-08-29',
          vencimento: '2026-09-29',
          status: 'Ativo',
        },
        {
          id: '009',
          cliente: 'Cliente 9',
          criacao: '2023-08-30',
          vencimento: '2026-09-30',
          status: 'Ativo',
        },
        {
          id: '010',
          cliente: 'Cliente 10',
          criacao: '2023-08-31',
          vencimento: '2026-09-31',
          status: 'Ativo',
        },
      ],
    }
  },
}
</script>

<style scoped>
.container {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 20px;
  min-width: 100vw;
  overflow-x: hidden;
}

.gradient-bg {
  background: linear-gradient(
    -150deg,
    #101729 0%,
    #15243b 30%,
    #173548 70%,
    #1a4458 85%,
    #26a199 100%
  );
}
</style>
