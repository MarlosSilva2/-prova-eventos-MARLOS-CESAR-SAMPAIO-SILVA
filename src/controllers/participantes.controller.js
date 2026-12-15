export class ParticipantesController {
  constructor(service) {
    this.service = service;

    this.criar = this.criar.bind(this);
  }

  async criar(req, res, next) {
    try {
      const participante = await this.service.criar(req.body);

      return res.status(201).json(participante);
    } catch (erro) {
      next(erro);
    }
  }
}
