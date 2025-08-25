// Kiểu dữ liệu sản phẩm
export type Product = {
    id: number;
    name: string;
    image: string;
    price: number;   // VND
    stock: number;   // số lượng tồn kho
  };
  
  // Danh sách sản phẩm (mock)
  export const PRODUCTS: Product[] = [
    {
      id: 1,
      name: "Điện thoại Samsung Galaxy",
      price: 20000000,
      image:
        "https://images.samsung.com/is/image/samsung/p6pim/levant/sm-g991bzadmea/gallery/levant-galaxy-s21-5g-g991-sm-g991bzadmea-368239572?$650_519_PNG$",
      stock: 5,
    },
    {
      id: 2,
      name: "Điện thoại iPhone14 Promax",
      price: 20500000,
      image:
        "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-deeppurple?wid=940&hei=1112&fmt=png-alpha&.v=1661027785907",
      stock: 3,
    },
    {
      id: 3,
      name: "Điện thoại Samsung Galaxy",
      price: 21000000,
      image:
        "https://images.samsung.com/is/image/samsung/p6pim/levant/sm-g781bzkdmea/gallery/levant-galaxy-s20-fe-g781-sm-g781bzkdmea-368228855?$650_519_PNG$",
      stock: 4,
    },
    {
      id: 4,
      name: "Điện thoại iPhone11 Promax",
      price: 21500000,
      image:
        "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone11pro-gold-select-2019?wid=470&hei=556&fmt=png-alpha&.v=1566956149599",
      stock: 2,
    },
    {
      id: 5,
      name: "Điện thoại Samsung Galaxy",
      price: 22000000,
      image:
        "https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s21/gallery/levant-galaxy-s21-5g-g991-371199-sm-g991bzdgmea-368228887?$650_519_PNG$",
      stock: 6,
    },
    {
      id: 6,
      name: "Điện thoại Samsung Galaxy",
      price: 22500000,
      image:
        "https://images.samsung.com/is/image/samsung/p6pim/levant/galaxy-s20/gallery/levant-galaxy-s20-5g-g981-sm-g981bzadeua-368228879?$650_519_PNG$",
      stock: 4,
    },
    {
      id: 7,
      name: "Điện thoại Oppo A9",
      price: 23000000,
      image: "https://image.oppo.com/content/dam/oppo/common/mkt/v2-2/a9-2020/navigation/A9-2020-navigation-black-v2.png",
      stock: 7,
    },
    {
      id: 8,
      name: "Điện thoại Oppo V5",
      price: 23500000,
      image: "https://fdn2.gsmarena.com/vv/bigpic/oppo-a57-2022.jpg",
      stock: 5,
    },
  ];
  