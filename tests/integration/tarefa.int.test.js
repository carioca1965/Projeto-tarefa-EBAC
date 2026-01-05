const Tarefa = require('../../src/tarefa');

describe('Fluxo de tarefas - Testes de Integração (BDD)', () => {

  test('Dado que o usuário cria uma tarefa, quando ele conclui, então ela deve estar concluída', () => {
    // DADO
    const tarefa = new Tarefa('Aprender BDD');

    // QUANDO
    tarefa.concluir();

    // ENTÃO
    expect(tarefa.concluida).toBe(true);
  });

  test('Dado que o usuário tenta criar uma tarefa sem título, então o sistema deve retornar erro', () => {
    expect(() => {
      new Tarefa('');
    }).toThrow('Título é obrigatório');
  });

});
