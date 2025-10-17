import Tasks from "./Tasks";
import { useQuery, useQueryClient } from "@tanstack/react-query";

function ApiTasks(props) {
  const queryClient = useQueryClient();
  const { data, isPending } = useQuery({
    queryKey: ["tasks"],
    queryFn: async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5"
      );
      const responseJson = await response.json();
      return responseJson;
    },
  });

  function handleDeleteClick(taskId) {
    queryClient.setQueryData(["tasks"], (valorAtualDaQuery) => {
      return valorAtualDaQuery.filter((task) => task.id !== taskId);
    });
  }

  if (isPending) {
    return <p className="text-white">Carregando tarefas...</p>;
  }
  return (
    <>
      {props.children}
      <Tasks tasks={data} handleDeleteClick={handleDeleteClick} />
    </>
  );
}

export default ApiTasks;
