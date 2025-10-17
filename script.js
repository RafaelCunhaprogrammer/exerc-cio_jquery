$(document).ready(function() {

  // Função para salvar tarefas no localStorage
  function salvarTarefas() {
    const tarefas = [];
    $('#lista-tarefas li').each(function() {
      tarefas.push({
        texto: $(this).clone().children().remove().end().text(), // pega só o texto, sem o botão
        concluida: $(this).hasClass('completed')
      });
    });
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
  }

  // Função para carregar tarefas do localStorage
  function carregarTarefas() {
    const tarefasSalvas = JSON.parse(localStorage.getItem('tarefas')) || [];
    tarefasSalvas.forEach(tarefa => {
      const novaTarefa = $('<li></li>').text(tarefa.texto);

      if (tarefa.concluida) {
        novaTarefa.addClass('completed');
      }

      const botaoRemover = $('<button></button>')
        .text('🗑️')
        .addClass('btn-remover');

      novaTarefa.append(botaoRemover);
      $('#lista-tarefas').append(novaTarefa);
    });
  }

  // Carregar tarefas assim que a página abre
  carregarTarefas();

  // Adicionar nova tarefa
  $('#form-tarefa').on('submit', function(event) {
    event.preventDefault();
    const nomeTarefa = $('#input-tarefa').val().trim();

    if (nomeTarefa !== '') {
      const novaTarefa = $('<li></li>').text(nomeTarefa);

      const botaoRemover = $('<button></button>')
        .text('🗑️')
        .addClass('btn-remover');

      novaTarefa.append(botaoRemover);
      $('#lista-tarefas').append(novaTarefa);

      $('#input-tarefa').val('');

      salvarTarefas(); // salva após adicionar
    } else {
      alert('Por favor, digite uma tarefa antes de adicionar.');
    }
  });

  // Marcar/desmarcar tarefa
  $('#lista-tarefas').on('click', 'li', function() {
    $(this).toggleClass('completed');
    salvarTarefas(); // salva ao marcar/desmarcar
  });

  // Remover tarefa
  $('#lista-tarefas').on('click', '.btn-remover', function(event) {
    event.stopPropagation();
    $(this).parent('li').fadeOut(300, function() {
      $(this).remove();
      salvarTarefas(); // salva após remover
    });
  });

});
