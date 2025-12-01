import { taskStatus, UpdateTaskSchema } from "#schemas/tasks.js";
import { tasksService } from "#services/tasks.js";
import { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";
import { notFoundTask } from "./helpers.js";
import { StatusCodes } from "http-status-codes";

const schema = z
  .object({
    name: z.string().min(3).optional(),
    status: z.enum(taskStatus).optional(),
  })
  .refine(({ name, status }) => status !== undefined || name !== undefined, {
    message:
      'Pelo menos umas das propriedades"status" ou "name" devem ser providas',
  }) satisfies z.ZodType<UpdateTaskSchema>;
// corrigido auto pode dar erro
interface UpdateRoute {
  Params: {
    id: string;
  };
  Body: UpdateTaskSchema;
}

async function controller(
  req: FastifyRequest<UpdateRoute>,
  reply: FastifyReply
) {
  const { id } = req.params;
  const exists = await tasksService.exists(id);
  if (!exists) {
    return notFoundTask(id, reply);
  }
  const data = schema.parse(req.body);
  const updatedTask = await tasksService.update(id, data);

  return reply.status(StatusCodes.OK).send({
    message: "Task atualizada com sucesso!!",
    task: updatedTask,
  });
}

export { controller as updateTaskController };
