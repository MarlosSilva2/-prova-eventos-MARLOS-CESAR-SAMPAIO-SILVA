export class EventosController {
  constructor(service) {
    this.service = service;

    this.listarApi = this.listarApi.bind(this);
    this.criar = this.criar.bind(this);
    this.pagina = this.pagina.bind(this);
  }

  async listarApi(req, res, next) {
    try {
      const eventos = await this.service.listar();
      return res.status(200).json(eventos);
    } catch (erro) {
      next(erro);
    }
  }

  async criar(req, res, next) {
    try {
      const evento = await this.service.criar(req.body);
      return res.status(201).json(evento);
    } catch (erro) {
      next(erro);
    }
  }

  async pagina(req, res, next) {
    try {
      const eventos = await this.service.listar();

      return res.render('eventos/index', {
        titulo: 'Eventos',
        eventos
      });
    } catch (erro) {
      next(erro);
    }
  }
}
