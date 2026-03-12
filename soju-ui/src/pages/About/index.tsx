import React from 'react';
import { Link } from 'react-router-dom';

import { Card } from '@/shadcn/components/ui/card';
import { Button } from '@/shadcn/components/ui/button';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/shadcn/components/ui/avatar';
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from '@/shadcn/components/ui/tabs';

import User1 from '@/assets/images/testimonial/user-1.avif';
import User2 from '@/assets/images/testimonial/user-2.avif';
import User3 from '@/assets/images/testimonial/user-3.webp';
import Logo from '/images/logo.png';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shadcn/components/ui/breadcrumb';
import { H2 } from '@/shadcn/components/ui/typography';
import PATHNAMES from '@/util/pathnames';

export default function AboutPage() {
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
              <BreadcrumbPage>Chúng tôi</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <H2 className="breadcrumb_title text-4xl">Chúng tôi</H2>
      </div>

      <div className="bg-gray-50 container mx-auto">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Hero Section */}
          <section className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-gray-900">Về FoodHell</h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Tại FoodHell, chúng tôi tin rằng ẩm thực không chỉ là dinh dưỡng
              mà còn là sự kết nối, niềm vui và cộng đồng.
            </p>
          </section>

          {/* Story Section */}
          <section className="space-y-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <Avatar>
                <AvatarImage src={Logo} alt="logo" />
                <AvatarFallback>FH</AvatarFallback>
              </Avatar>
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold text-gray-900">
                  Hành Trình Của Chúng Tôi
                </h2>
                <p className="text-gray-700 leading-relaxed text-justify">
                  FoodHell bắt đầu với một ý tưởng đơn giản: mang những bữa ăn
                  chuẩn vị “nhà làm” đến tận tay bạn.
                </p>
                <p className="text-gray-700 leading-relaxed text-justify">
                  Chúng tôi được thành lập bởi những người yêu ẩm thực và các
                  đầu bếp muốn mang đến những món ăn thật sự ngon và chất lượng.
                  Mỗi bữa ăn được gửi đi đều chứa đựng tâm huyết và niềm đam mê.
                </p>
              </div>
            </div>
          </section>

          {/* What Makes Us Different */}
          <section className="space-y-8">
            <h2 className="text-2xl font-semibold text-gray-900 text-center">
              Điều Làm Chúng Tôi Khác Biệt
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-6">
                <h3 className="text-xl font-medium">
                  Nguyên liệu tươi – nguồn gốc địa phương
                </h3>
                <p className="mt-2 text-gray-700">
                  Chúng tôi hợp tác với các nhà cung cấp địa phương có chung cam
                  kết về sự tươi ngon và bền vững.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-medium">
                  Công thức từ các đầu bếp
                </h3>
                <p className="mt-2 text-gray-700">
                  Thực đơn được sáng tạo bởi các đầu bếp tâm huyết, quan tâm đến
                  hương vị và trải nghiệm của bạn.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-medium">
                  Bao bì thân thiện môi trường
                </h3>
                <p className="mt-2 text-gray-700">
                  Bao bì được tối ưu để giảm rác thải, nhưng vẫn giữ được độ
                  tươi ngon của món ăn.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-xl font-medium">Hướng đến cộng đồng</h3>
                <p className="mt-2 text-gray-700">
                  Chúng tôi luôn đồng hành trong các hoạt động cộng đồng và sự
                  kiện địa phương.
                </p>
              </Card>
            </div>
          </section>

          {/* Team Section */}
          <section className="space-y-8">
            <h2 className="text-2xl font-semibold text-gray-900 text-center">
              Đội Ngũ FoodHell
            </h2>
            <Tabs defaultValue="founders" className="w-full mx-auto">
              <div className="flex justify-center">
                <TabsList className="items-center mb-4">
                  <TabsTrigger value="founders">Người Sáng Lập</TabsTrigger>
                  <TabsTrigger value="chefs">Đầu Bếp</TabsTrigger>
                  <TabsTrigger value="ops">Vận Hành</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="founders">
                <div className="space-y-4 text-center">
                  <Avatar className="mx-auto size-32">
                    <AvatarImage src={User1} alt="user1" />
                    <AvatarFallback>SL</AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-medium">Người Sáng Lập</h3>
                  <p className="text-gray-700">
                    Người đã đặt nền móng cho FoodHell với sứ mệnh mang đến bữa
                    ăn chất lượng cho mọi gia đình.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="chefs">
                <div className="space-y-4 text-center">
                  <Avatar className="mx-auto size-32">
                    <AvatarImage src={User2} alt="user2" />
                    <AvatarFallback>BT</AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-medium">Bếp Trưởng</h3>
                  <p className="text-gray-700">
                    Người đứng sau những công thức chuẩn vị và đầy tâm huyết của
                    FoodHell.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="ops">
                <div className="space-y-4 text-center">
                  <Avatar className="mx-auto size-32">
                    <AvatarImage src={User3} alt="user3" />
                    <AvatarFallback>VH</AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-medium">
                    Trưởng Bộ Phận Vận Hành
                  </h3>
                  <p className="text-gray-700">
                    Đảm bảo từng đơn hàng được chuẩn bị và giao đến bạn một cách
                    hoàn hảo.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </section>

          {/* CTA */}
          <section className="text-center space-y-4">
            <h2 className="text-2xl font-semibold text-gray-900">
              Muốn đồng hành cùng FoodHell?
            </h2>
            <p className="text-gray-700">
              Hợp tác, góp ý hoặc chỉ đơn giản là chào một tiếng — chúng tôi
              luôn sẵn sàng.
            </p>
            <Button className="px-8 py-3 bg-app-primary text-white hover:bg-app-secondary">
              <Link to="/contact">Liên hệ ngay</Link>
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}
