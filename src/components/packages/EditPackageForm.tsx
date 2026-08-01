"use client";

import { useState } from "react";

export type Package = {
  id: number;
  name: string;
  duration: string;
  price: number;
  status: string;
};


type EditPackageFormProps = {
  packageData: Package;
  onUpdatePackage: (pkg: Package) => void;
  onCancel: () => void;
};


export default function EditPackageForm({
  packageData,
  onUpdatePackage,
  onCancel,
}: EditPackageFormProps) {


  const [name, setName] = useState(packageData.name);
  const [price, setPrice] = useState(
    packageData.price.toString()
  );
  const [duration, setDuration] = useState(
    packageData.duration
  );


  function handleUpdate() {

    const updatedPackage: Package = {

      id: packageData.id,

      name,

      price: Number(price),

      duration,

      status: "Active",

    };


    onUpdatePackage(updatedPackage);

  }



  return (

    <div className="bg-white rounded-xl shadow-lg p-6 mt-8">


      <h2 className="text-2xl font-bold mb-6">
        ✏️ Edit Umrah Package
      </h2>


      <label className="block font-medium mb-2">
        Package Name
      </label>

      <input

        value={name}

        onChange={(e)=>setName(e.target.value)}

        className="w-full border rounded-lg p-3 mb-5"

      />



      <label className="block font-medium mb-2">
        Price (SAR)
      </label>

      <input

        type="number"

        value={price}

        onChange={(e)=>setPrice(e.target.value)}

        className="w-full border rounded-lg p-3 mb-5"

      />



      <label className="block font-medium mb-2">
        Duration
      </label>


      <select

        value={duration}

        onChange={(e)=>setDuration(e.target.value)}

        className="w-full border rounded-lg p-3 mb-5"

      >

        <option>7 Days</option>

        <option>10 Days</option>

        <option>14 Days</option>

        <option>21 Days</option>


      </select>



      <div className="flex gap-3">


        <button

          onClick={handleUpdate}

          className="flex-1 bg-blue-950 text-white py-3 rounded-lg hover:bg-blue-800"

        >

          Update Package

        </button>



        <button

          onClick={onCancel}

          className="flex-1 bg-gray-300 py-3 rounded-lg"

        >

          Cancel

        </button>


      </div>


    </div>

  );

}