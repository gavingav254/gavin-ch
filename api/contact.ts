import { handleContact } from '../server/routes/contact';
import type { ApiRequest, ApiResponse } from '../server/lib/http';

export default function handler(request: ApiRequest, response: ApiResponse) {
  void handleContact(request, response);
}
