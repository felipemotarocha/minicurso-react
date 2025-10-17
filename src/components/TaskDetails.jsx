import { useParams } from "react-router";

function TaskDetails() {
  const params = useParams();
  // chamar api para pegar detalhes da params.taskId
  return <h1>Detalhes da tarefa {params.taskId}</h1>;
}

export default TaskDetails;
