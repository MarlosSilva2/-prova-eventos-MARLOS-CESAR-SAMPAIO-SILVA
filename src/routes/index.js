import { Router } from 'express';

import { LocaisRepositoryPrisma } from '../repositories/locais.repository.prisma.js';
import { EventosRepositoryPrisma } from '../repositories/eventos.repository.prisma.js';
import { ParticipantesRepositoryPrisma } from '../repositories/participantes.repository.prisma.js';
import { InscricoesRepositoryPrisma } from '../repositories/inscricoes.repository.prisma.js';

import { LocaisService } from '../services/locais.service.js';
import { EventosService } from '../services/eventos.service.js';
import { ParticipantesService } from '../services/participantes.service.js';
import { InscricoesService } from '../services/inscricoes.service.js';

import { LocaisController } from '../controllers/locais.controller.js';
import { EventosController } from '../controllers/eventos.controller.js';
import { ParticipantesController } from '../controllers/participantes.controller.js';
import { InscricoesController } from '../controllers/inscricoes.controller.js';

import {
  validarLocal,
  validarEvento,
  validarParticipante,
  validarInscricao
} from '../middlewares/validacao.middleware.js';

export function criarRotas() {
  const router = Router();

  const locaisRepo = new LocaisRepositoryPrisma();
  const eventosRepo = new EventosRepositoryPrisma();
  const participantesRepo = new ParticipantesRepositoryPrisma();
  const inscricoesRepo = new InscricoesRepositoryPrisma();

  const locaisService = new LocaisService(locaisRepo);

  const eventosService = new EventosService(
    eventosRepo,
    locaisRepo
  );

  const participantesService = new ParticipantesService(
    participantesRepo
  );

  const inscricoesService = new InscricoesService(
    inscricoesRepo,
    participantesRepo,
    eventosRepo
  );

  const locaisController = new LocaisController(locaisService);
  const eventosController = new EventosController(eventosService);

  const participantesController =
    new ParticipantesController(participantesService);

  const inscricoesController =
    new InscricoesController(inscricoesService);

  router.get('/', (req, res) => res.redirect('/eventos'));

  router.get('/eventos', eventosController.pagina);

  router.get('/api/locais', locaisController.listar);
  router.post('/api/locais', validarLocal, locaisController.criar);

  router.get('/api/eventos', eventosController.listarApi);
  router.post('/api/eventos', validarEvento, eventosController.criar);

  router.post(
    '/api/participantes',
    validarParticipante,
    participantesController.criar
  );

  router.post(
    '/api/inscricoes',
    validarInscricao,
    inscricoesController.criar
  );

  router.get(
    '/api/eventos/:id/participantes',
    inscricoesController.listarPorEvento
  );

  return router;
}
