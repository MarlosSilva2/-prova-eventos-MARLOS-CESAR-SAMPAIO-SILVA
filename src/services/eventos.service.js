import { AppError } from '../utils/appError.js';

export class EventosService {
  constructor(repo, locaisRepo) {
    this.repo = repo;
    this.locaisRepo = locaisRepo;
  }

  async listar() {
    return this.repo.listarTodos();
  }

  async buscarPorId(id) {
    return this.repo.buscarPorId(id);
  }

  async criar(dados) {
    const local = await this.locaisRepo.buscarPorId(dados.localId);

    if (!local) {
      throw new AppError('local inexistente', 404);
    }

    return this.repo.criar(dados);
  }
}
