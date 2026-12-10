// Dữ liệu thực đơn chính thức — Đồng bộ từ quan-tri/cau-hinh-quan.json

window.SHOP_CONFIG = {
  "brandName": "Cà phê cốt dừa Cô Hạnh",
  "branchName": "Chi nhánh Hà Nội — Cơ sở 29",
  "address": "Số 59 đường Tương Mai, phường Tương Mai, Thành phố Hà Nội",
  "openHours": "08:00 AM - 23:00 PM",
  "phoneRaw": "0931212282",
  "phoneDisplay": "0931.212.282",
  "zaloUrl": "https://zalo.me/0931212282",
  "ahamoveWebUrl": "",
  "ahamoveApiDocsUrl": "",
  "checkinDiscountRate": 0.1,
  "googleMapsQuery": "59 P. Tương Mai, Tương Mai, Hà Nội 10000, Việt Nam",
  "googleMapsUrl": "https://maps.app.goo.gl/BVkB4VRqidGmhpX89",
  "domain": "https://caphecotduacohanh.vn",
  "facebookUrl": "https://www.facebook.com/cafecotduacohanh.com.vn",
  "ahamoveProxyUrl": "",
  "orderWebhookUrl": "https://ahamove-cohanh.sontung18.workers.dev/api/order/zalo",
  "zaloOaId": "112143012289330050",
  "zaloOaUrl": "",
  "cskhPhoneRaw": "0916590389",
  "cskhPhoneDisplay": "0916.590.389",
  "cskhZaloUrl": "https://zalo.me/0916590389"
};

window.MENU_CATEGORIES = [
  {
    "id": "all",
    "label": "Tất cả món"
  },
  {
    "id": "bestseller",
    "label": "Best Seller"
  },
  {
    "id": "ca-phe",
    "label": "Cà phê"
  },
  {
    "id": "kem-bo-dua",
    "label": "Kem bơ + Kem dừa"
  },
  {
    "id": "dua-dam",
    "label": "Dừa dầm Hải Phòng"
  },
  {
    "id": "sinh-to-sua-chua",
    "label": "Sinh tố + Sữa chua"
  },
  {
    "id": "cold-brew",
    "label": "Cold Brew"
  },
  {
    "id": "tra-nong",
    "label": "Trà nóng (Mùa đông)"
  },
  {
    "id": "tra-trai-cay",
    "label": "Trà + Nước trái cây"
  },
  {
    "id": "tra-sua",
    "label": "Trà sữa"
  },
  {
    "id": "mon-an-topping",
    "label": "Món ăn + Topping"
  }
];

window.TOPPING_OPTIONS = [
  {
    "id": "tp-dua-kho",
    "name": "Dừa khô",
    "price": 6000
  },
  {
    "id": "tp-dua-soi",
    "name": "Dừa sợi non",
    "price": 6000
  },
  {
    "id": "tp-tran-chau-dua",
    "name": "Trân châu Dừa",
    "price": 6000
  },
  {
    "id": "tp-tran-chau-caramen",
    "name": "Trân châu Caramen",
    "price": 6000
  },
  {
    "id": "tp-suong-sao",
    "name": "Thạch sương sáo",
    "price": 6000
  },
  {
    "id": "tp-kem-cheese",
    "name": "Kem Cheese",
    "price": 10000
  },
  {
    "id": "tp-kem-muoi",
    "name": "Kem muối",
    "price": 10000
  }
];

window.AHAMOVE_ZONES = [
  {
    "id": "tuong-mai",
    "label": "Phường Tương Mai & lân cận (< 2km)",
    "distanceKm": 1.5,
    "baseFee": 15000
  },
  {
    "id": "hoang-mai",
    "label": "Quận Hoàng Mai (2 - 4km)",
    "distanceKm": 3.2,
    "baseFee": 21000
  },
  {
    "id": "hai-ba-trung",
    "label": "Quận Hai Bà Trưng (2 - 4.5km)",
    "distanceKm": 3.5,
    "baseFee": 22500
  },
  {
    "id": "dong-da",
    "label": "Quận Đống Đa / Thanh Xuân (4 - 6km)",
    "distanceKm": 5.0,
    "baseFee": 30000
  },
  {
    "id": "hoan-kiem",
    "label": "Quận Hoàn Kiếm / Ba Đình (5 - 7km)",
    "distanceKm": 6.0,
    "baseFee": 35000
  },
  {
    "id": "cau-giay",
    "label": "Quận Cầu Giấy / Tây Hồ / Long Biên (7 - 10km)",
    "distanceKm": 8.5,
    "baseFee": 47500
  }
];

window.AHAMOVE_SERVICES = [
  {
    "id": "HAN-BIKE",
    "name": "Ship giao nhanh (Quán tự đặt)",
    "eta": "Giao nhanh 15 - 30 phút",
    "multiplier": 1.0,
    "badge": "Khuyên dùng cho đồ lạnh"
  },
  {
    "id": "HAN-EXPRESS-2H",
    "name": "Ship tiết kiệm (Quán tự đặt)",
    "eta": "Giao trong 1 - 2 giờ",
    "multiplier": 0.8,
    "badge": "Tiết kiệm 20%"
  }
];

window.MENU_ITEMS = [
  {
    "id": "cf-cot-dua",
    "name": "Cà phê cốt dừa",
    "category": "ca-phe",
    "isBestSeller": true,
    "allowToppings": true,
    "badge": "Best Seller",
    "description": "Đặc sản thương hiệu Cô Hạnh: cà phê pha phin đậm đà hòa quyện cốt dừa xay mịn béo ngậy, chọn kiểu ăn hoặc uống.",
    "sizes": [
      {
        "label": "M",
        "price": 35000
      },
      {
        "label": "L",
        "price": 40000
      }
    ],
    "extraOptions": {
      "label": "Kiểu dùng",
      "choices": [
        "Uống",
        "Ăn"
      ]
    },
    "visual": {
      "bg": "linear-gradient(135deg, #5c3317 0%, #c68b59 100%)",
      "emoji": "🥥☕",
      "tag": "Signature"
    },
    "image": "assets/images/menu/ca-phe-cot-dua.jpg"
  },
  {
    "id": "cf-muoi",
    "name": "Cà phê muối",
    "category": "ca-phe",
    "isBestSeller": true,
    "allowToppings": true,
    "badge": "Best Seller",
    "description": "Cà phê đậm vị kết hợp lớp kem muối mặn béo mịn chuẩn vị, thơm nồng khó quên.",
    "sizes": [
      {
        "label": "M",
        "price": 35000
      },
      {
        "label": "L",
        "price": 40000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #6f4e37 0%, #e6ccb2 100%)",
      "emoji": "🧂☕",
      "tag": "Hot Trend"
    },
    "image": "assets/images/menu/ca-phe-muoi.jpg"
  },
  {
    "id": "cf-nau",
    "name": "Cafe nâu",
    "category": "ca-phe",
    "allowToppings": true,
    "description": "Cà phê phin truyền thống kết hợp sữa đặc béo ngọt hài hòa (chọn nóng hoặc đá).",
    "sizes": [
      {
        "label": "M",
        "price": 25000
      }
    ],
    "tempOptions": [
      "Đá",
      "Nóng"
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #4b2e1e 0%, #9c6644 100%)",
      "emoji": "☕",
      "tag": "Truyền thống"
    },
    "image": "assets/images/menu/bac-xiu.jpg"
  },
  {
    "id": "cf-den",
    "name": "Cafe đen",
    "category": "ca-phe",
    "allowToppings": true,
    "description": "Cà phê nguyên chất đậm đà tỉnh táo, lựa chọn nóng hoặc đá tùy thích.",
    "sizes": [
      {
        "label": "M",
        "price": 25000
      }
    ],
    "tempOptions": [
      "Đá",
      "Nóng"
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #2b1d14 0%, #583101 100%)",
      "emoji": "🖤☕",
      "tag": "Đậm đà"
    },
    "image": "assets/images/menu/cold-brew-nguyen-ban.jpg"
  },
  {
    "id": "bac-xiu",
    "name": "Bạc Xỉu",
    "category": "ca-phe",
    "allowToppings": true,
    "description": "Nhiều sữa béo thơm nhẹ nhàng, thoảng hương cà phê dịu êm (nóng/đá).",
    "sizes": [
      {
        "label": "M",
        "price": 30000
      },
      {
        "label": "L",
        "price": 35000
      }
    ],
    "tempOptions": [
      "Đá",
      "Nóng"
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #b08968 0%, #ede0d4 100%)",
      "emoji": "🥛☕",
      "tag": "Êm dịu"
    },
    "image": "assets/images/menu/bac-xiu.jpg"
  },
  {
    "id": "ca-cao",
    "name": "Ca Cao",
    "category": "ca-phe",
    "allowToppings": true,
    "description": "Ca cao nguyên chất thơm lừng, vị ngọt đắng cân bằng (nóng/đá).",
    "sizes": [
      {
        "label": "M",
        "price": 30000
      },
      {
        "label": "L",
        "price": 35000
      }
    ],
    "tempOptions": [
      "Đá",
      "Nóng"
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #3c1e08 0%, #7f4f24 100%)",
      "emoji": "🍫",
      "tag": "Thơm béo"
    },
    "image": "assets/images/menu/bac-xiu.jpg"
  },
  {
    "id": "kem-bo-dua",
    "name": "Kem bơ dừa",
    "category": "kem-bo-dua",
    "isBestSeller": true,
    "allowToppings": true,
    "badge": "Best Seller",
    "description": "Bơ sáp xay sánh mịn kết hợp kem dừa tươi mát lạnh và dừa khô giòn rụm.",
    "sizes": [
      {
        "label": "M",
        "price": 45000
      },
      {
        "label": "L",
        "price": 50000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #386641 0%, #a7c957 100%)",
      "emoji": "🥑🥥",
      "tag": "Best Seller"
    },
    "image": "assets/images/menu/kem-bo-dua.jpg?v=20261209d"
  },
  {
    "id": "kem-bo-dua-sau-rieng",
    "name": "Kem bơ dừa + Sầu riêng",
    "category": "kem-bo-dua",
    "allowToppings": true,
    "description": "Bơ béo, kem dừa mát lạnh thêm múi sầu riêng thơm lừng ngậy vị.",
    "sizes": [
      {
        "label": "M",
        "price": 50000
      },
      {
        "label": "L",
        "price": 55000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #6a994e 0%, #f2e8cf 100%)",
      "emoji": "🥑👑",
      "tag": "Đặc biệt"
    },
    "image": "assets/images/menu/kem-bo-dua.jpg?v=20261209d"
  },
  {
    "id": "kem-bo-dua-xoai",
    "name": "Kem bơ dừa + Xoài",
    "category": "kem-bo-dua",
    "allowToppings": true,
    "description": "Sự kết hợp tươi mát giữa kem bơ dừa và xoài chín vàng ngọt thơm.",
    "sizes": [
      {
        "label": "M",
        "price": 50000
      },
      {
        "label": "L",
        "price": 55000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #588157 0%, #ffb703 100%)",
      "emoji": "🥑🥭",
      "tag": "Tươi mát"
    },
    "image": "assets/images/menu/kem-bo-dua.jpg?v=20261209d"
  },
  {
    "id": "kem-dua-tuoi",
    "name": "Kem dừa tươi",
    "category": "kem-bo-dua",
    "allowToppings": true,
    "description": "Kem dừa nhà làm thanh mát, vị ngọt dịu tự nhiên từ dừa tươi.",
    "sizes": [
      {
        "label": "M",
        "price": 35000
      },
      {
        "label": "L",
        "price": 40000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #0077b6 0%, #caf0f8 100%)",
      "emoji": "🍨🥥",
      "tag": "Mát lạnh"
    },
    "image": "assets/images/menu/dua-dam.jpg?v=20261209e"
  },
  {
    "id": "kem-dua-sau-rieng",
    "name": "Kem dừa tươi + Sầu riêng",
    "category": "kem-bo-dua",
    "allowToppings": true,
    "description": "Kem dừa tươi thanh ngọt ăn kèm sầu riêng béo thơm chuẩn vị.",
    "sizes": [
      {
        "label": "M",
        "price": 40000
      },
      {
        "label": "L",
        "price": 45000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #bc6c25 0%, #fefae0 100%)",
      "emoji": "🍨💛",
      "tag": "Thơm ngậy"
    },
    "image": "assets/images/menu/dua-dam.jpg?v=20261209e"
  },
  {
    "id": "kem-dua-xoai",
    "name": "Kem dừa tươi + Xoài",
    "category": "kem-bo-dua",
    "allowToppings": true,
    "description": "Kem dừa tươi mát lạnh kết hợp miếng xoài chín mọng chua ngọt.",
    "sizes": [
      {
        "label": "M",
        "price": 40000
      },
      {
        "label": "L",
        "price": 45000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #fb8500 0%, #fff3b0 100%)",
      "emoji": "🍨🥭",
      "tag": "Nhiệt đới"
    },
    "image": "assets/images/menu/sua-chua-xoai.jpg"
  },
  {
    "id": "dua-dam-truyen-thong",
    "name": "Dừa dầm truyền thống",
    "category": "dua-dam",
    "isBestSeller": true,
    "allowToppings": true,
    "badge": "Best Seller",
    "description": "Chuẩn vị dừa dầm Hải Phòng: dừa non sợi, thạch rau câu, trân châu dừa và nước cốt dừa béo ngậy.",
    "sizes": [
      {
        "label": "M",
        "price": 35000
      },
      {
        "label": "L",
        "price": 40000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #0096c7 0%, #e0fbfc 100%)",
      "emoji": "🥥✨",
      "tag": "Chuẩn Hải Phòng"
    },
    "image": "assets/images/menu/dua-dam.jpg?v=20261209e"
  },
  {
    "id": "dua-dam-sua-chua",
    "name": "Dừa dầm sữa chua",
    "category": "dua-dam",
    "allowToppings": true,
    "description": "Dừa dầm mát lạnh kết hợp sữa chua sánh mịn, thanh nhẹ giải nhiệt.",
    "sizes": [
      {
        "label": "M",
        "price": 40000
      },
      {
        "label": "L",
        "price": 45000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #48cae4 0%, #f8f9fa 100%)",
      "emoji": "🥥🥣",
      "tag": "Thanh mát"
    },
    "image": "assets/images/menu/dua-dam.jpg?v=20261209e"
  },
  {
    "id": "dua-dam-cafe",
    "name": "Dừa dầm Cafe",
    "category": "dua-dam",
    "allowToppings": true,
    "description": "Phiên bản dừa dầm thêm chút cà phê thơm nồng cho tín đồ mê cà phê.",
    "sizes": [
      {
        "label": "M",
        "price": 40000
      },
      {
        "label": "L",
        "price": 45000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #6f4e37 0%, #d4a373 100%)",
      "emoji": "🥥☕",
      "tag": "Độc đáo"
    },
    "image": "assets/images/menu/ca-phe-cot-dua.jpg"
  },
  {
    "id": "dua-dam-kem-cheese",
    "name": "Dừa dầm kem cheese",
    "category": "dua-dam",
    "allowToppings": true,
    "description": "Dừa dầm Hải Phòng phủ lớp kem cheese mặn béo ngậy quyến rũ.",
    "sizes": [
      {
        "label": "M",
        "price": 40000
      },
      {
        "label": "L",
        "price": 45000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #e09f3e 0%, #fff3b0 100%)",
      "emoji": "🥥🧀",
      "tag": "Béo ngậy"
    },
    "image": "assets/images/menu/dua-dam.jpg?v=20261209e"
  },
  {
    "id": "bo-gia-dua-non",
    "name": "Bơ già dừa non",
    "category": "sinh-to-sua-chua",
    "allowToppings": true,
    "badge": "Xanh mát thanh lành",
    "description": "Bơ già béo ngậy hòa quyện cùng dừa non thanh mát, ngọt dịu tự nhiên.",
    "sizes": [
      {
        "label": "M",
        "price": 40000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #2d6a4f 0%, #b7e4c7 100%)",
      "emoji": "🥑🥥",
      "tag": "Menu mới"
    },
    "image": "assets/images/menu/bo-gia-dua-non.jpg?v=20261209h"
  },
  {
    "id": "matcha-latte",
    "name": "Matcha latte",
    "category": "sinh-to-sua-chua",
    "allowToppings": true,
    "badge": "Xanh mát thanh lành",
    "description": "Matcha chát nhẹ, thơm dịu kết hợp sữa béo mịn, thanh mát, dễ uống.",
    "sizes": [
      {
        "label": "M (Ưu đãi)",
        "price": 35000
      },
      {
        "label": "L",
        "price": 45000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #40916c 0%, #d8f3dc 100%)",
      "emoji": "🍵🥛",
      "tag": "Thanh lành"
    },
    "image": "assets/images/menu/matcha-latte.jpg"
  },
  {
    "id": "sinh-to-bo",
    "name": "Sinh tố Bơ",
    "category": "sinh-to-sua-chua",
    "allowToppings": true,
    "description": "Sinh tố bơ sáp xay mịn, béo ngậy giàu dinh dưỡng.",
    "sizes": [
      {
        "label": "M",
        "price": 45000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #52b788 0%, #d8f3dc 100%)",
      "emoji": "🥑🥤",
      "tag": "Nguyên chất"
    },
    "image": "assets/images/menu/sinh-to-bo.jpg?v=20261209h"
  },
  {
    "id": "sua-chua-thach",
    "name": "Sữa chua Thạch",
    "category": "sinh-to-sua-chua",
    "allowToppings": true,
    "description": "Sữa chua dẻo mát lạnh ăn kèm thạch giòn sần sật.",
    "sizes": [
      {
        "label": "M",
        "price": 35000
      },
      {
        "label": "L",
        "price": 40000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #ff758f 0%, #fff0f3 100%)",
      "emoji": "🍨✨",
      "tag": "Dễ uống"
    },
    "image": "assets/images/menu/sua-chua-xoai.jpg"
  },
  {
    "id": "sua-chua-danh-da",
    "name": "Sữa chua đánh đá",
    "category": "sinh-to-sua-chua",
    "allowToppings": true,
    "description": "Sữa chua đánh đá xay nhuyễn mát lạnh giải khát tức thì.",
    "sizes": [
      {
        "label": "M",
        "price": 30000
      },
      {
        "label": "L",
        "price": 35000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #90e0ef 0%, #ffffff 100%)",
      "emoji": "🧊🥣",
      "tag": "Giải nhiệt"
    },
    "image": "assets/images/menu/sua-chua-xoai.jpg"
  },
  {
    "id": "sua-chua-dam-xoai",
    "name": "Sữa chua dầm Xoài",
    "category": "sinh-to-sua-chua",
    "allowToppings": true,
    "description": "Sữa chua kết hợp xoài chín vàng tươi ngon, chua ngọt hài hòa.",
    "sizes": [
      {
        "label": "M",
        "price": 35000
      },
      {
        "label": "L",
        "price": 40000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #f48c06 0%, #ffea00 100%)",
      "emoji": "🥭🥣",
      "tag": "Tươi ngon"
    },
    "image": "assets/images/menu/sua-chua-xoai.jpg"
  },
  {
    "id": "sua-chua-dam-cafe",
    "name": "Sữa chua dầm Cafe",
    "category": "sinh-to-sua-chua",
    "allowToppings": true,
    "description": "Sữa chua béo chua dịu quyện hương cà phê đen thơm lừng.",
    "sizes": [
      {
        "label": "M",
        "price": 35000
      },
      {
        "label": "L",
        "price": 40000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #6c584c 0%, #f0ead2 100%)",
      "emoji": "☕🥣",
      "tag": "Lạ miệng"
    },
    "image": "assets/images/menu/bac-xiu.jpg"
  },
  {
    "id": "cold-brew-nguyen-ban",
    "name": "Cold Brew Nguyên Bản",
    "category": "cold-brew",
    "allowToppings": true,
    "badge": "Menu Bổ Sung",
    "description": "Vị cà phê nguyên bản ủ lạnh, thanh nhẹ, đậm chất, tỉnh táo sảng khoái.",
    "sizes": [
      {
        "label": "M",
        "price": 25000
      },
      {
        "label": "L",
        "price": 30000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #1b110c 0%, #6f4e37 100%)",
      "emoji": "🧊☕",
      "tag": "Ủ lạnh"
    },
    "image": "assets/images/menu/cold-brew-nguyen-ban.jpg"
  },
  {
    "id": "cold-brew-mo",
    "name": "Cold Brew Mơ",
    "category": "cold-brew",
    "allowToppings": true,
    "badge": "Best Seller",
    "description": "Vị mơ ngọt thanh, hương thơm dịu nhẹ hòa cùng cà phê ủ lạnh.",
    "sizes": [
      {
        "label": "L",
        "price": 35000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #7f4f24 0%, #f4a261 100%)",
      "emoji": "🍑☕",
      "tag": "Thơm dịu"
    },
    "image": "assets/images/menu/cold-brew-nguyen-ban.jpg",
    "isBestSeller": true
  },
  {
    "id": "cold-brew-cam",
    "name": "Cold Brew Cam tươi",
    "category": "cold-brew",
    "allowToppings": true,
    "badge": "Menu Bổ Sung",
    "description": "Kết hợp nước cam tươi vitamin C và cold brew đậm đà tỉnh táo.",
    "sizes": [
      {
        "label": "L",
        "price": 35000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #582f0e 0%, #fb8500 100%)",
      "emoji": "🍊☕",
      "tag": "Bán chạy"
    },
    "image": "assets/images/menu/cold-brew-cam.jpg"
  },
  {
    "id": "cold-brew-chanh-vang",
    "name": "Cold Brew Chanh Vàng",
    "category": "cold-brew",
    "allowToppings": true,
    "badge": "Menu Bổ Sung",
    "description": "Chanh vàng thanh mát, chua ngọt hài hòa trên nền cold brew.",
    "sizes": [
      {
        "label": "L",
        "price": 35000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #6c584c 0%, #ffd166 100%)",
      "emoji": "🍋☕",
      "tag": "Thanh mát"
    },
    "image": "assets/images/menu/cold-brew-cam.jpg"
  },
  {
    "id": "tra-hoa-cuc-tao-do",
    "name": "Trà Hoa Cúc Táo Đỏ",
    "category": "tra-nong",
    "allowToppings": false,
    "badge": "Trà nóng bổ sung",
    "description": "Thanh mát, an thần, dễ ngủ — thơm dịu hương hoa cúc và táo đỏ.",
    "sizes": [
      {
        "label": "Ly nóng",
        "price": 30000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #9b2226 0%, #e9d8a6 100%)",
      "emoji": "🌼🫖",
      "tag": "Ấm lòng"
    },
    "image": "assets/images/menu/tra-nong.jpg"
  },
  {
    "id": "tra-gung-duong-nau",
    "name": "Trà Gừng Đường Nâu",
    "category": "tra-nong",
    "allowToppings": false,
    "badge": "Trà nóng bổ sung",
    "description": "Giữ ấm cơ thể, kháng viêm — vị gừng cay nhẹ ngọt ấm đường nâu.",
    "sizes": [
      {
        "label": "Ly nóng",
        "price": 30000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #7f4f24 0%, #dda15e 100%)",
      "emoji": "🫚🫖",
      "tag": "Giữ ấm"
    },
    "image": "assets/images/menu/tra-nong.jpg"
  },
  {
    "id": "tra-dong-trung-ha-thao",
    "name": "Trà Đông Trùng Hạ Thảo",
    "category": "tra-nong",
    "allowToppings": false,
    "badge": "Trà nóng bổ sung",
    "description": "Bồi bổ cơ thể, tăng cường đề kháng — tốt cho sức khỏe mỗi ngày.",
    "sizes": [
      {
        "label": "Ly nóng",
        "price": 30000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #ca6702 0%, #ee9b00 100%)",
      "emoji": "🌿🫖",
      "tag": "Sức khỏe"
    },
    "image": "assets/images/menu/tra-nong.jpg"
  },
  {
    "id": "tra-chanh",
    "name": "Trà chanh",
    "category": "tra-trai-cay",
    "allowToppings": true,
    "description": "Trà chanh Hà Nội chua thanh mát rượi, giá cực hời.",
    "sizes": [
      {
        "label": "M",
        "price": 20000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #55a630 0%, #d4d700 100%)",
      "emoji": "🍋🧊",
      "tag": "Giải khát"
    },
    "image": "assets/images/menu/tra-dao.jpg"
  },
  {
    "id": "tra-quat-mat-ong",
    "name": "Trà Quất mật ong",
    "category": "tra-trai-cay",
    "allowToppings": true,
    "description": "Quất thơm lừng hòa quyện mật ong nguyên chất dịu cổ.",
    "sizes": [
      {
        "label": "M",
        "price": 25000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #80b918 0%, #f9c74f 100%)",
      "emoji": "🍯🍋",
      "tag": "Thanh mát"
    },
    "image": "assets/images/menu/tra-dao.jpg"
  },
  {
    "id": "tra-dao",
    "name": "Trà Đào",
    "category": "tra-trai-cay",
    "allowToppings": true,
    "description": "Hồng trà ủ thơm kết hợp đào ngâm giòn ngọt.",
    "sizes": [
      {
        "label": "M",
        "price": 30000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #f3722c 0%, #f9c74f 100%)",
      "emoji": "🍑🧊",
      "tag": "Yêu thích"
    },
    "image": "assets/images/menu/tra-dao.jpg"
  },
  {
    "id": "tra-xoai",
    "name": "Trà Xoài",
    "category": "tra-trai-cay",
    "allowToppings": true,
    "description": "Trà trái cây thanh mát với hương xoài chín ngọt thơm.",
    "sizes": [
      {
        "label": "M",
        "price": 30000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #f8961e 0%, #f9c74f 100%)",
      "emoji": "🥭🧊",
      "tag": "Tươi mát"
    },
    "image": "assets/images/menu/tra-dao.jpg"
  },
  {
    "id": "nuoc-chanh-mat-ong",
    "name": "Nước Chanh mật ong",
    "category": "tra-trai-cay",
    "allowToppings": true,
    "description": "Nước chanh tươi pha mật ong thanh lọc cơ thể.",
    "sizes": [
      {
        "label": "M",
        "price": 25000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #aacc00 0%, #ffff3f 100%)",
      "emoji": "🍋🍯",
      "tag": "Vitamin C"
    },
    "image": "assets/images/menu/tra-dao.jpg"
  },
  {
    "id": "nuoc-cam-vat",
    "name": "Nước Cam vắt",
    "category": "tra-trai-cay",
    "allowToppings": false,
    "description": "Cam tươi vắt nguyên chất 100% (tùy chọn nóng hoặc đá).",
    "sizes": [
      {
        "label": "M",
        "price": 35000
      }
    ],
    "tempOptions": [
      "Đá",
      "Nóng"
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #f77f00 0%, #fcbf49 100%)",
      "emoji": "🍊🥤",
      "tag": "100% Tươi"
    },
    "image": "assets/images/menu/cold-brew-cam.jpg"
  },
  {
    "id": "hong-tra-sua",
    "name": "Hồng trà sữa",
    "category": "tra-sua",
    "allowToppings": true,
    "description": "Hồng trà đậm vị pha sữa béo thơm hài hòa, dễ gây nghiện.",
    "sizes": [
      {
        "label": "M",
        "price": 25000
      },
      {
        "label": "L",
        "price": 30000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #9c6644 0%, #e6ccb2 100%)",
      "emoji": "🧋",
      "tag": "Quốc dân"
    },
    "image": "assets/images/menu/hong-tra-sua.jpg"
  },
  {
    "id": "tra-sua-matcha",
    "name": "Trà sữa Matcha",
    "category": "tra-sua",
    "allowToppings": true,
    "description": "Trà sữa vị matcha Nhật Bản thơm dịu, ngọt thanh.",
    "sizes": [
      {
        "label": "M",
        "price": 25000
      },
      {
        "label": "L",
        "price": 30000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #52b788 0%, #b7e4c7 100%)",
      "emoji": "🍵🧋",
      "tag": "Thơm trà"
    },
    "image": "assets/images/menu/matcha-latte.jpg"
  },
  {
    "id": "banh-mi-que",
    "name": "Bánh mì que",
    "category": "mon-an-topping",
    "isBestSeller": true,
    "allowToppings": false,
    "badge": "Best Seller",
    "description": "Bánh mì que Hải Phòng giòn rụm nóng hổi kèm tương ớt cay nồng chuẩn vị.",
    "sizes": [
      {
        "label": "1 Cái",
        "price": 6000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #bc6c25 0%, #dda15e 100%)",
      "emoji": "🥖🔥",
      "tag": "Best Seller"
    },
    "image": "assets/images/menu/banh-mi-que.jpg?v=20261209c"
  },
  {
    "id": "top-dua-kho",
    "name": "Dừa khô (gọi thêm)",
    "category": "mon-an-topping",
    "allowToppings": false,
    "description": "Topping dừa khô giòn tan thơm bùi.",
    "sizes": [
      {
        "label": "Phần",
        "price": 6000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #7f4f24 0%, #b08968 100%)",
      "emoji": "🥥",
      "tag": "Topping"
    },
    "image": "assets/images/menu/dua-kho.jpg?v=20261209e"
  },
  {
    "id": "top-dua-soi-non",
    "name": "Dừa sợi non (gọi thêm)",
    "category": "mon-an-topping",
    "allowToppings": false,
    "description": "Dừa non nạo sợi mềm ngọt tự nhiên.",
    "sizes": [
      {
        "label": "Phần",
        "price": 6000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #0077b6 0%, #90e0ef 100%)",
      "emoji": "🥥✨",
      "tag": "Topping"
    },
    "image": "assets/images/menu/dua-soi-non.jpg?v=20261209e"
  },
  {
    "id": "top-tran-chau-dua",
    "name": "Trân châu Dừa (gọi thêm)",
    "category": "mon-an-topping",
    "allowToppings": false,
    "description": "Trân châu nhân dừa giòn sần sật.",
    "sizes": [
      {
        "label": "Phần",
        "price": 6000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #6c757d 0%, #dee2e6 100%)",
      "emoji": "⚪",
      "tag": "Topping"
    },
    "image": "assets/images/menu/tran-chau-dua.jpg?v=20261209e"
  },
  {
    "id": "top-tran-chau-caramen",
    "name": "Trân châu Caramen (gọi thêm)",
    "category": "mon-an-topping",
    "allowToppings": false,
    "description": "Trân châu caramen dẻo mềm thơm ngọt.",
    "sizes": [
      {
        "label": "Phần",
        "price": 6000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #582f0e 0%, #936639 100%)",
      "emoji": "🟤",
      "tag": "Topping"
    },
    "image": "assets/images/menu/tran-chau-caramen.jpg?v=20261209e"
  },
  {
    "id": "top-thach-suong-sao",
    "name": "Thạch sương sáo (gọi thêm)",
    "category": "mon-an-topping",
    "allowToppings": false,
    "description": "Thạch sương sáo đen thanh mát.",
    "sizes": [
      {
        "label": "Phần",
        "price": 6000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #212529 0%, #495057 100%)",
      "emoji": "⬛",
      "tag": "Topping"
    },
    "image": "assets/images/menu/thach-suong-sao.jpg?v=20261209e"
  },
  {
    "id": "top-kem-cheese",
    "name": "Kem Cheese (gọi thêm)",
    "category": "mon-an-topping",
    "allowToppings": false,
    "description": "Lớp kem phô mai mặn béo mịn phủ trên đồ uống.",
    "sizes": [
      {
        "label": "Phần",
        "price": 10000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #e09f3e 0%, #fff3b0 100%)",
      "emoji": "🧀",
      "tag": "Topping"
    },
    "image": "assets/images/menu/kem-cheese.jpg?v=20261209e"
  },
  {
    "id": "top-kem-muoi",
    "name": "Kem muối (gọi thêm)",
    "category": "mon-an-topping",
    "allowToppings": false,
    "description": "Lớp kem muối đậm đà béo thơm.",
    "sizes": [
      {
        "label": "Phần",
        "price": 10000
      }
    ],
    "visual": {
      "bg": "linear-gradient(135deg, #ddb892 0%, #ede0d4 100%)",
      "emoji": "🧂",
      "tag": "Topping"
    },
    "image": "assets/images/menu/kem-muoi.jpg?v=20261209e"
  }
];

