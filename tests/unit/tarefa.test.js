const Tarefa = require('../../src/tarefa');

describe('Tarefa - Testes Unitários (TDD)', () => {

  test('deve criar uma tarefa com título válido', () => {
    const tarefa = new Tarefa('Estudar TDD');

    expect(tarefa.titulo).toBe('Estudar TDD');
    expect(tarefa.concluida).toBe(false);
  });

  test('não deve permitir criar tarefa sem título', () => {
    expect(() => {
      new Tarefa();
    }).toThrow('Título é obrigatório');
  });

  test('deve marcar a tarefa como concluída', () => {
    const tarefa = new Tarefa('Finalizar exercício');
    tarefa.concluir();

    expect(tarefa.concluida).toBe(true);
  });

  test('não deve permitir concluir uma tarefa já concluída', () => {
    const tarefa = new Tarefa('Regra de negócio');
    tarefa.concluir();

    expect(() => {
      tarefa.concluir();
    }).toThrow('Tarefa já concluída');
  });

});
