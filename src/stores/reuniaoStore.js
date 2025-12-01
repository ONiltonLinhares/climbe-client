// /stores/reuniaoStore.js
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
    cliente: item.cliente ?? item.cliente_nome ?? '—',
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
        cliente: 'Cliente Alfa',
      }),
      normalize({
        id: 2,
        data_iso: '2025-11-20T11:00:00.000Z',
        pauta: 'Revisão contratual',
        tipo: 'presencial',
        status: 'concluida',
        descricao: 'Revisão do contrato com cliente X',
        cliente: 'Cliente Beta',
      }),
    ],
    carregando: false,
    erro: null,
  }),

  actions: {
    async fetchReunioes() {
      this.carregando = true
      this.erro = null

      try {
        const res = await reuniaoService.listar()
        if (Array.isArray(res) && res.length > 0) {
          this.reunioes = res.map(normalize)
        }
      } catch (e) {
        console.warn('[reuniaoStore] fetchReunioes fallback:', e.message)
        this.erro = e
      } finally {
        this.carregando = false
      }
    },

    async adicionarReuniao(payload) {
      if (!payload) return null
      if (!payload.data_iso && !payload.data) return null

      if ((payload.status || '').toLowerCase() === 'cancelada' && !payload.id) {
        console.warn('[reuniaoStore] tentativa de criar reunião cancelada bloqueada')
        return null
      }

      try {
        const created = await reuniaoService.criar(payload)
        if (created && created.id) {
          const normalized = normalize(created)
          this.reunioes.push(normalized)
          return normalized
        }
      } catch (e) {
        console.warn('[reuniaoStore] criar via service falhou:', e.message)
      }

      // fallback local
      const novo = normalize({
        id: Date.now(),
        ...payload,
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
          if (idx !== -1) {
            this.reunioes.splice(idx, 1, normalize(updated))
          }
          return normalize(updated)
        }
      } catch (e) {
        console.warn('[reuniaoStore] atualizar via service falhou:', e.message)
      }

      // fallback local
      const idx = this.reunioes.findIndex((r) => r.id === id)
      if (idx !== -1) {
        this.reunioes[idx] = {
          ...this.reunioes[idx],
          ...payload,
          descricao: payload.descricao ?? payload.desc ?? this.reunioes[idx].descricao,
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
        console.warn('[reuniaoStore] remover via service falhou:', e.message)
      }

      // sempre remove local
      this.reunioes = this.reunioes.filter((r) => r.id !== id)
      return true
    },
  },
})
