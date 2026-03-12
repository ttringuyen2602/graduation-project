export class ApiResponse<T = string> {
  success = false;
  message = '';
  data: T = '' as T;
}
