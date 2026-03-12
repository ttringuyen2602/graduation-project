const brand = [
  { img: 'src/assets/images/brands/01.webp', alt: 'Brand 1' },
  { img: 'src/assets/images/brands/02.webp', alt: 'Brand 2' },
  { img: 'src/assets/images/brands/03.webp', alt: 'Brand 3' },
  { img: 'src/assets/images/brands/04.webp', alt: 'Brand 4' },
  { img: 'src/assets/images/brands/05.avif', alt: 'Brand 5' },
  { img: 'src/assets/images/brands/06.webp', alt: 'Brand 6' },
];

const HomeBrand = () => {
  return (
    <section className="brand-section py-12 lg:py-24">
      <div className="container grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mx-auto">
        {brand.map((item, index) => (
          <div key={item.alt + index} className="mx-auto">
            <img src={item.img} alt={item.alt} className="opacity-50" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeBrand;
