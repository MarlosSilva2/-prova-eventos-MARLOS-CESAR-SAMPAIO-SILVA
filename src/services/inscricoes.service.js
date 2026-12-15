import { AppError } from '../utils/appError.js';

export class InscricoesService {
  constructor(repo, participantesRepo, eventosRepo) {
    this.repo = repo;
    this.participantesRepo = participantesRepo;
    this.eventosRepo = eventosRepo;
  }

  async inscrever({ participanteId, eventoId }) {
    const participante =
      await this.participantesRepo.buscarPorId(participanteId);

    if (!participante) {
      throw new AppError('participante inexistente', 404);
    }

    const evento =
      await this.eventosRepo.buscarPorId(eventoId);

    if (!evento) {
      throw new AppError('evento inexistente', 404);
    }

    const inscricao =
      await this.repo.buscarPorParticipanteEvento(
        participanteId,
        eventoId
      );

    if (inscricao) {
      throw new AppError('inscricao duplicada', 409);
    }

    const quantidade =
      await this.repo.contarPorEvento(eventoId);

    if (quantidade >= evento.vagas) {
      throw new AppError('evento sem vagas', 422);
    }

    return this.repo.criar({
      participanteId,
      eventoId
    });
  }

  async listarPorEvento(eventoId) {
    const inscricoes =
      await this.repo.listarPorEvento(eventoId);

    return inscricoes.map(
      inscricao => inscricao.participante
    );
  }
}
