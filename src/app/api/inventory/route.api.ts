import { inventorySchema } from "@/lib/schema";
import { intake } from "@/lib/server/intake";

export const maxDuration = 60;
export const POST = (request: Request) => intake(request, "inventory", inventorySchema);
