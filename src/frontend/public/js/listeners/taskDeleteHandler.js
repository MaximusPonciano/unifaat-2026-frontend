import tasksListRender from "../render/tasksListRender.js";
import { taskDeleteApi } from "../api/taskDeleteApi.js";

export default async function taskDeleteHandler(event) {
    const liElement = event.target.closest("li");
    const idUser = liElement.userId;
    const taskId = liElement.taskId;

    // 1. Confirmar antes de deletar:
    const confirmDelete = confirm("Tem certeza que deseja excluir esta tarefa?");
    if (!confirmDelete) {
        return; // Se o usuário clicar em "Cancelar", não faz nada
    }

    try {
        await taskDeleteApi(idUser, taskId);
        await tasksListRender(idUser);
    } catch (error) {
        // 2. Avisar o usuário caso a API falhe:
        alert("Erro ao excluir tarefa");
        console.error(error);
    }
}
