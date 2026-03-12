import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shadcn/components/ui/breadcrumb';
import { Button } from '@/shadcn/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldError,
} from '@/shadcn/components/ui/field';
import { Input } from '@/shadcn/components/ui/input';
import { Textarea } from '@/shadcn/components/ui/textarea';
import { H2 } from '@/shadcn/components/ui/typography';
import PATHNAMES from '@/util/pathnames';
import { Link } from 'react-router-dom';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from '@/shadcn/components/ui/input-group';
import { BadgeInfo, Mail, MapPinHouse, Phone } from 'lucide-react';

const formSchema = z.object({
  fullname: z.string(),
  email: z.string().email('Không đúng định dạng email'),
  phoneNumber: z.string(),
  description: z.string(),
});

const ContactPage = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullname: '',
      email: '',
      phoneNumber: '',
      description: '',
    },
  });

  function onSubmit(data: z.infer<typeof formSchema>) {
    toast('You submitted the following values:', {
      description: (
        <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
      position: 'bottom-right',
      classNames: {
        content: 'flex flex-col gap-2',
      },
      style: {
        '--border-radius': 'calc(var(--radius)  + 4px)',
      } as React.CSSProperties,
    });
  }

  return (
    <div className="mb-16">
      <div className="top-column-content bg-gray-4 py-5 mb-10 min-h-32 flex flex-col items-center justify-center gap-2">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to={PATHNAMES.HOME}>Trang chủ</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>|</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>Liên hệ</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <H2 className="breadcrumb_title text-4xl">Liên hệ</H2>
      </div>

      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-14">
        <div className="spaced-section">
          <H2 className="contact-title mb-8">Liên hệ</H2>

          <form id="form-contact" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="fullname"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      id="form-fullname"
                      aria-invalid={fieldState.invalid}
                      placeholder="Tên của bạn"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      id="form-email"
                      aria-invalid={fieldState.invalid}
                      placeholder="Email của bạn"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="phoneNumber"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Input
                      {...field}
                      id="form-phone-number"
                      aria-invalid={fieldState.invalid}
                      placeholder="Số điện thoại của bạn"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="description"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <InputGroup>
                      <InputGroupTextarea
                        {...field}
                        id="form-description"
                        placeholder="Mô tả"
                        rows={6}
                        className="min-h-24 resize-none"
                        aria-invalid={fieldState.invalid}
                      />
                      <InputGroupAddon align="block-end">
                        <InputGroupText className="tabular-nums">
                          {field.value.length}/100 kí tự
                        </InputGroupText>
                      </InputGroupAddon>
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Field orientation="horizontal">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                >
                  Xóa
                </Button>
                <Button type="submit">Gửi</Button>
              </Field>
            </FieldGroup>
          </form>
        </div>

        <div className="site-footer__address">
          <H2 className="contact-title mb-8">Thông tin liên hệ</H2>

          <div className="address_content flex items-center pb-5">
            <MapPinHouse size={18} />
            <span className="text-gray-2 ml-4">
              20 Sông Thao, Phường Tân Bình, Thành phố Hồ Chí Minh
            </span>
          </div>

          <div className="contact_content flex items-center pb-5">
            <Phone size={18} />
            <span className="text-gray-2 ml-4">(+84)012-345-6789</span>
          </div>

          <div className="email_content flex items-center pb-5">
            <Mail size={18} />
            <span className="text-gray-2 ml-4">
              <a href="mailto:foodshell@exampledemo.com" target="_Self">
                foodhell@gmail.com
              </a>
            </span>
          </div>

          <div className="time-info flex items-center">
            <BadgeInfo size={18} />
            <span className="text-gray-2 ml-4">
              Thứ hai – Thứ sáu, 10 AM – 8 PM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
