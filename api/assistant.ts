import { handleAssistant } from '../server/routes/assistant';
import type { ApiRequest, ApiResponse } from '../server/lib/http';

export default function handler(request: ApiRequest, response: ApiResponse) {
  void handleAssistant(request, response);
}
