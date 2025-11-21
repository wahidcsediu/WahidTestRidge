import { StatusType } from "./types";

export const MOCK_DELAY = 600; // Simulate network latency

export const STATUS_COLORS: Record<StatusType, string> = {
  [StatusType.LEAD]: "bg-blue-900 text-blue-200 border-blue-800",
  [StatusType.NEGOTIATION]: "bg-yellow-900 text-yellow-200 border-yellow-800",
  [StatusType.SOLD]: "bg-green-900 text-green-200 border-green-800",
  [StatusType.CLOSED]: "bg-gray-800 text-gray-300 border-gray-700",
  [StatusType.INACTIVE]: "bg-red-950 text-red-300 border-red-900",
};