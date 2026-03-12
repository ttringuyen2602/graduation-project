import { useQuery } from '@tanstack/react-query';
import {
  HandPlatter,
  Mail,
  MapPin,
  Menu,
  Phone,
  ReceiptText,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import LogoFoodHell from '@/assets/images/logo-foodhell.png';
import AppClock from '@/components/AppClock/AppClock.tsx';
import { appAxios } from '@/config/axios-config.ts';
import { ApiResponse } from '@/models/ApiResponse.ts';
import { HeaderInfo } from '@/models/HeaderInfo.ts';
import OrderDialogContent from '@/pages/Menu/components/OrderDialogContent.tsx';
import { Button } from '@/shadcn/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from '@/shadcn/components/ui/dialog';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@/shadcn/components/ui/drawer';
import { Separator } from '@/shadcn/components/ui/separator';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/shadcn/components/ui/sheet';
import { useOrderStore } from '@/store/useOrderStore';
import PATHNAMES from '@/util/pathnames';
import BillDialog from '../BillDialog';
import { cn } from '@/shadcn/lib/utils.ts';
import { vndCurrFormatter } from '@/util/helpers.ts';
import { useCheckout, useCheckoutOrderList, useCreateOrder } from '@/hooks/orders-hook.tsx';
import {ConfirmCheckoutDialog} from "@/components/ConfirmCheckoutDialog.tsx";

const navList = [
  { name: 'Trang chủ', to: PATHNAMES.HOME },
  { name: 'Menu', to: PATHNAMES.MENU },
  { name: 'Tin tức', to: PATHNAMES.NEWS },
  { name: 'Giới thiệu', to: PATHNAMES.ABOUT },
  { name: 'Liên hệ', to: PATHNAMES.CONTACT },
];

const Header = () => {
  const { data: headerInfoRes } = useQuery({
    queryKey: ['header-info'],
    queryFn: async () => {
      const res = await appAxios.get('/soju-service/header/get-header-info');
      return res.data as ApiResponse<HeaderInfo>;
    },
  });

  const [openOrderedDlg, setOpenOrderedDlg] = useState(false);
  const [openConfirmCheckoutDlg, setOpenConfirmCheckoutDlg] = useState(false);
  const [openBillSheet, setOpenBillSheet] = useState(false);

  const orderStore = useOrderStore();

  const { mutate: orderMtt } = useCreateOrder();
  const { mutate: checkoutMtt } = useCheckout();

  const checkoutOrders = useCheckoutOrderList().data;
  const miByOrderCount = checkoutOrders
    ?.map(x => x.orderDetail)
    .flat()
    .reduce((acc, cur) => (acc + cur.quantity), 0) ?? 0;
  const totalPrice = checkoutOrders?.reduce((acc, cur) => acc + cur.amountTotal, 0) ?? 0;

  function handleDialogOpenChange(isOpen: boolean) {
    setOpenOrderedDlg(isOpen);
    orderStore.orderMenuItemList.forEach((x) => {
      if (x.quantity < 1) {
        orderStore.removeItem(x.menuItemId);
      }
    });
  }

  function handleProcessOrder() {
    localStorage.setItem('payment-requested', 'false')

    orderStore.orderMenuItemList.forEach((x) => {
      if (x.quantity < 1) {
        orderStore.removeItem(x.menuItemId);
      }
    });

    const menuItemOrders = useOrderStore.getState().orderMenuItemList.map((x) => ({
      menuItemId: x.menuItemId,
      quantity: x.quantity,
    }));

    if (menuItemOrders.length <= 0) {
      return;
    }

    const body = {
      notes: '',
      menuItemOrders,
    };
    orderMtt(body);
    orderStore.clearAll();
    setOpenOrderedDlg(false);
  }

  return (
    <div className="header-wrapper">
      <div className="px-4 bg-app-secondary border-b border-b-gray-3">
        <div className="container mx-auto">
          <div className="hidden lg:flex container mx-auto h-[40px] relative z-10 justify-between items-center text-white">
            <div className="flex space-x-3 lg:space-x-6">
              <span className="flex items-center border-r border-r-[#ffebee33] pr-3 lg:pr-6">
                <Phone className="size-4" />
                {headerInfoRes?.data.phoneHeader}
              </span>
              <span className="flex items-center border-r border-r-[#ffebee33] pr-3 lg:pr-6">
                <MapPin className="size-4" />
                {headerInfoRes?.data.addressHeader}
              </span>
              <span className="flex items-center">
                <Mail className="size-4" />
                {headerInfoRes?.data.emailHeader}
              </span>
            </div>
            <div className="flex">
              <AppClock />
            </div>
          </div>
        </div>
      </div>

      <div className="px-3 bg-app-secondary">
        <div className="container mx-auto h-20 flex justify-between items-center">
          <div className="lg:hidden">
            <Drawer direction="left">
              <DrawerTrigger>
                <Menu className="text-white" />
              </DrawerTrigger>

              <DrawerContent>
                <DrawerClose className="ml-auto">
                  <X size={24} className="m-3" />
                </DrawerClose>

                <DrawerTitle className="text-right bg-app-secondary p-3">
                  <img
                    src={LogoFoodHell}
                    loading="lazy"
                    className="w-40 mx-auto"
                    alt="FoodHell Logo"
                  />
                </DrawerTitle>

                <ul className="list-menu">
                  {navList.map((x, i) => (
                    <li key={i} className="px-8 py-3">
                      <Link className="" to={x.to}>
                        <DrawerClose>{x.name}</DrawerClose>
                      </Link>
                    </li>
                  ))}
                </ul>

                <DrawerDescription className="text-center mt-5 text-sm text-app-secondary px-5">
                  Mua lần đầu tiên sẽ GIẢM GIÁ 10%!! Gọi ngay: 0123-456-789
                </DrawerDescription>
              </DrawerContent>
            </Drawer>
          </div>

          <Link to={PATHNAMES.HOME} className="header__heading">
            <img
              src={LogoFoodHell}
              loading="lazy"
              className="header__heading-logo w-40 lg:w-48"
              alt="FoodHell - Food Store"
            />
          </Link>

          <div className="header__icons flex items-center text-white">
            <Dialog
              open={openOrderedDlg}
              onOpenChange={handleDialogOpenChange}
            >
              <DialogTrigger
                asChild
                onClick={(e) => {
                  e.preventDefault();
                  setOpenOrderedDlg(true);
                }}
              >
                <div
                  className={cn(
                    'hearder-cart flex items-center lg:ml-6 hover:bg-white/10 rounded-md p-2 transition-colors',
                    orderStore.orderMenuItemList.length > 0
                      ? 'cursor-pointer'
                      : 'cursor-default',
                  )}
                >
                  <div className="cart-icon mr-2 relative">
                    <HandPlatter strokeWidth={1} className="w-8 h-8" />
                    {orderStore.orderMenuItemList.length > 0 && (
                      <div className="cart-count-bubble absolute top-0 right-0 rounded-full bg-app-primary w-4 h-4 flex items-center justify-center text-xs">
                        <span>{orderStore.orderMenuItemList.length}</span>
                      </div>
                    )}
                  </div>

                  <div className="cart_info hidden lg:block">
                    <div className="cart_price text-sm text-gray-1">
                      Đã chọn
                    </div>
                  </div>
                </div>
              </DialogTrigger>

              <DialogContent className="min-w-[960px]">
                <DialogTitle className="hidden" />
                <DialogDescription className="hidden" />
                <OrderDialogContent />
                <DialogFooter>
                  <Button
                    onClick={() => handleProcessOrder()}
                    disabled={orderStore.orderMenuItemList.length < 1}
                  >
                    Đặt món
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Sheet open={openBillSheet} onOpenChange={setOpenBillSheet}>
              <SheetTrigger asChild>
                <div className="hearder-cart flex items-center lg:ml-6 cursor-pointer hover:bg-white/10 rounded-md p-2 transition-colors">
                  <div className="cart-icon mr-2 relative">
                    <ReceiptText strokeWidth={1} className="w-8 h-8" />
                    {miByOrderCount > 0 && (
                      <div className="cart-count-bubble absolute top-0 right-0 rounded-full bg-app-primary w-4 h-4 flex items-center justify-center text-xs">
                        <span>{miByOrderCount}</span>
                      </div>
                    )}
                  </div>

                  <div className="cart_info hidden lg:block">
                    <div className="cart_price text-sm text-gray-1">
                      Thanh toán
                    </div>
                  </div>
                </div>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Hóa đơn</SheetTitle>
                  <SheetDescription>
                    Kiểm tra đầy đủ thông tin món đã đặt và giá trước khi thanh
                    toán.
                  </SheetDescription>
                </SheetHeader>

                <Separator className="my-4" />
                <BillDialog />
                <Separator />

                <SheetFooter className="pt-4">
                  <div className="cart-summary flex items-center justify-between text-sm">
                    <div className="cart-total flex flex-col items-center">
                      <div className="cart-total-title">Số món</div>
                      <strong className={'self-start'}>{miByOrderCount}</strong>
                    </div>
                    <div className="subtotal flex flex-col items-center">
                      <div className="cart__subtotal-title">Total Price</div>
                      <strong className="cart__subtotal">
                        {vndCurrFormatter(totalPrice)}
                      </strong>
                    </div>
                  </div>

                  <Button
                    type="button"
                    className="bg-app-primary"
                    disabled={miByOrderCount < 1 || JSON.parse(localStorage.getItem('payment-requested') ?? 'false')}
                    onClick={() => {
                      setOpenConfirmCheckoutDlg(true);
                      setOpenBillSheet(false);
                      localStorage.setItem('payment-requested', 'true')
                      checkoutMtt();
                    }}
                  >
                    Thanh toán
                  </Button>
                  <SheetClose asChild>
                    <Button variant="outline">Đóng</Button>
                  </SheetClose>
                </SheetFooter>
              </SheetContent>
              <ConfirmCheckoutDialog
                open={openConfirmCheckoutDlg}
                onClose={() => setOpenConfirmCheckoutDlg(false)}
              />
            </Sheet>
          </div>
        </div>
      </div>

      <div className="header-top-menu hidden lg:block bg-app-primary">
        <nav className="container mx-auto">
          <ul className="flex items-center justify-center space-x-3 font-semibold text-white text-sm h-[50px]">
            {navList.map((x, i) => (
              <li key={i}>
                <Link
                  className="p-5 hover:text-app-secondary uppercase"
                  to={x.to}
                >
                  {x.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Header;
