class Tarefa {
  constructor(titulo) {
    if (!titulo) {
      throw new Error('Título é obrigatório');
    }
    this.titulo = titulo;
    this.concluida = false;
  }

  concluir() {
    if (this.concluida) {
      throw new Error('Tarefa já concluída');
    }
    this.concluida = true;
  }
}

module.exports = Tarefa;
