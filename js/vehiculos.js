/* ============================================================
   One Motors — Stock real
   ------------------------------------------------------------
   Datos extraídos de la tienda oficial de One Motors en MercadoLibre
   (vendedor _CustId_459914531) el 2026-06-17. Fotos descargadas a
   assets/vehiculos/.

   Para actualizar el stock: editá este array. Campos:
     titulo : marca + modelo
     anio   : año
     km     : kilómetros (0 = 0km)
     precio : texto del precio
     estado : "0km" o "usado"  (define el color del badge)
     img    : ruta de la foto (assets/vehiculos/...)
     link   : URL de la publicación en MercadoLibre (botón "Ver ficha")
   ============================================================ */

const VEHICULOS = [
  {
    titulo: "BMW X3 xDrive 30e Xline",
    anio: 2022, km: 53500, precio: "USD 74.800", estado: "usado",
    img: "assets/vehiculos/bmw-x3.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-695506007-bmw-x3-20t-x3-xdrive-30e-xline-steptronic-sport-252cv-_JM"
  },
  {
    titulo: "Honda CR-V 1.5T EX-L 4x4 Aut",
    anio: 2025, km: 0, precio: "USD 68.900", estado: "0km",
    img: "assets/vehiculos/honda-crv.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-840614054-honda-cr-v-15t-ex-l-4x4-aut-_JM"
  },
  {
    titulo: "BYD Yuan Pro GS (eléctrico)",
    anio: 2025, km: 0, precio: "USD 27.990", estado: "0km",
    img: "assets/vehiculos/byd-yuan-pro.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-1031539678-byd-yuan-pro-00-gs-_JM"
  },
  {
    titulo: "Volkswagen Golf 2.0 GTI TSI",
    anio: 2016, km: 147000, precio: "USD 33.900", estado: "usado",
    img: "assets/vehiculos/vw-golf-gti.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-695506385-volkswagen-golf-20-gti-tsi-_JM"
  },
  {
    titulo: "Fiat Toro 1.8 Freedom AT6",
    anio: 2022, km: 45000, precio: "USD 22.300", estado: "usado",
    img: "assets/vehiculos/fiat-toro.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-695519473-fiat-toro-18-freedom-at6-fwd-_JM"
  },
  {
    titulo: "BYD Seagull EV 400 (eléctrico)",
    anio: 2025, km: 0, precio: "USD 21.990", estado: "0km",
    img: "assets/vehiculos/byd-seagull.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-925857716-byd-seagull-00-ev-400-_JM"
  },
  {
    titulo: "Citroën C3 1.0 Live Pack",
    anio: 2025, km: 0, precio: "USD 15.990", estado: "0km",
    img: "assets/vehiculos/citroen-c3.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-896079340-citron-c3-10-live-pack-_JM"
  },
  {
    titulo: "Dongfeng Vigo",
    anio: 2026, km: 0, precio: "USD 25.990", estado: "0km",
    img: "assets/vehiculos/dongfeng-vigo.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-1013431578-dongfeng-vigo-_JM"
  },
  {
    titulo: "Chevrolet Cruze 5 1.4 LTZ Plus AT",
    anio: 2022, km: 100000, precio: "USD 22.200", estado: "usado",
    img: "assets/vehiculos/chevrolet-cruze.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-695506579-chevrolet-cruze-5-14-ltz-plus-at-153cv-_JM"
  },
  {
    titulo: "Citroën DS3 1.6 Sport Chic THP",
    anio: 2015, km: 156000, precio: "USD 13.800", estado: "usado",
    img: "assets/vehiculos/citroen-ds3.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-695506031-citron-ds3-16-sport-chic-thp-156cv-_JM"
  },
  {
    titulo: "Chevrolet Onix 1.0 LT",
    anio: 2018, km: 172000, precio: "USD 10.400", estado: "usado",
    img: "assets/vehiculos/chevrolet-onix.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-695493447-chevrolet-onix-10-lt-78cv-_JM"
  },
  {
    titulo: "Volkswagen Gol 1.6 i Power",
    anio: 2010, km: 201000, precio: "USD 8.900", estado: "usado",
    img: "assets/vehiculos/vw-gol.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-695480737-volkswagen-gol-16-i-power-701-_JM"
  },
  {
    titulo: "Honda Odyssey 3.5 V6 AT",
    anio: 2008, km: 280000, precio: "USD 17.800", estado: "usado",
    img: "assets/vehiculos/honda-odyssey.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-695506395-honda-odyssey-_JM"
  },
  {
    titulo: "JMC N822 (utilitario)",
    anio: 2025, km: 0, precio: "USD 29.990", estado: "0km",
    img: "assets/vehiculos/jmc-n822.webp",
    link: "https://auto.mercadolibre.com.uy/MLU-898369396-jmc-n822-_JM"
  }
];
