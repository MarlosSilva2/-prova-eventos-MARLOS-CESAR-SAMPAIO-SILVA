import { Router } from 'express';

import { LocaisRepositoryPrisma } from '../repositories/locais.repository.prisma.js';
import { EventosRepositoryPrisma } from '../repositories/eventos.repository.prisma.js';

import { LocaisService } from '../services/locais.service.js';
import { EventosService } from '../services/eventos.service.js';

import { LocaisController } from '../controllers/locais.controller.js';
import { EventosController } from '../controllers/eventos.controller.js';

import {
  validarLocal,
  validarEvento
} from '../middlewares/validacao.middleware.js';

export function criarRotas() {
  const router = Router();

  const locaisRepo = new LocaisRepositoryPrisma();
  const eventosRepo = new EventosRepositoryPrisma();

  const locaisService = new LocaisService(locaisRepo);
  const eventosService = new EventosService(eventosRepo, locaisRepo);

  const locaisController = new LocaisController(locaisService);
  const eventosController = new EventosController(eventosService);

  router.get('/', (req, res) => res.redirect('/eventos'));

  router.get('/eventos', eventosController.pagina);

  router.get('/api/locais', locaisController.listar);
  router.post('/api/locais', validarLocal, locaisController.criar);

  router.get('/api/eventos', eventosController.listarApi);
  router.post('/api/eventos', validarEvento, eventosController.criar);

  return router;
}
