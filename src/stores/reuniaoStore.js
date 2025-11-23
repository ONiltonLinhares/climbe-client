import { defineStore } from 'pinia'
import reuniaoService from '@/services/reuniaoService'

function normalize(item) {
  return {
    id: item.id ?? item.id_reuniao ?? Date.now(),
    data_iso: item.data_iso ?? item.data ?? new Date().toISOString(),
    pauta: item.pauta ?? item.titulo ?? '—',
    tipo: String(item.tipo ?? 'online'),
    status: String(item.status ?? 'agendada'),
    descricao: item.descricao ?? item.desc ?? '',
    cliente: item.cliente ?? item.cliente_nome ?? '—'
  }
}

export const useReuniaoStore = defineStore('reuniaoStore', {
  state: () => ({
    reunioes: [
      normalize({
        id: 1,
        data_iso: '2025-11-18T07:00:00.000Z',
        pauta: 'Apresentação dos relatórios financeiros',
        tipo: 'online',
        status: 'agendada',
        descricao: 'Apresentação dos KPIs do trimestre',
        cliente: 'Cliente Alfa'
      }),
      normalize({
        id: 2,
        data_iso: '2025-11-20T11:00:00.000Z',
        pauta: 'Revisão contratual',
        tipo: 'presencial',
        status: 'concluida',
        descricao: 'Revisão do contrato com cliente X',
        cliente: 'Cliente Beta'
      })
    ],
    carregando: false
  }),

  actions: {
    async fetchReunioes() {
      this.carregando = true
      try {
        const res = await reuniaoService.listar()
        if (Array.isArray(res) && res.length) {
          this.reunioes = res.map(normalize)
        }
      } catch (e) {
        // fallback: manter mocks locais
        console.warn('[reuniaoStore] fetchReunioes fallback', e?.message ?? e)
      } finally {
        this.carregando = false
      }
    },

    async adicionarReuniao(payload) {
      // validação adicional no store (proteção dupla)
      if (!payload) return null
      if (!payload.data_iso && !payload.data) return null
      if ((payload.status || '').toLowerCase() === 'cancelada' && !payload.id) {
        // não permitir criar com status cancelada
        console.warn('[reuniaoStore] tentativa de criar reunião cancelada bloqueada')
        return null
      }

      // tentar via service
      try {
        const created = await reuniaoService.criar(payload)
        if (created && created.id) {
          const n = normalize(created)
          this.reunioes.push(n)
          return n
        }
      } catch (e) {
        console.warn('[reuniaoStore] criar via service falhou, fallback para local', e?.message ?? e)
      }

      // fallback local
      const novo = normalize({
        id: Date.now(),
        data_iso: payload.data_iso ?? payload.data ?? new Date().toISOString(),
        pauta: payload.pauta ?? '—',
        tipo: payload.tipo ?? 'online',
        status: payload.status ?? 'agendada',
        descricao: payload.descricao ?? payload.desc ?? '',
        cliente: payload.cliente ?? '—'
      })
      this.reunioes.push(novo)
      return novo
    },

    async atualizarReuniao(id, payload) {
      if (!id) return null

      try {
        const updated = await reuniaoService.atualizar(id, payload)
        if (updated && updated.id) {
          const idx = this.reunioes.findIndex((r) => r.id === id)
          if (idx !== -1) this.reunioes.splice(idx, 1, normalize(updated))
          return normalize(updated)
        }
      } catch (e) {
        console.warn('[reuniaoStore] atualizar via service falhou, fallback local', e?.message ?? e)
      }

      // fallback local update
      const idx = this.reunioes.findIndex((r) => r.id === id)
      if (idx !== -1) {
        this.reunioes[idx] = {
          ...this.reunioes[idx],
          data_iso: payload.data_iso ?? this.reunioes[idx].data_iso,
          pauta: payload.pauta ?? this.reunioes[idx].pauta,
          tipo: payload.tipo ?? this.reunioes[idx].tipo,
          status: payload.status ?? this.reunioes[idx].status,
          descricao: payload.descricao ?? payload.desc ?? this.reunioes[idx].descricao,
          cliente: payload.cliente ?? this.reunioes[idx].cliente
        }
        return this.reunioes[idx]
      }
      return null
    },

    async removerReuniao(id) {
      if (!id) return false
      try {
        await reuniaoService.remover(id)
      } catch (e) {
        console.warn('[reuniaoStore] remover via service falhou, removendo localmente', e?.message ?? e)
      }
      this.reunioes = this.reunioes.filter((r) => r.id !== id)
      return true
    }
  }
})
