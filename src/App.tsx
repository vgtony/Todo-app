import { useForm, type SubmitHandler } from "react-hook-form";

type FormValues = {
  taskTitle: string;
  taskDescription: string;
};

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();
  const onSubmit: SubmitHandler<FormValues> = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        defaultValue="taskTitle"
        {...register("taskTitle", { required: true })}
      />
      <input
        defaultValue="taskDescription"
        {...register("taskDescription", { required: true })}
      />
      {errors.taskTitle && <span>This field is required</span>}
      {errors.taskDescription && <span>This field is required</span>}
      <input type="submit" />
    </form>
  );
}

export default App;
