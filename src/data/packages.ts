export type Package = {

  id: number;

  name: string;

  duration: string;

  price: number;

  status: string;

  makkahHotel: string;

  madinahHotel: string;

  transport: string;

  visa: boolean;

  flight: boolean;

  meals: boolean;

  ziyarat: boolean;

};



export const packages: Package[] = [


  {

    id: 1,

    name: "Economy",

    duration: "7 Days",

    price: 3200,

    status: "Active",

    makkahHotel: "Basic Makkah Hotel",

    madinahHotel: "Basic Madinah Hotel",

    transport: "Shared Bus",

    visa: true,

    flight: false,

    meals: true,

    ziyarat: false,

  },



  {

    id: 2,

    name: "Premium",

    duration: "14 Days",

    price: 6500,

    status: "Active",

    makkahHotel: "Swiss Makkah Hotel",

    madinahHotel: "Anwar Al Madinah",

    transport: "VIP Bus",

    visa: true,

    flight: true,

    meals: true,

    ziyarat: true,

  },


];