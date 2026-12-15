export class InscricoesController {
  constructor(service) {
    this.service = service;

    this.criar = this.criar.bind(this);
    this.listarPorEvento = this.listarPorEvento.bind(this);
  }

  async criar(req, res, next) {
    try {
      const inscricao =
        await this.service.inscrever(req.body);

      return res.status(201).json(inscricao);
    } catch (erro) {
      next(erro);
    }
  }

  async listarPorEvento(req, res, next) {
    try {
      const eventoId = Number(req.params.id);

      if (!Number.isInteger(eventoId) || eventoId <= 0) {
        return res.status(400).json({
          erros: ['ID do evento invalido']
        });
      }

      const participantes =
        await this.service.listarPorEvento(eventoId);

      return res.status(200).json(participantes);
    } catch (erro) {
      next(erro);
    }
  }
}
