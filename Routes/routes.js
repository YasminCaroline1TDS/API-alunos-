const { Router } = require('express');
const { listarAlunos } = require('../Controller/alunoController');

const router = Router();

router.get('/listar', listarAlunos);

module.exports = router;
