import { prisma } from '../config/database.js';

export class InscricoesRepositoryPrisma {
  async buscarPorParticipanteEvento(pid, eid) {
    return prisma.inscricao.findUnique({
      where: {
        participanteId_eventoId: {
          participanteId: pid,
          eventoId: eid
        }
      }
    });
  }

  async contarPorEvento(eid) {
    return prisma.inscricao.count({
      where: { eventoId: eid }
    });
  }

  async listarPorEvento(eid) {
    return prisma.inscricao.findMany({
      where: { eventoId: eid },
      include: { participante: true }
    });
  }

  async criar({ participanteId, eventoId }) {
    return prisma.inscricao.create({
      data: { participanteId, eventoId }
    });
  }
}
