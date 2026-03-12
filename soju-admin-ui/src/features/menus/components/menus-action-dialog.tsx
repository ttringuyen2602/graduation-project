'use client'

import { useEffect, useState } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { zodResolver } from '@hookform/resolvers/zod'
import { LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { ImageUpload } from '@/components/image-upload'
import { SelectDropdown } from '@/components/select-dropdown'
import { useCategories } from '@/features/categories/hooks/categories-hooks'
import { useUploadImage } from '@/features/menus/hooks/image-hooks'
import { type Menu } from '../data/schema'
import { useCreateMenu, useUpdateMenu } from '../hooks/menus-hooks'

const formSchema = z
  .object({
    name: z.string().min(1, 'Dish name is required.'),
    price: z
      .number()
      .positive('Price must be greater than 0.')
      .min(1, 'Price is required.'),
    discount: z
      .number().default(0),
    description: z.string().default(''),
    categoryId: z.number().min(1, 'Category is required.').optional(),
    isAvailable: z.boolean(),
    imageId: z.union([z.number(), z.instanceof(File)]).optional(),
    isEdit: z.boolean(),
  })
  .superRefine((data, ctx) => {
    // Validate categoryId presence with a friendly message instead of Zod's generic one
    if (typeof data.categoryId !== 'number' || data.categoryId < 1) {
      ctx.addIssue({
        code: 'custom' as any,
        message: 'Category is required.',
        path: ['categoryId'],
      })
    }
    // When creating (isEdit === false) require an image (either File or number)
    if (!data.isEdit) {
      const hasImage =
        typeof data.imageId === 'number' || data.imageId instanceof File

      if (!hasImage) {
        ctx.addIssue({
          code: 'custom' as any,
          message: 'Image is required.',
          path: ['imageId'],
        })
      }
    }
  })

export type MenuForm = z.infer<typeof formSchema>

type MenuActionDialogProps = {
  currentRow?: Menu
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CategoriesActionDialog({
  currentRow,
  open,
  onOpenChange,
}: MenuActionDialogProps) {
  const {
    mutate: createMenu,
    isPending: isCreatePending,
    isSuccess: isCreateSuccess,
  } = useCreateMenu()
  const {
    mutate: updateMenu,
    isPending: isUpdatePending,
    isSuccess: isUpdateSuccess,
  } = useUpdateMenu(currentRow?.id)
  const { mutateAsync: uploadImageAsync, isPending: isUploading } =
    useUploadImage()

  const isEdit = !!currentRow
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const { data: categories, isPending } = useCategories()

  const form = useForm<MenuForm>({
    resolver: zodResolver(formSchema),
    defaultValues: isEdit
      ? {
          ...currentRow,
          isEdit,
        }
      : {
          name: '',
          price: 0,
          discount: 0,
          description: '',
          categoryId: undefined,
          isAvailable: true,
          imageId: undefined,
          isEdit,
        },
  })

  useEffect(() => {
    if (isCreateSuccess || isUpdateSuccess) {
      form.reset()
      onOpenChange(false)
    }
  }, [isCreateSuccess, isUpdateSuccess, form])

  const handleSubmit = async (values: MenuForm) => {
    try {
      let imageId = values.imageId

      if (selectedFile) {
        const uploadResult = await uploadImageAsync(selectedFile)

        const maybeId =
          (uploadResult &&
            typeof uploadResult === 'object' &&
            ('id' in uploadResult
              ? (uploadResult as any).id
              : 'imageId' in uploadResult
                ? (uploadResult as any).imageId
                : null)) ||
          (typeof uploadResult === 'number' ? uploadResult : null)

        if (maybeId) imageId = Number(maybeId)
      }

      const payload = { ...values, imageId }

      if (isEdit) {
        updateMenu(payload)
      } else {
        createMenu(payload)
      }
    } catch (err) {
      console.error('Failed to upload image or submit menu:', err)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset()
        onOpenChange(state)
      }}
    >
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader className='text-start'>
          <DialogTitle>
            {isEdit ? 'Edit Menu Item' : 'Add New Menu Item'}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Update the menu item here. '
              : 'Create new menu item here. '}
            Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className='h-[26.25rem] w-[calc(100%+0.75rem)] overflow-y-auto py-1 pe-3'>
          <Form {...form}>
            <form
              id='menu-form'
              onSubmit={form.handleSubmit(handleSubmit)}
              className='space-y-4 px-0.5'
            >
              <FormField
                control={form.control}
                name='name'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2'>Dish Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Cá bống chiên xù'
                        className='col-span-4'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='price'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2'>Price</FormLabel>
                    <FormControl>
                      <Input
                        type='number'
                        placeholder={'50000'}
                        className='col-span-4'
                        autoComplete='off'
                        step={1000}
                        {...field}
                        onChange={(e) =>
                          field.onChange(
                            e.target.value === '' ? '' : Number(e.target.value)
                          )
                        }
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='discount'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2'>Discount</FormLabel>
                    <FormControl>
                      <Input
                        type='number'
                        placeholder={'5'}
                        className='col-span-4'
                        autoComplete='off'
                        {...field}
                        onChange={(e) =>
                          field.onChange(
                            e.target.value === '' ? '' : Number(e.target.value)
                          )
                        }
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='description'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2'>Description</FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Món đặc sản...'
                        className='col-span-4'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='categoryId'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2'>Category</FormLabel>
                    {isPending ? (
                      <LoaderCircle className='h-5 w-5 animate-spin' />
                    ) : (
                      <SelectDropdown
                        defaultValue={field.value}
                        onValueChange={field.onChange}
                        placeholder='Choose category'
                        items={categories?.map((category) => ({
                          label: category.name,
                          value: category.id,
                        }))}
                        className='col-span-4'
                      />
                    )}

                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='isAvailable'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2'>Available</FormLabel>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='imageId'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-start space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 mt-3'>Image</FormLabel>
                    <ImageUpload
                      className='col-span-4'
                      onFilesChange={(file) => {
                        setSelectedFile(file)
                        field.onChange(file as any)
                      }}
                    />
                    {isEdit && (
                      <>
                        <div className='col-span-2' />
                        <div className='col-span-4'>
                          <Dialog
                            onOpenChange={(open) =>
                              !open && setSelectedImage(null)
                            }
                          >
                            <DialogTrigger asChild>
                              <div className='relative'>
                                <img
                                  src={currentRow.imagePath}
                                  alt={`Image ${currentRow.imagePath}`}
                                  className='h-32 w-32 cursor-pointer rounded object-cover hover:opacity-75 lg:h-32'
                                  onClick={() =>
                                    setSelectedImage(currentRow.imagePath)
                                  }
                                />
                              </div>
                            </DialogTrigger>
                            <DialogContent className='w-max rounded p-0'>
                              <VisuallyHidden>
                                <DialogTitle>Dish image</DialogTitle>
                                <DialogDescription>
                                  {String(field.value ?? '')}
                                </DialogDescription>
                              </VisuallyHidden>
                              {selectedImage && (
                                <img
                                  src={selectedImage}
                                  alt={selectedImage}
                                  className='max-h-screen rounded'
                                />
                              )}
                            </DialogContent>
                          </Dialog>
                        </div>
                      </>
                    )}
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <DialogFooter>
          <Button
            type='submit'
            form='menu-form'
            disabled={isCreatePending || isUpdatePending || isUploading}
          >
            {isUploading ? (
              <span className='inline-flex items-center gap-2'>
                <LoaderCircle className='h-4 w-4 animate-spin' />
                Saving...
              </span>
            ) : (
              'Save changes'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
