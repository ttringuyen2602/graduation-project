import { Button } from '@/shadcn/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from '@/shadcn/components/ui/form';
import { Input } from '@/shadcn/components/ui/input';
import { H2 } from '@/shadcn/components/ui/typography';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

const FormSchema = z.object({
  email: z.string().email('Invalid email.'),
});

const HomeNewsletter = () => {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = (data: z.infer<typeof FormSchema>) => {
    form.reset();

    toast('Bạn đã đăng ký thành công với email:', {
      description: (
        <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
          <code className="text-white">
            {JSON.stringify(data.email, null, 2)}
          </code>
        </pre>
      ),
    });
  };

  return (
    <div className="newsletter py-9 bg-app-primary">
      <div className="container flex flex-col md:flex-row items-center justify-center gap-4">
        <img
          src="src/assets/svgs/mail-subscribe.svg"
          alt="mail-subscribe"
          className="size-12 lg:size-16"
        />
        <H2 className="text-white text-2xl lg:text-3xl">
          Đăng ký nhận bản tin mới nhất
        </H2>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex items-center justify-center gap-2"
          >
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      className="lg:w-96"
                      required
                      type="email"
                      placeholder="Your email"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit">ĐĂNG KÝ</Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default HomeNewsletter;
