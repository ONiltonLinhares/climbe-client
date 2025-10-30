<template>
  <div class="container gradient-bg">
    <NavBar />
    <h2 class="text-white col-12 ">Contratos</h2>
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
          cliente: 'Empresa 1',
          criacao: '2023-08-22',
          vencimento: '2026-09-22',
          status: 'Ativo',
        },
        {
          id: '002',
          cliente: 'Climbe Mock',
          criacao: '2023-08-23',
          vencimento: '2023-09-23',
          status: 'Expirado',
        },
        {
          id: '003',
          cliente: 'JYP Entertainment',
          criacao: '2023-08-24',
          vencimento: '2026-09-24',
          status: 'Em Análise',
        },
        {
          id: '004',
          cliente: 'Hybe Label',
          criacao: '2023-08-25',
          vencimento: '2024-09-25',
          status: 'Expirado',
        },
        {
          id: '005',
          cliente: 'Empresa 5',
          criacao: '2023-08-26',
          vencimento: '2026-09-26',
          status: 'Ativo',
        },
        {
          id: '006',
          cliente: 'Cliente 6',
          criacao: '2023-08-27',
          vencimento: '2026-09-27',
          status: 'Expirado',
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
          cliente: 'Dope Bank',
          criacao: '2023-08-29',
          vencimento: '2026-09-29',
          status: 'Ativo',
        },
        {
          id: '009',
          cliente: 'Dru Gru ltda',
          criacao: '2023-08-30',
          vencimento: '2026-09-30',
          status: 'Ativo',
        },
        {
          id: '010',
          cliente: 'Monsters Inc',
          criacao: '2023-08-31',
          vencimento: '2026-09-31',
          status: 'Em Análise',
        },
        {
          id: '011',
          cliente: 'Empresa 11',
          criacao: '2023-09-01',
          vencimento: '2026-10-01',
          status: 'Ativo',
        },
        {
          id: '012',
          cliente: 'Empresa 12',
          criacao: '2023-09-02',
          vencimento: '2026-10-02',
          status: 'Ativo',
        },
        {
          id: '013',
          cliente: 'Empresa 13',
          criacao: '2023-09-03',
          vencimento: '2026-10-03',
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
