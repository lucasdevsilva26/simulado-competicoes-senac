import swaggerSpec from "../../../lib/swagger.js";

export async function GET() {
  return Response.json(swaggerSpec);
}
