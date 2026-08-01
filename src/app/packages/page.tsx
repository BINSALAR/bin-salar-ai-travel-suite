"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import AddPackageForm, {
  Package,
} from "@/components/packages/AddPackageForm";

import PackageTable from "@/components/packages/PackageTable";

import EditPackageForm from "@/components/packages/EditPackageForm";


export default function PackagesPage() {


  const router = useRouter();


  const [packages, setPackages] = useState<Package[]>([

    {
      id: 1,
      name: "Economy",
      duration: "7 Days",
      price: 3200,
      status: "Active",
    },

    {
      id: 2,
      name: "Premium",
      duration: "14 Days",
      price: 6500,
      status: "Active",
    },

  ]);



  const [selectedPackage, setSelectedPackage] =
    useState<Package | null>(null);



  const [searchTerm, setSearchTerm] =
    useState("");



  const [filterType, setFilterType] =
    useState("All");




  function handleAddPackage(newPackage: Package) {

    setPackages((prev)=>[
      ...prev,
      newPackage,
    ]);

  }




  function handleDeletePackage(id:number) {

    const confirmDelete = confirm(
      "Are you sure you want to delete this package?"
    );


    if(confirmDelete){

      setPackages((prev)=>
        prev.filter(
          (pkg)=>pkg.id !== id
        )
      );

    }

  }





  function handleEditPackage(pkg:Package){

    setSelectedPackage(pkg);

  }




  function handleUpdatePackage(updatedPackage:Package){


    setPackages((prev)=>

      prev.map((pkg)=>

        pkg.id === updatedPackage.id
        ? updatedPackage
        : pkg

      )

    );


    setSelectedPackage(null);

  }





  function handleViewPackage(id:number){

    router.push(`/packages/${id}`);

  }






  const filteredPackages = packages.filter((pkg)=>{


    const searchMatch =
      pkg.name
      .toLowerCase()
      .includes(
        searchTerm.toLowerCase()
      );



    const filterMatch =
      filterType === "All"
      ||
      pkg.name === filterType;



    return searchMatch && filterMatch;


  });






  return (

    <div className="min-h-screen bg-gray-100 p-8">



      <h1 className="text-3xl font-bold mb-2">
        📦 Umrah Packages
      </h1>



      <p className="text-gray-600 mb-8">
        Manage all your Umrah packages.
      </p>





      <div className="bg-white rounded-xl shadow p-5 mb-6">


        <div className="grid md:grid-cols-2 gap-4">


          <input

            type="text"

            placeholder="🔍 Search package..."

            value={searchTerm}

            onChange={(e)=>
              setSearchTerm(e.target.value)
            }

            className="border rounded-lg p-3"

          />





          <select

            value={filterType}

            onChange={(e)=>
              setFilterType(e.target.value)
            }

            className="border rounded-lg p-3"

          >

            <option>All</option>

            <option>Economy</option>

            <option>Standard</option>

            <option>Premium</option>

            <option>VIP</option>


          </select>


        </div>


      </div>






      <PackageTable

        packages={filteredPackages}

        onDeletePackage={handleDeletePackage}

        onEditPackage={handleEditPackage}

        onViewPackage={handleViewPackage}

      />






      {!selectedPackage && (

        <AddPackageForm

          onAddPackage={handleAddPackage}

        />

      )}






      {selectedPackage && (

        <EditPackageForm

          packageData={selectedPackage}

          onUpdatePackage={handleUpdatePackage}

          onCancel={()=>
            setSelectedPackage(null)
          }

        />

      )}




    </div>

  );

}