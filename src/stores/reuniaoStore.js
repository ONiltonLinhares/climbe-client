import { defineStore } from 'pinia';
import reuniaoService from '@/services/reuniaoService';

function normalize(item) {
  return {
    id: item.id ?? item.id_reuniao ?? Date.now(),
    data_iso: item.data_iso ?? item.data ?? new Date().toISOString(),
    pauta: item.pauta ?? item.titulo ?? '—',
    tipo: item.tipo ?? '—',
    status: (item.status ?? 'agendada').toString(),
    descricao: item.descricao ?? item.desc ?? '',
    cliente: item.cliente ?? item.cliente_nome ?? '—'
  };
}

export const useReuniaoStore = defineStore('reuniaoStore', {
  state: () => ({
    reunioes: [
      normalize({
        id: 1,
        data_iso: '2025-11-18T10:00:00.000Z',
        pauta: 'Apresentação dos relatórios financeiros',
        tipo: 'online',
        status: 'agendada',
        descricao: 'Apresentação dos KPIs do trimestre',
        cliente: 'Cliente Alfa'
      }),
      normalize({
        id: 2,
        data_iso: '2025-11-20T14:00:00.000Z',
        pauta: 'Revisão contratual',
        tipo: 'presencial',
        status: 'concluída',
        descricao: 'Revisão do contrato com cliente X',
        cliente: 'Cliente Beta'
      })
    ]
  }),

  actions: {
    async fetchReunioes() {
      const res = await reuniaoService.listar();
      if (Array.isArray(res) && res.length > 0) {
        this.reunioes = res.map(normalize);
      }
    },

    async adicionarReuniao(payload) {
      const created = await reuniaoService.criar(payload);
      if (created && created.id) {
        this.reunioes.push(normalize(created));
        return;
      }
      const novo = normalize({
        id: Date.now(),
        data_iso: payload.data_iso ?? payload.data ?? new Date().toISOString(),
        pauta: payload.pauta ?? payload.titulo ?? '—',
        tipo: payload.tipo ?? '—',
        status: payload.status ?? 'agendada',
        descricao: payload.descricao ?? payload.desc ?? '',
        cliente: payload.cliente ?? '—'
      });
      this.reunioes.push(novo);
    },

    async atualizarReuniao(id, payload) {
      const updated = await reuniaoService.atualizar(id, payload);
      if (updated && updated.id) {
        const idx = this.reunioes.findIndex((r) => r.id === id);
        if (idx !== -1) this.reunioes.splice(idx, 1, normalize(updated));
        return;
      }
      const idx = this.reunioes.findIndex((r) => r.id === id);
      if (idx !== -1) {
        this.reunioes[idx] = {
          ...this.reunioes[idx],
          data_iso: payload.data_iso ?? payload.data ?? this.reunioes[idx].data_iso,
          pauta: payload.pauta ?? this.reunioes[idx].pauta,
          tipo: payload.tipo ?? this.reunioes[idx].tipo,
          status: payload.status ?? this.reunioes[idx].status,
          descricao: payload.descricao ?? payload.desc ?? this.reunioes[idx].descricao,
          cliente: payload.cliente ?? this.reunioes[idx].cliente
        };
      }
    },

    async removerReuniao(id) {
      const res = await reuniaoService.remover(id);
      // comporta-se localmente mesmo se API não existir
      this.reunioes = this.reunioes.filter((r) => r.id !== id);
      return true;
    }
  }
});
