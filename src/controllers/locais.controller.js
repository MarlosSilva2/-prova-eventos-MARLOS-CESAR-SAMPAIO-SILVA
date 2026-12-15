export class LocaisController {
  constructor(service) {
    this.service = service;

    this.listar = this.listar.bind(this);
    this.criar = this.criar.bind(this);
  }

  async listar(req, res, next) {
    try {
      const locais = await this.service.listar();
      return res.status(200).json(locais);
    } catch (erro) {
      next(erro);
    }
  }

  async criar(req, res, next) {
    try {
      const local = await this.service.criar(req.body);
      return res.status(201).json(local);
    } catch (erro) {
      next(erro);
    }
  }
}
