function textoValido(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function inteiroValido(valor) {
  return Number.isInteger(valor) && valor > 0;
}

export function validarLocal(req, res, next) {
  const { nome, cidade } = req.body;
  const erros = [];

  if (!textoValido(nome)) erros.push('Nome obrigatório');
  if (!textoValido(cidade)) erros.push('Cidade obrigatória');

  if (erros.length) {
    return res.status(400).json({ erros });
  }

  next();
}

export function validarEvento(req, res, next) {
  const { titulo, data, vagas, localId } = req.body;
  const erros = [];

  if (!textoValido(titulo)) erros.push('Título obrigatório');

  if (typeof data !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(data)) {
    erros.push('Data inválida');
  }

  if (!inteiroValido(vagas)) erros.push('Vagas inválidas');
  if (!inteiroValido(localId)) erros.push('Local inválido');

  if (erros.length) {
    return res.status(400).json({ erros });
  }

  next();
}

export function validarParticipante(req, res, next) {
  const { nome, email } = req.body;
  const erros = [];

  if (!textoValido(nome)) erros.push('Nome obrigatório');

  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    erros.push('Email inválido');
  }

  if (erros.length) {
    return res.status(400).json({ erros });
  }

  next();
}

export function validarInscricao(req, res, next) {
  const { participanteId, eventoId } = req.body;
  const erros = [];

  if (!inteiroValido(participanteId)) erros.push('Participante inválido');
  if (!inteiroValido(eventoId)) erros.push('Evento inválido');

  if (erros.length) {
    return res.status(400).json({ erros });
  }

  next();
}
