import { AppError } from '../utils/appError.js';

export class ParticipantesService {
  constructor(repo) {
    this.repo = repo;
  }

  async criar(dados) {
    const participante = await this.repo.buscarPorEmail(dados.email);

    if (participante) {
      throw new AppError('email ja cadastrado', 409);
    }

    return this.repo.criar(dados);
  }
}
