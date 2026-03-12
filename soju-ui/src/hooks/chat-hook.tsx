import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { AxiosError } from 'axios';
import { api } from '@/services';

export function useChat() {
  return useMutation({
    mutationFn: async (data: any): Promise<any> => {
      const response = await api.post(`/chat/analyze`, data);
      return response.data;
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error);

      const message = error?.response?.data?.message || 'failed!';

      toast.error(message);
    },
  });
}
